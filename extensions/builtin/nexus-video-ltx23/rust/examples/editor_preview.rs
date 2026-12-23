use std::{path::PathBuf, sync::Arc};

use axum::{
    body::Body,
    extract::State,
    http::{header, StatusCode},
    response::{Html, IntoResponse, Response},
    routing::get,
    Router,
};
use nexus_video_ltx23_extension::editor::{captions::CaptionService, EditorService};
use sqlx::sqlite::{SqliteConnectOptions, SqlitePoolOptions};

#[derive(Clone)]
struct Assets(Arc<PathBuf>);

async fn asset(state: Assets, name: &str, mime: &str) -> Response {
    match tokio::fs::read(state.0.join("web/dist").join(name)).await {
        Ok(bytes) => ([(header::CONTENT_TYPE, mime)], Body::from(bytes)).into_response(),
        Err(_) => (
            StatusCode::NOT_FOUND,
            "Build the extension web bundle first",
        )
            .into_response(),
    }
}

async fn javascript(State(state): State<Assets>) -> Response {
    asset(state, "ltx23-video.js", "text/javascript").await
}

async fn stylesheet(State(state): State<Assets>) -> Response {
    asset(state, "ltx23-video.css", "text/css").await
}

async fn font_file(state: Assets, name: &str) -> Response {
    match tokio::fs::read(state.0.join("../../../apps/web/public/fonts").join(name)).await {
        Ok(bytes) => ([(header::CONTENT_TYPE, "font/woff2")], Body::from(bytes)).into_response(),
        Err(_) => StatusCode::NOT_FOUND.into_response(),
    }
}

async fn inter(State(state): State<Assets>) -> Response {
    font_file(state, "inter.woff2").await
}

async fn mono(State(state): State<Assets>) -> Response {
    font_file(state, "jetbrains-mono.woff2").await
}

async fn icons(State(state): State<Assets>) -> Response {
    font_file(state, "material-symbols-outlined.woff2").await
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let extension = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("..");
    let data = extension.join("../../../scratch/editor-20261015/browser");
    tokio::fs::create_dir_all(&data).await?;
    let options = SqliteConnectOptions::new()
        .filename(data.join("editor.db"))
        .create_if_missing(true);
    let pool = SqlitePoolOptions::new()
        .max_connections(4)
        .connect_with(options)
        .await?;
    let captions = CaptionService::new(extension.clone(), data.join("editor"));
    let editor = EditorService::new(pool, data.join("editor"), data.join("runs"), captions);
    editor.initialize().await?;
    let app = Router::new()
        .route(
            "/",
            get(|| async { Html(include_str!("editor_preview.html")) }),
        )
        .route("/ltx23-video.js", get(javascript))
        .route("/ltx23-video.css", get(stylesheet))
        .route("/fonts/inter.woff2", get(inter))
        .route("/fonts/mono.woff2", get(mono))
        .route("/fonts/icons.woff2", get(icons))
        .with_state(Assets(Arc::new(extension)))
        .nest(
            "/api/v1/extensions/nexus.video.ltx23",
            nexus_video_ltx23_extension::editor::router(editor),
        );
    let listener = tokio::net::TcpListener::bind("127.0.0.1:39145").await?;
    println!("Editor development preview: http://127.0.0.1:39145 (isolated data, no inference)");
    axum::serve(listener, app).await?;
    Ok(())
}
