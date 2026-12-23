use std::collections::HashMap;
use std::path::PathBuf;
use std::sync::Arc;
use std::time::{Duration, Instant};

use axum::{
    body::Body,
    extract::{DefaultBodyLimit, Multipart, Path, Query, State},
    http::{header, HeaderMap, StatusCode},
    response::{IntoResponse, Response},
    routing::{get, post},
    Json, Router,
};
use chrono::Utc;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use tokio::sync::Mutex as AsyncMutex;
use ulid::Ulid;

use crate::errors::{ExtensionError, ExtensionErrorCode};
use crate::planning::plan_render;
use crate::profile_install::{ProfileInstallService, ProfileInstallStatus};
use crate::runner::{CancelOutcome, RetrySpawnOutcome, Runner};
use crate::runtime_selection::{available_profiles, resolve_runtime_id};
use crate::schemas::{
    is_valid_input_artifact_id, CreateRenderRequest, RenderPlan, RenderRunPage,
    RuntimeProfilePreference,
};
use crate::storage::{RenderRunRow, RenderSegmentRow, Repos, CURSOR_SEP};

/// Idempotency-Key TTL. Inside this window, a repeat POST /renders with
/// the same key returns the previously-created run instead of spawning
/// a duplicate. Matches the openapi-declared semantics (header was
/// declared in the route schema but never enforced until now).
const IDEMPOTENCY_TTL: Duration = Duration::from_secs(600);

/// Cap on the cache size — prevents unbounded memory growth from
/// pathological clients sending unique keys forever. Once the cache
/// hits the cap, the oldest entries get evicted on the next insert.
const IDEMPOTENCY_CAP: usize = 1024;

#[derive(Debug, Clone)]
pub struct IdempotencyEntry {
    run_id: String,
    runtime_profile: String,
    segment_count: u32,
    created_at: chrono::DateTime<chrono::Utc>,
    expires_at: Instant,
    /// `SipHash` fingerprint of the canonical request JSON.
    ///
    /// A repeat POST with the same `Idempotency-Key` but a different
    /// body returns 422 instead of silently mirroring the previous
    /// response (per the stripe-compatible / RFC-draft semantics).
    /// Non-cryptographic on purpose — the `Idempotency-Key` is already
    /// client-supplied uniqueness; this hash only catches accidental
    /// reuse of the same key with different payloads.
    request_hash: u64,
}

/// In-memory cache keyed by `Idempotency-Key` header. Restart drops it —
/// fine for the safety-net use case (preventing accidental double-
/// submits within seconds), bad for a multi-host deployment which we
/// don't have today.
type IdempotencyCache = Arc<AsyncMutex<HashMap<String, IdempotencyEntry>>>;

#[derive(Clone)]
pub struct ApiState {
    pub repos: Repos,
    pub runner: Runner,
    pub runs_dir: PathBuf,
    /// Directory holding operator-uploaded input images. Mirrors the
    /// runner's `RunnerConfig::inputs_dir` — the upload handler writes
    /// here, the runner reads from here. Keeping them as the same
    /// `PathBuf` instead of re-deriving from `runs_dir` keeps the
    /// "where to look" answer authoritative in one place.
    pub inputs_dir: PathBuf,
    pub extension_version: &'static str,
    pub profile_install: ProfileInstallService,
    pub idempotency: IdempotencyCache,
    /// Held from key lookup to key store, so two copies of one request cannot both start.
    keyed_creates: Arc<AsyncMutex<()>>,
}

impl ApiState {
    /// Convenience: build state with a fresh empty idempotency cache.
    /// Callers that need to share a cache across rebuilds can construct
    /// the struct literal directly.
    #[must_use]
    pub fn new(
        repos: Repos,
        runner: Runner,
        runs_dir: PathBuf,
        inputs_dir: PathBuf,
        extension_version: &'static str,
        profile_install: ProfileInstallService,
    ) -> Self {
        Self {
            repos,
            runner,
            runs_dir,
            inputs_dir,
            extension_version,
            profile_install,
            idempotency: Arc::new(AsyncMutex::new(HashMap::new())),
            keyed_creates: Arc::new(AsyncMutex::new(())),
        }
    }
}

pub fn router(state: ApiState) -> Router {
    Router::new()
        .route("/health", get(health))
        .route("/runtime-profiles", get(list_profiles))
        .route("/recipe/plan", post(create_plan))
        .route("/renders", post(create_render).get(list_renders))
        .route("/renders/{run_id}", get(get_render))
        .route("/renders/{run_id}/cancel", post(cancel_render))
        .route("/renders/{run_id}/retry-segment", post(retry_segment))
        .route("/renders/{run_id}/segments", get(list_segments_handler))
        .route(
            "/renders/{run_id}/segments/{index}/tail",
            get(serve_segment_tail),
        )
        .route("/artifacts/{artifact_id}", get(serve_artifact))
        .route(
            "/deployments/{deployment_id}/artifacts",
            get(crate::deployment_history::artifacts),
        )
        .route(
            "/deployments/{deployment_id}/artifacts/{artifact_id}/download",
            get(crate::deployment_history::download),
        )
        .route(
            "/deployments/{deployment_id}/runs",
            get(crate::deployment_history::runs),
        )
        .route(
            "/deployments/{deployment_id}/runs/{run_id}/logs",
            get(crate::deployment_history::logs),
        )
        .route("/input-images/{artifact_id}", get(serve_input_image))
        .route(
            "/input-images",
            post(upload_input_image).layer(DefaultBodyLimit::max(INPUT_IMAGE_BODY_LIMIT_BYTES)),
        )
        .route(
            "/profiles/{profile_id}/install",
            post(start_profile_install),
        )
        .route(
            "/profiles/{profile_id}/install",
            get(profile_install_status),
        )
        .with_state(Arc::new(state))
}

#[must_use]
pub fn http_routes() -> Vec<String> {
    vec![
        "/health".into(),
        "/runtime-profiles".into(),
        "/recipe/plan".into(),
        "/renders".into(),
        "/renders/{run_id}".into(),
        "/renders/{run_id}/cancel".into(),
        "/renders/{run_id}/retry-segment".into(),
        "/renders/{run_id}/segments".into(),
        "/renders/{run_id}/segments/{index}/tail".into(),
        "/artifacts/{artifact_id}".into(),
        "/deployments/{deployment_id}/artifacts".into(),
        "/deployments/{deployment_id}/artifacts/{artifact_id}/download".into(),
        "/deployments/{deployment_id}/runs".into(),
        "/deployments/{deployment_id}/runs/{run_id}/logs".into(),
        "/input-images".into(),
        "/input-images/{artifact_id}".into(),
        "/profiles/{profile_id}/install".into(),
    ]
}

