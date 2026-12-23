use super::{types::*, EditorService, Error, Result};
use axum::{
    body::Body,
    http::{header, HeaderMap, StatusCode},
    response::Response,
};
use futures::StreamExt;
use sha2::{Digest, Sha256};
use sqlx::Row;
use tokio::io::{AsyncReadExt, AsyncWriteExt};
pub const CHUNK_BYTES: u64 = 4 * 1024 * 1024;
pub const MAX_SOURCE_BYTES: u64 = 2 * 1024 * 1024 * 1024;
impl EditorService {
    pub(crate) async fn expire_uploads(&self) -> Result<()> {
        let cutoff = (chrono::Utc::now() - chrono::Duration::hours(24)).to_rfc3339();
        let ids:Vec<String>=sqlx::query_scalar("SELECT id FROM ext_nexus_video_ltx23__editor_uploads WHERE status IN ('accepting','failed') AND created_at<?").bind(cutoff).fetch_all(&self.0.pool).await?;
        for id in ids {
            self.abort_upload(&id, None, true).await?;
        }
        Ok(())
    }
    pub(crate) async fn create_upload(
        &self,
        name: String,
        length: u64,
        scope: Option<String>,
    ) -> Result<Upload> {
        if length == 0 || length > MAX_SOURCE_BYTES {
            return Err(Error::limit("Source size must be 1 byte to 2 GiB"));
        }
        if name.is_empty() || name.len() > 255 || name.chars().any(char::is_control) {
            return Err(Error::bad("Invalid media name"));
        }
        let _io = self.0.upload_io.lock().await;
        let _guard = self.0.admission.lock().await;
        self.expire_uploads().await?;
        let row=sqlx::query("SELECT COUNT(*) AS count,COALESCE(SUM(byte_length),0) AS bytes FROM ext_nexus_video_ltx23__editor_uploads WHERE status IN ('accepting','finalizing','failed')").fetch_one(&self.0.pool).await?;
        if row.get::<i64, _>("count") >= 4
            || row.get::<i64, _>("bytes") as u64 + length > 8 * 1024 * 1024 * 1024
        {
            return Err(Error::limit(
                "Upload staging limit reached; finish or abort an earlier upload",
            ));
        }
        self.reserve_space(length.saturating_mul(3))?;
        let id = Self::id();
        tokio::fs::create_dir_all(self.0.root.join("uploads").join(&id)).await?;
        sqlx::query("INSERT INTO ext_nexus_video_ltx23__editor_uploads(id,scope,name,byte_length,status,created_at) VALUES(?,?,?,?,'accepting',?)").bind(&id).bind(scope).bind(name).bind(length as i64).bind(Self::now()).execute(&self.0.pool).await?;
        Ok(Upload {
            id,
            chunk_bytes: CHUNK_BYTES,
            byte_length: length,
            status: "accepting".into(),
            received: vec![],
        })
    }
    pub(crate) async fn upload(&self, id: &str, scope: Option<&str>) -> Result<Upload> {
        check_id(id)?;
        let row=sqlx::query("SELECT byte_length,status,received FROM ext_nexus_video_ltx23__editor_uploads WHERE id=? AND scope IS ?").bind(id).bind(scope).fetch_optional(&self.0.pool).await?.ok_or_else(Error::missing)?;
        Ok(Upload {
            id: id.into(),
            chunk_bytes: CHUNK_BYTES,
            byte_length: row.get::<i64, _>("byte_length") as u64,
            status: row.get("status"),
            received: serde_json::from_str(row.get::<String, _>("received").as_str())?,
        })
    }
    pub(crate) async fn upload_chunk(
        &self,
        id: &str,
        index: u32,
        scope: Option<&str>,
        headers: &HeaderMap,
        body: Body,
    ) -> Result<Upload> {
        let _io = self.0.upload_io.lock().await;
        let mut upload = self.upload(id, scope).await?;
        if upload.status != "accepting" {
            return Err(Error::conflict("Upload no longer accepts chunks"));
        }
        let offset = u64::from(index)
            .checked_mul(CHUNK_BYTES)
            .ok_or_else(|| Error::bad("Chunk index overflow"))?;
        if offset >= upload.byte_length {
            return Err(Error::bad("Chunk index exceeds declared source length"));
        }
        let expected = CHUNK_BYTES.min(upload.byte_length - offset);
        let directory = self.0.root.join("uploads").join(id);
        let temp = directory.join(format!("{index}.{}.part", Self::id()));
        let destination = directory.join(format!("{index}.chunk"));
        let outcome=async {
            let mut file=tokio::fs::OpenOptions::new().create_new(true).write(true).open(&temp).await?;let mut stream=body.into_data_stream();let mut bytes=0_u64;let mut hash=Sha256::new();
            let deadline=tokio::time::Instant::now()+std::time::Duration::from_secs(60);
            while let Some(data)=tokio::time::timeout_at(deadline,stream.next()).await.map_err(|_|Error::bad("Chunk timed out; retry this chunk"))? {let data=data.map_err(|_|Error::bad("Chunk body interrupted"))?;bytes=bytes.checked_add(data.len() as u64).ok_or_else(||Error::limit("Chunk too large"))?;if bytes>expected{return Err(Error::limit("Chunk exceeds expected length"));}hash.update(&data);file.write_all(&data).await?;}
            if bytes!=expected{return Err(Error::bad("Chunk length does not match declared source length"));}
            let digest=format!("{:x}",hash.finalize());if let Some(value)=headers.get("x-chunk-sha256"){let supplied=value.to_str().map_err(|_|Error::bad("Invalid chunk hash"))?;if !supplied.eq_ignore_ascii_case(&digest){return Err(Error::bad("Chunk SHA256 does not match"));}}
            file.sync_all().await?;drop(file);
            if tokio::fs::try_exists(&destination).await? {if hash_file(&destination).await?!=digest{return Err(Error::conflict("Chunk already contains different bytes"));}}else{tokio::fs::rename(&temp,&destination).await?;}
            if !upload.received.contains(&index){upload.received.push(index);upload.received.sort_unstable();sqlx::query("UPDATE ext_nexus_video_ltx23__editor_uploads SET received=? WHERE id=? AND status='accepting'").bind(serde_json::to_string(&upload.received)?).bind(id).execute(&self.0.pool).await?;}
            Ok(upload)
        }.await;
        if let Err(error) = tokio::fs::remove_file(&temp).await {
            if error.kind() != std::io::ErrorKind::NotFound {
                tracing::warn!(%error,"editor partial chunk cleanup failed");
            }
        }
        outcome
    }
    pub(crate) async fn complete_upload(
        &self,
        id: &str,
        scope: Option<&str>,
    ) -> Result<UploadComplete> {
        let _io = self.0.upload_io.lock().await;
        let _guard = self.0.admission.lock().await;
        let upload = self.upload(id, scope).await?;
        let existing: Option<String> = sqlx::query_scalar(
            "SELECT completion FROM ext_nexus_video_ltx23__editor_uploads WHERE id=?",
        )
        .bind(id)
        .fetch_one(&self.0.pool)
        .await?;
        if let Some(value) = existing.as_ref().filter(|_| upload.status != "failed") {
            return Ok(serde_json::from_str(&value)?);
        }
        if upload.status != "accepting" && upload.status != "failed" {
            return Err(Error::conflict("Upload cannot be finalized"));
        }
        let count = upload.byte_length.div_ceil(CHUNK_BYTES);
        if upload.received.len() as u64 != count
            || upload
                .received
                .iter()
                .enumerate()
                .any(|(i, x)| i as u32 != *x)
        {
            return Err(Error::conflict("Upload is missing chunks"));
        }
        self.ensure_queue().await?;
        self.reserve_space(upload.byte_length.saturating_mul(3))?;
        let name: String =
            sqlx::query_scalar("SELECT name FROM ext_nexus_video_ltx23__editor_uploads WHERE id=?")
                .bind(id)
                .fetch_one(&self.0.pool)
                .await?;
        let asset_id = Self::id();
        let source = format!("assets/{asset_id}/source");
        tokio::fs::create_dir_all(self.0.root.join("assets").join(&asset_id)).await?;
        let asset = self.processing_asset(&asset_id, name, scope.map(str::to_owned), None, source);
        let job = self.make_ingest_job(scope.map(str::to_owned), Some(id.into()), asset_id.clone());
        let complete = UploadComplete {
            id: id.into(),
            job_id: job.0.id.clone(),
            asset_id: Some(asset_id.clone()),
        };
        let persisted:Result<()>=async {
        let mut tx = self.0.pool.begin().await?;
        sqlx::query("INSERT INTO ext_nexus_video_ltx23__editor_assets(id,scope,payload,created_at) VALUES(?,?,?,?)").bind(&asset.asset.id).bind(scope).bind(serde_json::to_string(&asset)?).bind(Self::now()).execute(&mut *tx).await?;
        self.insert_job(&mut tx, &job.0, scope, None, "", &job.1)
            .await?;
        let changed=sqlx::query("UPDATE ext_nexus_video_ltx23__editor_uploads SET status='finalizing',completion=? WHERE id=? AND status=? AND completion IS ?").bind(serde_json::to_string(&complete)?).bind(id).bind(&upload.status).bind(&existing).execute(&mut *tx).await?.rows_affected();
        if changed != 1 {
            return Err(Error::conflict("Upload finalization already claimed"));
        }
        tx.commit().await?;
        Ok(())
        }.await;
        if let Err(error) = persisted {
            self.remove_asset_directory(&asset_id).await?;
            return Err(error);
        }
        self.spawn_job(job.0.id, scope.map(str::to_owned), job.1)
            .await;
        Ok(complete)
    }
    pub(crate) async fn abort_upload(
        &self,
        id: &str,
        scope: Option<&str>,
        expired: bool,
    ) -> Result<()> {
        check_id(id)?;
        let query = if expired {
            "UPDATE ext_nexus_video_ltx23__editor_uploads SET status='aborted' WHERE id=? AND status IN ('accepting','failed')"
        } else {
            "UPDATE ext_nexus_video_ltx23__editor_uploads SET status='aborted' WHERE id=? AND status IN ('accepting','failed') AND scope IS ?"
        };
        let mut q = sqlx::query(query).bind(id);
        if !expired {
            q = q.bind(scope);
        }
        if q.execute(&self.0.pool).await?.rows_affected() != 1 {
            if expired {
                return Ok(());
            }
            let _ = self.upload(id, scope).await?;
            return Err(Error::conflict(
                "Only accepting or failed uploads can be aborted",
            ));
        }
        let path = self.0.root.join("uploads").join(id);
        if let Err(error) = tokio::fs::remove_dir_all(path).await {
            if error.kind() != std::io::ErrorKind::NotFound {
                return Err(error.into());
            }
        }
        Ok(())
    }
}
pub(crate) async fn hash_file(path: &std::path::Path) -> Result<String> {
    let mut file = tokio::fs::File::open(path).await?;
    let mut buffer = vec![0; 128 * 1024];
    let mut hash = Sha256::new();
    loop {
        let bytes = file.read(&mut buffer).await?;
        if bytes == 0 {
            break;
        }
        hash.update(&buffer[..bytes]);
    }
    Ok(format!("{:x}", hash.finalize()))
}
pub(crate) async fn stream_file(
    path: &std::path::Path,
    mime: &str,
    name: &str,
    headers: &HeaderMap,
) -> Result<Response> {
    use tokio::io::AsyncSeekExt;
    let mut file = tokio::fs::File::open(path).await?;
    let len = file.metadata().await?.len();
    let range = if let Some(value) = headers.get(header::RANGE) {
        match value.to_str().ok().and_then(|v| parse_range(v, len)) {
            Some(r) => Some(r),
            None => {
                return Ok(Response::builder()
                    .status(StatusCode::RANGE_NOT_SATISFIABLE)
                    .header(header::CONTENT_RANGE, format!("bytes */{len}"))
                    .header(header::ACCEPT_RANGES, "bytes")
                    .body(Body::empty())
                    .unwrap());
            }
        }
    } else {
        None
    };
    let (start, end) = range.unwrap_or((0, len.saturating_sub(1)));
    let count = if len == 0 { 0 } else { end - start + 1 };
    file.seek(std::io::SeekFrom::Start(start)).await?;
    let reader = file.take(count);
    let mut response = Response::builder()
        .status(if range.is_some() {
            StatusCode::PARTIAL_CONTENT
        } else {
            StatusCode::OK
        })
        .header(header::CONTENT_TYPE, mime)
        .header(header::CONTENT_LENGTH, count)
        .header(header::ACCEPT_RANGES, "bytes")
        .header(
            header::CACHE_CONTROL,
            "private, max-age=31536000, immutable",
        );
    if range.is_some() {
        response = response.header(header::CONTENT_RANGE, format!("bytes {start}-{end}/{len}"));
    }
    if !name.is_empty() {
        response = response.header(
            header::CONTENT_DISPOSITION,
            format!("attachment; filename=\"{name}\""),
        );
    }
    Ok(response
        .body(Body::from_stream(tokio_util::io::ReaderStream::new(reader)))
        .unwrap())
}
fn parse_range(value: &str, len: u64) -> Option<(u64, u64)> {
    if len == 0 {
        return None;
    }
    let body = value.strip_prefix("bytes=")?;
    if body.contains(',') {
        return None;
    }
    let (a, b) = body.split_once('-')?;
    if a.is_empty() {
        let count = b.parse::<u64>().ok()?;
        if count == 0 {
            return None;
        }
        return Some((len.saturating_sub(count), len - 1));
    }
    let start = a.parse::<u64>().ok()?;
    if start >= len {
        return None;
    }
    let end = if b.is_empty() {
        len - 1
    } else {
        b.parse::<u64>().ok()?.min(len - 1)
    };
    if end < start {
        return None;
    }
    Some((start, end))
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn ranges_are_bounded() {
        assert_eq!(parse_range("bytes=3-", 10), Some((3, 9)));
        assert_eq!(parse_range("bytes=-4", 10), Some((6, 9)));
        assert_eq!(parse_range("bytes=10-", 10), None);
        assert_eq!(parse_range("bytes=0-1,3-4", 10), None);
    }
}

