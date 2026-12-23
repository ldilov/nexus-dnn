use super::{types::*, uploads, EditorService, Error, Result};
use axum::{
    body::Body,
    extract::{rejection::JsonRejection, DefaultBodyLimit, Path, Query, State},
    http::{HeaderMap, StatusCode},
    response::Response,
    routing::{get, post, put},
    Json, Router,
};
use serde::Deserialize;
use serde_json::json;
#[derive(Deserialize)]
pub(crate) struct Scope {
    deployment_id: Option<String>,
}
impl Scope {
    fn value(&self) -> Result<Option<&str>> {
        if let Some(value) = &self.deployment_id {
            check_id(value).map_err(|_| Error::bad("Invalid deployment_id"))?;
        }
        Ok(self.deployment_id.as_deref())
    }
    fn matches(&self, body: Option<&str>) -> Result<()> {
        if self.value()? != body {
            return Err(Error::bad("Body and query deployment_id must match"));
        }
        Ok(())
    }
}
fn body<T>(value: std::result::Result<Json<T>, JsonRejection>) -> Result<T> {
    value
        .map(|j| j.0)
        .map_err(|_| Error::bad("Malformed request JSON"))
}
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct NewProject {
    /// Repeating a create with the same key returns the first project.
    #[serde(default)]
    create_key: Option<String>,
    title: String,
    deployment_id: Option<String>,
    document: Document,
}
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct SaveProject {
    expected_revision: i64,
    title: String,
    document: Document,
}
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct NewUpload {
    name: String,
    byte_length: u64,
    deployment_id: Option<String>,
}
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct FromRender {
    run_id: String,
    deployment_id: Option<String>,
}
pub fn http_routes() -> Vec<String> {
    [
        "/editor/capabilities",
        "/editor/font",
        "/editor/captions/install",
        "/editor/projects",
        "/editor/projects/{id}",
        "/editor/projects/{id}/jobs",
        "/editor/assets",
        "/editor/assets/from-render",
        "/editor/assets/{id}",
        "/editor/assets/{id}/media",
        "/editor/uploads",
        "/editor/uploads/{id}",
        "/editor/uploads/{id}/chunks/{index}",
        "/editor/uploads/{id}/complete",
        "/editor/jobs",
        "/editor/jobs/{id}",
        "/editor/jobs/{id}/cancel",
        "/editor/jobs/{id}/outputs/{output_id}",
    ]
    .into_iter()
    .map(str::to_owned)
    .collect()
}
pub fn router(service: EditorService) -> Router {
    Router::new()
        .route("/editor/capabilities", get(capabilities))
        .route("/editor/font", get(font))
        .route(
            "/editor/captions/install",
            get(caption_status).post(caption_install),
        )
        .route("/editor/projects", get(projects).post(create_project))
        .route("/editor/projects/{id}", get(project).put(save_project))
        .route("/editor/projects/{id}/jobs", post(create_job))
        .route("/editor/assets", get(assets))
        .route("/editor/assets/from-render", post(from_render))
        .route("/editor/assets/{id}", get(asset))
        .route("/editor/assets/{id}/media", get(media))
        .route("/editor/uploads", post(create_upload))
        .route("/editor/uploads/{id}", get(upload).delete(abort_upload))
        .route("/editor/uploads/{id}/chunks/{index}", put(chunk))
        .route("/editor/uploads/{id}/complete", post(complete_upload))
        .route("/editor/jobs", get(jobs))
        .route("/editor/jobs/{id}", get(job))
        .route("/editor/jobs/{id}/cancel", post(cancel))
        .route("/editor/jobs/{id}/outputs/{output_id}", get(output))
        .layer(DefaultBodyLimit::max(8 * 1024 * 1024))
        .with_state(service)
}
async fn capabilities(State(s): State<EditorService>) -> Result<Json<serde_json::Value>> {
    let missing = s.media_missing().await;
    Ok(Json(
        json!({"media":{"ready":missing.is_empty(),"missing":missing},"captions":s.0.captions.status().await,"limits":{"chunk_bytes":uploads::CHUNK_BYTES,"max_source_bytes":uploads::MAX_SOURCE_BYTES}}),
    ))
}
async fn font() -> Response {
    Response::builder()
        .header("content-type", "font/ttf")
        .header("cache-control", "private, max-age=31536000, immutable")
        .body(Body::from(crate::editor_font::FONT_BYTES))
        .unwrap()
}
async fn caption_status(State(s): State<EditorService>) -> Json<super::captions::CaptionStatus> {
    Json(s.0.captions.status().await)
}
async fn caption_install(State(s): State<EditorService>) -> Json<super::captions::CaptionStatus> {
    Json(s.0.captions.start_install().await)
}
async fn projects(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
) -> Result<Json<Vec<Project>>> {
    Ok(Json(s.projects(scope.value()?).await?))
}
async fn create_project(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    payload: std::result::Result<Json<NewProject>, JsonRejection>,
) -> Result<(StatusCode, Json<Project>)> {
    let p = body(payload)?;
    scope.matches(p.deployment_id.as_deref())?;
    Ok((
        StatusCode::CREATED,
        Json(
            s.create_project_once(p.create_key, p.title, p.deployment_id, p.document)
                .await?,
        ),
    ))
}
async fn project(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path(id): Path<String>,
) -> Result<Json<Project>> {
    Ok(Json(s.project(&id, scope.value()?).await?))
}
async fn save_project(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path(id): Path<String>,
    payload: std::result::Result<Json<SaveProject>, JsonRejection>,
) -> Result<Json<Project>> {
    let p = body(payload)?;
    Ok(Json(
        s.save_project(
            &id,
            scope.value()?,
            p.expected_revision,
            p.title,
            p.document,
        )
        .await?,
    ))
}
async fn assets(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
) -> Result<Json<Vec<Asset>>> {
    Ok(Json(s.assets(scope.value()?).await?))
}
async fn asset(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path(id): Path<String>,
) -> Result<Json<Asset>> {
    Ok(Json(s.asset(&id, scope.value()?).await?.asset))
}
async fn from_render(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    payload: std::result::Result<Json<FromRender>, JsonRejection>,
) -> Result<(StatusCode, Json<Asset>)> {
    let p = body(payload)?;
    scope.matches(p.deployment_id.as_deref())?;
    Ok((
        StatusCode::ACCEPTED,
        Json(s.import_render(&p.run_id, p.deployment_id).await?),
    ))
}
async fn media(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path(id): Path<String>,
    headers: HeaderMap,
) -> Result<Response> {
    let stored = s.asset(&id, scope.value()?).await?;
    if stored.asset.status != "ready" {
        return Err(Error::conflict("Asset is not ready"));
    }
    let path = s
        .confined(stored.proxy.as_deref().unwrap_or(&stored.source))
        .await?;
    let mime = match stored.asset.kind {
        AssetKind::Video => "video/mp4",
        AssetKind::Audio => "audio/mp4",
    };
    uploads::stream_file(&path, mime, "", &headers).await
}
async fn create_upload(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    payload: std::result::Result<Json<NewUpload>, JsonRejection>,
) -> Result<(StatusCode, Json<Upload>)> {
    let p = body(payload)?;
    scope.matches(p.deployment_id.as_deref())?;
    Ok((
        StatusCode::CREATED,
        Json(
            s.create_upload(p.name, p.byte_length, p.deployment_id)
                .await?,
        ),
    ))
}
async fn upload(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path(id): Path<String>,
) -> Result<Json<Upload>> {
    Ok(Json(s.upload(&id, scope.value()?).await?))
}
async fn chunk(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path((id, index)): Path<(String, u32)>,
    headers: HeaderMap,
    data: Body,
) -> Result<Json<Upload>> {
    Ok(Json(
        s.upload_chunk(&id, index, scope.value()?, &headers, data)
            .await?,
    ))
}
async fn complete_upload(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path(id): Path<String>,
) -> Result<(StatusCode, Json<UploadComplete>)> {
    Ok((
        StatusCode::ACCEPTED,
        Json(s.complete_upload(&id, scope.value()?).await?),
    ))
}
async fn abort_upload(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path(id): Path<String>,
) -> Result<StatusCode> {
    let _io = s.0.upload_io.lock().await;
    let _guard = s.0.admission.lock().await;
    s.abort_upload(&id, scope.value()?, false).await?;
    Ok(StatusCode::NO_CONTENT)
}
async fn jobs(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
) -> Result<Json<Vec<Job>>> {
    Ok(Json(s.jobs(scope.value()?).await?))
}
async fn job(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path(id): Path<String>,
) -> Result<Json<Job>> {
    Ok(Json(s.job(&id, scope.value()?).await?))
}
async fn create_job(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path(id): Path<String>,
    payload: std::result::Result<Json<JobRequest>, JsonRejection>,
) -> Result<(StatusCode, Json<Job>)> {
    Ok((
        StatusCode::ACCEPTED,
        Json(s.create_job(&id, scope.value()?, body(payload)?).await?),
    ))
}
async fn cancel(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path(id): Path<String>,
) -> Result<Json<Job>> {
    Ok(Json(s.cancel_job(&id, scope.value()?).await?))
}
async fn output(
    State(s): State<EditorService>,
    Query(scope): Query<Scope>,
    Path((id, output_id)): Path<(String, String)>,
    headers: HeaderMap,
) -> Result<Response> {
    let job = s.job(&id, scope.value()?).await?;
    if job.status != "completed" {
        return Err(Error::conflict("Job output is not ready"));
    }
    let output = job
        .outputs
        .iter()
        .find(|o| o.id == output_id)
        .ok_or_else(Error::missing)?;
    let filename = match output.id.as_str() {
        "video" => "output.mp4",
        "srt" => "captions.srt",
        "vtt" => "captions.vtt",
        _ => return Err(Error::missing()),
    };
    let path = s.confined(&format!("jobs/{id}/{filename}")).await?;
    uploads::stream_file(&path, &output.mime, &output.name, &headers).await
}