/// Max bytes accepted by `POST /input-images`.
///
/// A single 4K PNG runs 5–8 MB; 8 MB is the sweet spot that covers
/// realistic reference images without inviting abuse. The body-limit
/// layer rejects oversized requests with 413 BEFORE the handler runs
/// (no buffer allocation).
pub const INPUT_IMAGE_BODY_LIMIT_BYTES: usize = 8 * 1024 * 1024;

async fn start_profile_install(
    State(state): State<Arc<ApiState>>,
    Path(profile_id): Path<String>,
) -> ApiResult<(StatusCode, Json<ProfileInstallStatus>)> {
    validate_profile_id(&profile_id)?;
    let status = state.profile_install.start(profile_id).await?;
    Ok((StatusCode::ACCEPTED, Json(status)))
}

async fn profile_install_status(
    State(state): State<Arc<ApiState>>,
    Path(profile_id): Path<String>,
) -> ApiResult<Json<ProfileInstallStatus>> {
    validate_profile_id(&profile_id)?;
    let status = state.profile_install.status(&profile_id).await?;
    Ok(Json(status))
}

/// Profile ids are an enum-like slug (`rtx40-fp8`, `rtx50-fp8`,
/// `rtx50-nvfp4`, `fake`). The actual allowlist is enforced
/// downstream in `runtime_selection::resolve_runtime_id`, but this
/// shape check rejects path-traversal / control characters / oversized
/// strings before any DB or filesystem operation touches them.
fn validate_profile_id(profile_id: &str) -> ApiResult<()> {
    if profile_id.is_empty() || profile_id.len() > 32 {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "profile_id length out of range (1..=32); got {} chars",
            profile_id.len()
        ))));
    }
    if !profile_id
        .chars()
        .all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_' || c == '.')
    {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "profile_id '{profile_id}' contains characters outside [A-Za-z0-9._-]"
        ))));
    }
    Ok(())
}

#[derive(Serialize)]
struct HealthBody {
    status: &'static str,
    version: &'static str,
    extension_id: &'static str,
}

async fn health(State(state): State<Arc<ApiState>>) -> Json<HealthBody> {
    Json(HealthBody {
        status: "ok",
        version: state.extension_version,
        extension_id: "nexus.video.ltx23",
    })
}

#[derive(Serialize)]
struct RuntimeProfileSummary {
    runtime_id: &'static str,
    display_name: &'static str,
    installed: bool,
    healthy: bool,
    experimental: bool,
    status_message: String,
}

async fn list_profiles(State(state): State<Arc<ApiState>>) -> Json<Vec<RuntimeProfileSummary>> {
    let mut out = Vec::with_capacity(available_profiles().len());
    for p in available_profiles() {
        // `runtime_id` is `nexus.video.ltx23.<short>` — strip the
        // namespace to look up the install state via ProfileInstallService.
        let short = p.runtime_id.rsplit('.').next().unwrap_or("");
        let summary = if short == "fake" {
            RuntimeProfileSummary {
                runtime_id: p.runtime_id,
                display_name: p.display_name,
                installed: true,
                healthy: true,
                experimental: p.experimental,
                status_message: "ready".into(),
            }
        } else {
            let install_status = state.profile_install.status(short).await.ok();
            let installed = install_status.as_ref().is_some_and(|s| s.installed);
            let in_flight = install_status.as_ref().is_some_and(|s| s.in_flight);
            let status_message = match install_status.as_ref() {
                Some(s) if s.installed => "ready".to_string(),
                Some(s) if s.in_flight => s.phase.as_deref().unwrap_or("installing").to_string(),
                Some(s) if s.last_error.is_some() => {
                    format!("install error: {}", s.last_error.as_deref().unwrap_or("?"))
                }
                _ => "not installed".to_string(),
            };
            RuntimeProfileSummary {
                runtime_id: p.runtime_id,
                display_name: p.display_name,
                installed,
                // Healthy only when fully installed and not currently
                // reinstalling. The UI uses this to gate the "Generate
                healthy: installed && !in_flight,
                experimental: p.experimental,
                status_message,
            }
        };
        out.push(summary);
    }
    Json(out)
}

async fn create_plan(
    State(_state): State<Arc<ApiState>>,
    Json(req): Json<CreateRenderRequest>,
) -> ApiResult<Json<RenderPlan>> {
    let runtime_id = resolve_runtime_id(req.runtime_profile);
    let plan = plan_render(&req, runtime_id)?;
    Ok(Json(plan))
}

#[derive(Serialize)]
struct CreateRenderResponse {
    id: String,
    status: &'static str,
    runtime_profile: String,
    segment_count: u32,
    created_at: String,
}

