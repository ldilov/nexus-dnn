use super::{
    media::{command, ffargs},
    types::*,
    EditorService, Error, Result,
};
use serde::{Deserialize, Serialize};
use sqlx::{Row, Sqlite, Transaction};
use std::time::Duration;
use tokio_util::sync::CancellationToken;
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(tag = "work")]
pub(crate) enum Work {
    Ingest {
        upload_id: Option<String>,
        asset_id: String,
    },
    Project {
        snapshot: Snapshot,
    },
}
impl EditorService {
    pub(crate) async fn ensure_queue(&self) -> Result<()> {
        let count:i64=sqlx::query_scalar("SELECT COUNT(*) FROM ext_nexus_video_ltx23__editor_jobs WHERE status IN ('queued','running','cancelling')").fetch_one(&self.0.pool).await?;
        if count >= 9 {
            return Err(Error::unavailable(
                "Editor queue is full (one running, eight queued)",
            ));
        }
        Ok(())
    }
    pub(crate) async fn job(&self, id: &str, scope: Option<&str>) -> Result<Job> {
        check_id(id)?;
        let payload: Option<String> = sqlx::query_scalar(
            "SELECT payload FROM ext_nexus_video_ltx23__editor_jobs WHERE id=? AND scope IS ?",
        )
        .bind(id)
        .bind(scope)
        .fetch_optional(&self.0.pool)
        .await?;
        Ok(serde_json::from_str(&payload.ok_or_else(Error::missing)?)?)
    }
    pub(crate) async fn jobs(&self, scope: Option<&str>) -> Result<Vec<Job>> {
        let rows:Vec<String>=sqlx::query_scalar("SELECT payload FROM ext_nexus_video_ltx23__editor_jobs WHERE scope IS ? ORDER BY created_at DESC LIMIT 100").bind(scope).fetch_all(&self.0.pool).await?;
        rows.into_iter()
            .map(|s| serde_json::from_str(&s).map_err(Error::from))
            .collect()
    }
    pub(crate) async fn write_job(&self, job: &Job, scope: Option<&str>) -> Result<()> {
        sqlx::query("UPDATE ext_nexus_video_ltx23__editor_jobs SET status=?,payload=? WHERE id=? AND scope IS ?").bind(&job.status).bind(serde_json::to_string(job)?).bind(&job.id).bind(scope).execute(&self.0.pool).await?;
        Ok(())
    }
    pub(crate) async fn job_phase(
        &self,
        id: &str,
        scope: Option<&str>,
        phase: &str,
        progress: f64,
    ) -> Result<()> {
        let _guard = self.0.admission.lock().await;
        let mut job = self.job(id, scope).await?;
        if job.status != "cancelling" {
            job.phase = phase.into();
            job.progress = progress.clamp(0.0, 1.0);
            self.write_job(&job, scope).await?;
        }
        Ok(())
    }
    pub(crate) async fn insert_job(
        &self,
        tx: &mut Transaction<'_, Sqlite>,
        job: &Job,
        scope: Option<&str>,
        key: Option<&str>,
        request: &str,
        work: &Work,
    ) -> Result<()> {
        sqlx::query("INSERT INTO ext_nexus_video_ltx23__editor_jobs(id,scope,project_id,request_key,request_json,payload,status,snapshot,created_at) VALUES(?,?,?,?,?,?,?,?,?)").bind(&job.id).bind(scope).bind(&job.project_id).bind(key).bind(request).bind(serde_json::to_string(job)?).bind(&job.status).bind(serde_json::to_string(work)?).bind(Self::now()).execute(&mut **tx).await?;
        Ok(())
    }
    pub(crate) fn make_ingest_job(
        &self,
        _scope: Option<String>,
        upload_id: Option<String>,
        asset_id: String,
    ) -> (Job, Work) {
        (
            Job {
                id: Self::id(),
                project_id: None,
                revision: None,
                kind: "ingest".into(),
                status: "queued".into(),
                phase: "queued".into(),
                progress: 0.0,
                error: None,
                outputs: vec![],
                transcript: None,
            },
            Work::Ingest {
                upload_id,
                asset_id,
            },
        )
    }
    pub(crate) async fn enqueue_ingest(
        &self,
        scope: Option<String>,
        upload: Option<String>,
        asset: String,
    ) -> Result<Job> {
        let (job, work) = self.make_ingest_job(scope.clone(), upload, asset);
        let mut tx = self.0.pool.begin().await?;
        self.insert_job(&mut tx, &job, scope.as_deref(), None, "", &work)
            .await?;
        tx.commit().await?;
        self.spawn_job(job.id.clone(), scope, work).await;
        Ok(job)
    }
    pub(crate) async fn create_job(
        &self,
        project_id: &str,
        scope: Option<&str>,
        request: JobRequest,
    ) -> Result<Job> {
        check_id(&request.idempotency_key)?;
        if !["export", "preview", "transcribe"].contains(&request.kind.as_str()) {
            return Err(Error::bad("Unsupported job kind"));
        }
        if let Some(language) = &request.language {
            if language.len() > 16
                || !language
                    .bytes()
                    .all(|c| c.is_ascii_alphabetic() || c == b'-')
            {
                return Err(Error::bad("Invalid language override"));
            }
        }
        let _guard = self.0.admission.lock().await;
        let encoded = serde_json::to_string(&request)?;
        let existing=sqlx::query("SELECT request_json,payload FROM ext_nexus_video_ltx23__editor_jobs WHERE scope IS ? AND project_id=? AND request_key=?").bind(scope).bind(project_id).bind(&request.idempotency_key).fetch_optional(&self.0.pool).await?;
        if let Some(row) = existing {
            if row.get::<String, _>("request_json") != encoded {
                return Err(Error::conflict(
                    "Idempotency key was used with different options",
                ));
            }
            return Ok(serde_json::from_str(&row.get::<String, _>("payload"))?);
        }
        let project = self.project(project_id, scope).await?;
        if project.revision != request.revision {
            return Err(Error::conflict("Requested project revision is stale"));
        }
        if project.document.clips.is_empty() {
            return Err(Error::invalid("Project has no clips"));
        }
        let assets = self.validate_assets(&project.document, scope).await?;
        if request.kind == "transcribe" {
            let clip = project
                .document
                .clips
                .iter()
                .find(|c| Some(&c.id) == request.clip_id.as_ref())
                .ok_or_else(|| Error::bad("Select a clip for transcription"))?;
            if !assets[&clip.asset_id].asset.has_audio {
                return Err(Error::invalid("No audio track"));
            }
            if self.0.captions.status().await.state != "ready" {
                return Err(Error::unavailable("Install captions before transcribing"));
            }
        }
        self.ensure_queue().await?;
        let job = Job {
            id: Self::id(),
            project_id: Some(project_id.into()),
            revision: Some(project.revision),
            kind: request.kind.clone(),
            status: "queued".into(),
            phase: "queued".into(),
            progress: 0.0,
            error: None,
            outputs: vec![],
            transcript: None,
        };
        let work = Work::Project {
            snapshot: Snapshot {
                project,
                assets,
                request: request.clone(),
            },
        };
        let mut tx = self.0.pool.begin().await?;
        self.insert_job(
            &mut tx,
            &job,
            scope,
            Some(&request.idempotency_key),
            &encoded,
            &work,
        )
        .await?;
        tx.commit().await?;
        self.spawn_job(job.id.clone(), scope.map(str::to_owned), work)
            .await;
        Ok(job)
    }
    pub(crate) async fn cancel_job(&self, id: &str, scope: Option<&str>) -> Result<Job> {
        let _guard = self.0.admission.lock().await;
        let mut job = self.job(id, scope).await?;
        if ["queued", "running", "cancelling"].contains(&job.status.as_str()) {
            job.status = "cancelling".into();
            job.phase = "cancelling".into();
            self.write_job(&job, scope).await?;
            if let Some(token) = self.0.cancellations.lock().await.get(id) {
                token.cancel();
            }
        }
        Ok(job)
    }
    pub(crate) async fn spawn_job(&self, id: String, scope: Option<String>, work: Work) {
        let service = self.clone();
        let token = CancellationToken::new();
        self.0
            .cancellations
            .lock()
            .await
            .insert(id.clone(), token.clone());
        tokio::spawn(async move {
            let result = service
                .execute_job(&id, scope.as_deref(), &work, &token)
                .await;
            if let Err(error) = service
                .finish_job(&id, scope.as_deref(), &work, &token, result)
                .await
            {
                tracing::error!(job_id=%id,%error,"editor job finalization failed");
            }
            service.0.cancellations.lock().await.remove(&id);
        });
    }
    async fn execute_job(
        &self,
        id: &str,
        scope: Option<&str>,
        work: &Work,
        cancel: &CancellationToken,
    ) -> Result<(Vec<JobOutput>, Option<Transcript>)> {
        let _permit = tokio::select! {permit=self.0.heavy.acquire()=>permit.map_err(|_|Error::unavailable("Editor shutting down"))?,_=cancel.cancelled()=>return Err(Error::conflict("Job cancelled"))};
        {
            let _guard = self.0.admission.lock().await;
            let mut job = self.job(id, scope).await?;
            if cancel.is_cancelled() || job.status == "cancelling" {
                return Err(Error::conflict("Job cancelled"));
            }
            job.status = "running".into();
            job.phase = match work {
                Work::Ingest { .. } => "ingesting",
                Work::Project { snapshot } if snapshot.request.kind == "transcribe" => {
                    "extracting_audio"
                }
                _ => "rendering",
            }
            .into();
            self.write_job(&job, scope).await?;
        }
        match work {
            Work::Ingest {
                upload_id,
                asset_id,
            } => {
                self.ingest_asset(asset_id, scope, upload_id.as_deref(), cancel)
                    .await?;
                Ok((vec![], None))
            }
            Work::Project { snapshot } if snapshot.request.kind == "transcribe" => Ok((
                vec![],
                Some(
                    self.transcribe_snapshot(id, scope, snapshot, cancel)
                        .await?,
                ),
            )),
            Work::Project { snapshot } => Ok((
                self.render_snapshot(id, scope, snapshot, cancel).await?,
                None,
            )),
        }
    }
    async fn finish_job(
        &self,
        id: &str,
        scope: Option<&str>,
        work: &Work,
        cancel: &CancellationToken,
        result: Result<(Vec<JobOutput>, Option<Transcript>)>,
    ) -> Result<()> {
        let _guard = self.0.admission.lock().await;
        let mut job = self.job(id, scope).await?;
        if cancel.is_cancelled() {
            job.status = "cancelled".into();
            job.phase = "cancelled".into();
            job.error = None;
        } else {
            match result {
                Ok((outputs, transcript)) => {
                    job.status = "completed".into();
                    job.phase = "completed".into();
                    job.progress = 1.0;
                    job.outputs = outputs;
                    job.transcript = transcript;
                    if let Some(value) = &job.transcript {
                        sqlx::query("INSERT INTO ext_nexus_video_ltx23__editor_transcripts(job_id,payload) VALUES(?,?)").bind(id).bind(serde_json::to_string(value)?).execute(&self.0.pool).await?;
                    }
                }
                Err(error) => {
                    job.status = "failed".into();
                    job.phase = "failed".into();
                    job.error = Some(error.message);
                }
            }
        }
        if let Work::Ingest {
            upload_id,
            asset_id,
        } = work
        {
            if let Some(upload) = upload_id {
                sqlx::query("UPDATE ext_nexus_video_ltx23__editor_uploads SET status=? WHERE id=? AND status='finalizing'").bind(if job.status=="completed"{"completed"}else{"failed"}).bind(upload).execute(&self.0.pool).await?;
            }
            let mut asset = self.asset(asset_id, scope).await?;
            if job.status == "completed" {
                asset.asset.status = "ready".into();
                asset.asset.error = None;
                self.put_asset(&asset).await?;
            } else if asset.asset.status != "ready" {
                asset.asset.status = "failed".into();
                asset.asset.error = job
                    .error
                    .clone()
                    .or_else(|| Some("Ingestion cancelled".into()));
                self.put_asset(&asset).await?;
                if let Err(error) = self.cleanup_unpublished_asset(asset_id, scope).await {
                    job.error = Some(format!(
                        "{}; unpublished media cleanup failed: {}",
                        job.error.as_deref().unwrap_or("Ingestion cancelled"),
                        error
                    ));
                }
            }
            if job.status == "completed" {
                if let Some(upload) = upload_id {
                    let path = self.0.root.join("uploads").join(upload);
                    if let Err(error) = tokio::fs::remove_dir_all(path).await {
                        tracing::warn!(%error,"editor completed chunks cleanup failed");
                    }
                }
            }
        }
        if job.status != "completed" {
            if let Err(error) = self.remove_job_scratch(id).await {
                job.error = Some(format!(
                    "{}; job scratch cleanup failed: {}",
                    job.error.as_deref().unwrap_or("Job cancelled"),
                    error
                ));
                self.write_job(&job, scope).await?;
                return Err(error);
            }
        }
        self.write_job(&job, scope).await
    }
    async fn remove_job_scratch(&self, id: &str) -> Result<()> {
        let _cleanup = self.0.cleanup.lock().await;
        check_id(id)?;
        let root = tokio::fs::canonicalize(self.0.root.join("jobs")).await?;
        let candidate = root.join(id);
        let resolved = match tokio::fs::canonicalize(&candidate).await {
            Ok(path) => path,
            Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(()),
            Err(error) => return Err(error.into()),
        };
        if resolved != candidate || !resolved.starts_with(&root) {
            return Err(Error::internal(
                "Job scratch cleanup escaped managed storage",
            ));
        }
        match tokio::fs::remove_dir_all(resolved).await {
            Ok(()) => {}
            Err(error) if error.kind() == std::io::ErrorKind::NotFound => {}
            Err(error) => return Err(error.into()),
        }
        Ok(())
    }
    async fn cleanup_terminal_job_scratch(&self) -> Result<()> {
        let rows = sqlx::query("SELECT id,status FROM ext_nexus_video_ltx23__editor_jobs")
            .fetch_all(&self.0.pool)
            .await?;
        let statuses = rows
            .into_iter()
            .map(|row| (row.get::<String, _>("id"), row.get::<String, _>("status")))
            .collect::<std::collections::HashMap<_, _>>();
        let mut entries = tokio::fs::read_dir(self.0.root.join("jobs")).await?;
        while let Some(entry) = entries.next_entry().await? {
            let id = entry.file_name().to_string_lossy().into_owned();
            let preserve = statuses.get(&id).is_some_and(|status| {
                matches!(
                    status.as_str(),
                    "completed" | "queued" | "running" | "cancelling"
                )
            });
            if !preserve && check_id(&id).is_ok() && entry.file_type().await?.is_dir() {
                self.remove_job_scratch(&id).await?;
            }
        }
        Ok(())
    }
    pub(crate) async fn reconcile_jobs(&self) -> Result<()> {
        let rows=sqlx::query("SELECT id,scope,payload,snapshot,status FROM ext_nexus_video_ltx23__editor_jobs WHERE status IN ('queued','running','cancelling') ORDER BY created_at").fetch_all(&self.0.pool).await?;
        for row in rows {
            let scope: Option<String> = row.get("scope");
            let work: Work = serde_json::from_str(&row.get::<String, _>("snapshot"))?;
            if row.get::<String, _>("status") == "queued" {
                self.spawn_job(row.get("id"), scope, work).await;
            } else {
                let mut job: Job = serde_json::from_str(&row.get::<String, _>("payload"))?;
                job.status = "failed".into();
                job.phase = "interrupted".into();
                job.error = Some("Processing was interrupted by restart; retry explicitly".into());
                self.write_job(&job, scope.as_deref()).await?;
                if let Work::Ingest {
                    upload_id,
                    asset_id,
                } = work
                {
                    if let Some(upload) = upload_id {
                        sqlx::query("UPDATE ext_nexus_video_ltx23__editor_uploads SET status='failed' WHERE id=? AND status='finalizing'").bind(upload).execute(&self.0.pool).await?;
                    }
                    let mut asset = self.asset(&asset_id, scope.as_deref()).await?;
                    if asset.asset.status != "ready" {
                        asset.asset.status = "failed".into();
                        asset.asset.error = job.error.clone();
                        self.put_asset(&asset).await?;
                        self.cleanup_unpublished_asset(&asset_id, scope.as_deref())
                            .await?;
                    }
                }
            }
        }
        self.cleanup_terminal_job_scratch().await
    }
    async fn transcribe_snapshot(
        &self,
        id: &str,
        scope: Option<&str>,
        snapshot: &Snapshot,
        cancel: &CancellationToken,
    ) -> Result<Transcript> {
        let clip = snapshot
            .project
            .document
            .clips
            .iter()
            .find(|clip| Some(&clip.id) == snapshot.request.clip_id.as_ref())
            .ok_or_else(|| Error::invalid("Transcription clip no longer exists in snapshot"))?;
        let stored = &snapshot.assets[&clip.asset_id];
        let source = self.confined(&stored.source).await?;
        let dir = self.0.root.join("jobs").join(id);
        tokio::fs::create_dir_all(&dir).await?;
        let wav = dir.join("speech.wav");
        let start = clip.source_start.rat()?;
        let end = clip.source_end(snapshot.project.document.canvas.fps.rat()?)?;
        self.reserve_space(((end.f() - start.f()) * 32000.0) as u64)?;
        let stream = stored
            .asset
            .audio_stream_index
            .ok_or_else(|| Error::invalid("No audio track"))?;
        let delta = stored
            .audio_start_offset
            .rat()?
            .sub(stored.start_offset.rat()?)?
            .f();
        let filter=format!("asetpts=PTS-STARTPTS,adelay={}:all=1,atrim=start={}:end={},asetpts=PTS-STARTPTS,apad,atrim=duration={}",delta.max(0.0)*1000.0,(start.f()-delta.min(0.0)).max(0.0),(end.f()-delta.min(0.0)).max(0.0),end.f()-start.f());
        let mut args = ffargs();
        args.extend([
            "-protocol_whitelist".into(),
            "file,pipe".into(),
            "-i".into(),
            source.to_string_lossy().into_owned(),
            "-map".into(),
            format!("0:{stream}"),
            "-vn".into(),
            "-af".into(),
            filter,
            "-ac".into(),
            "1".into(),
            "-ar".into(),
            "16000".into(),
            "-c:a".into(),
            "pcm_s16le".into(),
            wav.to_string_lossy().into_owned(),
        ]);
        command("ffmpeg", &args, None, cancel, Duration::from_secs(7200)).await?;
        self.job_phase(id, scope, "transcribing", 0.1).await?;
        let raw = self
            .0
            .captions
            .transcribe(&wav, snapshot.request.language.as_deref(), cancel.clone())
            .await
            .map_err(Error::unavailable)?;
        let mut segments = vec![];
        for segment in raw.segments {
            if !segment.start.is_finite()
                || !segment.end.is_finite()
                || segment.start < 0.0
                || segment.end <= segment.start
                || segment.end > end.f() - start.f() + 0.1
            {
                return Err(Error::invalid("Recognizer returned invalid segment times"));
            }
            let mut words = vec![];
            for word in segment.words {
                if !word.start.is_finite()
                    || !word.end.is_finite()
                    || word.start < 0.0
                    || word.end < word.start
                    || word.end > end.f() - start.f() + 0.1
                    || !word.probability.is_finite()
                    || !(0.0..=1.0).contains(&word.probability)
                {
                    return Err(Error::invalid("Recognizer returned invalid word timing"));
                }
                words.push(TranscriptWord {
                    start: start.add(Rat::seconds(word.start)?)?.wire(),
                    end: start
                        .add(Rat::seconds(word.end.min(end.f() - start.f()))?)?
                        .wire(),
                    text: word.text,
                    probability: word.probability,
                });
            }
            segments.push(TranscriptSegment {
                start: start.add(Rat::seconds(segment.start)?)?.wire(),
                end: start
                    .add(Rat::seconds(segment.end.min(end.f() - start.f()))?)?
                    .wire(),
                text: segment.text,
                words,
            });
        }
        tokio::fs::remove_file(wav).await?;
        Ok(Transcript {
            target: TranscriptTarget {
                asset_id: stored.asset.id.clone(),
                asset_sha256: stored.asset.sha256.clone(),
                clip_id: clip.id.clone(),
                project_revision: snapshot.project.revision,
                source_start: start.wire(),
                source_end: end.wire(),
            },
            language: raw.language,
            model: raw.model,
            segments,
        })
    }
}

