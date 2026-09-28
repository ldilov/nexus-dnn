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