#[allow(clippy::too_many_lines)]
async fn create_render(
    State(state): State<Arc<ApiState>>,
    headers: HeaderMap,
    Json(req): Json<CreateRenderRequest>,
) -> ApiResult<(StatusCode, Json<CreateRenderResponse>)> {
    req.validate_field_bounds()
        .map_err(ExtensionError::InvalidRequest)?;

    if let Some(id) = req.input_image_artifact_id.clone() {
        let inputs_dir = state.inputs_dir.clone();
        let resolves = tokio::task::spawn_blocking(move || {
            crate::runner::resolve_input_image_path(&inputs_dir, &id).is_some()
        })
        .await
        .map_err(|e| ExtensionError::Internal(format!("input-image preflight join: {e}")))?;
        if !resolves {
            return Err(ApiError(ExtensionError::InvalidRequest(format!(
                "input_image_artifact_id '{}' does not resolve to an \
                 on-disk file; re-upload the reference image before \
                 submitting this render",
                req.input_image_artifact_id.as_deref().unwrap_or("")
            ))));
        }
    }

    let idempotency_key = headers
        .get("idempotency-key")
        .and_then(|v| v.to_str().ok())
        .map(str::to_string)
        .filter(|s| !s.is_empty());

    let request_hash = hash_create_render_request(&req);
    let _one_at_a_time = match idempotency_key {
        Some(_) => Some(state.keyed_creates.lock().await),
        None => None,
    };

    if let Some(ref key) = idempotency_key {
        if let Some(cached) = lookup_idempotent(&state.idempotency, key).await {
            if cached.request_hash != request_hash {
                // Same Idempotency-Key + different body → 422. Stripe-
                // compatible / RFC-draft semantics. Returning a stale
                return Err(ApiError(ExtensionError::InvalidRequest(format!(
                    "Idempotency-Key '{key}' was previously used with a \
                     different request body; supply a fresh key or replay \
                     the original request"
                ))));
            }
            return Ok((
                StatusCode::ACCEPTED,
                Json(CreateRenderResponse {
                    id: cached.run_id,
                    status: "queued",
                    runtime_profile: cached.runtime_profile,
                    segment_count: cached.segment_count,
                    created_at: cached.created_at.to_rfc3339(),
                }),
            ));
        }
    }

    let runtime_id = resolve_runtime_id(req.runtime_profile);
    let plan = plan_render(&req, runtime_id)?;

    let run_id = Ulid::new().to_string();
    let now = Utc::now();
    let project_id = req
        .project_id
        .clone()
        .unwrap_or_else(|| format!("inline-{run_id}"));

    let plan_json = serde_json::to_string(&plan)
        .map_err(|e| ExtensionError::Internal(format!("plan serialise: {e}")))?;
    let request_json = serde_json::to_string(&req)
        .map_err(|e| ExtensionError::Internal(format!("request serialise: {e}")))?;

    let run = RenderRunRow {
        id: run_id.clone(),
        project_id,
        status: "queued".into(),
        runtime_profile: Some(plan.runtime_profile.clone()),
        requested_duration_seconds: f64::from(plan.requested_duration_seconds),
        planned_duration_seconds: Some(f64::from(plan.planned_duration_seconds)),
        width: i64::from(plan.width),
        height: i64::from(plan.height),
        base_fps: i64::from(plan.base_fps),
        output_fps: i64::from(plan.output_fps),
        segment_count: i64::from(plan.segment_count),
        seed: req.seed.and_then(|s| i64::try_from(s).ok()),
        quality_preset: format!("{:?}", req.quality_preset).to_lowercase(),
        render_mode: "external_segments".into(),
        request_json,
        plan_json: Some(plan_json),
        error_code: None,
        error_message: None,
        final_artifact_id: None,
        created_at: now,
        started_at: None,
        completed_at: None,
        cancelled_at: None,
        restart_count: 0,
        // Snapshot the supervisor's restart cap at insert time so the
        // UI badge ("restart 1/3") reflects what THIS run is allowed
        max_restart_count: i64::from(crate::runner::max_restarts_from_env_public()),
        last_breach_reason: None,
    };
    state.repos.insert_run(&run).await?;

    let segments: Vec<RenderSegmentRow> = plan
        .segments
        .iter()
        .map(|seg| RenderSegmentRow {
            id: format!("{run_id}-seg{}", seg.index),
            run_id: run_id.clone(),
            segment_index: i64::from(seg.index),
            status: "queued".into(),
            start_time_seconds: f64::from(seg.start_time_seconds),
            duration_seconds: f64::from(seg.duration_seconds),
            overlap_seconds: f64::from(seg.overlap_seconds),
            frame_count: i64::from(seg.frame_count),
            seed: i64::try_from(seg.seed).ok(),
            prompt: Some(req.prompt.clone()),
            negative_prompt: req.negative_prompt.clone(),
            preview_artifact_id: None,
            raw_video_artifact_id: None,
            error_code: None,
            error_message: None,
            started_at: None,
            completed_at: None,
        })
        .collect();
    state.repos.insert_segments(&segments).await?;

    let runtime_id_owned = runtime_id.to_string();
    state.runner.spawn_render(
        run_id.clone(),
        runtime_id.to_string(),
        plan.clone(),
        req.prompt.clone(),
        req.negative_prompt.clone(),
        req.style_prompt.clone(),
        req.character_prompt.clone(),
        req.input_image_artifact_id.clone(),
        req.advanced.clone(),
    );

    if let Some(key) = idempotency_key {
        store_idempotent(
            &state.idempotency,
            key,
            IdempotencyEntry {
                run_id: run_id.clone(),
                runtime_profile: runtime_id_owned.clone(),
                segment_count: plan.segment_count,
                created_at: now,
                expires_at: Instant::now() + IDEMPOTENCY_TTL,
                request_hash,
            },
        )
        .await;
    }

    Ok((
        StatusCode::ACCEPTED,
        Json(CreateRenderResponse {
            id: run_id,
            status: "queued",
            runtime_profile: runtime_id_owned,
            segment_count: plan.segment_count,
            created_at: now.to_rfc3339(),
        }),
    ))
}

/// Look up a previously-cached idempotency key. Returns `None` when the
/// key is absent, expired, or the cache is empty. Expired entries are
/// reaped on read to keep memory bounded.
async fn lookup_idempotent(cache: &IdempotencyCache, key: &str) -> Option<IdempotencyEntry> {
    let mut guard = cache.lock().await;
    let now = Instant::now();
    if let Some(entry) = guard.get(key) {
        if entry.expires_at > now {
            let cached = entry.clone();
            drop(guard);
            return Some(cached);
        }
    }
    // Lazy reap of expired entries when we observe a miss.
    guard.retain(|_, e| e.expires_at > now);
    drop(guard);
    None
}

async fn store_idempotent(cache: &IdempotencyCache, key: String, entry: IdempotencyEntry) {
    let mut guard = cache.lock().await;
    // Evict oldest first when at cap (cheap O(n) scan; cap is small).
    if guard.len() >= IDEMPOTENCY_CAP {
        if let Some(oldest_key) = guard
            .iter()
            .min_by_key(|(_, e)| e.expires_at)
            .map(|(k, _)| k.clone())
        {
            guard.remove(&oldest_key);
        }
    }
    guard.insert(key, entry);
    drop(guard);
}

#[derive(Serialize)]
struct RenderStateResponse {
    id: String,
    project_id: String,
    status: String,
    runtime_profile: Option<String>,
    progress_percent: f32,
    segment_count: u32,
    completed_segments: u32,
    requested_duration_seconds: f64,
    planned_duration_seconds: Option<f64>,
    width: u32,
    height: u32,
    base_fps: u32,
    output_fps: u32,
    final_artifact_id: Option<String>,
    error_code: Option<String>,
    error_message: Option<String>,
    created_at: String,
    started_at: Option<String>,
    completed_at: Option<String>,
    segments: Vec<SegmentSummary>,
    /// Stored create request; `None` when the persisted JSON no longer parses.
    request: Option<CreateRenderRequest>,
    /// Rung 7L observability: how many transparent restarts the VRAM
    /// supervisor has triggered so far on this run. 0 for the common
    /// case (no VRAM pressure); non-zero means at least one halt+resume.
    restart_count: u32,
    /// Snapshot of the supervisor cap this run is running under. UI
    /// renders "restart 1/3" as `restart_count`/`max_restart_count`.
    max_restart_count: u32,
    /// Most recent VRAM-supervisor breach reason (human-readable, e.g.
    /// `frag_ratio=0.42 exceeded max=0.30`). `None` for runs that
    /// never breached. UI renders this as a tooltip on the restart
    /// badge so the operator can see *why* the chain restarted.
    last_breach_reason: Option<String>,
    /// Inference step of the running segment (in-memory; `None` when idle).
    current_step: Option<u32>,
    total_steps: Option<u32>,
    /// Post-process fallbacks reported by the worker's `ltx.video.done`.
    post_fallbacks: Vec<String>,
    /// GPU memory was short when the current attempt started; it may run many times slower.
    gpu_memory_low: bool,
}

