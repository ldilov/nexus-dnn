use std::path::PathBuf;

use axum::Router;
use nexus_extension::{BuildRouterError, ExtensionContext, ExtensionRouterProvider};
use sqlx::SqlitePool;

use crate::api::{http_routes, router, ApiState};
use crate::lease::LtxLeaseFactory;
use crate::migrations::MIGRATIONS;
use crate::profile_install::ProfileInstallService;
use crate::runner::{Runner, RunnerConfig};
use crate::storage::Repos;
use crate::vram_supervisor::VramSupervisor;

pub const EXTENSION_ID: &str = "nexus.video.ltx23";
pub const EXTENSION_VERSION: &str = env!("CARGO_PKG_VERSION");

#[derive(Clone)]
pub struct LtxProviderResources {
    pub pool: SqlitePool,
    pub host_data_dir: Option<PathBuf>,
    pub extension_dir: PathBuf,
    pub host_model_registrar: Option<
        std::sync::Arc<
            dyn nexus_backend_runtimes::generic::host_model_registrar::HostModelRegistrar,
        >,
    >,
    pub gpu_guard: Option<std::sync::Arc<nexus_backend_runtimes::generic::gpu::GpuGuard>>,
}

impl LtxProviderResources {
    #[must_use]
    pub fn new(pool: SqlitePool) -> Self {
        Self {
            pool,
            host_data_dir: None,
            extension_dir: PathBuf::new(),
            host_model_registrar: None,
            gpu_guard: None,
        }
    }

    #[must_use]
    pub fn with_gpu_guard(
        mut self,
        gpu_guard: std::sync::Arc<nexus_backend_runtimes::generic::gpu::GpuGuard>,
    ) -> Self {
        self.gpu_guard = Some(gpu_guard);
        self
    }

    #[must_use]
    pub fn with_host_data_dir(mut self, dir: PathBuf) -> Self {
        self.host_data_dir = Some(dir);
        self
    }

    #[must_use]
    pub fn with_host_model_registrar(
        mut self,
        registrar: std::sync::Arc<
            dyn nexus_backend_runtimes::generic::host_model_registrar::HostModelRegistrar,
        >,
    ) -> Self {
        self.host_model_registrar = Some(registrar);
        self
    }

    #[must_use]
    pub fn with_extension_dir(mut self, dir: PathBuf) -> Self {
        self.extension_dir = dir;
        self
    }
}

pub struct LtxRouterProvider {
    resources: LtxProviderResources,
}

impl LtxRouterProvider {
    #[must_use]
    pub const fn new(resources: LtxProviderResources) -> Self {
        Self { resources }
    }

    async fn build_router_inner(&self) -> Result<Router, BuildRouterError> {
        apply_migrations(&self.resources.pool).await?;

        let extension_data_root = self
            .resources
            .host_data_dir
            .clone()
            .unwrap_or_else(|| std::env::temp_dir().join("nexus-video-ltx23-runs"))
            .join("extensions")
            .join(EXTENSION_ID);
        let runs_dir = extension_data_root.join("runs");
        let inputs_dir = extension_data_root.join("inputs");

        tokio::fs::create_dir_all(&runs_dir)
            .await
            .map_err(|e| -> BuildRouterError {
                Box::new(std::io::Error::other(format!(
                    "create runs dir {}: {e}",
                    runs_dir.display()
                )))
            })?;
        tokio::fs::create_dir_all(&inputs_dir)
            .await
            .map_err(|e| -> BuildRouterError {
                Box::new(std::io::Error::other(format!(
                    "create inputs dir {}: {e}",
                    inputs_dir.display()
                )))
            })?;

        let repos = Repos::from_pool(self.resources.pool.clone());
        match repos.settle_interrupted().await {
            Ok(0) => {}
            Ok(runs) => tracing::info!(runs, "ended renders interrupted by a host restart"),
            Err(error) => tracing::warn!(%error, "could not end interrupted renders"),
        }

        let extension_data_dir = self
            .resources
            .host_data_dir
            .clone()
            .unwrap_or_else(std::env::temp_dir)
            .join("extensions")
            .join(EXTENSION_ID);

        let factory = std::sync::Arc::new(
            LtxLeaseFactory::new(self.resources.extension_dir.clone(), extension_data_dir)
                .with_gpu_guard(self.resources.gpu_guard.clone()),
        );

        // Item B: spawn the segment-status flusher alongside the
        // runner. The JoinHandle is intentionally detached — the
        let (notification_buffer, _flusher_handle) =
            crate::notification_buffer::NotificationBuffer::new(
                repos.clone(),
                crate::notification_buffer::DEFAULT_FLUSH_INTERVAL,
            );

        let runner = Runner::new(RunnerConfig {
            runs_dir: runs_dir.clone(),
            inputs_dir: inputs_dir.clone(),
            repos: repos.clone(),
            factory: factory.clone(),
            vram_supervisor: VramSupervisor::from_env(),
            notification_buffer,
            progress: crate::run_progress::RunProgressStore::default(),
            journal: crate::run_logs::RunJournal::default(),
        });

        let host_data_root = self
            .resources
            .host_data_dir
            .clone()
            .unwrap_or_else(std::env::temp_dir);
        let profile_install = ProfileInstallService::new(
            factory,
            host_data_root,
            self.resources.host_model_registrar.clone(),
        );

        runner.spawn_startup_sweep();

        let editor_root = extension_data_root.join("editor");
        let captions = crate::editor::captions::CaptionService::new(
            self.resources.extension_dir.clone(),
            editor_root.clone(),
        );
        let editor = crate::editor::EditorService::new(
            self.resources.pool.clone(),
            editor_root,
            runs_dir.clone(),
            captions,
        );
        let editor_router = match editor.initialize().await {
            Ok(()) => crate::editor::router(editor),
            Err(error) => {
                tracing::error!(%error, "Editor initialization failed; generation remains available");
                Router::new()
                    .route("/editor", axum::routing::any(editor_unavailable))
                    .route("/editor/{*path}", axum::routing::any(editor_unavailable))
            }
        };

        let state = ApiState::new(
            repos,
            runner,
            runs_dir,
            inputs_dir,
            EXTENSION_VERSION,
            profile_install,
        );
        Ok(router(state).merge(editor_router))
    }
}

