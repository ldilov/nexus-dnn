//! Integration tests for `GET /renders` (history), the `request` field on
//! `GET /renders/{id}`, and `GET /input-images/{id}`.

use std::path::PathBuf;
use std::sync::Arc;

use axum::body::Body;
use axum::http::{header, Request, StatusCode};
use axum::Router;
use chrono::{DateTime, Duration, Utc};
use http_body_util::BodyExt;
use nexus_video_ltx23_extension::api::{router, ApiState};
use nexus_video_ltx23_extension::profile_install::ProfileInstallService;
use nexus_video_ltx23_extension::runner::{Runner, RunnerConfig};
use nexus_video_ltx23_extension::storage::{RenderRunRow, RenderSegmentRow, Repos};
use serde_json::{json, Value};
use sqlx::sqlite::SqlitePoolOptions;
use tower::ServiceExt;

const TEST_EXTENSION_VERSION: &str = "0.1.0-test";

async fn build_app() -> (Router, tempfile::TempDir, Repos) {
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
    let runner = Runner::new(RunnerConfig {
        runs_dir: runs_dir.clone(),
        inputs_dir: inputs_dir.clone(),
        repos: repos.clone(),
        factory,
        vram_supervisor: nexus_video_ltx23_extension::vram_supervisor::VramSupervisor::default(),
        notification_buffer,
        progress: nexus_video_ltx23_extension::run_progress::RunProgressStore::default(),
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
        repos.clone(),
        runner,
        runs_dir,
        inputs_dir,
        TEST_EXTENSION_VERSION,
        profile_install,
    );
    (router(state), tmp, repos)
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

fn base_time() -> DateTime<Utc> {
    DateTime::parse_from_rfc3339("2026-01-01T00:00:00Z")
        .unwrap()
        .with_timezone(&Utc)
}

fn request_json(prompt: &str, image: Option<&str>) -> String {
    json!({
        "prompt": prompt,
        "duration_seconds": 5.0,
        "input_image_artifact_id": image,
    })
    .to_string()
}

fn run_row(id: &str, minutes: i64, request_json: String) -> RenderRunRow {
    RenderRunRow {
        id: id.into(),
        project_id: "p".into(),
        status: "completed".into(),
        runtime_profile: Some("nexus.video.ltx23.rtx50-ltx25-nvfp4".into()),
        requested_duration_seconds: 5.0,
        planned_duration_seconds: Some(5.0),
        width: 640,
        height: 384,
        base_fps: 24,
        output_fps: 24,
        segment_count: 3,
        seed: None,
        quality_preset: "draft".into(),
        render_mode: "single".into(),
        request_json,
        plan_json: None,
        error_code: None,
        error_message: None,
        final_artifact_id: None,
        created_at: base_time() + Duration::minutes(minutes),
        started_at: None,
        completed_at: None,
        cancelled_at: None,
        restart_count: 0,
        max_restart_count: 3,
        last_breach_reason: None,
    }
}

fn segment_row(run_id: &str, index: i64, status: &str) -> RenderSegmentRow {
    RenderSegmentRow {
        id: format!("{run_id}-seg{index}"),
        run_id: run_id.into(),
        segment_index: index,
        status: status.into(),
        start_time_seconds: 0.0,
        duration_seconds: 2.0,
        overlap_seconds: 0.0,
        frame_count: 48,
        seed: None,
        prompt: None,
        negative_prompt: None,
        preview_artifact_id: None,
        raw_video_artifact_id: None,
        error_code: None,
        error_message: None,
        started_at: None,
        completed_at: None,
    }
}

async fn get(app: Router, uri: &str) -> (StatusCode, header::HeaderMap, Vec<u8>) {
    let req = Request::builder().uri(uri).body(Body::empty()).unwrap();
    let res = app.oneshot(req).await.expect("router service");
    let status = res.status();
    let headers = res.headers().clone();
    let bytes = res.into_body().collect().await.unwrap().to_bytes().to_vec();
    (status, headers, bytes)
}

async fn get_json(app: Router, uri: &str) -> (StatusCode, Value) {
    let (s, _, b) = get(app, uri).await;
    (s, serde_json::from_slice(&b).unwrap_or(Value::Null))
}

fn ids(v: &Value) -> Vec<String> {
    v["runs"]
        .as_array()
        .unwrap()
        .iter()
        .map(|r| r["id"].as_str().unwrap().to_string())
        .collect()
}

async fn completed_video(
    tmp: &tempfile::TempDir,
    repos: &Repos,
    id: &str,
    minutes: i64,
    deployment: Option<&str>,
) {
    let mut row = run_row(
        id,
        minutes,
        json!({"prompt": format!("Prompt for {id}"), "deployment_id": deployment}).to_string(),
    );
    row.final_artifact_id = Some(format!("ltx23-run-{id}-final"));
    row.started_at = Some(row.created_at + Duration::seconds(1));
    row.completed_at = Some(row.created_at + Duration::seconds(8));
    repos.insert_run(&row).await.unwrap();
    let dir = tmp.path().join("runs").join(id);
    std::fs::create_dir_all(&dir).unwrap();
    std::fs::write(dir.join("final.mp4"), format!("video-{id}")).unwrap();
}

#[tokio::test]
async fn deployment_artifacts_include_all_history_and_metadata() {
    let (app, tmp, repos) = build_app().await;
    for index in 0..105 {
        completed_video(&tmp, &repos, &format!("old{index}"), index, None).await;
    }
    completed_video(&tmp, &repos, "new", 200, Some("dep-a")).await;
    completed_video(&tmp, &repos, "foreign", 201, Some("dep-b")).await;
    let (status, body) = get_json(app.clone(), "/deployments/dep-a/artifacts").await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["total"], 106);
    assert_eq!(body["artifacts"][0]["id"], "ltx23-run-new-final");
    assert_eq!(body["artifacts"][0]["mediaType"], "video/mp4");
    assert!(body["artifacts"][0]["durationMs"].is_null());
    assert_eq!(
        body["artifacts"][0]["finishedAt"],
        (base_time() + Duration::minutes(200) + Duration::seconds(8)).timestamp()
    );
    assert_eq!(
        body["artifacts"][0]["description"],
        "Prompt for new\nRequested: 5.0 s · 640×384 · 24 fps"
    );
    assert!(body["artifacts"][1]["label"]
        .as_str()
        .unwrap()
        .starts_with("Unassigned history"));
    assert_eq!(body["canDelete"], false);
    assert_eq!(body["canExportZip"], false);
    let (_, runs) = get_json(app, "/deployments/dep-b/runs").await;
    assert_eq!(runs["total"], 106);
    assert_eq!(runs["runs"][0]["id"], "foreign");
    assert_eq!(runs["runs"][0]["durationMs"], 7000);
    assert!(runs["runs"][0]["startedAt"].as_i64().unwrap() > 1_000_000_000_000);
}

#[tokio::test]
async fn deployment_download_and_logs_enforce_persisted_scope() {
    let (app, tmp, repos) = build_app().await;
    completed_video(&tmp, &repos, "bound", 0, Some("dep-a")).await;
    let path = "/deployments/dep-a/artifacts/ltx23-run-bound-final/download";
    let (status, headers, bytes) = get(app.clone(), path).await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(headers[header::CONTENT_TYPE], "video/mp4");
    assert_eq!(bytes, b"video-bound");
    assert!(headers[header::CONTENT_DISPOSITION]
        .to_str()
        .unwrap()
        .starts_with("attachment"));
    for path in [
        "/deployments/dep-b/artifacts/ltx23-run-bound-final/download",
        "/deployments/dep-b/runs/bound/logs",
        "/deployments/dep-a/artifacts/ltx23-run-..-final/download",
    ] {
        assert_eq!(get(app.clone(), path).await.0, StatusCode::NOT_FOUND);
    }
    std::fs::remove_file(tmp.path().join("runs/bound/final.mp4")).unwrap();
    let (_, body) = get_json(app.clone(), "/deployments/dep-a/artifacts").await;
    assert_eq!(body["total"], 0);
    assert_eq!(get(app, path).await.0, StatusCode::NOT_FOUND);
}

#[tokio::test]
async fn deployment_logs_merge_durable_worker_and_lifecycle_tails() {
    let (app, tmp, repos) = build_app().await;
    completed_video(&tmp, &repos, "logged", 0, Some("dep-a")).await;
    let dir = tmp.path().join("runs/logged");
    std::fs::write(
        dir.join("events.jsonl"),
        "{\"ts\":2,\"level\":\"info\",\"target\":\"runner\",\"event\":\"Published\"}\n",
    )
    .unwrap();
    std::fs::write(dir.join("worker-log.jsonl.1"), "{\"ts\":1,\"level\":\"INFO\",\"event\":\"Range started\",\"step\":1,\"prompt\":\"PRIVATE\"}\n").unwrap();
    std::fs::write(dir.join("worker-log.jsonl"), "{\"ts\":3,\"level\":\"error\",\"target\":\"worker\",\"event\":\"Runtime error\",\"reason\":\"OOM\"}\n{\"ts\":4").unwrap();
    let (status, body) = get_json(app.clone(), "/deployments/dep-a/runs/logged/logs").await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["historical"], false);
    assert_eq!(body["entries"].as_array().unwrap().len(), 3);
    assert_eq!(body["entries"][0]["timestamp"], 1000);
    assert_eq!(body["entries"][0]["level"], "info");
    assert!(body["entries"][0]["message"]
        .as_str()
        .unwrap()
        .contains("step=1"));
    assert!(!body.to_string().contains("PRIVATE"));
    let (_, tail) = get_json(app, "/deployments/dep-a/runs/logged/logs?limit=2").await;
    assert_eq!(tail["truncated"], true);
    assert_eq!(tail["entries"][0]["timestamp"], 2000);
    assert!(tail["entries"][1]["message"]
        .as_str()
        .unwrap()
        .contains("reason=OOM"));
}