#[derive(Serialize)]
struct SegmentSummary {
    index: u32,
    status: String,
    duration_seconds: f64,
    started_at: Option<String>,
    completed_at: Option<String>,
    tail_frame_url: Option<String>,
}

fn segment_last_frame(runs_dir: &std::path::Path, run_id: &str, index: u32) -> PathBuf {
    runs_dir
        .join(run_id)
        .join("work")
        .join("segments")
        .join(format!("{index:03}"))
        .join("last_frame.png")
}

/// Tail PNG and its confinement root: the live workdir copy, else the saved `tails/` copy.
fn segment_tail_source(
    runs_dir: &std::path::Path,
    run_id: &str,
    index: u32,
) -> Option<(PathBuf, PathBuf)> {
    let run_root = runs_dir.join(run_id);
    let live = segment_last_frame(runs_dir, run_id, index);
    if live.is_file() {
        return Some((live, run_root.join("work")));
    }
    let saved = run_root.join("tails").join(format!("{index:03}.png"));
    saved.is_file().then(|| (saved, run_root.join("tails")))
}

fn summarize_segment(
    runs_dir: &std::path::Path,
    run_id: &str,
    s: RenderSegmentRow,
) -> SegmentSummary {
    let index = u32::try_from(s.segment_index).unwrap_or(0);
    let tail_frame_url = segment_tail_source(runs_dir, run_id, index).map(|_| {
        format!("/api/v1/extensions/nexus.video.ltx23/renders/{run_id}/segments/{index}/tail")
    });
    SegmentSummary {
        index,
        status: s.status,
        duration_seconds: s.duration_seconds,
        started_at: s.started_at.map(|t| t.to_rfc3339()),
        completed_at: s.completed_at.map(|t| t.to_rfc3339()),
        tail_frame_url,
    }
}

async fn serve_segment_tail(
    State(state): State<Arc<ApiState>>,
    Path((run_id, index)): Path<(String, u32)>,
) -> ApiResult<Response> {
    validate_run_id(&run_id)?;
    let missing = || ExtensionError::NotFound(format!("tail frame {run_id}/{index}"));
    let (path, root) = segment_tail_source(&state.runs_dir, &run_id, index).ok_or_else(missing)?;
    let canonical = tokio::fs::canonicalize(&path)
        .await
        .map_err(|_| missing())?;
    let root = tokio::fs::canonicalize(&root)
        .await
        .map_err(|_| missing())?;
    let runs_root = tokio::fs::canonicalize(&state.runs_dir)
        .await
        .map_err(|_| missing())?;
    if !root.starts_with(&runs_root) || !canonical.starts_with(&root) {
        return Err(ApiError(missing()));
    }
    let bytes = tokio::fs::read(&canonical).await.map_err(|_| missing())?;
    Ok(Response::builder()
        .status(StatusCode::OK)
        .header(header::CONTENT_TYPE, "image/png")
        .header(header::CACHE_CONTROL, "no-store")
        .body(Body::from(bytes))
        .map_err(|e| ExtensionError::Internal(format!("response build: {e}")))?)
}

async fn get_render(
    State(state): State<Arc<ApiState>>,
    Path(run_id): Path<String>,
) -> ApiResult<Json<RenderStateResponse>> {
    validate_run_id(&run_id)?;
    let run = state.repos.get_run(&run_id).await?;
    let segments = state.repos.list_segments(&run_id).await?;
    let completed = u32::try_from(segments.iter().filter(|s| s.status == "completed").count())
        .unwrap_or(u32::MAX);

    #[allow(clippy::cast_precision_loss, clippy::cast_possible_truncation)]
    let progress = if run.segment_count > 0 {
        (f64::from(completed) / run.segment_count as f64).clamp(0.0, 1.0) as f32
    } else {
        0.0_f32
    };

    let live = state.runner.progress(&run_id);
    let request = serde_json::from_str::<CreateRenderRequest>(&run.request_json)
        .map_err(|e| tracing::warn!(run_id = %run.id, error = %e, "stored request_json unparsable"))
        .ok();
    Ok(Json(RenderStateResponse {
        id: run.id,
        project_id: run.project_id,
        status: run.status,
        runtime_profile: run.runtime_profile,
        progress_percent: progress * 100.0,
        segment_count: u32::try_from(run.segment_count).unwrap_or(0),
        completed_segments: completed,
        requested_duration_seconds: run.requested_duration_seconds,
        planned_duration_seconds: run.planned_duration_seconds,
        width: u32::try_from(run.width).unwrap_or(0),
        height: u32::try_from(run.height).unwrap_or(0),
        base_fps: u32::try_from(run.base_fps).unwrap_or(0),
        output_fps: u32::try_from(run.output_fps).unwrap_or(0),
        final_artifact_id: run.final_artifact_id,
        error_code: run.error_code,
        error_message: run.error_message,
        created_at: run.created_at.to_rfc3339(),
        started_at: run.started_at.map(|t| t.to_rfc3339()),
        completed_at: run.completed_at.map(|t| t.to_rfc3339()),
        restart_count: u32::try_from(run.restart_count).unwrap_or(0),
        max_restart_count: u32::try_from(run.max_restart_count).unwrap_or(0),
        last_breach_reason: run.last_breach_reason,
        request,
        current_step: live.current_step,
        total_steps: live.total_steps,
        post_fallbacks: live.post_fallbacks,
        gpu_memory_low: live.gpu_memory_low,
        segments: segments
            .into_iter()
            .map(|s| summarize_segment(&state.runs_dir, &run_id, s))
            .collect(),
    }))
}

const DEFAULT_HISTORY_LIMIT: u32 = 20;
const MAX_HISTORY_LIMIT: u32 = 100;

#[derive(Deserialize)]
struct ListRendersQuery {
    limit: Option<u32>,
    before: Option<String>,
    deployment_id: Option<String>,
}

