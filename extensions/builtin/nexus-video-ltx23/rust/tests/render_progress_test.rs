//! Integration tests for render progress fields and the segment tail-frame route.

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
use serde_json::Value;
use sqlx::sqlite::SqlitePoolOptions;
use tower::ServiceExt;

const TEST_EXTENSION_VERSION: &str = "0.1.0-test";

const PNG_MAGIC: &[u8] = &[0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A];
const RUN: &str = "run_tail_1";

struct Harness {
    app: Router,
    tmp: tempfile::TempDir,
    progress: RunProgressStore,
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

    let factory = Arc::new(nexus_video_ltx23_extension::lease::LtxLeaseFactory::new(
        PathBuf::from("/nonexistent-ext"),
        PathBuf::from("/nonexistent-data"),
    ));
    let (notification_buffer, _flusher) =
        nexus_video_ltx23_extension::notification_buffer::NotificationBuffer::new(
            repos.clone(),
            nexus_video_ltx23_extension::notification_buffer::DEFAULT_FLUSH_INTERVAL,
        );
    let progress = RunProgressStore::default();
    let seed_repos = repos.clone();
    let runner = Runner::new(RunnerConfig {
        runs_dir: runs_dir.clone(),
        inputs_dir: inputs_dir.clone(),
        repos: repos.clone(),
        factory,
        vram_supervisor: nexus_video_ltx23_extension::vram_supervisor::VramSupervisor::default(),
        notification_buffer,
        progress: progress.clone(),
        journal: nexus_video_ltx23_extension::run_logs::RunJournal::default(),
    });
    let profile_install = ProfileInstallService::new(
        Arc::new(nexus_video_ltx23_extension::lease::LtxLeaseFactory::new(
            PathBuf::from("/nonexistent-ext"),
            PathBuf::from("/nonexistent-data"),
        )),
        tmp.path().to_path_buf(),
        None,
    );

    let state = ApiState::new(
        repos,
        runner,
        runs_dir,
        inputs_dir,
        TEST_EXTENSION_VERSION,
        profile_install,
    );
    seed_run(&seed_repos).await;
    Harness {
        app: router(state),
        tmp,
        progress,
    }
}

async fn apply_test_migrations(pool: &sqlx::SqlitePool) {
    sqlx::query(
        "CREATE TABLE IF NOT EXISTS ext_nexus_video_ltx23__schema_versions (\
             version INTEGER PRIMARY KEY,\
             name TEXT NOT NULL,\
             applied_at TEXT NOT NULL\
         )",
    )
    .execute(pool)
    .await
    .expect("create schema_versions");

    for migration in nexus_video_ltx23_extension::migrations::MIGRATIONS {
        let already: Option<i64> = sqlx::query_scalar(
            "SELECT version FROM ext_nexus_video_ltx23__schema_versions WHERE version = ?",
        )
        .bind(i64::from(migration.version))
        .fetch_optional(pool)
        .await
        .expect("query schema version");
        if already.is_some() {
            continue;
        }
        let mut tx = pool.begin().await.expect("begin tx");
        sqlx::raw_sql(migration.sql)
            .execute(&mut *tx)
            .await
            .expect("apply migration");
        sqlx::query(
            "INSERT INTO ext_nexus_video_ltx23__schema_versions (version, name, applied_at) \
             VALUES (?, ?, datetime('now'))",
        )
        .bind(i64::from(migration.version))
        .bind(migration.name)
        .execute(&mut *tx)
        .await
        .expect("record version");
        tx.commit().await.expect("commit tx");
    }
}

