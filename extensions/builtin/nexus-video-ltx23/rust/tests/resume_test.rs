//! LTX-2.5 retry-as-resume: admission (409s), the reopen transition, and the unchanged legacy path.

use std::path::PathBuf;
use std::sync::Arc;

use axum::body::Body;
use axum::http::{header, Request, StatusCode};
use axum::Router;
use http_body_util::BodyExt;
use nexus_video_ltx23_extension::api::{router, ApiState};
use nexus_video_ltx23_extension::profile_install::ProfileInstallService;
use nexus_video_ltx23_extension::run_progress::RunProgressStore;
use nexus_video_ltx23_extension::runner::{Runner, RunnerConfig};
use nexus_video_ltx23_extension::storage::{RenderRunRow, RenderSegmentRow, Repos};
use nexus_video_ltx23_extension::{plan_render, CreateRenderRequest};
use serde_json::{json, Value};
use sqlx::sqlite::SqlitePoolOptions;
use tower::ServiceExt;

const LTX25: &str = "nexus.video.ltx23.rtx50-ltx25-nvfp4";
const FAKE: &str = "nexus.video.ltx23.fake";
const RUN: &str = "run_resume_1";

struct Harness {
    app: Router,
    repos: Repos,
    runs_dir: PathBuf,
    _tmp: tempfile::TempDir,
}

async fn build_app() -> Harness {
    let tmp = tempfile::tempdir().expect("tempdir");
    let runs_dir = tmp.path().join("runs");
    let inputs_dir = tmp.path().join("inputs");
    std::fs::create_dir_all(&runs_dir).expect("mkdir runs");
    std::fs::create_dir_all(&inputs_dir).expect("mkdir inputs");
    let pool = SqlitePoolOptions::new()
        .max_connections(4)
        .connect("sqlite::memory:")
        .await
        .expect("open sqlite");
    apply_test_migrations(&pool).await;
    let repos = Repos::from_pool(pool);
    let factory = || {
        Arc::new(nexus_video_ltx23_extension::lease::LtxLeaseFactory::new(
            PathBuf::from("/nonexistent-ext"),
            PathBuf::from("/nonexistent-data"),
        ))
    };
    let (notification_buffer, _flusher) =
        nexus_video_ltx23_extension::notification_buffer::NotificationBuffer::new(
            repos.clone(),
            nexus_video_ltx23_extension::notification_buffer::DEFAULT_FLUSH_INTERVAL,
        );
    let runner = Runner::new(RunnerConfig {
        runs_dir: runs_dir.clone(),
        inputs_dir: inputs_dir.clone(),
        repos: repos.clone(),
        factory: factory(),
        vram_supervisor: nexus_video_ltx23_extension::vram_supervisor::VramSupervisor::default(),
        notification_buffer,
        progress: RunProgressStore::default(),
        journal: nexus_video_ltx23_extension::run_logs::RunJournal::default(),
    });
    let install = ProfileInstallService::new(factory(), tmp.path().to_path_buf(), None);
    let state = ApiState::new(
        repos.clone(),
        runner,
        runs_dir.clone(),
        inputs_dir,
        "0.1.0-test",
        install,
    );
    Harness {
        app: router(state),
        repos,
        runs_dir,
        _tmp: tmp,
    }
}

async fn apply_test_migrations(pool: &sqlx::SqlitePool) {
    for migration in nexus_video_ltx23_extension::migrations::MIGRATIONS {
        sqlx::raw_sql(migration.sql)
            .execute(pool)
            .await
            .expect("apply migration");
    }
}