#[tokio::test]
async fn historical_failed_logs_report_saved_errors_without_claiming_original_logs() {
    let (app, _, repos) = build_app().await;
    let mut row = run_row("failure", 0, request_json("private prompt", None));
    row.status = "failed".into();
    row.error_message = Some("GPU out of memory".into());
    row.completed_at = Some(base_time() + Duration::seconds(20));
    repos.insert_run(&row).await.unwrap();
    let (_, body) = get_json(app, "/deployments/dep-a/runs/failure/logs").await;
    assert_eq!(body["historical"], true);
    assert!(body["entries"][0]["message"]
        .as_str()
        .unwrap()
        .contains("original worker logs unavailable"));
    assert_eq!(body["entries"][1]["level"], "error");
    assert!(body["entries"][1]["message"]
        .as_str()
        .unwrap()
        .contains("GPU out of memory"));
    assert!(!body.to_string().contains("private prompt"));
}

#[tokio::test]
async fn journal_survives_work_cleanup_and_serializes_concurrent_writes() {
    let (app, tmp, repos) = build_app().await;
    completed_video(&tmp, &repos, "durable", 0, None).await;
    let journal = nexus_video_ltx23_extension::run_logs::RunJournal::default();
    let runs_dir = tmp.path().join("runs");
    std::fs::create_dir_all(runs_dir.join("durable/work")).unwrap();
    let tasks = (0..50)
        .map(|step| {
            let journal = journal.clone();
            let runs_dir = runs_dir.clone();
            tokio::spawn(async move {
                journal
                    .record(
                        &runs_dir,
                        "durable",
                        "info",
                        "Range progress",
                        json!({"step": step}),
                    )
                    .await;
            })
        })
        .collect::<Vec<_>>();
    for task in tasks {
        task.await.unwrap();
    }
    std::fs::remove_dir_all(runs_dir.join("durable/work")).unwrap();
    let (_, body) = get_json(app, "/deployments/dep-a/runs/durable/logs?limit=10000").await;
    assert_eq!(body["historical"], false);
    assert_eq!(body["entries"].as_array().unwrap().len(), 50);
}

