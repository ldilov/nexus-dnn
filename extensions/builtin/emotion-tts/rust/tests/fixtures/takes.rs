#![allow(dead_code)]

use std::path::Path;
use std::sync::Arc;

use async_trait::async_trait;
use axum::body::{to_bytes, Body};
use axum::http::{header, Method, Request, StatusCode};
use axum::Router;
use emotion_tts_extension::domain::{DeploymentId, RunId, UtteranceId};
use emotion_tts_extension::host_contract::{ArtifactPut, HostArtifactStore, HostContractError};
use emotion_tts_extension::queue::{RuntimeQueue, SharedQueue};
use emotion_tts_extension::router::build_router;
use emotion_tts_extension::storage::repo_traits::{DeploymentRow, RunRow, UtteranceRow};
use emotion_tts_extension::storage::Repos;
use emotion_tts_extension::MIGRATIONS;
use serde_json::{json, Value};
use sqlx::sqlite::SqlitePoolOptions;
use tempfile::TempDir;
use tower::ServiceExt;

/// Mirrors the host adapter: absolute refs are served in place, `blobs/` refs come from `store`.
pub struct DiskStore {
    pub dir: TempDir,
}

#[async_trait]
impl HostArtifactStore for DiskStore {
    async fn store(
        &self,
        bytes: Vec<u8>,
        display_name: &str,
        _mime_hint: Option<&str>,
    ) -> Result<ArtifactPut, HostContractError> {
        std::fs::write(self.dir.path().join(display_name), &bytes)
            .map_err(|e| HostContractError::Artifact(e.to_string()))?;
        Ok(ArtifactPut {
            artifact_ref: format!("blobs/{display_name}"),
            content_sha256: "0".repeat(64),
            size_bytes: bytes.len() as u64,
        })
    }

    async fn resolve_path(&self, artifact_ref: &str) -> Result<String, HostContractError> {
        if Path::new(artifact_ref).is_absolute() {
            return Ok(artifact_ref.to_string());
        }
        let name = artifact_ref
            .strip_prefix("blobs/")
            .ok_or_else(|| HostContractError::Artifact(format!("bad ref {artifact_ref}")))?;
        Ok(self.dir.path().join(name).to_string_lossy().into_owned())
    }
}

pub struct Harness {
    pub repos: Repos,
    pub store: Arc<DiskStore>,
    pub queue: SharedQueue,
    pub router: Router,
}

impl Harness {
    pub async fn new() -> Self {
        let pool = SqlitePoolOptions::new()
            .max_connections(1)
            .connect("sqlite::memory:")
            .await
            .expect("in-memory pool");
        for migration in MIGRATIONS {
            sqlx::raw_sql(migration.sql)
                .execute(&pool)
                .await
                .unwrap_or_else(|e| panic!("migration {} failed: {e}", migration.name));
        }
        let repos = Repos::from_pool(pool);
        let store = Arc::new(DiskStore {
            dir: tempfile::tempdir().expect("tempdir"),
        });
        let queue = Arc::new(RuntimeQueue::new());
        let router = build_router(
            repos.clone(),
            queue.clone(),
            "0.1.0",
            None,
            Some(store.clone() as Arc<dyn HostArtifactStore>),
        );
        Self {
            repos,
            store,
            queue,
            router,
        }
    }

    pub async fn deployment(&self) -> DeploymentId {
        let id = DeploymentId::new();
        let row: DeploymentRow = serde_json::from_value(json!({
            "deployment_id": id.as_str(), "host_extension_instance_ref": "host:test",
            "display_name": "Takes", "default_output_format": "wav",
            "default_speed_factor": 1.0, "default_generation_overrides_json": "{}",
            "created_at": 1, "updated_at": 1
        }))
        .unwrap();
        self.repos.deployments.insert(&row).await.unwrap();
        id
    }

    pub async fn run(&self, dep: &DeploymentId, output_format: &str) -> RunId {
        let id = RunId::new();
        let run: RunRow = serde_json::from_value(json!({
            "run_id": id.as_str(), "deployment_id": dep.as_str(), "kind": "batch",
            "status": "completed", "script_snapshot": "s", "parser_mode": "dialogue",
            "generation_settings_json": "{}", "output_format": output_format,
            "speed_factor": 1.0, "speed_mode": "preserve_pitch", "cache_policy": "use_cache",
            "seed_strategy": "fixed", "base_seed": 42, "extension_version": "0.1.0",
            "queued_at": 1
        }))
        .unwrap();
        self.repos.runs.insert(&run).await.unwrap();
        id
    }

    pub async fn audio(&self, name: &str) -> String {
        let bytes = name.as_bytes().to_vec();
        let put = self.store.store(bytes, name, None).await.unwrap();
        put.artifact_ref
    }

    pub async fn insert(&self, row: UtteranceRow) -> UtteranceId {
        let id = row.utterance_id.clone();
        self.repos.utterances.insert_many(&[row]).await.unwrap();
        id
    }

    pub async fn request(&self, method: Method, uri: &str, body: Option<Value>) -> Reply {
        let request = Request::builder()
            .method(method)
            .uri(uri)
            .header(header::CONTENT_TYPE, "application/json")
            .body(body.map_or_else(Body::empty, |v| Body::from(v.to_string())))
            .unwrap();
        let response = self.router.clone().oneshot(request).await.unwrap();
        let status = response.status();
        let bytes = to_bytes(response.into_body(), usize::MAX).await.unwrap();
        Reply {
            status,
            json: serde_json::from_slice(&bytes).unwrap_or(Value::Null),
            bytes: bytes.to_vec(),
        }
    }

    pub async fn get(&self, uri: &str) -> Reply {
        self.request(Method::GET, uri, None).await
    }

    pub async fn post(&self, uri: &str, body: Value) -> Reply {
        self.request(Method::POST, uri, Some(body)).await
    }
}

pub struct Reply {
    pub status: StatusCode,
    pub json: Value,
    pub bytes: Vec<u8>,
}

/// A completed utterance with a unique `global_index` inside its run.
pub fn utterance(run: &RunId, global_index: i64, audio_ref: &str) -> UtteranceRow {
    serde_json::from_value(json!({
        "utterance_id": UtteranceId::new().as_str(), "run_id": run.as_str(),
        "global_index": global_index, "character_display": "Bob", "character_sanitised": "Bob",
        "character_index": 1, "text": format!("line {global_index}"),
        "source_line_number": global_index, "inline_overrides_json": "{}",
        "status": "completed", "audio_artifact_ref": audio_ref, "cache_hit": false,
        "duration_ms": 1000, "finished_at": 100
    }))
    .unwrap()
}