async fn list_renders(
    State(state): State<Arc<ApiState>>,
    Query(q): Query<ListRendersQuery>,
) -> ApiResult<Json<RenderRunPage>> {
    let limit = q
        .limit
        .unwrap_or(DEFAULT_HISTORY_LIMIT)
        .clamp(1, MAX_HISTORY_LIMIT);
    let (before, before_id) = match q.before.as_deref() {
        None => (None, None),
        Some(raw) => {
            let (ts, id) = match raw.split_once(CURSOR_SEP) {
                Some((ts, id)) => (ts, Some(id.to_string())),
                None => (raw, None),
            };
            let ts = chrono::DateTime::parse_from_rfc3339(ts.trim())
                .map(|t| t.with_timezone(&Utc).to_rfc3339())
                .map_err(|e| {
                    ExtensionError::InvalidRequest(format!("bad 'before' cursor '{raw}': {e}"))
                })?;
            (Some(ts), id)
        }
    };
    Ok(Json(
        state
            .repos
            .list_run_summaries(
                limit,
                before.as_deref(),
                before_id.as_deref(),
                q.deployment_id.as_deref(),
            )
            .await?,
    ))
}

async fn cancel_render(
    State(state): State<Arc<ApiState>>,
    Path(run_id): Path<String>,
) -> ApiResult<StatusCode> {
    validate_run_id(&run_id)?;
    let run = state.repos.get_run(&run_id).await?;
    if matches!(run.status.as_str(), "completed" | "failed" | "cancelled") {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "cannot cancel run in terminal state '{}'",
            run.status
        ))));
    }
    // Signal the live render task first so the worker gets the cancel RPC
    // while it's still in-flight. The task itself flips the DB row to
    let outcome = state.runner.cancel(&run_id).await;
    if matches!(outcome, CancelOutcome::NotInFlight) {
        // Race guard: between `get_run` and this write the task may have
        // terminated naturally (completed/failed). The conditional-update
        state
            .repos
            .update_run_status_if_not_terminal(&run_id, "cancelled")
            .await?;
    }
    Ok(StatusCode::ACCEPTED)
}

async fn list_segments_handler(
    State(state): State<Arc<ApiState>>,
    Path(run_id): Path<String>,
) -> ApiResult<Json<Vec<SegmentSummary>>> {
    validate_run_id(&run_id)?;
    let segments = state.repos.list_segments(&run_id).await?;
    Ok(Json(
        segments
            .into_iter()
            .map(|s| summarize_segment(&state.runs_dir, &run_id, s))
            .collect(),
    ))
}

async fn retry_segment(
    State(state): State<Arc<ApiState>>,
    Path(run_id): Path<String>,
    Json(body): Json<RetrySegmentRequest>,
) -> ApiResult<StatusCode> {
    validate_run_id(&run_id)?;
    let run = state.repos.get_run(&run_id).await?;
    if run
        .runtime_profile
        .as_deref()
        .is_some_and(crate::resume::resumes_terminal_runs)
    {
        return resume_run(&state, run, body).await;
    }
    // Only failed segments are legitimate retry targets. Retrying a
    // segment of a completed/cancelled run would race the published
    if matches!(run.status.as_str(), "completed" | "cancelled") {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "cannot retry segment on run '{run_id}' in terminal state '{}'",
            run.status
        ))));
    }
    if state.runner.is_render_in_flight(&run_id).await {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "cannot retry segment for run '{run_id}' while a full render or another retry \
             is in flight; cancel the run first or wait for it to terminate"
        ))));
    }
    let plan = parse_plan_for_retry(&run)?;
    let segment_count = plan.segments.len();
    let seg_index = usize::try_from(body.segment_index).map_err(|_| {
        ExtensionError::InvalidRequest(format!(
            "segment_index {} not addressable",
            body.segment_index
        ))
    })?;
    if seg_index >= segment_count {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "segment_index {} out of range; run has {segment_count} segments",
            body.segment_index
        ))));
    }
    let request = parse_request_for_retry(&run)?;
    let prompt = body
        .prompt_override
        .clone()
        .unwrap_or_else(|| request.prompt.clone());
    let runtime_id = run.runtime_profile.clone().ok_or_else(|| {
        ExtensionError::InvalidRequest(format!(
            "run '{run_id}' has no runtime_profile stored; cannot retry safely \
             (would risk overwriting real artifacts with the fake pipeline)"
        ))
    })?;

    state
        .repos
        .update_segment_status(&run_id, i64::from(body.segment_index), "queued", None)
        .await?;

    let spawn_outcome = state
        .runner
        .spawn_retry_segment(
            run_id,
            runtime_id,
            plan,
            body.segment_index,
            prompt,
            request.negative_prompt.clone(),
            request.style_prompt.clone(),
            request.character_prompt.clone(),
            request.input_image_artifact_id.clone(),
            request.advanced.clone(),
        )
        .await;

    match spawn_outcome {
        RetrySpawnOutcome::Accepted => Ok(StatusCode::ACCEPTED),
        RetrySpawnOutcome::Duplicate => Err(ApiError(ExtensionError::InvalidRequest(
            "a retry for this segment is already in flight".into(),
        ))),
    }
}

/// LTX-2.5 retry: reopen a failed/cancelled run and resume its chain from `segment_index`.
///
/// Refusals are 409 (`Conflict`); an index past the segment count is a 400. A fully finished run
/// resumes finalize-only (stitch and post) for any index in `0..=N`. The resumed chain
/// re-stitches every segment and completes the run like a normal render.
async fn resume_run(
    state: &ApiState,
    run: RenderRunRow,
    body: RetrySegmentRequest,
) -> ApiResult<StatusCode> {
    let run_id = run.id.clone();
    if state.runner.is_render_in_flight(&run_id).await {
        return Err(ApiError(ExtensionError::Conflict(format!(
            "run '{run_id}' is still rendering; wait for it to stop before resuming"
        ))));
    }
    let retention = state.runner.lock_retention().await;
    let plan = parse_plan_for_retry(&run)?;
    let segment_count = u32::try_from(plan.segments.len()).unwrap_or(u32::MAX);
    if body.segment_index > segment_count {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "segment_index {} out of range; run has {segment_count} segments",
            body.segment_index
        ))));
    }
    let segments = state.repos.list_segments(&run_id).await?;
    let workdir = state.runs_dir.join(&run_id).join("work");
    let point = crate::resume::check_resume(
        &run.status,
        &segments,
        body.segment_index,
        &workdir,
        segment_count,
    )?;
    let offset = point.offset(segment_count);
    let request = parse_request_for_retry(&run)?;
    let profile = run.runtime_profile.clone().unwrap_or_default();
    let reopened = state
        .repos
        .reopen_for_resume(&run_id, i64::from(offset))
        .await?;
    drop(retention);
    if !reopened {
        return Err(ApiError(ExtensionError::Conflict(format!(
            "run '{run_id}' changed state before the resume landed; refresh and retry"
        ))));
    }
    state.runner.spawn_resume(
        run_id,
        profile,
        plan,
        body.prompt_override.unwrap_or(request.prompt),
        request.negative_prompt,
        request.style_prompt,
        request.character_prompt,
        request.input_image_artifact_id,
        request.advanced,
        offset,
    );
    Ok(StatusCode::ACCEPTED)
}