/// Seed a run whose first 3 segments on `profile` with the given run + per-segment statuses.
async fn seed(h: &Harness, profile: &str, run_status: &str, segment_statuses: [&str; 3]) {
    let req: CreateRenderRequest =
        serde_json::from_value(json!({ "prompt": "a fox walks", "duration_seconds": 15.0 }))
            .expect("request");
    let plan = plan_render(&req, profile).expect("plan");
    let now = chrono::Utc::now();
    let finished = matches!(run_status, "failed" | "completed").then_some(now);
    h.repos
        .insert_run(&RenderRunRow {
            id: RUN.into(),
            project_id: "p".into(),
            status: run_status.into(),
            runtime_profile: Some(profile.into()),
            requested_duration_seconds: 15.0,
            planned_duration_seconds: Some(15.0),
            width: 64,
            height: 64,
            base_fps: 24,
            output_fps: 24,
            segment_count: 3,
            seed: None,
            quality_preset: "balanced".into(),
            render_mode: "external_segments".into(),
            request_json: serde_json::to_string(&req).expect("req json"),
            plan_json: Some(serde_json::to_string(&plan).expect("plan json")),
            error_code: (run_status == "failed").then(|| "render_failed".into()),
            error_message: (run_status == "failed").then(|| "denoise blew up".into()),
            final_artifact_id: None,
            created_at: now,
            started_at: Some(now),
            completed_at: finished,
            cancelled_at: None,
            restart_count: 2,
            max_restart_count: 3,
            last_breach_reason: Some("num_ooms=7".into()),
        })
        .await
        .expect("insert run");
    let segments: Vec<RenderSegmentRow> = segment_statuses
        .iter()
        .zip(0_i64..)
        .map(|(status, i)| RenderSegmentRow {
            id: format!("seg-{i}"),
            run_id: RUN.into(),
            segment_index: i,
            status: (*status).into(),
            start_time_seconds: 0.0,
            duration_seconds: 5.0,
            overlap_seconds: 0.0,
            frame_count: 121,
            seed: None,
            prompt: None,
            negative_prompt: None,
            preview_artifact_id: None,
            raw_video_artifact_id: None,
            error_code: None,
            error_message: None,
            started_at: Some(now),
            completed_at: (*status == "completed" || *status == "failed").then_some(now),
        })
        .collect();
    h.repos.insert_segments(&segments).await.expect("segments");
}

fn stage_segment(h: &Harness, index: u32) {
    let dir = h
        .runs_dir
        .join(RUN)
        .join("work")
        .join("segments")
        .join(format!("{index:03}"));
    std::fs::create_dir_all(&dir).expect("mkdir segment");
    std::fs::write(dir.join("raw.mp4"), b"mp4").expect("raw");
    std::fs::write(dir.join("last_frame.png"), b"png").expect("tail");
}

async fn retry(h: &Harness, index: u32) -> (StatusCode, Value) {
    let req = Request::builder()
        .method("POST")
        .uri(format!("/renders/{RUN}/retry-segment"))
        .header(header::CONTENT_TYPE, "application/json")
        .body(Body::from(json!({ "segment_index": index }).to_string()))
        .expect("request");
    let res = h.app.clone().oneshot(req).await.expect("router");
    let status = res.status();
    let bytes = res.into_body().collect().await.expect("body").to_bytes();
    (
        status,
        serde_json::from_slice(&bytes).unwrap_or(Value::Null),
    )
}

async fn segment_statuses(h: &Harness) -> Vec<String> {
    let segs = h.repos.list_segments(RUN).await.expect("segments");
    segs.into_iter().map(|s| s.status).collect()
}

#[tokio::test]
async fn ltx25_failed_run_resume_is_accepted_and_requeues_from_k() {
    let h = build_app().await;
    seed(&h, LTX25, "failed", ["completed", "failed", "rendering"]).await;
    stage_segment(&h, 0);

    let (status, _) = retry(&h, 1).await;

    assert_eq!(status, StatusCode::ACCEPTED);
    assert_eq!(
        segment_statuses(&h).await,
        ["completed", "queued", "queued"]
    );
}

#[tokio::test]
async fn ltx25_cancelled_run_resumes_from_its_unfinished_segment() {
    let h = build_app().await;
    seed(&h, LTX25, "cancelled", ["completed", "rendering", "queued"]).await;
    stage_segment(&h, 0);

    let (status, _) = retry(&h, 1).await;

    assert_eq!(status, StatusCode::ACCEPTED);
    assert_eq!(
        segment_statuses(&h).await,
        ["completed", "queued", "queued"]
    );
}

#[tokio::test]
async fn reopen_for_resume_clears_the_error_and_restarts_and_requeues_from_k() {
    let h = build_app().await;
    seed(&h, LTX25, "failed", ["completed", "failed", "queued"]).await;

    assert!(h.repos.reopen_for_resume(RUN, 1).await.expect("reopen"));

    let run = h.repos.get_run(RUN).await.expect("run");
    assert_eq!(run.status, "waiting_for_runtime");
    assert_eq!((run.error_code, run.error_message), (None, None));
    assert_eq!((run.completed_at, run.cancelled_at), (None, None));
    assert_eq!((run.restart_count, run.last_breach_reason), (0, None));
    let segs = h.repos.list_segments(RUN).await.expect("segments");
    assert!(
        segs[0].completed_at.is_some(),
        "segments before k keep their history"
    );
    for seg in &segs[1..] {
        assert_eq!(seg.status, "queued");
        assert_eq!((seg.started_at, seg.completed_at), (None, None));
    }
    assert!(
        !h.repos
            .reopen_for_resume(RUN, 1)
            .await
            .expect("second reopen"),
        "a reopened run is no longer resumable"
    );
}

