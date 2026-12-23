use super::{types::*, EditorService, Error, Result};
use sqlx::Row;
use std::collections::BTreeMap;
impl EditorService {
    pub(crate) async fn remove_asset_directory(&self, id: &str) -> Result<()> {
        let _cleanup = self.0.cleanup.lock().await;
        check_id(id)?;
        let root = tokio::fs::canonicalize(self.0.root.join("assets")).await?;
        let candidate = root.join(id);
        let resolved = match tokio::fs::canonicalize(&candidate).await {
            Ok(path) => path,
            Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(()),
            Err(error) => return Err(error.into()),
        };
        if resolved != candidate || !resolved.starts_with(&root) {
            return Err(Error::internal(
                "Unpublished asset cleanup escaped managed storage",
            ));
        }
        match tokio::fs::remove_dir_all(resolved).await {
            Ok(()) => {}
            Err(error) if error.kind() == std::io::ErrorKind::NotFound => {}
            Err(error) => return Err(error.into()),
        }
        Ok(())
    }
    pub(crate) async fn cleanup_unpublished_asset(
        &self,
        id: &str,
        scope: Option<&str>,
    ) -> Result<()> {
        let asset = self.asset(id, scope).await?;
        if asset.asset.status == "ready" {
            return Ok(());
        }
        let projects: Vec<String> =
            sqlx::query_scalar("SELECT payload FROM ext_nexus_video_ltx23__editor_projects")
                .fetch_all(&self.0.pool)
                .await?;
        for payload in projects {
            let project: Project = serde_json::from_str(&payload)?;
            if project
                .document
                .clips
                .iter()
                .any(|clip| clip.asset_id == id)
                || project
                    .document
                    .audio_clips
                    .iter()
                    .any(|clip| clip.asset_id == id)
            {
                return Ok(());
            }
        }
        self.remove_asset_directory(id).await
    }
    pub(crate) async fn reconcile_asset_storage(&self) -> Result<()> {
        let pending:Vec<String>=sqlx::query_scalar("SELECT snapshot FROM ext_nexus_video_ltx23__editor_jobs WHERE status IN ('queued','running','cancelling')").fetch_all(&self.0.pool).await?;
        let mut active = std::collections::HashSet::new();
        for payload in pending {
            if let super::jobs::Work::Ingest { asset_id, .. } = serde_json::from_str(&payload)? {
                active.insert(asset_id);
            }
        }
        let rows: Vec<String> =
            sqlx::query_scalar("SELECT payload FROM ext_nexus_video_ltx23__editor_assets")
                .fetch_all(&self.0.pool)
                .await?;
        let mut known = std::collections::HashSet::new();
        for payload in rows {
            let mut asset: StoredAsset = serde_json::from_str(&payload)?;
            known.insert(asset.asset.id.clone());
            if asset.asset.status == "processing" && !active.contains(&asset.asset.id) {
                asset.asset.status = "failed".into();
                asset.asset.error = Some("Ingestion was interrupted before publication".into());
                self.put_asset(&asset).await?;
            }
            if asset.asset.status == "failed" {
                self.cleanup_unpublished_asset(
                    &asset.asset.id,
                    asset.asset.deployment_id.as_deref(),
                )
                .await?;
            }
        }
        let mut entries = tokio::fs::read_dir(self.0.root.join("assets")).await?;
        while let Some(entry) = entries.next_entry().await? {
            let name = entry.file_name().to_string_lossy().into_owned();
            if !known.contains(&name)
                && check_id(&name).is_ok()
                && entry.file_type().await?.is_dir()
            {
                self.remove_asset_directory(&name).await?;
            }
        }
        Ok(())
    }
    pub(crate) async fn project(&self, id: &str, scope: Option<&str>) -> Result<Project> {
        check_id(id)?;
        let payload: Option<String> = sqlx::query_scalar(
            "SELECT payload FROM ext_nexus_video_ltx23__editor_projects WHERE id=? AND scope IS ?",
        )
        .bind(id)
        .bind(scope)
        .fetch_optional(&self.0.pool)
        .await?;
        Ok(serde_json::from_str(&payload.ok_or_else(Error::missing)?)?)
    }
    pub(crate) async fn projects(&self, scope: Option<&str>) -> Result<Vec<Project>> {
        let rows:Vec<String>=sqlx::query_scalar("SELECT payload FROM ext_nexus_video_ltx23__editor_projects WHERE scope IS ? ORDER BY updated_at DESC LIMIT 200").bind(scope).fetch_all(&self.0.pool).await?;
        rows.into_iter()
            .map(|s| serde_json::from_str(&s).map_err(Error::from))
            .collect()
    }
    pub(crate) async fn validate_assets(
        &self,
        document: &Document,
        scope: Option<&str>,
    ) -> Result<BTreeMap<String, StoredAsset>> {
        document.validate()?;
        let fps = document.canvas.fps.rat()?;
        let mut assets = BTreeMap::new();
        for clip in &document.clips {
            if !assets.contains_key(&clip.asset_id) {
                assets.insert(
                    clip.asset_id.clone(),
                    self.asset(&clip.asset_id, scope).await?,
                );
            }
            let asset = &assets[&clip.asset_id];
            if !matches!(asset.asset.kind, AssetKind::Video) {
                return Err(Error::invalid("Video clips require a video asset"));
            }
            if asset.asset.status != "ready" {
                return Err(Error::invalid("Referenced asset is not ready"));
            }
            if clip.source_end(fps)?.cmp(asset.asset.duration.rat()?)?
                == std::cmp::Ordering::Greater
            {
                return Err(Error::invalid("Clip extends past source duration"));
            }
            for keys in clip.curves.values() {
                for key in keys {
                    if key.time.rat()?.cmp(asset.asset.duration.rat()?)?
                        == std::cmp::Ordering::Greater
                    {
                        return Err(Error::invalid("Key exceeds source duration"));
                    }
                }
            }
            for cue in &clip.captions {
                if cue.end.rat()?.cmp(asset.asset.duration.rat()?)? == std::cmp::Ordering::Greater {
                    return Err(Error::invalid("Caption exceeds source duration"));
                }
            }
        }
        for clip in &document.audio_clips {
            if !assets.contains_key(&clip.asset_id) {
                assets.insert(
                    clip.asset_id.clone(),
                    self.asset(&clip.asset_id, scope).await?,
                );
            }
            let asset = &assets[&clip.asset_id];
            if asset.asset.status != "ready"
                || !asset.asset.has_audio
                || asset.asset.audio_stream_index.is_none()
            {
                return Err(Error::invalid(
                    "Sound clips require a ready asset with audio",
                ));
            }
            if clip.source_end(fps)?.cmp(asset.asset.duration.rat()?)?
                == std::cmp::Ordering::Greater
            {
                return Err(Error::invalid("Sound extends past source duration"));
            }
        }
        Ok(assets)
    }
    #[cfg(test)]
    pub(crate) async fn create_project(
        &self,
        title: String,
        scope: Option<String>,
        document: Document,
    ) -> Result<Project> {
        self.create_project_once(None, title, scope, document).await
    }