#[cfg(test)]
mod lifecycle_tests {
    use super::*;
    async fn service() -> (EditorService, tempfile::TempDir) {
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
            super::super::captions::CaptionService::new(dir.path().to_owned(), root),
        );
        service.initialize().await.unwrap();
        (service, dir)
    }
    #[tokio::test]
    async fn failed_upload_retry_is_single_owner_and_cancel_cleans_unpublished_media() {
        let (service, _dir) = service().await;
        let upload = service
            .create_upload("retry.mp4".into(), 3, None)
            .await
            .unwrap();
        service
            .upload_chunk(&upload.id, 0, None, &HeaderMap::new(), Body::from("abc"))
            .await
            .unwrap();
        let previous = UploadComplete {
            id: upload.id.clone(),
            job_id: "previous".into(),
            asset_id: Some("previous-asset".into()),
        };
        sqlx::query("UPDATE ext_nexus_video_ltx23__editor_uploads SET status='failed',completion=? WHERE id=?").bind(serde_json::to_string(&previous).unwrap()).bind(&upload.id).execute(&service.0.pool).await.unwrap();
        let permit = service.0.heavy.acquire().await.unwrap();
        let retry = service.complete_upload(&upload.id, None).await.unwrap();
        assert_ne!(retry.job_id, previous.job_id);
        let repeated = service.complete_upload(&upload.id, None).await.unwrap();
        assert_eq!(retry.job_id, repeated.job_id);
        assert_eq!(retry.asset_id, repeated.asset_id);
        let asset_id = retry.asset_id.as_ref().unwrap();
        let asset_dir = service.0.root.join("assets").join(asset_id);
        for name in ["source.part", "source", "proxy.mp4"] {
            tokio::fs::write(asset_dir.join(name), b"unpublished bytes")
                .await
                .unwrap();
        }
        service.cancel_job(&retry.job_id, None).await.unwrap();
        drop(permit);
        for _ in 0..100 {
            if service.job(&retry.job_id, None).await.unwrap().status == "cancelled" {
                break;
            }
            tokio::time::sleep(std::time::Duration::from_millis(10)).await;
        }
        assert_eq!(
            service.job(&retry.job_id, None).await.unwrap().status,
            "cancelled"
        );
        assert!(!asset_dir.exists());
        assert_eq!(
            service.upload(&upload.id, None).await.unwrap().status,
            "failed"
        );
        assert_eq!(
            tokio::fs::read(
                service
                    .0
                    .root
                    .join("uploads")
                    .join(&upload.id)
                    .join("0.chunk")
            )
            .await
            .unwrap(),
            b"abc"
        );
        let published = service.processing_asset(
            "published",
            "published.mp4".into(),
            None,
            None,
            "assets/published/source".into(),
        );
        let mut published = published;
        published.asset.status = "ready".into();
        service.put_asset(&published).await.unwrap();
        let published_dir = service.0.root.join("assets/published");
        tokio::fs::create_dir_all(&published_dir).await.unwrap();
        tokio::fs::write(published_dir.join("source"), b"keep")
            .await
            .unwrap();
        service
            .cleanup_unpublished_asset("published", None)
            .await
            .unwrap();
        assert_eq!(
            tokio::fs::read(published_dir.join("source")).await.unwrap(),
            b"keep"
        );
    }
    #[tokio::test]
    async fn restart_removes_interrupted_and_orphan_media_but_keeps_published_sources() {
        let (service, _dir) = service().await;
        let upload = service
            .create_upload("interrupted.mp4".into(), 3, None)
            .await
            .unwrap();
        service
            .upload_chunk(&upload.id, 0, None, &HeaderMap::new(), Body::from("abc"))
            .await
            .unwrap();
        let asset = service.processing_asset(
            "interrupted",
            "x.mp4".into(),
            None,
            None,
            "assets/interrupted/source".into(),
        );
        service.put_asset(&asset).await.unwrap();
        let dir = service.0.root.join("assets/interrupted");
        tokio::fs::create_dir_all(&dir).await.unwrap();
        for name in ["source.part", "source", "proxy.mp4"] {
            tokio::fs::write(dir.join(name), b"discard").await.unwrap();
        }
        let (mut job, work) =
            service.make_ingest_job(None, Some(upload.id.clone()), "interrupted".into());
        job.status = "running".into();
        let mut tx = service.0.pool.begin().await.unwrap();
        service
            .insert_job(&mut tx, &job, None, None, "", &work)
            .await
            .unwrap();
        tx.commit().await.unwrap();
        sqlx::query(
            "UPDATE ext_nexus_video_ltx23__editor_uploads SET status='finalizing' WHERE id=?",
        )
        .bind(&upload.id)
        .execute(&service.0.pool)
        .await
        .unwrap();
        let mut published = service.processing_asset(
            "published",
            "p.mp4".into(),
            None,
            None,
            "assets/published/source".into(),
        );
        published.asset.status = "ready".into();
        service.put_asset(&published).await.unwrap();
        tokio::fs::create_dir_all(service.0.root.join("assets/published"))
            .await
            .unwrap();
        tokio::fs::write(service.0.root.join("assets/published/source"), b"keep")
            .await
            .unwrap();
        tokio::fs::create_dir_all(service.0.root.join("assets/orphan"))
            .await
            .unwrap();
        tokio::fs::write(service.0.root.join("assets/orphan/source.part"), b"discard")
            .await
            .unwrap();
        service.reconcile_jobs().await.unwrap();
        service.reconcile_asset_storage().await.unwrap();
        assert!(!dir.exists());
        assert!(!service.0.root.join("assets/orphan").exists());
        assert!(service.0.root.join("assets/published/source").exists());
        assert!(service
            .0
            .root
            .join("uploads")
            .join(upload.id)
            .join("0.chunk")
            .exists());
        let job = service.job(&job.id, None).await.unwrap();
        assert_eq!(job.status, "failed");
        assert_eq!(job.phase, "interrupted");
    }
}