#[tokio::test]
async fn video_download_supports_bounded_single_byte_ranges() {
    let (app, tmp, repos) = build_app().await;
    completed_video(&tmp, &repos, "range", 0, Some("dep-a")).await;
    let path = "/deployments/dep-a/artifacts/ltx23-run-range-final/download";
    for (range, expected, content_range) in [
        ("bytes=0-4", "video", "bytes 0-4/11"),
        ("bytes=6-", "range", "bytes 6-10/11"),
        ("bytes=-5", "range", "bytes 6-10/11"),
        ("bytes=6-999", "range", "bytes 6-10/11"),
    ] {
        let response = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri(path)
                    .header(header::RANGE, range)
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::PARTIAL_CONTENT);
        assert_eq!(response.headers()[header::CONTENT_RANGE], content_range);
        assert_eq!(
            response.headers()[header::CONTENT_LENGTH],
            expected.len().to_string()
        );
        assert_eq!(
            response.into_body().collect().await.unwrap().to_bytes(),
            expected.as_bytes()
        );
    }
    for range in [
        "bytes=11-",
        "bytes=7-6",
        "bytes=-0",
        "bytes=bad",
        "bytes=0-1,3-4",
        "bytes=18446744073709551616-",
    ] {
        let response = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri(path)
                    .header(header::RANGE, range)
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::RANGE_NOT_SATISFIABLE);
        assert_eq!(response.headers()[header::CONTENT_RANGE], "bytes */11");
    }
}