    /// `key` becomes the project id, so a create repeated after a lost reply finds the first one.
    pub(crate) async fn create_project_once(
        &self,
        key: Option<String>,
        title: String,
        scope: Option<String>,
        document: Document,
    ) -> Result<Project> {
        let id = key.unwrap_or_else(Self::id);
        check_id(&id)?;
        validate_title(&title)?;
        self.validate_assets(&document, scope.as_deref()).await?;
        let now = Self::now();
        let project = Project {
            id,
            title,
            deployment_id: scope.clone(),
            revision: 1,
            document,
            created_at: now.clone(),
            updated_at: now,
        };
        let inserted = sqlx::query(
            "INSERT INTO ext_nexus_video_ltx23__editor_projects(id,scope,revision,payload,updated_at) \
             VALUES(?,?,?,?,?) ON CONFLICT(id) DO NOTHING",
        )
        .bind(&project.id)
        .bind(&scope)
        .bind(project.revision)
        .bind(serde_json::to_string(&project)?)
        .bind(&project.updated_at)
        .execute(&self.0.pool)
        .await?;
        if inserted.rows_affected() == 0 {
            return self.project(&project.id, scope.as_deref()).await;
        }
        Ok(project)
    }
    pub(crate) async fn save_project(
        &self,
        id: &str,
        scope: Option<&str>,
        expected: i64,
        title: String,
        document: Document,
    ) -> Result<Project> {
        validate_title(&title)?;
        self.validate_assets(&document, scope).await?;
        let mut p = self.project(id, scope).await?;
        if p.revision != expected {
            return Err(Error::conflict(
                "Project changed; preserve your draft and reload or save a copy",
            ));
        }
        p.revision = p
            .revision
            .checked_add(1)
            .ok_or_else(|| Error::invalid("revision overflow"))?;
        p.title = title;
        p.document = document;
        p.updated_at = Self::now();
        let affected=sqlx::query("UPDATE ext_nexus_video_ltx23__editor_projects SET revision=?,payload=?,updated_at=? WHERE id=? AND scope IS ? AND revision=?").bind(p.revision).bind(serde_json::to_string(&p)?).bind(&p.updated_at).bind(id).bind(scope).bind(expected).execute(&self.0.pool).await?.rows_affected();
        if affected != 1 {
            return Err(Error::conflict("Project revision changed"));
        }
        Ok(p)
    }
    pub(crate) async fn asset(&self, id: &str, scope: Option<&str>) -> Result<StoredAsset> {
        check_id(id)?;
        let payload: Option<String> = sqlx::query_scalar(
            "SELECT payload FROM ext_nexus_video_ltx23__editor_assets WHERE id=? AND scope IS ?",
        )
        .bind(id)
        .bind(scope)
        .fetch_optional(&self.0.pool)
        .await?;
        Ok(serde_json::from_str(&payload.ok_or_else(Error::missing)?)?)
    }
    pub(crate) async fn assets(&self, scope: Option<&str>) -> Result<Vec<Asset>> {
        let rows:Vec<String>=sqlx::query_scalar("SELECT payload FROM ext_nexus_video_ltx23__editor_assets WHERE scope IS ? ORDER BY created_at DESC LIMIT 500").bind(scope).fetch_all(&self.0.pool).await?;
        rows.into_iter()
            .map(|s| Ok(serde_json::from_str::<StoredAsset>(&s)?.asset))
            .collect()
    }
    pub(crate) async fn put_asset(&self, asset: &StoredAsset) -> Result<()> {
        sqlx::query("INSERT INTO ext_nexus_video_ltx23__editor_assets(id,scope,payload,created_at) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload").bind(&asset.asset.id).bind(&asset.asset.deployment_id).bind(serde_json::to_string(asset)?).bind(Self::now()).execute(&self.0.pool).await?;
        Ok(())
    }
    pub(crate) async fn import_render(&self, run_id: &str, scope: Option<String>) -> Result<Asset> {
        check_id(run_id)?;
        let _guard = self.0.admission.lock().await;
        let row=sqlx::query("SELECT status,deployment_id,final_artifact_id FROM ext_nexus_video_ltx23__runs WHERE id=? AND (deployment_id IS ? OR deployment_id IS NULL)").bind(run_id).bind(&scope).fetch_optional(&self.0.pool).await?.ok_or_else(Error::missing)?;
        if row.try_get::<String, _>("status")? != "completed"
            || row
                .try_get::<Option<String>, _>("final_artifact_id")?
                .as_deref()
                != Some(&format!("ltx23-run-{run_id}-final"))
        {
            return Err(Error::conflict(
                "Only completed final renders can be imported",
            ));
        }
        self.ensure_queue().await?;
        let runs = tokio::fs::canonicalize(&self.0.runs_dir).await?;
        let path = tokio::fs::canonicalize(runs.join(run_id).join("final.mp4")).await?;
        let run_dir = tokio::fs::canonicalize(runs.join(run_id)).await?;
        if run_dir != runs.join(run_id) || !path.starts_with(&run_dir) {
            return Err(Error::missing());
        }
        let bytes = tokio::fs::metadata(&path).await?.len();
        if bytes > super::uploads::MAX_SOURCE_BYTES {
            return Err(Error::limit("Source exceeds 2 GiB"));
        }
        self.reserve_space(bytes.saturating_mul(3))?;
        let asset_id = Self::id();
        let relative = format!("assets/{asset_id}/source");
        tokio::fs::create_dir_all(self.0.root.join(format!("assets/{asset_id}"))).await?;
        let mut stored = self.processing_asset(
            &asset_id,
            format!("Render {run_id}"),
            scope.clone(),
            Some(run_id.into()),
            relative,
        );
        let imported: Result<()> = async {
            tokio::fs::copy(path, self.0.root.join(&stored.source)).await?;
            self.put_asset(&stored).await?;
            self.enqueue_ingest(scope.clone(), None, asset_id.clone())
                .await?;
            Ok(())
        }
        .await;
        if let Err(error) = imported {
            stored.asset.status = "failed".into();
            stored.asset.error = Some(error.to_string());
            let exists: bool = sqlx::query_scalar(
                "SELECT EXISTS(SELECT 1 FROM ext_nexus_video_ltx23__editor_assets WHERE id=?)",
            )
            .bind(&asset_id)
            .fetch_one(&self.0.pool)
            .await?;
            if exists {
                self.put_asset(&stored).await?;
                self.cleanup_unpublished_asset(&asset_id, scope.as_deref())
                    .await?;
            } else {
                self.remove_asset_directory(&asset_id).await?;
            }
            return Err(error);
        }
        Ok(stored.asset)
    }
    pub(crate) fn processing_asset(
        &self,
        id: &str,
        name: String,
        scope: Option<String>,
        run: Option<String>,
        source: String,
    ) -> StoredAsset {
        StoredAsset {
            asset: Asset {
                id: id.into(),
                name,
                kind: AssetKind::Video,
                deployment_id: scope.clone(),
                sha256: String::new(),
                status: "processing".into(),
                duration: Rat::new(0, 1).unwrap().wire(),
                width: 0,
                height: 0,
                fps: Rat::new(24, 1).unwrap().wire(),
                has_audio: false,
                audio_stream_index: None,
                origin_run_id: run,
                error: None,
                media_url: Self::url(&format!("assets/{id}/media"), scope.as_deref()),
                narration: None,
            },
            source,
            proxy: None,
            video_stream_index: 0,
            start_offset: Rat::new(0, 1).unwrap().wire(),
            audio_start_offset: Rat::new(0, 1).unwrap().wire(),
            color_transfer: String::new(),
            rotation: 0,
        }
    }
}
fn validate_title(title: &str) -> Result<()> {
    if title.trim().is_empty() || title.len() > 200 || title.chars().any(char::is_control) {
        return Err(Error::invalid(
            "Title must contain 1 to 200 printable characters",
        ));
    }
    Ok(())
}