async fn seed_run(repos: &Repos) {
    let now = chrono::Utc::now();
    repos
        .insert_run(&RenderRunRow {
            id: RUN.into(),
            project_id: "p".into(),
            status: "rendering".into(),
            runtime_profile: Some("fake".into()),
            requested_duration_seconds: 10.0,
            planned_duration_seconds: Some(10.0),
            width: 64,
            height: 64,
            base_fps: 24,
            output_fps: 24,
            segment_count: 2,
            seed: None,
            quality_preset: "balanced".into(),
            render_mode: "external_segments".into(),
            request_json: "{}".into(),
            plan_json: None,
            error_code: None,
            error_message: None,
            final_artifact_id: None,
            created_at: now,
            started_at: None,
            completed_at: None,
            cancelled_at: None,
            restart_count: 0,
            max_restart_count: 3,
            last_breach_reason: None,
        })
        .await
        .expect("insert run");
    let segments: Vec<RenderSegmentRow> = (0..2)
        .map(|i| RenderSegmentRow {
            id: format!("seg-{i}"),
            run_id: RUN.into(),
            segment_index: i,
            status: "queued".into(),
            start_time_seconds: 0.0,
            duration_seconds: 5.0,
            overlap_seconds: 0.0,
            frame_count: 25,
            seed: None,
            prompt: None,
            negative_prompt: None,
            preview_artifact_id: None,
            raw_video_artifact_id: None,
            error_code: None,
            error_message: None,
            started_at: None,
            completed_at: None,
        })
        .collect();
    repos
        .insert_segments(&segments)
        .await
        .expect("insert segments");
}

fn write_tail(tmp: &tempfile::TempDir, index: u32) {
    let dir = tmp
        .path()
        .join("runs")
        .join(RUN)
        .join("work")
        .join("segments")
        .join(format!("{index:03}"));
    std::fs::create_dir_all(&dir).expect("mkdir segment");
    std::fs::write(dir.join("last_frame.png"), PNG_MAGIC).expect("write png");
}

fn write_saved_tail(tmp: &tempfile::TempDir, index: u32) {
    let dir = tmp.path().join("runs").join(RUN).join("tails");
    std::fs::create_dir_all(&dir).expect("mkdir tails");
    std::fs::write(dir.join(format!("{index:03}.png")), PNG_MAGIC).expect("write png");
}

async fn get(app: Router, uri: &str) -> (StatusCode, header::HeaderMap, Vec<u8>) {
    let req = Request::builder()
        .uri(uri)
        .body(Body::empty())
        .expect("build request");
    let res = app.oneshot(req).await.expect("router service");
    let status = res.status();
    let headers = res.headers().clone();
    let bytes = res.into_body().collect().await.expect("body").to_bytes();
    (status, headers, bytes.to_vec())
}

async fn get_json(app: Router, uri: &str) -> Value {
    let (status, _, bytes) = get(app, uri).await;
    assert_eq!(status, StatusCode::OK);
    serde_json::from_slice(&bytes).expect("json")
}

#[tokio::test]
async fn render_defaults_have_null_steps_and_empty_fallbacks() {
    let h = build_app().await;
    let v = get_json(h.app, &format!("/renders/{RUN}")).await;
    assert!(v["current_step"].is_null());
    assert!(v["total_steps"].is_null());
    assert_eq!(v["post_fallbacks"], serde_json::json!([]));
}

#[tokio::test]
async fn render_reports_live_step_and_fallbacks() {
    let h = build_app().await;
    h.progress.step(RUN, 5, 12);
    h.progress.done(RUN, vec!["rife_off".into()]);
    h.progress.step(RUN, 6, 12);
    let v = get_json(h.app, &format!("/renders/{RUN}")).await;
    assert_eq!(v["current_step"], 6);
    assert_eq!(v["total_steps"], 12);
    assert_eq!(v["post_fallbacks"], serde_json::json!(["rife_off"]));
}

#[tokio::test]
async fn tail_frame_url_only_when_file_exists() {
    let h = build_app().await;
    write_tail(&h.tmp, 1);
    let v = get_json(h.app.clone(), &format!("/renders/{RUN}")).await;
    assert!(v["segments"][0]["tail_frame_url"].is_null());
    assert_eq!(
        v["segments"][1]["tail_frame_url"],
        format!("/api/v1/extensions/nexus.video.ltx23/renders/{RUN}/segments/1/tail")
    );
    let list = get_json(h.app, &format!("/renders/{RUN}/segments")).await;
    assert!(list[0]["tail_frame_url"].is_null());
    assert!(list[1]["tail_frame_url"].is_string());
}

#[tokio::test]
async fn tail_route_serves_png_no_store() {
    let h = build_app().await;
    write_tail(&h.tmp, 0);
    let (status, headers, body) = get(h.app, &format!("/renders/{RUN}/segments/0/tail")).await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(headers[header::CONTENT_TYPE], "image/png");
    assert_eq!(headers[header::CACHE_CONTROL], "no-store");
    assert_eq!(body, PNG_MAGIC);
}