/// Non-cryptographic fingerprint over the request body.
///
/// Used by the idempotency cache to distinguish "same key, same body"
/// (legitimate retry) from "same key, different body" (client bug /
/// collision). Returns 0 when JSON serialisation fails; the caller
/// still stores the entry, but every comparison against a freshly-
/// computed 0 hash would falsely match — that's acceptable because
/// (a) `serde_json` on our Serialize-derived types essentially never
/// fails, and (b) the idempotency check is best-effort, not a
/// security boundary.
fn hash_create_render_request(req: &CreateRenderRequest) -> u64 {
    use std::hash::{DefaultHasher, Hash, Hasher};
    let Ok(canonical) = serde_json::to_string(req) else {
        return 0;
    };
    let mut hasher = DefaultHasher::new();
    canonical.hash(&mut hasher);
    hasher.finish()
}

/// Run IDs must be safe to use as filesystem path components and as
/// JSON-RPC `request_id` values. The HTTP layer already constrains
/// callers to a `Path<String>` extracted from the URL, but downstream
/// the value flows into `cfg.runs_dir.join(run_id)` so we enforce the
/// shape explicitly: ULID-class characters plus a couple of legacy
/// fixtures (test runs use `run_test_*`).
fn validate_run_id(run_id: &str) -> ApiResult<()> {
    if run_id.is_empty() || run_id.len() > 64 {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "run_id length out of range (1..=64); got {} chars",
            run_id.len()
        ))));
    }
    let ok = run_id
        .chars()
        .all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '-');
    if !ok {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "run_id '{run_id}' contains characters outside [A-Za-z0-9_-]"
        ))));
    }
    Ok(())
}

fn parse_plan_for_retry(run: &RenderRunRow) -> ApiResult<RenderPlan> {
    let plan_json = run.plan_json.as_deref().ok_or_else(|| {
        ExtensionError::InvalidRequest(format!(
            "run '{}' has no stored plan; cannot retry segment",
            run.id
        ))
    })?;
    serde_json::from_str(plan_json).map_err(|e| {
        ExtensionError::Internal(format!("deserialise plan for run '{}': {e}", run.id)).into()
    })
}

fn parse_request_for_retry(run: &RenderRunRow) -> ApiResult<CreateRenderRequest> {
    serde_json::from_str(&run.request_json).map_err(|e| {
        ExtensionError::Internal(format!("deserialise request for run '{}': {e}", run.id)).into()
    })
}

#[derive(serde::Deserialize)]
struct RetrySegmentRequest {
    segment_index: u32,
    prompt_override: Option<String>,
}

/// Accepted MIME types for the input-image upload route.
///
/// Mirrors the `image_to_long_video.yaml` recipe declaration. Every
/// allowed type also has a `magic_signature` arm in `sniff_image_kind`
/// so a renamed `.exe` posing as `image/png` is rejected before the
/// bytes hit disk.
const ACCEPTED_INPUT_MIMES: &[&str] = &["image/png", "image/jpeg", "image/webp"];

/// Decoded image kind, in step with `ACCEPTED_INPUT_MIMES`.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum InputImageKind {
    Png,
    Jpeg,
    Webp,
}

impl InputImageKind {
    const fn mime(self) -> &'static str {
        match self {
            Self::Png => "image/png",
            Self::Jpeg => "image/jpeg",
            Self::Webp => "image/webp",
        }
    }

    const fn extension(self) -> &'static str {
        match self {
            Self::Png => "png",
            Self::Jpeg => "jpg",
            Self::Webp => "webp",
        }
    }
}

/// Probe the first few bytes for an image signature.
///
/// Returns `Some(kind)` when the magic bytes match a supported format.
/// Rejecting an unrecognised payload at this layer (rather than letting
/// PIL decide later in the worker) gives the operator an actionable 400
/// instead of an opaque worker crash.
fn sniff_image_kind(bytes: &[u8]) -> Option<InputImageKind> {
    if bytes.starts_with(b"\x89PNG\r\n\x1a\n") {
        return Some(InputImageKind::Png);
    }
    if bytes.starts_with(b"\xFF\xD8\xFF") {
        return Some(InputImageKind::Jpeg);
    }
    if bytes.len() >= 12 && &bytes[0..4] == b"RIFF" && &bytes[8..12] == b"WEBP" {
        return Some(InputImageKind::Webp);
    }
    None
}

#[derive(Serialize)]
struct UploadInputImageResponse {
    artifact_id: String,
    mime: &'static str,
    byte_length: u64,
    sha256: String,
}

