mod api;
pub mod captions;
mod export;
mod jobs;
mod media;
mod narration;
mod store;
mod subtitles;
pub mod types;
mod uploads;

pub use api::http_routes;

pub fn router(service: EditorService) -> axum::Router {
    crate::editor_origin::protect(api::router(service))
}
use axum::{
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use captions::CaptionService;
use serde_json::json;
use sqlx::SqlitePool;
use std::{collections::HashMap, path::PathBuf, sync::Arc};
use tokio::sync::{Mutex, Semaphore};
use tokio_util::sync::CancellationToken;
pub type Result<T> = std::result::Result<T, Error>;
#[derive(Debug)]
pub struct Error {
    pub status: StatusCode,
    pub code: &'static str,
    pub message: String,
}
impl Error {
    pub fn invalid(message: impl Into<String>) -> Self {
        Self {
            status: StatusCode::UNPROCESSABLE_ENTITY,
            code: "invalid_document",
            message: message.into(),
        }
    }
    pub fn bad(message: impl Into<String>) -> Self {
        Self {
            status: StatusCode::BAD_REQUEST,
            code: "invalid_request",
            message: message.into(),
        }
    }
    pub fn missing() -> Self {
        Self {
            status: StatusCode::NOT_FOUND,
            code: "not_found",
            message: "Resource not found in this deployment".into(),
        }
    }
    pub fn conflict(message: impl Into<String>) -> Self {
        Self {
            status: StatusCode::CONFLICT,
            code: "conflict",
            message: message.into(),
        }
    }
    pub fn unavailable(message: impl Into<String>) -> Self {
        Self {
            status: StatusCode::SERVICE_UNAVAILABLE,
            code: "unavailable",
            message: message.into(),
        }
    }
    pub fn limit(message: impl Into<String>) -> Self {
        Self {
            status: StatusCode::PAYLOAD_TOO_LARGE,
            code: "limit_exceeded",
            message: message.into(),
        }
    }
    pub fn internal(message: impl Into<String>) -> Self {
        Self {
            status: StatusCode::INTERNAL_SERVER_ERROR,
            code: "internal",
            message: message.into(),
        }
    }
}
impl std::fmt::Display for Error {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "{}", self.message)
    }
}
impl std::error::Error for Error {}
impl From<sqlx::Error> for Error {
    fn from(error: sqlx::Error) -> Self {
        tracing::error!(%error,"editor persistence error");
        Self::internal("Editor persistence failed")
    }
}
impl From<std::io::Error> for Error {
    fn from(error: std::io::Error) -> Self {
        tracing::error!(%error,"editor media IO error");
        Self::internal(format!("Editor media IO failed: {}", error.kind()))
    }
}
impl From<serde_json::Error> for Error {
    fn from(error: serde_json::Error) -> Self {
        tracing::error!(%error,"editor document encoding error");
        Self::invalid("Invalid editor document")
    }
}
impl IntoResponse for Error {
    fn into_response(self) -> Response {
        (
            self.status,
            Json(json!({"error":{"code":self.code,"message":self.message}})),
        )
            .into_response()
    }
}
#[derive(Clone)]
pub struct EditorService(pub(crate) Arc<Inner>);
pub(crate) struct Inner {
    pub pool: SqlitePool,
    pub root: PathBuf,
    pub runs_dir: PathBuf,
    pub captions: CaptionService,
    pub admission: Mutex<()>,
    pub upload_io: Mutex<()>,
    pub cleanup: Mutex<()>,
    pub heavy: Semaphore,
    pub cancellations: Mutex<HashMap<String, CancellationToken>>,
}
impl EditorService {
    pub fn new(
        pool: SqlitePool,
        root: PathBuf,
        runs_dir: PathBuf,
        captions: CaptionService,
    ) -> Self {
        Self(Arc::new(Inner {
            pool,
            root,
            runs_dir,
            captions,
            admission: Mutex::new(()),
            upload_io: Mutex::new(()),
            cleanup: Mutex::new(()),
            heavy: Semaphore::new(1),
            cancellations: Mutex::new(HashMap::new()),
        }))
    }
    pub async fn initialize(&self) -> Result<()> {
        for dir in ["assets", "uploads", "jobs", "fonts"] {
            tokio::fs::create_dir_all(self.0.root.join(dir)).await?;
        }
        tokio::fs::write(
            self.0.root.join("fonts/NotoSans.ttf"),
            crate::editor_font::FONT_BYTES,
        )
        .await?;
        sqlx::raw_sql(include_str!("migrations.sql"))
            .execute(&self.0.pool)
            .await?;
        self.reconcile_jobs().await?;
        self.reconcile_asset_storage().await?;
        self.expire_uploads().await?;
        Ok(())
    }
    pub(crate) fn id() -> String {
        ulid::Ulid::new().to_string()
    }
    pub(crate) fn now() -> String {
        chrono::Utc::now().to_rfc3339()
    }
    pub(crate) fn url(path: &str, scope: Option<&str>) -> String {
        let base = format!("/api/v1/extensions/nexus.video.ltx23/editor/{path}");
        scope.map_or(base.clone(), |s| format!("{base}?deployment_id={s}"))
    }
    pub(crate) async fn confined(&self, relative: &str) -> Result<PathBuf> {
        let root = tokio::fs::canonicalize(&self.0.root).await?;
        let path = tokio::fs::canonicalize(self.0.root.join(relative)).await?;
        if !path.starts_with(root) {
            return Err(Error::missing());
        }
        Ok(path)
    }
    pub(crate) fn reserve_space(&self, bytes: u64) -> Result<()> {
        let free = fs2::available_space(&self.0.root)?;
        if free < bytes.saturating_add(256 * 1024 * 1024) {
            return Err(Error::unavailable(format!("Insufficient disk space: this operation needs approximately {} MiB plus 256 MiB reserve",bytes/1024/1024)));
        }
        Ok(())
    }
}