#[cfg(test)]
mod restart_tests {
    use super::*;
    #[tokio::test]
    async fn restart_cleans_failed_export_and_transcription_scratch_preserving_outputs_and_queue() {
        let dir = tempfile::tempdir().unwrap();
        let pool = sqlx::sqlite::SqlitePoolOptions::new()
            .max_connections(1)
            .connect("sqlite::memory:")
            .await
            .unwrap();
        let root = dir.path().join("editor");
        let service = EditorService::new(
            pool,
            root.clone(),
            dir.path().join("runs"),
            super::super::captions::CaptionService::new(dir.path().to_owned(), root.clone()),
        );
        service.initialize().await.unwrap();
        let document:Document=serde_json::from_value(serde_json::json!({"schema_version":1,"canvas":{"width":1280,"height":720,"fps":{"n":"24","d":"1"}},"clips":[],"caption_style":{"size":42,"color":"#ffffff","outline":true,"background":false,"position":"bottom"}})).unwrap();
        let project = service
            .create_project("Restart fixture".into(), None, document)
            .await
            .unwrap();
        let permit = service.0.heavy.acquire().await.unwrap();
        for (id, kind, status, files) in [
            (
                "interrupted-export",
                "export",
                "running",
                vec!["clip-0.mp4", "clip-0.filter", "output.mp4", "concat.txt"],
            ),
            (
                "interrupted-preview",
                "preview",
                "running",
                vec!["clip-0.mp4", "captions.ass"],
            ),
            (
                "interrupted-transcript",
                "transcribe",
                "cancelling",
                vec!["speech.wav"],
            ),
            ("old-failed", "export", "failed", vec!["clip-0.mp4"]),
            (
                "old-cancelled",
                "transcribe",
                "cancelled",
                vec!["speech.wav"],
            ),
            (
                "published",
                "export",
                "completed",
                vec!["output.mp4", "captions.srt"],
            ),
            ("queued", "export", "queued", vec!["clip-0.filter"]),
        ] {
            let job = Job {
                id: id.into(),
                project_id: Some(project.id.clone()),
                revision: Some(1),
                kind: kind.into(),
                status: status.into(),
                phase: status.into(),
                progress: 0.1,
                error: None,
                outputs: vec![],
                transcript: None,
            };
            let request = JobRequest {
                revision: 1,
                kind: kind.into(),
                idempotency_key: id.into(),
                clip_id: None,
                language: None,
                burn_captions: None,
                preview_start_frame: None,
                preview_frame_count: None,
            };
            let work = Work::Project {
                snapshot: Snapshot {
                    project: project.clone(),
                    assets: Default::default(),
                    request,
                },
            };
            let mut tx = service.0.pool.begin().await.unwrap();
            service
                .insert_job(&mut tx, &job, None, Some(id), "fixture", &work)
                .await
                .unwrap();
            tx.commit().await.unwrap();
            let job_dir = root.join("jobs").join(id);
            tokio::fs::create_dir_all(&job_dir).await.unwrap();
            for file in files {
                tokio::fs::write(job_dir.join(file), format!("fixture {id}/{file}"))
                    .await
                    .unwrap();
            }
        }
        let orphan = root.join("jobs/orphan");
        tokio::fs::create_dir_all(&orphan).await.unwrap();
        tokio::fs::write(orphan.join("speech.wav"), b"unpublished orphan audio")
            .await
            .unwrap();
        service.reconcile_jobs().await.unwrap();
        for id in [
            "interrupted-export",
            "interrupted-preview",
            "interrupted-transcript",
            "old-failed",
            "old-cancelled",
            "orphan",
        ] {
            assert!(
                !root.join("jobs").join(id).exists(),
                "scratch leaked for{id}"
            );
        }
        for id in [
            "interrupted-export",
            "interrupted-preview",
            "interrupted-transcript",
        ] {
            let job = service.job(id, None).await.unwrap();
            assert_eq!(job.status, "failed");
            assert_eq!(job.phase, "interrupted");
        }
        assert_eq!(
            tokio::fs::read(root.join("jobs/published/output.mp4"))
                .await
                .unwrap(),
            b"fixture published/output.mp4"
        );
        assert!(root.join("jobs/published/captions.srt").exists());
        assert_eq!(
            service.job("published", None).await.unwrap().status,
            "completed"
        );
        assert!(root.join("jobs/queued/clip-0.filter").exists());
        assert_eq!(service.job("queued", None).await.unwrap().status, "queued");
        service.cancel_job("queued", None).await.unwrap();
        drop(permit);
        for _ in 0..100 {
            if service.job("queued", None).await.unwrap().status == "cancelled" {
                break;
            }
            tokio::time::sleep(Duration::from_millis(10)).await;
        }
        assert_eq!(
            service.job("queued", None).await.unwrap().status,
            "cancelled"
        );
        assert!(!root.join("jobs/queued").exists());
    }
    #[tokio::test]
    async fn concurrent_cleanup_is_idempotent_for_job_and_unpublished_asset_directories() {
        let directory = tempfile::tempdir().unwrap();
        let pool = sqlx::sqlite::SqlitePoolOptions::new()
            .max_connections(1)
            .connect("sqlite::memory:")
            .await
            .unwrap();
        let root = directory.path().join("editor");
        let captions =
            super::super::captions::CaptionService::new(directory.path().to_owned(), root.clone());
        let service =
            EditorService::new(pool, root.clone(), directory.path().join("runs"), captions);
        service.initialize().await.unwrap();
        for index in 0..32 {
            let id = format!("cleanup-{index}");
            for kind in ["jobs", "assets"] {
                let path = root.join(kind).join(&id);
                tokio::fs::create_dir_all(&path).await.unwrap();
                tokio::fs::write(path.join("partial"), b"unpublished scratch")
                    .await
                    .unwrap();
            }
            let (job_a, job_b, asset_a, asset_b) = tokio::join!(
                service.remove_job_scratch(&id),
                service.remove_job_scratch(&id),
                service.remove_asset_directory(&id),
                service.remove_asset_directory(&id)
            );
            for result in [job_a, job_b, asset_a, asset_b] {
                result.unwrap();
            }
            service.remove_job_scratch(&id).await.unwrap();
            service.remove_asset_directory(&id).await.unwrap();
            assert!(!root.join("jobs").join(&id).exists());
            assert!(!root.join("assets").join(&id).exists());
        }
    }
}
