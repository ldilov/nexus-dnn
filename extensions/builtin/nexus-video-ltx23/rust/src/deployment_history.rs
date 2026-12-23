use std::path::Path;
use std::sync::Arc;

use axum::body::Body;
use axum::extract::{Path as RoutePath, Query, State};
use axum::http::{header, HeaderMap, StatusCode};
use axum::response::Response;
use axum::Json;
use serde::{Deserialize, Serialize};
use tokio::io::{AsyncReadExt, AsyncSeekExt};

use crate::api::{ApiError, ApiResult, ApiState};
use crate::errors::ExtensionError;
use crate::schemas::is_valid_deployment_id;
use crate::storage::RenderRunRow;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ArtifactRow {
    id: String,
    run_id: String,
    label: String,
    description: String,
    media_type: &'static str,
    output_format: &'static str,
    duration_ms: Option<i64>,
    finished_at: i64,
    filename: String,
    edited: bool,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ArtifactPage {
    artifacts: Vec<ArtifactRow>,
    total: usize,
    can_delete: bool,
    can_export_zip: bool,
}

pub async fn artifacts(
    State(state): State<Arc<ApiState>>,
    RoutePath(deployment_id): RoutePath<String>,
) -> ApiResult<Json<ArtifactPage>> {
    validate_deployment(&deployment_id)?;
    let runs = state.repos.list_deployment_runs(&deployment_id).await?;
    let mut artifacts = Vec::new();
    for run in runs {
        if run.status != "completed" {
            continue;
        }
        let Some(id) = run.final_artifact_id.as_ref() else {
            continue;
        };
        if artifact_run_id(id) != Some(run.id.as_str()) {
            continue;
        }
        if !final_exists(&state.runs_dir, &run.id).await? {
            tracing::warn!(run_id = %run.id, "completed video missing; omitted from artifacts");
            continue;
        }
        artifacts.push(ArtifactRow {
            id: id.clone(),
            run_id: run.id.clone(),
            label: label(&run),
            description: artifact_description(&run),
            media_type: "video/mp4",
            output_format: "mp4",
            duration_ms: None,
            finished_at: run.completed_at.unwrap_or(run.created_at).timestamp(),
            filename: format!("{id}.mp4"),
            edited: false,
        });
    }
    let total = artifacts.len();
    Ok(Json(ArtifactPage {
        artifacts,
        total,
        can_delete: false,
        can_export_zip: false,
    }))
}

pub async fn download(
    State(state): State<Arc<ApiState>>,
    RoutePath((deployment_id, artifact_id)): RoutePath<(String, String)>,
    headers: HeaderMap,
) -> ApiResult<Response> {
    validate_deployment(&deployment_id)?;
    let run_id = artifact_run_id(&artifact_id)
        .filter(|id| crate::run_logs::safe_run_id(id))
        .ok_or_else(|| ExtensionError::NotFound("artifact".into()))?;
    let run = state
        .repos
        .get_deployment_run(&deployment_id, run_id)
        .await?;
    if run.status != "completed" || run.final_artifact_id.as_deref() != Some(artifact_id.as_str()) {
        return Err(ExtensionError::NotFound("artifact".into()).into());
    }
    if !final_exists(&state.runs_dir, &run.id).await? {
        return Err(ExtensionError::NotFound("artifact".into()).into());
    }
    stream_video(
        &state.runs_dir.join(&run.id).join("final.mp4"),
        &artifact_id,
        &headers,
    )
    .await
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RunRow {
    id: String,
    label: String,
    status: String,
    started_at: Option<i64>,
    finished_at: Option<i64>,
    duration_ms: Option<i64>,
    detail: String,
    logs_available: bool,
}

#[derive(Serialize)]
pub struct Runs {
    runs: Vec<RunRow>,
    total: usize,
}

pub async fn runs(
    State(state): State<Arc<ApiState>>,
    RoutePath(deployment_id): RoutePath<String>,
) -> ApiResult<Json<Runs>> {
    validate_deployment(&deployment_id)?;
    let runs = state
        .repos
        .list_deployment_runs(&deployment_id)
        .await?
        .into_iter()
        .map(|run| {
            let started = run.started_at.map(|at| at.timestamp_millis());
            let finished = run
                .completed_at
                .or(run.cancelled_at)
                .map(|at| at.timestamp_millis());
            RunRow {
                id: run.id.clone(),
                label: label(&run),
                status: run.status.clone(),
                started_at: started,
                finished_at: finished,
                duration_ms: started
                    .zip(finished)
                    .map(|(start, end)| (end - start).max(0)),
                detail: run
                    .error_message
                    .as_deref()
                    .map_or_else(|| request_prompt(&run), crate::diagnostic_redaction::scrub),
                logs_available: true,
            }
        })
        .collect::<Vec<_>>();
    let total = runs.len();
    Ok(Json(Runs { runs, total }))
}

#[derive(Deserialize)]
pub struct LogsQuery {
    limit: Option<usize>,
}

pub async fn logs(
    State(state): State<Arc<ApiState>>,
    RoutePath((deployment_id, run_id)): RoutePath<(String, String)>,
    Query(query): Query<LogsQuery>,
) -> ApiResult<Json<crate::run_logs::RunLogs>> {
    validate_deployment(&deployment_id)?;
    if !crate::run_logs::safe_run_id(&run_id) {
        return Err(ExtensionError::NotFound("run".into()).into());
    }
    let run = state
        .repos
        .get_deployment_run(&deployment_id, &run_id)
        .await?;
    let segments = state.repos.list_segments(&run_id).await?;
    Ok(Json(
        crate::run_logs::read_logs(&state.runs_dir, &run, &segments, query.limit.unwrap_or(300))
            .await?,
    ))
}

fn validate_deployment(id: &str) -> ApiResult<()> {
    if is_valid_deployment_id(id) {
        Ok(())
    } else {
        Err(ApiError(ExtensionError::InvalidRequest(
            "invalid deployment_id".into(),
        )))
    }
}

fn artifact_run_id(id: &str) -> Option<&str> {
    id.strip_prefix("ltx23-run-")?.strip_suffix("-final")
}

async fn final_exists(runs_dir: &Path, run_id: &str) -> ApiResult<bool> {
    if !crate::run_logs::safe_run_id(run_id) {
        return Ok(false);
    }
    let root = tokio::fs::canonicalize(runs_dir)
        .await
        .map_err(|error| ExtensionError::Internal(format!("runs directory: {error}")))?;
    let path = match tokio::fs::canonicalize(runs_dir.join(run_id).join("final.mp4")).await {
        Ok(path) => path,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(false),
        Err(error) => return Err(ExtensionError::Internal(format!("final video: {error}")).into()),
    };
    let scope_root = tokio::fs::canonicalize(runs_dir.join(run_id))
        .await
        .map_err(|error| ExtensionError::Internal(format!("run directory: {error}")))?;
    if scope_root != root.join(run_id) || !path.starts_with(scope_root) {
        return Ok(false);
    }
    Ok(tokio::fs::metadata(path)
        .await
        .map_err(|error| ExtensionError::Internal(format!("final metadata: {error}")))?
        .is_file())
}

fn request_prompt(run: &RenderRunRow) -> String {
    serde_json::from_str::<serde_json::Value>(&run.request_json)
        .ok()
        .and_then(|request| request["prompt"].as_str().map(str::to_owned))
        .unwrap_or_default()
}

fn label(run: &RenderRunRow) -> String {
    let request = serde_json::from_str::<serde_json::Value>(&run.request_json).unwrap_or_default();
    let unassigned = request["deployment_id"].as_str().is_none();
    format!(
        "{}Video · Requested {:.1} s",
        if unassigned {
            "Unassigned history · "
        } else {
            ""
        },
        run.requested_duration_seconds,
    )
}

fn artifact_description(run: &RenderRunRow) -> String {
    let request = serde_json::from_str::<serde_json::Value>(&run.request_json).unwrap_or_default();
    let width = request["advanced"]["output_width"]
        .as_i64()
        .unwrap_or(run.width);
    let height = request["advanced"]["output_height"]
        .as_i64()
        .unwrap_or(run.height);
    let requested = format!(
        "Requested: {:.1} s · {width}×{height} · {} fps",
        run.requested_duration_seconds, run.output_fps
    );
    let prompt = request_prompt(run);
    if prompt.is_empty() {
        requested
    } else {
        format!("{prompt}\n{requested}")
    }
}

async fn stream_video(path: &Path, artifact_id: &str, headers: &HeaderMap) -> ApiResult<Response> {
    let mut file = tokio::fs::File::open(path)
        .await
        .map_err(|error| ExtensionError::NotFound(format!("artifact file: {error}")))?;
    let size = file
        .metadata()
        .await
        .map_err(|error| ExtensionError::Internal(format!("artifact metadata: {error}")))?
        .len();
    let requested = headers.get(header::RANGE);
    let range = requested.map(|value| {
        value
            .to_str()
            .ok()
            .and_then(|value| byte_range(value, size))
    });
    if range == Some(None) {
        return Response::builder()
            .status(StatusCode::RANGE_NOT_SATISFIABLE)
            .header(header::CONTENT_RANGE, format!("bytes */{size}"))
            .header(header::ACCEPT_RANGES, "bytes")
            .body(Body::empty())
            .map_err(|error| ExtensionError::Internal(format!("video response: {error}")).into());
    }
    let (start, length) = range.flatten().unwrap_or((0, size));
    file.seek(std::io::SeekFrom::Start(start))
        .await
        .map_err(|error| ExtensionError::Internal(format!("video seek: {error}")))?;
    let mut response = Response::builder()
        .status(if requested.is_some() {
            StatusCode::PARTIAL_CONTENT
        } else {
            StatusCode::OK
        })
        .header(header::CONTENT_TYPE, "video/mp4")
        .header(header::CONTENT_LENGTH, length)
        .header(header::ACCEPT_RANGES, "bytes")
        .header(
            header::CONTENT_DISPOSITION,
            format!("attachment; filename=\"{artifact_id}.mp4\""),
        );
    if requested.is_some() {
        response = response.header(
            header::CONTENT_RANGE,
            format!("bytes {start}-{}/{size}", start + length - 1),
        );
    }
    response
        .body(Body::from_stream(tokio_util::io::ReaderStream::new(
            file.take(length),
        )))
        .map_err(|error| ExtensionError::Internal(format!("video response: {error}")).into())
}

fn byte_range(value: &str, size: u64) -> Option<(u64, u64)> {
    let (start, end) = value.strip_prefix("bytes=")?.split_once('-')?;
    if size == 0 {
        return None;
    }
    if start.is_empty() {
        let suffix = end.parse::<u64>().ok()?.min(size);
        return (suffix > 0).then_some((size - suffix, suffix));
    }
    let start = start.parse::<u64>().ok()?;
    let end = if end.is_empty() {
        size - 1
    } else {
        end.parse::<u64>().ok()?.min(size - 1)
    };
    (start < size && end >= start).then(|| (start, end - start + 1))
}