/// `POST /api/v1/extensions/nexus.video.ltx23/input-images`
///
/// Accepts a single `image` multipart field, writes it to
/// `<inputs_dir>/ltx23-input-<ulid>.<ext>`, and returns the
/// server-issued artifact id. The artifact id is then submitted as
/// `CreateRenderRequest::input_image_artifact_id` on `POST /renders`
/// and resolved back to the on-disk path by the runner.
///
/// Mirrors the multipart pattern of
/// `extensions/builtin/emotion-tts/rust/src/router/voice_assets.rs::upload`,
/// scaled down for a single image (8 MB cap vs 64 MB for audio).
async fn upload_input_image(
    State(state): State<Arc<ApiState>>,
    mut multipart: Multipart,
) -> ApiResult<(StatusCode, Json<UploadInputImageResponse>)> {
    let mut payload: Option<Vec<u8>> = None;
    let mut declared_mime: Option<String> = None;

    while let Some(field) = multipart
        .next_field()
        .await
        .map_err(|e| ExtensionError::InvalidRequest(format!("multipart: {e}")))?
    {
        let name = field.name().map(String::from).unwrap_or_default();
        if name == "image" {
            declared_mime = field.content_type().map(String::from);
            let bytes = field
                .bytes()
                .await
                .map_err(|e| ExtensionError::InvalidRequest(format!("read field 'image': {e}")))?;
            payload = Some(bytes.to_vec());
        } else {
            // Drain unrecognised fields so multipart parsing stays
            // happy; ignore their content. Same posture as emotion-tts.
            let _ = field.bytes().await;
        }
    }

    let bytes =
        payload.ok_or_else(|| ExtensionError::InvalidRequest("missing field: image".into()))?;
    if bytes.is_empty() {
        return Err(ApiError(ExtensionError::InvalidRequest(
            "image payload is empty".into(),
        )));
    }

    let declared = declared_mime.as_deref().unwrap_or("");
    if !declared.is_empty() && !ACCEPTED_INPUT_MIMES.contains(&declared) {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "Content-Type '{declared}' is not an accepted image type; \
             allowed: {ACCEPTED_INPUT_MIMES:?}"
        ))));
    }

    let kind = sniff_image_kind(&bytes).ok_or_else(|| {
        ExtensionError::InvalidRequest(
            "payload does not start with a recognised image signature (PNG/JPEG/WEBP)".into(),
        )
    })?;
    if !declared.is_empty() && declared != kind.mime() {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "Content-Type '{declared}' disagrees with payload magic bytes \
             ({}); refusing upload",
            kind.mime()
        ))));
    }

    let artifact_id = format!("ltx23-input-{}", Ulid::new());
    let dest = state
        .inputs_dir
        .join(format!("{artifact_id}.{}", kind.extension()));

    tokio::fs::write(&dest, &bytes).await.map_err(|e| {
        ExtensionError::Internal(format!("persist input image to {}: {e}", dest.display()))
    })?;

    let sha256 = hex_lower(Sha256::digest(&bytes).as_slice());
    #[allow(clippy::cast_possible_truncation)]
    let byte_length = bytes.len() as u64;

    Ok((
        StatusCode::CREATED,
        Json(UploadInputImageResponse {
            artifact_id,
            mime: kind.mime(),
            byte_length,
            sha256,
        }),
    ))
}

/// Hex-encode bytes without pulling a fourth crate (`hex`).
fn hex_lower(bytes: &[u8]) -> String {
    let mut out = String::with_capacity(bytes.len() * 2);
    for b in bytes {
        use std::fmt::Write;
        write!(&mut out, "{b:02x}").expect("write to string never fails");
    }
    out
}

async fn serve_artifact(
    State(state): State<Arc<ApiState>>,
    Path(artifact_id): Path<String>,
) -> ApiResult<Response> {
    let run_id = artifact_id
        .strip_prefix("ltx23-run-")
        .and_then(|s| s.strip_suffix("-final"))
        .ok_or_else(|| ExtensionError::NotFound(format!("artifact {artifact_id}")))?;
    // Defense-in-depth: validate the extracted run_id before joining it
    // onto runs_dir. axum URL-decodes path segments, so without this a
    validate_run_id(run_id)?;

    let path = state.runs_dir.join(run_id).join("final.mp4");
    // Belt + braces: after the join, canonicalise and verify the result
    // is still a descendant of runs_dir. Catches any traversal that
    let canonical = tokio::fs::canonicalize(&path)
        .await
        .map_err(|e| ExtensionError::NotFound(format!("artifact file: {e}")))?;
    let runs_root = tokio::fs::canonicalize(&state.runs_dir)
        .await
        .map_err(|e| ExtensionError::Internal(format!("runs_dir canonicalize: {e}")))?;
    if !canonical.starts_with(&runs_root) {
        return Err(ApiError(ExtensionError::NotFound(format!(
            "artifact {artifact_id}"
        ))));
    }

    // Stream the response body instead of reading the whole file into
    // memory. A multi-minute LTX render lands at ~50-200 MB; the
    let file = tokio::fs::File::open(&canonical)
        .await
        .map_err(|e| ExtensionError::NotFound(format!("artifact file: {e}")))?;
    let metadata = file
        .metadata()
        .await
        .map_err(|e| ExtensionError::Internal(format!("artifact stat: {e}")))?;
    let content_length = metadata.len();
    let stream = tokio_util::io::ReaderStream::new(file);

    Ok(Response::builder()
        .status(StatusCode::OK)
        .header(header::CONTENT_TYPE, "video/mp4")
        .header(header::CONTENT_LENGTH, content_length.to_string())
        .header(header::ACCEPT_RANGES, "bytes")
        .header(
            header::CONTENT_DISPOSITION,
            format!("inline; filename=\"{artifact_id}.mp4\""),
        )
        .body(Body::from_stream(stream))
        .map_err(|e| ExtensionError::Internal(format!("response build: {e}")))?)
}

const INPUT_IMAGE_EXTENSIONS: [(&str, &str); 3] = [
    ("png", "image/png"),
    ("jpg", "image/jpeg"),
    ("webp", "image/webp"),
];

async fn serve_input_image(
    State(state): State<Arc<ApiState>>,
    Path(artifact_id): Path<String>,
) -> ApiResult<Response> {
    if !is_valid_input_artifact_id(&artifact_id) {
        return Err(ApiError(ExtensionError::InvalidRequest(format!(
            "invalid input artifact id '{artifact_id}'"
        ))));
    }
    let inputs_root = tokio::fs::canonicalize(&state.inputs_dir)
        .await
        .map_err(|e| ExtensionError::Internal(format!("inputs_dir canonicalize: {e}")))?;
    for (ext, mime) in INPUT_IMAGE_EXTENSIONS {
        let Ok(path) =
            tokio::fs::canonicalize(inputs_root.join(format!("{artifact_id}.{ext}"))).await
        else {
            continue;
        };
        if !path.starts_with(&inputs_root) {
            continue;
        }
        let bytes = tokio::fs::read(&path)
            .await
            .map_err(|e| ExtensionError::NotFound(format!("input image file: {e}")))?;
        return Ok(Response::builder()
            .status(StatusCode::OK)
            .header(header::CONTENT_TYPE, mime)
            .header(header::CONTENT_LENGTH, bytes.len().to_string())
            .header(header::CACHE_CONTROL, "private, max-age=86400")
            .body(Body::from(bytes))
            .map_err(|e| ExtensionError::Internal(format!("response build: {e}")))?);
    }
    Err(ApiError(ExtensionError::NotFound(format!(
        "input image {artifact_id}"
    ))))
}

#[allow(dead_code)]
pub(crate) const fn _resolved_runtime_unused(_p: RuntimeProfilePreference) {}

pub(crate) type ApiResult<T> = std::result::Result<T, ApiError>;