#[tokio::test]
async fn queued_runs_do_not_claim_to_have_started() {
    let (app, _, repos) = build_app().await;
    let mut row = run_row("queued", 0, request_json("Queued prompt", None));
    row.status = "queued".into();
    repos.insert_run(&row).await.unwrap();
    let (_, body) = get_json(app, "/deployments/dep-a/runs").await;
    assert!(body["runs"][0]["startedAt"].is_null());
    assert!(body["runs"][0]["finishedAt"].is_null());
    assert!(body["runs"][0]["durationMs"].is_null());
}

#[tokio::test]
async fn journal_rotation_and_oversized_worker_tail_are_bounded() {
    let (app, tmp, repos) = build_app().await;
    completed_video(&tmp, &repos, "rotation", 0, None).await;
    let dir = tmp.path().join("runs/rotation");
    std::fs::write(
        dir.join("events.jsonl"),
        vec![b' '; nexus_video_ltx23_extension::run_logs::JOURNAL_MAX_BYTES as usize],
    )
    .unwrap();
    let journal = nexus_video_ltx23_extension::run_logs::RunJournal::default();
    journal
        .record(
            &tmp.path().join("runs"),
            "rotation",
            "info",
            "New event",
            json!({"step": 4}),
        )
        .await;
    assert_eq!(
        std::fs::metadata(dir.join("events.jsonl.1")).unwrap().len(),
        nexus_video_ltx23_extension::run_logs::JOURNAL_MAX_BYTES
    );
    assert!(std::fs::metadata(dir.join("events.jsonl")).unwrap().len() < 1024);
    let mut worker = vec![b'x'; 1_100_000];
    worker.extend_from_slice(
        b"\n{\"ts\":9999999999,\"level\":\"info\",\"event\":\"Last worker event\"}\n",
    );
    std::fs::write(dir.join("worker-log.jsonl"), worker).unwrap();
    let (_, body) = get_json(app, "/deployments/dep-a/runs/rotation/logs?limit=0").await;
    assert_eq!(body["historical"], false);
    assert_eq!(body["truncated"], true);
    assert_eq!(body["entries"].as_array().unwrap().len(), 1);
    assert!(body["entries"][0]["message"]
        .as_str()
        .unwrap()
        .contains("Last worker event"));
}

#[test]
fn deployment_binding_is_optional_but_validates_identifier_shape() {
    let base = json!({"prompt": "Test", "duration_seconds": 5});
    let mut request: nexus_video_ltx23_extension::CreateRenderRequest =
        serde_json::from_value(base).unwrap();
    assert!(request.validate_field_bounds().is_ok());
    for id in ["dep-01", "DEP_019E2C21"] {
        request.deployment_id = Some(id.into());
        assert!(request.validate_field_bounds().is_ok());
    }
    for id in ["", "../dep", "dep/a", "x'; DROP TABLE runs--", "à"] {
        request.deployment_id = Some(id.into());
        assert!(request.validate_field_bounds().is_err());
    }
    request.deployment_id = Some("a".repeat(129));
    assert!(request.validate_field_bounds().is_err());
}