async fn editor_unavailable() -> (axum::http::StatusCode, axum::Json<serde_json::Value>) {
    (
        axum::http::StatusCode::SERVICE_UNAVAILABLE,
        axum::Json(serde_json::json!({"error": {
            "code": "unavailable",
            "message": "Editor storage could not initialize. Check host logs, then restart after repairing storage."
        }})),
    )
}

#[cfg(test)]
mod editor_isolation_tests {
    use super::*;
    use axum::{
        body::Body,
        http::{Request, StatusCode},
    };
    use tower::ServiceExt;

    #[tokio::test]
    async fn editor_storage_failure_preserves_generation_routes() {
        let dir = tempfile::tempdir().unwrap();
        let extension = dir.path().join("extensions").join(EXTENSION_ID);
        tokio::fs::create_dir_all(&extension).await.unwrap();
        tokio::fs::write(extension.join("editor"), b"blocked directory")
            .await
            .unwrap();
        let pool = sqlx::sqlite::SqlitePoolOptions::new()
            .max_connections(1)
            .connect("sqlite::memory:")
            .await
            .unwrap();
        let provider = LtxRouterProvider::new(
            LtxProviderResources::new(pool).with_host_data_dir(dir.path().to_owned()),
        );
        let app = provider.build_router_inner().await.unwrap();
        for (path, expected) in [
            ("/health", StatusCode::OK),
            ("/runtime-profiles", StatusCode::OK),
            ("/editor/capabilities", StatusCode::SERVICE_UNAVAILABLE),
        ] {
            let response = app
                .clone()
                .oneshot(Request::builder().uri(path).body(Body::empty()).unwrap())
                .await
                .unwrap();
            assert_eq!(response.status(), expected, "{path}");
        }
    }
}

async fn apply_migrations(pool: &SqlitePool) -> Result<(), BuildRouterError> {
    sqlx::query(
        "CREATE TABLE IF NOT EXISTS ext_nexus_video_ltx23__schema_versions (\
             version INTEGER PRIMARY KEY,\
             name TEXT NOT NULL,\
             applied_at TEXT NOT NULL\
         )",
    )
    .execute(pool)
    .await
    .map_err(|e| Box::new(e) as BuildRouterError)?;

    for migration in MIGRATIONS {
        let already: Option<i64> = sqlx::query_scalar(
            "SELECT version FROM ext_nexus_video_ltx23__schema_versions WHERE version = ?",
        )
        .bind(i64::from(migration.version))
        .fetch_optional(pool)
        .await
        .map_err(|e| Box::new(e) as BuildRouterError)?;
        if already.is_some() {
            continue;
        }
        // Each migration is applied atomically: the DDL + the schema-
        // version bookkeeping insert succeed-or-fail together. Prevents
        let mut tx = pool
            .begin()
            .await
            .map_err(|e| Box::new(e) as BuildRouterError)?;
        sqlx::raw_sql(migration.sql)
            .execute(&mut *tx)
            .await
            .map_err(|e| -> BuildRouterError {
                Box::<dyn std::error::Error + Send + Sync>::from(format!(
                    "ltx23 migration v{} ({}) failed: {e}",
                    migration.version, migration.name
                ))
            })?;
        sqlx::query(
            "INSERT INTO ext_nexus_video_ltx23__schema_versions (version, name, applied_at) \
             VALUES (?, ?, datetime('now'))",
        )
        .bind(i64::from(migration.version))
        .bind(migration.name)
        .execute(&mut *tx)
        .await
        .map_err(|e| Box::new(e) as BuildRouterError)?;
        tx.commit()
            .await
            .map_err(|e| Box::new(e) as BuildRouterError)?;
    }

    // Enable foreign key enforcement for the rest of the connection's
    // lifetime. SQLite defaults to OFF; without this the FK declared in
    sqlx::query("PRAGMA foreign_keys = ON")
        .execute(pool)
        .await
        .map_err(|e| Box::new(e) as BuildRouterError)?;

    Ok(())
}

fn block_on<F: std::future::Future>(fut: F) -> F::Output {
    let handle = tokio::runtime::Handle::current();
    tokio::task::block_in_place(|| handle.block_on(fut))
}

impl ExtensionRouterProvider for LtxRouterProvider {
    fn extension_id(&self) -> &'static str {
        EXTENSION_ID
    }

    fn build_router(
        &self,
        _cx: &ExtensionContext<'_>,
    ) -> Result<(Router, Vec<String>), BuildRouterError> {
        let router = block_on(self.build_router_inner())?;
        let mut routes = http_routes();
        routes.extend(crate::editor::http_routes());
        Ok((router, routes))
    }
}