#[tokio::test]
async fn ltx25_resume_of_a_live_run_is_a_conflict() {
    let h = build_app().await;
    seed(&h, LTX25, "rendering", ["completed", "failed", "queued"]).await;
    stage_segment(&h, 0);

    let (status, body) = retry(&h, 1).await;

    assert_eq!(status, StatusCode::CONFLICT);
    assert!(body["message"]
        .as_str()
        .unwrap_or("")
        .contains("only a failed or cancelled run"));
    assert_eq!(
        segment_statuses(&h).await,
        ["completed", "failed", "queued"]
    );
}

#[tokio::test]
async fn ltx25_resume_of_a_completed_run_or_segment_is_a_conflict() {
    let h = build_app().await;
    seed(&h, LTX25, "failed", ["completed", "failed", "queued"]).await;
    stage_segment(&h, 0);
    let (status, body) = retry(&h, 0).await;
    assert_eq!(status, StatusCode::CONFLICT);
    assert!(body["message"]
        .as_str()
        .unwrap_or("")
        .contains("already completed"));

    let done = build_app().await;
    seed(
        &done,
        LTX25,
        "completed",
        ["completed", "completed", "completed"],
    )
    .await;
    let (status, _) = retry(&done, 2).await;
    assert_eq!(status, StatusCode::CONFLICT);
}

#[tokio::test]
async fn ltx25_resume_after_earlier_segments_are_gone_is_a_conflict() {
    let h = build_app().await;
    seed(&h, LTX25, "failed", ["completed", "completed", "failed"]).await;
    stage_segment(&h, 0);

    let (status, body) = retry(&h, 2).await;

    assert_eq!(status, StatusCode::CONFLICT);
    assert_eq!(
        body["message"],
        "conflict: segments before 2 are gone; start a new render"
    );
    let run = h.repos.get_run(RUN).await.expect("run");
    assert_eq!(
        run.status, "failed",
        "a refused resume must not reopen the run"
    );
}

#[tokio::test]
async fn non_ltx25_retry_keeps_its_legacy_answers() {
    let h = build_app().await;
    seed(&h, FAKE, "cancelled", ["completed", "failed", "queued"]).await;
    let (status, _) = retry(&h, 1).await;
    assert_eq!(status, StatusCode::BAD_REQUEST);

    let failed = build_app().await;
    seed(&failed, FAKE, "failed", ["completed", "failed", "queued"]).await;
    let (status, _) = retry(&failed, 1).await;
    assert_eq!(status, StatusCode::ACCEPTED);
}

#[tokio::test]
async fn a_render_cut_off_by_a_restart_becomes_failed_and_can_be_resumed() {
    let h = build_app().await;
    seed(&h, LTX25, "rendering", ["completed", "rendering", "queued"]).await;

    assert_eq!(h.repos.settle_interrupted().await.unwrap(), 1);
    assert_eq!(h.repos.settle_interrupted().await.unwrap(), 0);

    let run = h.repos.get_run(RUN).await.unwrap();
    assert_eq!(run.status, "failed");
    assert_eq!(run.error_code.as_deref(), Some("interrupted"));
    assert!(run.completed_at.is_some());
    let segments = h.repos.list_segments(RUN).await.unwrap();
    let statuses: Vec<&str> = segments.iter().map(|s| s.status.as_str()).collect();
    assert_eq!(statuses, ["completed", "failed", "queued"]);
    assert!(h.repos.reopen_for_resume(RUN, 1).await.unwrap());
}

#[tokio::test]
async fn finished_renders_are_untouched_at_startup() {
    let h = build_app().await;
    seed(&h, LTX25, "completed", ["completed"; 3]).await;

    assert_eq!(h.repos.settle_interrupted().await.unwrap(), 0);
    assert_eq!(h.repos.get_run(RUN).await.unwrap().status, "completed");
}