#[cfg(any(unix, windows))]
#[tokio::test]
async fn scoped_artifacts_and_logs_reject_cross_run_file_symlinks() {
    let (app, tmp, repos) = build_app().await;
    completed_video(&tmp, &repos, "visible", 0, Some("dep-a")).await;
    completed_video(&tmp, &repos, "hidden", 1, Some("dep-b")).await;
    let visible = tmp.path().join("runs/visible");
    let hidden = tmp.path().join("runs/hidden");
    std::fs::remove_file(visible.join("final.mp4")).unwrap();
    #[cfg(unix)]
    let result = std::os::unix::fs::symlink(hidden.join("final.mp4"), visible.join("final.mp4"));
    #[cfg(windows)]
    let result =
        std::os::windows::fs::symlink_file(hidden.join("final.mp4"), visible.join("final.mp4"));
    if let Err(error) = result {
        eprintln!("skipped: file symlinks unavailable ({error})");
        return;
    }
    let (_, body) = get_json(app.clone(), "/deployments/dep-a/artifacts").await;
    assert_eq!(body["total"], 0);
    assert_eq!(
        get(
            app.clone(),
            "/deployments/dep-a/artifacts/ltx23-run-visible-final/download"
        )
        .await
        .0,
        StatusCode::NOT_FOUND
    );
    std::fs::write(
        hidden.join("worker-log.jsonl"),
        b"{\"ts\":1,\"event\":\"Hidden diagnostic\"}\n",
    )
    .unwrap();
    #[cfg(unix)]
    std::os::unix::fs::symlink(
        hidden.join("worker-log.jsonl"),
        visible.join("worker-log.jsonl"),
    )
    .unwrap();
    #[cfg(windows)]
    std::os::windows::fs::symlink_file(
        hidden.join("worker-log.jsonl"),
        visible.join("worker-log.jsonl"),
    )
    .unwrap();
    assert_eq!(
        get(app, "/deployments/dep-a/runs/visible/logs").await.0,
        StatusCode::NOT_FOUND
    );
}

#[tokio::test]
async fn diagnostics_mask_persisted_and_historical_credentials_before_display() {
    let (app, tmp, repos) = build_app().await;
    let mut row = run_row("redacted", 0, request_json("Private prompt", None));
    row.status = "failed".into();
    row.completed_at = Some(base_time() + Duration::seconds(1));
    row.error_message =
        Some("Model request failed: Authorization: Bearer raw-credential-value".into());
    repos.insert_run(&row).await.unwrap();
    let (_, history) = get_json(app.clone(), "/deployments/dep-a/runs/redacted/logs").await;
    let (_, runs) = get_json(app.clone(), "/deployments/dep-a/runs").await;
    assert!(!history.to_string().contains("raw-credential-value"));
    assert!(!runs.to_string().contains("raw-credential-value"));
    let journal = nexus_video_ltx23_extension::run_logs::RunJournal::default();
    let runs_dir = tmp.path().join("runs");
    journal
        .record(
            &runs_dir,
            "redacted",
            "error",
            "ltx.video.error",
            json!({
                "message": "Model request failed: Authorization: 'Token raw-credential-value'",
                "token_count": 48, "prompt_len": 123,
            }),
        )
        .await;
    let persisted = std::fs::read_to_string(runs_dir.join("redacted/events.jsonl")).unwrap();
    assert!(!persisted.contains("raw-credential-value"));
    assert!(persisted.contains("token_count=48"));
    assert!(persisted.contains("prompt_len=123"));
    std::fs::write(
        runs_dir.join("redacted/worker-log.jsonl"),
        json!({
            "ts": 2, "level": "error", "event": "Legacy token=raw-credential-value failure",
        })
        .to_string()
            + "\n",
    )
    .unwrap();
    let (_, logs) = get_json(app, "/deployments/dep-a/runs/redacted/logs").await;
    assert!(!logs.to_string().contains("raw-credential-value"));
    assert!(logs.to_string().contains("Model request failed"));
}