#[tokio::test]
async fn tail_route_404_when_missing() {
    let h = build_app().await;
    let (status, _, _) = get(h.app, &format!("/renders/{RUN}/segments/0/tail")).await;
    assert_eq!(status, StatusCode::NOT_FOUND);
}

#[tokio::test]
async fn tail_route_rejects_invalid_run_id_and_index() {
    let h = build_app().await;
    let (status, _, _) = get(h.app.clone(), "/renders/bad.id/segments/0/tail").await;
    assert_eq!(status, StatusCode::BAD_REQUEST);
    let (status, _, _) = get(h.app, &format!("/renders/{RUN}/segments/..%2Fx/tail")).await;
    assert!(status.is_client_error());
}

#[cfg(any(unix, windows))]
fn link_file(target: &std::path::Path, link: &std::path::Path) -> std::io::Result<()> {
    #[cfg(unix)]
    return std::os::unix::fs::symlink(target, link);
    #[cfg(windows)]
    return std::os::windows::fs::symlink_file(target, link);
}

#[tokio::test]
async fn tail_route_rejects_symlink_escaping_work_dir() {
    let h = build_app().await;
    let outside = h.tmp.path().join("secret.png");
    std::fs::write(&outside, b"secret").expect("write outside");
    let dir = h
        .tmp
        .path()
        .join("runs")
        .join(RUN)
        .join("work/segments/000");
    std::fs::create_dir_all(&dir).expect("mkdir segment");
    if let Err(e) = link_file(&outside, &dir.join("last_frame.png")) {
        eprintln!("skipped: cannot create symlink here ({e})");
        return;
    }
    let (status, _, body) = get(h.app, &format!("/renders/{RUN}/segments/0/tail")).await;
    assert_eq!(status, StatusCode::NOT_FOUND);
    assert_ne!(body, b"secret");
}

#[tokio::test]
async fn completed_run_serves_saved_tail_after_workdir_cleanup() {
    let h = build_app().await;
    write_saved_tail(&h.tmp, 1);
    let v = get_json(h.app.clone(), &format!("/renders/{RUN}")).await;
    assert!(v["segments"][0]["tail_frame_url"].is_null());
    assert_eq!(
        v["segments"][1]["tail_frame_url"],
        format!("/api/v1/extensions/nexus.video.ltx23/renders/{RUN}/segments/1/tail")
    );
    let (status, headers, body) = get(h.app, &format!("/renders/{RUN}/segments/1/tail")).await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(headers[header::CONTENT_TYPE], "image/png");
    assert_eq!(body, PNG_MAGIC);
}

#[tokio::test]
async fn saved_tail_rejects_symlink_escaping_tails_dir() {
    let h = build_app().await;
    let outside = h.tmp.path().join("secret.png");
    std::fs::write(&outside, b"secret").expect("write outside");
    let dir = h.tmp.path().join("runs").join(RUN).join("tails");
    std::fs::create_dir_all(&dir).expect("mkdir tails");
    if let Err(e) = link_file(&outside, &dir.join("000.png")) {
        eprintln!("skipped: cannot create symlink here ({e})");
        return;
    }
    let (status, _, body) = get(h.app, &format!("/renders/{RUN}/segments/0/tail")).await;
    assert_eq!(status, StatusCode::NOT_FOUND);
    assert_ne!(body, b"secret");
}

#[tokio::test]
async fn tail_route_rejects_symlinked_tails_dir() {
    let h = build_app().await;
    let outside = h.tmp.path().join("outside");
    std::fs::create_dir_all(&outside).expect("mkdir outside");
    std::fs::write(outside.join("000.png"), b"secret").expect("write outside");
    let run_dir = h.tmp.path().join("runs").join(RUN);
    std::fs::create_dir_all(&run_dir).expect("mkdir run");
    #[cfg(unix)]
    let linked = std::os::unix::fs::symlink(&outside, run_dir.join("tails"));
    #[cfg(windows)]
    let linked = std::os::windows::fs::symlink_dir(&outside, run_dir.join("tails"));
    if let Err(e) = linked {
        eprintln!("skipped: cannot create dir symlink here ({e})");
        return;
    }
    let (status, _, body) = get(h.app, &format!("/renders/{RUN}/segments/0/tail")).await;
    assert_eq!(status, StatusCode::NOT_FOUND);
    assert_ne!(body, b"secret");
}