pub(crate) struct ApiError(pub(crate) ExtensionError);

impl From<ExtensionError> for ApiError {
    fn from(err: ExtensionError) -> Self {
        Self(err)
    }
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        let (status, code) = match &self.0 {
            ExtensionError::InvalidRequest(_) | ExtensionError::PlanInvalid(_) => {
                (StatusCode::BAD_REQUEST, self.0.code())
            }
            ExtensionError::NotFound(_) => (StatusCode::NOT_FOUND, ExtensionErrorCode::NotFound),
            ExtensionError::RuntimeUnavailable(_)
            | ExtensionError::DriverTooOld(_)
            | ExtensionError::GpuNotSupported(_)
            | ExtensionError::ModelMissing(_) => (StatusCode::SERVICE_UNAVAILABLE, self.0.code()),
            ExtensionError::VramBudgetExceeded(_) => (
                StatusCode::PAYLOAD_TOO_LARGE,
                ExtensionErrorCode::VramBudgetExceeded,
            ),
            ExtensionError::RenderCancelled => {
                (StatusCode::CONFLICT, ExtensionErrorCode::RenderCancelled)
            }
            ExtensionError::Conflict(_) => (StatusCode::CONFLICT, ExtensionErrorCode::Conflict),
            ExtensionError::RenderFailed(_)
            | ExtensionError::Internal(_)
            | ExtensionError::Storage(_) => (StatusCode::INTERNAL_SERVER_ERROR, self.0.code()),
        };

        (
            status,
            Json(serde_json::json!({
                "code": code,
                "message": self.0.to_string(),
            })),
        )
            .into_response()
    }
}

#[cfg(test)]
mod tests {
    #[test]
    fn idempotency_fingerprint_includes_deployment_binding() {
        let mut request: crate::schemas::CreateRenderRequest =
            serde_json::from_value(serde_json::json!({"prompt": "Test", "duration_seconds": 5}))
                .unwrap();
        let unassigned = super::hash_create_render_request(&request);
        request.deployment_id = Some("dep-a".into());
        let first = super::hash_create_render_request(&request);
        request.deployment_id = Some("dep-b".into());
        assert_ne!(unassigned, first);
        assert_ne!(first, super::hash_create_render_request(&request));
    }
    use super::*;

    #[test]
    fn validate_run_id_accepts_ulid_shape() {
        assert!(validate_run_id("01JABCDEFGHJKMNPQRSTVWXYZ0").is_ok());
        assert!(validate_run_id("run_test_001").is_ok());
        assert!(validate_run_id("abc-def_123").is_ok());
    }

    #[test]
    fn validate_run_id_rejects_path_traversal() {
        assert!(validate_run_id("../escape").is_err());
        assert!(validate_run_id("with/slash").is_err());
        assert!(validate_run_id("with\\back").is_err());
        assert!(validate_run_id("has.dot").is_err());
        assert!(validate_run_id("has space").is_err());
    }

    #[test]
    fn validate_run_id_rejects_empty_or_oversized() {
        assert!(validate_run_id("").is_err());
        assert!(validate_run_id(&"x".repeat(65)).is_err());
    }

    fn mk_cache() -> IdempotencyCache {
        Arc::new(AsyncMutex::new(HashMap::new()))
    }

    fn mk_entry(run_id: &str, ttl: Duration) -> IdempotencyEntry {
        IdempotencyEntry {
            run_id: run_id.into(),
            runtime_profile: "nexus.video.ltx23.fake".into(),
            segment_count: 1,
            created_at: chrono::Utc::now(),
            expires_at: Instant::now() + ttl,
            request_hash: 0,
        }
    }

    #[tokio::test]
    async fn lookup_idempotent_returns_cached_entry_inside_ttl() {
        let cache = mk_cache();
        store_idempotent(&cache, "key-abc".into(), mk_entry("run-1", IDEMPOTENCY_TTL)).await;
        let hit = lookup_idempotent(&cache, "key-abc").await;
        assert_eq!(hit.map(|e| e.run_id), Some("run-1".into()));
    }

    #[tokio::test]
    async fn lookup_idempotent_misses_after_ttl_expires() {
        let cache = mk_cache();
        // 1ms TTL → guaranteed-expired by the time we look it up.
        store_idempotent(
            &cache,
            "stale".into(),
            mk_entry("run-x", Duration::from_millis(1)),
        )
        .await;
        tokio::time::sleep(Duration::from_millis(10)).await;
        assert!(lookup_idempotent(&cache, "stale").await.is_none());
    }

    #[tokio::test]
    async fn lookup_reaps_expired_entries_on_miss() {
        let cache = mk_cache();
        store_idempotent(
            &cache,
            "old".into(),
            mk_entry("run-old", Duration::from_millis(1)),
        )
        .await;
        store_idempotent(
            &cache,
            "fresh".into(),
            mk_entry("run-fresh", IDEMPOTENCY_TTL),
        )
        .await;
        tokio::time::sleep(Duration::from_millis(10)).await;
        // Miss on an unrelated key triggers a reap pass.
        assert!(lookup_idempotent(&cache, "absent").await.is_none());
        // Stale entry should be gone; fresh one should remain.
        let guard = cache.lock().await;
        let old_gone = !guard.contains_key("old");
        let fresh_kept = guard.contains_key("fresh");
        drop(guard);
        assert!(old_gone);
        assert!(fresh_kept);
    }

    #[tokio::test]
    async fn store_evicts_oldest_when_at_cap() {
        let cache = mk_cache();
        // Fill the cache to cap; the inserted entries have monotonic
        // expiry instants, so the "oldest" is the first inserted.
        for i in 0..IDEMPOTENCY_CAP {
            store_idempotent(
                &cache,
                format!("k{i}"),
                mk_entry(
                    &format!("run-{i}"),
                    IDEMPOTENCY_TTL + Duration::from_millis(i as u64),
                ),
            )
            .await;
        }
        assert_eq!(cache.lock().await.len(), IDEMPOTENCY_CAP);

        // One more push triggers eviction.
        store_idempotent(
            &cache,
            "overflow".into(),
            mk_entry("run-overflow", IDEMPOTENCY_TTL * 2),
        )
        .await;
        let guard = cache.lock().await;
        let len = guard.len();
        let k0_gone = !guard.contains_key("k0");
        let overflow_present = guard.contains_key("overflow");
        drop(guard);
        assert_eq!(len, IDEMPOTENCY_CAP);
        assert!(k0_gone, "oldest entry should have been evicted");
        assert!(overflow_present);
    }
}