#[tokio::test]
async fn journal_record_returns_only_after_the_complete_line_is_visible() {
    let tmp = tempfile::tempdir().unwrap();
    let journal = nexus_video_ltx23_extension::run_logs::RunJournal::default();
    for step in 0..200 {
        journal
            .record(
                tmp.path(),
                "visibility",
                "info",
                "Progress",
                json!({"step": step, "token_count": 48}),
            )
            .await;
        let persisted =
            std::fs::read_to_string(tmp.path().join("visibility/events.jsonl")).unwrap();
        assert_eq!(
            persisted.lines().count(),
            step + 1,
            "record returned before write completion"
        );
        let latest: Value = serde_json::from_str(persisted.lines().last().unwrap()).unwrap();
        assert!(latest["event"].as_str().unwrap().contains("token_count=48"));
    }
}

#[tokio::test]
async fn video_metadata_labels_requested_specs_without_claiming_fallback_output_matches() {
    let (app, tmp, repos) = build_app().await;
    let mut row = run_row(
        "fallback",
        0,
        json!({
            "prompt": "A garden in the wind", "deployment_id": "dep-a",
            "advanced": {"output_width": 1920, "output_height": 1080},
        })
        .to_string(),
    );
    row.output_fps = 48;
    row.planned_duration_seconds = Some(5.4);
    row.final_artifact_id = Some("ltx23-run-fallback-final".into());
    repos.insert_run(&row).await.unwrap();
    std::fs::create_dir_all(tmp.path().join("runs/fallback")).unwrap();
    std::fs::write(
        tmp.path().join("runs/fallback/final.mp4"),
        b"native output after optional postprocessing fallback",
    )
    .unwrap();
    let (_, body) = get_json(app.clone(), "/deployments/dep-a/artifacts").await;
    let video = &body["artifacts"][0];
    assert_eq!(video["label"], "Video · Requested 5.0 s");
    assert_eq!(
        video["description"],
        "A garden in the wind\nRequested: 5.0 s · 1920×1080 · 48 fps"
    );
    assert!(video["durationMs"].is_null());
    let (_, runs) = get_json(app, "/deployments/dep-a/runs").await;
    assert_eq!(runs["runs"][0]["label"], "Video · Requested 5.0 s");
}

fn encode_cursor(cursor: &str) -> String {
    cursor.replace('+', "%2B").replace(':', "%3A")
}

#[tokio::test]
async fn list_renders_newest_first_with_tiebreak_on_id() {
    let (app, _tmp, repos) = build_app().await;
    repos
        .insert_run(&run_row("a-old", 1, request_json("x", None)))
        .await
        .unwrap();
    repos
        .insert_run(&run_row("b-tie", 5, request_json("x", None)))
        .await
        .unwrap();
    repos
        .insert_run(&run_row("c-tie", 5, request_json("x", None)))
        .await
        .unwrap();
    let (status, body) = get_json(app, "/renders").await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(ids(&body), vec!["c-tie", "b-tie", "a-old"]);
    assert!(body["next_before"].is_null());
}

#[tokio::test]
async fn list_renders_limit_and_cursor_paginate() {
    let (app, _tmp, repos) = build_app().await;
    for i in 0..5 {
        repos
            .insert_run(&run_row(&format!("r{i}"), i, request_json("x", None)))
            .await
            .unwrap();
    }
    let (_, page1) = get_json(app.clone(), "/renders?limit=2").await;
    assert_eq!(ids(&page1), vec!["r4", "r3"]);
    let c1 = encode_cursor(page1["next_before"].as_str().expect("cursor"));
    let (_, page2) = get_json(app.clone(), &format!("/renders?limit=2&before={c1}")).await;
    assert_eq!(ids(&page2), vec!["r2", "r1"]);
    let c2 = encode_cursor(page2["next_before"].as_str().unwrap());
    let (_, page3) = get_json(app, &format!("/renders?limit=2&before={c2}")).await;
    assert_eq!(ids(&page3), vec!["r0"]);
    assert!(page3["next_before"].is_null());
}