#[cfg(test)]
mod audio_retention_tests {
    use super::*;
    #[tokio::test]
    async fn failed_asset_cleanup_preserves_sound_references_without_video() {
        let dir = tempfile::tempdir().unwrap();
        let pool = sqlx::sqlite::SqlitePoolOptions::new()
            .max_connections(1)
            .connect("sqlite::memory:")
            .await
            .unwrap();
        let root = dir.path().join("editor");
        let captions =
            super::super::captions::CaptionService::new(dir.path().to_owned(), root.clone());
        let service = EditorService::new(pool, root.clone(), dir.path().join("runs"), captions);
        service.initialize().await.unwrap();
        let mut asset = service.processing_asset(
            "sound",
            "sound.wav".into(),
            None,
            None,
            "assets/sound/source".into(),
        );
        asset.asset.status = "ready".into();
        asset.asset.kind = AssetKind::Audio;
        asset.asset.has_audio = true;
        asset.asset.audio_stream_index = Some(0);
        asset.asset.duration = Rat::new(1, 1).unwrap().wire();
        service.put_asset(&asset).await.unwrap();
        tokio::fs::create_dir_all(root.join("assets/sound"))
            .await
            .unwrap();
        tokio::fs::write(root.join("assets/sound/source"), b"immutable source")
            .await
            .unwrap();
        let document: Document = serde_json::from_value(serde_json::json!({
            "schema_version":1,"canvas":{"width":160,"height":90,"fps":{"n":"24","d":"1"}},"clips":[],
            "audio_clips":[{"id":"sound-clip","asset_id":"sound","start_frame":0,"source_start":{"n":"0","d":"1"},"frame_count":24}],
            "caption_style":{"size":12,"color":"#ffffff","outline":true,"background":false,"position":"bottom"}
        })).unwrap();
        service
            .create_project("Retained sound".into(), None, document)
            .await
            .unwrap();
        asset.asset.status = "failed".into();
        service.put_asset(&asset).await.unwrap();
        service
            .cleanup_unpublished_asset("sound", None)
            .await
            .unwrap();
        assert_eq!(
            tokio::fs::read(root.join("assets/sound/source"))
                .await
                .unwrap(),
            b"immutable source"
        );
    }
}