#[tokio::test]
async fn list_renders_cursor_pages_across_same_timestamp_ties() {
    let (app, _tmp, repos) = build_app().await;
    for id in ["t-a", "t-b", "t-c"] {
        repos
            .insert_run(&run_row(id, 5, request_json("x", None)))
            .await
            .unwrap();
    }
    let (_, page1) = get_json(app.clone(), "/renders?limit=2").await;
    assert_eq!(ids(&page1), vec!["t-c", "t-b"]);
    let c1 = encode_cursor(page1["next_before"].as_str().expect("cursor"));
    let (_, page2) = get_json(app, &format!("/renders?limit=2&before={c1}")).await;
    assert_eq!(ids(&page2), vec!["t-a"]);
}

#[tokio::test]
async fn list_renders_accepts_bare_rfc3339_cursor() {
    let (app, _tmp, repos) = build_app().await;
    for i in 0..3 {
        repos
            .insert_run(&run_row(&format!("r{i}"), i, request_json("x", None)))
            .await
            .unwrap();
    }
    let bare = encode_cursor(&(base_time() + Duration::minutes(2)).to_rfc3339());
    let (status, body) = get_json(app, &format!("/renders?before={bare}")).await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(ids(&body), vec!["r1", "r0"]);
}

#[tokio::test]
async fn list_renders_clamps_limit_and_rejects_bad_cursor() {
    let (app, _tmp, repos) = build_app().await;
    for i in 0..3 {
        repos
            .insert_run(&run_row(&format!("r{i}"), i, request_json("x", None)))
            .await
            .unwrap();
    }
    let (_, zero) = get_json(app.clone(), "/renders?limit=0").await;
    assert_eq!(ids(&zero).len(), 1);
    let (_, huge) = get_json(app.clone(), "/renders?limit=100000").await;
    assert_eq!(ids(&huge).len(), 3);
    let (status, _) = get_json(app, "/renders?before=not-a-date").await;
    assert_eq!(status, StatusCode::BAD_REQUEST);
}

#[tokio::test]
async fn list_renders_summary_fields_and_completed_segments() {
    let (app, _tmp, repos) = build_app().await;
    let mut row = run_row("r1", 1, request_json("a prompt", Some("ltx23-input-abc")));
    row.final_artifact_id = Some("ltx23-run-r1-final".into());
    row.error_code = Some("E".into());
    repos.insert_run(&row).await.unwrap();
    repos
        .insert_segments(&[
            segment_row("r1", 0, "completed"),
            segment_row("r1", 1, "completed"),
            segment_row("r1", 2, "failed"),
        ])
        .await
        .unwrap();
    repos
        .insert_run(&run_row("r0", 0, request_json("p", None)))
        .await
        .unwrap();
    let (_, body) = get_json(app, "/renders").await;
    let r1 = &body["runs"][0];
    assert_eq!(r1["id"], "r1");
    assert_eq!(r1["completed_segments"], 2);
    assert_eq!(r1["segment_count"], 3);
    assert_eq!(r1["prompt_excerpt"], "a prompt");
    assert_eq!(r1["input_image_artifact_id"], "ltx23-input-abc");
    assert_eq!(r1["final_artifact_id"], "ltx23-run-r1-final");
    assert_eq!(r1["error_code"], "E");
    assert_eq!(r1["width"], 640);
    assert_eq!(r1["output_fps"], 24);
    assert_eq!(r1["runtime_profile"], "nexus.video.ltx23.rtx50-ltx25-nvfp4");
    assert!(r1["created_at"].is_string());
    assert!(r1["started_at"].is_null());
    let r0 = &body["runs"][1];
    assert_eq!(r0["completed_segments"], 0);
    assert!(r0["input_image_artifact_id"].is_null());
}

#[tokio::test]
async fn list_renders_prompt_excerpt_truncates_on_char_boundary() {
    let (app, _tmp, repos) = build_app().await;
    let prompt = "\u{e9}".repeat(300);
    repos
        .insert_run(&run_row("r1", 1, request_json(&prompt, None)))
        .await
        .unwrap();
    let (_, body) = get_json(app, "/renders").await;
    let excerpt = body["runs"][0]["prompt_excerpt"].as_str().unwrap();
    assert_eq!(excerpt.chars().count(), 120);
}

const RUN_ID: &str = "01ARZ3NDEKTSV4RRFFQ69G5FAV";

#[tokio::test]
async fn get_render_includes_parsed_request() {
    let (app, _tmp, repos) = build_app().await;
    repos
        .insert_run(&run_row(RUN_ID, 1, request_json("hello", None)))
        .await
        .unwrap();
    let (status, body) = get_json(app, &format!("/renders/{RUN_ID}")).await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body["request"]["prompt"], "hello");
}

#[tokio::test]
async fn get_render_request_null_when_json_unparsable() {
    let (app, _tmp, repos) = build_app().await;
    repos
        .insert_run(&run_row(RUN_ID, 1, "{not json".into()))
        .await
        .unwrap();
    let (status, body) = get_json(app, &format!("/renders/{RUN_ID}")).await;
    assert_eq!(status, StatusCode::OK);
    assert!(body["request"].is_null());
}

#[tokio::test]
async fn input_image_served_with_mime_and_cache_headers() {
    let (app, tmp, _repos) = build_app().await;
    let bytes: &[u8] = &[0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 1, 2, 3];
    std::fs::write(tmp.path().join("inputs/ltx23-input-abc123.png"), bytes).unwrap();
    let (status, headers, body) = get(app, "/input-images/ltx23-input-abc123").await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(headers[header::CONTENT_TYPE], "image/png");
    assert_eq!(headers[header::CACHE_CONTROL], "private, max-age=86400");
    assert_eq!(body, bytes);
}

#[tokio::test]
async fn input_image_missing_is_404() {
    let (app, _tmp, _repos) = build_app().await;
    let (status, _, _) = get(app, "/input-images/ltx23-input-nope").await;
    assert_eq!(status, StatusCode::NOT_FOUND);
}

#[tokio::test]
async fn input_image_invalid_or_traversal_id_is_rejected() {
    let (app, tmp, _repos) = build_app().await;
    std::fs::write(tmp.path().join("secret.png"), b"x").unwrap();
    for uri in [
        "/input-images/not-an-input-id",
        "/input-images/ltx23-input-..%2Fsecret",
        "/input-images/..%2Fsecret",
    ] {
        let (status, _, _) = get(app.clone(), uri).await;
        assert!(status == StatusCode::BAD_REQUEST, "{uri} -> {status}");
    }
}

fn keyed_create(key: &str) -> Request<Body> {
    let body = json!({
        "prompt": "a fox walks",
        "duration_seconds": 5.0
    });
    Request::builder()
        .method("POST")
        .uri("/renders")
        .header("content-type", "application/json")
        .header("idempotency-key", key)
        .body(Body::from(body.to_string()))
        .unwrap()
}

#[tokio::test]
async fn simultaneous_copies_of_one_request_start_one_render() {
    let (app, _tmp, repos) = build_app().await;
    let (first, second) = tokio::join!(
        app.clone().oneshot(keyed_create("same-click")),
        app.clone().oneshot(keyed_create("same-click")),
    );
    assert_eq!(first.unwrap().status(), StatusCode::ACCEPTED);
    assert_eq!(second.unwrap().status(), StatusCode::ACCEPTED);

    let page = repos.list_run_summaries(10, None, None, None).await.unwrap();
    assert_eq!(page.runs.len(), 1);
}

#[tokio::test]
async fn history_lists_this_deployment_and_older_unassigned_renders_only() {
    let (app, _tmp, repos) = build_app().await;
    for (key, owner) in [("a", Some("dep_a")), ("b", Some("dep_b")), ("c", None)] {
        let mut request = keyed_create(key);
        let mut body = json!({
            "prompt": key,
            "duration_seconds": 5.0
        });
        if let Some(owner) = owner {
            body["deployment_id"] = json!(owner);
        }
        *request.body_mut() = Body::from(body.to_string());
        let response = app.clone().oneshot(request).await.unwrap();
        assert_eq!(response.status(), StatusCode::ACCEPTED);
    }

    let mine = repos
        .list_run_summaries(10, None, None, Some("dep_a"))
        .await
        .unwrap();
    assert_eq!(mine.runs.len(), 2);
    let all = repos.list_run_summaries(10, None, None, None).await.unwrap();
    assert_eq!(all.runs.len(), 3);
}
