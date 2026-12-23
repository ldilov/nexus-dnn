use axum::{
    body::{to_bytes, Body},
    http::{Request, StatusCode},
    Router,
};
use nexus_video_ltx23_extension::editor::{captions::CaptionService, router, EditorService};
use serde_json::{json, Value};
use sqlx::sqlite::SqlitePoolOptions;
use tower::ServiceExt;

async fn app() -> (Router, tempfile::TempDir) {
    let (service, _pool, dir) = service().await;
    (router(service), dir)
}
async fn service() -> (EditorService, sqlx::SqlitePool, tempfile::TempDir) {
    let dir = tempfile::tempdir().unwrap();
    let pool = SqlitePoolOptions::new()
        .max_connections(1)
        .connect("sqlite::memory:")
        .await
        .unwrap();
    let root = dir.path().join("editor");
    let captions = CaptionService::new(dir.path().to_owned(), root.clone());
    let service = EditorService::new(pool.clone(), root, dir.path().join("runs"), captions);
    service.initialize().await.unwrap();
    (service, pool, dir)
}
async fn call(app: &Router, method: &str, path: &str, body: Value) -> (StatusCode, Value) {
    let response = app
        .clone()
        .oneshot(
            Request::builder()
                .method(method)
                .uri(path)
                .header("content-type", "application/json")
                .body(Body::from(body.to_string()))
                .unwrap(),
        )
        .await
        .unwrap();
    let status = response.status();
    let bytes = to_bytes(response.into_body(), 8 * 1024 * 1024)
        .await
        .unwrap();
    (
        status,
        serde_json::from_slice(&bytes).unwrap_or(Value::Null),
    )
}
fn document() -> Value {
    json!({"schema_version":1,"canvas":{"width":1280,"height":720,"fps":{"n":"24","d":"1"}},"clips":[],"caption_style":{"size":42,"color":"#ffffff","outline":true,"background":false,"position":"bottom"}})
}
#[tokio::test]
async fn projects_are_revision_safe_and_deployment_scoped() {
    let (app, _dir) = app().await;
    let (status, created) = call(
        &app,
        "POST",
        "/editor/projects?deployment_id=alpha",
        json!({"title":"Draft","deployment_id":"alpha","document":document()}),
    )
    .await;
    assert_eq!(status, StatusCode::CREATED, "{created}");
    let id = created["id"].as_str().unwrap();
    assert_eq!(created["revision"], 1);
    assert_eq!(
        call(
            &app,
            "GET",
            &format!("/editor/projects/{id}?deployment_id=beta"),
            Value::Null
        )
        .await
        .0,
        StatusCode::NOT_FOUND
    );
    let body = json!({"expected_revision":1,"title":"Saved","document":document()});
    assert_eq!(
        call(
            &app,
            "PUT",
            &format!("/editor/projects/{id}?deployment_id=alpha"),
            body.clone()
        )
        .await
        .1["revision"],
        2
    );
    assert_eq!(
        call(
            &app,
            "PUT",
            &format!("/editor/projects/{id}?deployment_id=alpha"),
            body
        )
        .await
        .0,
        StatusCode::CONFLICT
    );
}
#[tokio::test]
async fn rejects_noncanonical_time_and_scope_mismatch() {
    let (app, _dir) = app().await;
    let mut doc = document();
    doc["canvas"]["fps"] = json!({"n":"48","d":"2"});
    assert_eq!(
        call(
            &app,
            "POST",
            "/editor/projects",
            json!({"title":"bad","deployment_id":null,"document":doc})
        )
        .await
        .0,
        StatusCode::UNPROCESSABLE_ENTITY
    );
    assert_eq!(
        call(
            &app,
            "POST",
            "/editor/projects?deployment_id=alpha",
            json!({"title":"bad","deployment_id":"beta","document":document()})
        )
        .await
        .0,
        StatusCode::BAD_REQUEST
    );
}
#[tokio::test]
async fn uploads_are_bounded_and_chunk_retries_are_immutable() {
    let (app, _dir) = app().await;
    assert_eq!(
        call(
            &app,
            "POST",
            "/editor/uploads",
            json!({"name":"x.mp4","byte_length":2147483649_u64,"deployment_id":null})
        )
        .await
        .0,
        StatusCode::PAYLOAD_TOO_LARGE
    );
    let (_, upload) = call(
        &app,
        "POST",
        "/editor/uploads",
        json!({"name":"x.mp4","byte_length":3,"deployment_id":null}),
    )
    .await;
    let path = format!(
        "/editor/uploads/{}/chunks/0",
        upload["id"].as_str().unwrap()
    );
    for (data, status) in [
        ("abc", StatusCode::OK),
        ("abc", StatusCode::OK),
        ("def", StatusCode::CONFLICT),
    ] {
        let response = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PUT")
                    .uri(&path)
                    .body(Body::from(data))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(response.status(), status);
    }
    assert_eq!(
        call(
            &app,
            "GET",
            &format!(
                "/editor/uploads/{}?deployment_id=other",
                upload["id"].as_str().unwrap()
            ),
            Value::Null
        )
        .await
        .0,
        StatusCode::NOT_FOUND
    );
}

async fn wait_job(app: &Router, id: &str) -> Value {
    for _ in 0..600 {
        let (status, job) = call(app, "GET", &format!("/editor/jobs/{id}"), Value::Null).await;
        assert_eq!(status, StatusCode::OK, "{job}");
        if matches!(
            job["status"].as_str(),
            Some("completed" | "failed" | "cancelled")
        ) {
            return job;
        }
        tokio::time::sleep(std::time::Duration::from_millis(50)).await;
    }
    panic!("job did not terminate");
}
#[tokio::test]
async fn synthetic_media_ingest_range_export_curves_and_sidecars() {
    let (app, dir) = app().await;
    let fixture = dir.path().join("synthetic.mp4");
    let status = tokio::process::Command::new("ffmpeg")
        .args([
            "-hide_banner",
            "-loglevel",
            "error",
            "-y",
            "-f",
            "lavfi",
            "-i",
            "color=c=red:s=160x90:r=24:d=2",
            "-f",
            "lavfi",
            "-i",
            "sine=frequency=440:sample_rate=48000:duration=2",
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-shortest",
        ])
        .arg(&fixture)
        .status()
        .await;
    if status
        .as_ref()
        .is_err_and(|e| e.kind() == std::io::ErrorKind::NotFound)
    {
        eprintln!("SKIP synthetic media test: ffmpeg missing");
        return;
    }
    assert!(status.unwrap().success());
    let bytes = tokio::fs::read(&fixture).await.unwrap();
    let (_, upload) = call(
        &app,
        "POST",
        "/editor/uploads",
        json!({"name":"synthetic.mp4","byte_length":bytes.len(),"deployment_id":null}),
    )
    .await;
    let upload_id = upload["id"].as_str().unwrap();
    let response = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PUT")
                .uri(format!("/editor/uploads/{upload_id}/chunks/0"))
                .body(Body::from(bytes.clone()))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let (status, complete) = call(
        &app,
        "POST",
        &format!("/editor/uploads/{upload_id}/complete"),
        Value::Null,
    )
    .await;
    assert_eq!(status, StatusCode::ACCEPTED, "{complete}");
    assert_eq!(
        call(
            &app,
            "POST",
            &format!("/editor/uploads/{upload_id}/complete"),
            Value::Null
        )
        .await
        .1,
        complete
    );
    let ingested = wait_job(&app, complete["job_id"].as_str().unwrap()).await;
    assert_eq!(ingested["status"], "completed", "{ingested}");
    let asset_id = complete["asset_id"].as_str().unwrap();
    let (_, asset) = call(
        &app,
        "GET",
        &format!("/editor/assets/{asset_id}"),
        Value::Null,
    )
    .await;
    assert_eq!(asset["status"], "ready");
    assert!(asset["has_audio"].as_bool().unwrap());
    let media = format!("/editor/assets/{asset_id}/media");
    let response = app
        .clone()
        .oneshot(
            Request::builder()
                .uri(&media)
                .header("range", "bytes=0-31")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::PARTIAL_CONTENT);
    assert_eq!(to_bytes(response.into_body(), 100).await.unwrap().len(), 32);
    let response = app
        .clone()
        .oneshot(
            Request::builder()
                .uri(&media)
                .header("range", "bytes=999999999-")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::RANGE_NOT_SATISFIABLE);
    let mut doc = document();
    doc["canvas"]["width"] = json!(160);
    doc["canvas"]["height"] = json!(90);
    doc["caption_style"]["size"] = json!(12);
    let clip = json!({"id":"clip-a","asset_id":asset_id,"source_start":{"n":"0","d":"1"},"frame_count":24,"speed":{"n":"1","d":"1"},"fit":"fit","curves":{"opacity":[{"id":"k-a","time":{"n":"0","d":"1"},"value":0,"interpolation":"ease"},{"id":"k-b","time":{"n":"1","d":"1"},"value":1,"interpolation":"linear"}]},"captions":[{"id":"cue-a","start":{"n":"1","d":"4"},"end":{"n":"3","d":"4"},"text":"Здравей {\\pos(1,2)} <plain>"}]});
    let mut second = clip.clone();
    second["id"] = json!("clip-b");
    second["frame_count"] = json!(12);
    second["speed"] = json!({"n":"2","d":"1"});
    second["curves"] = json!({});
    second["captions"] = json!([]);
    doc["clips"] = json!([clip, second]);
    let (_, project) = call(
        &app,
        "POST",
        "/editor/projects",
        json!({"title":"Synthetic","deployment_id":null,"document":doc}),
    )
    .await;
    let project_id = project["id"].as_str().unwrap();
    let request = json!({"revision":1,"kind":"export","idempotency_key":"synthetic-export","burn_captions":true});
    let (status, queued) = call(
        &app,
        "POST",
        &format!("/editor/projects/{project_id}/jobs"),
        request.clone(),
    )
    .await;
    assert_eq!(status, StatusCode::ACCEPTED, "{queued}");
    assert_eq!(
        call(
            &app,
            "POST",
            &format!("/editor/projects/{project_id}/jobs"),
            request
        )
        .await
        .1["id"],
        queued["id"]
    );
    let job_id = queued["id"].as_str().unwrap();
    let job = wait_job(&app, job_id).await;
    assert_eq!(job["status"], "completed", "{job}");
    assert_eq!(job["outputs"].as_array().unwrap().len(), 3);
    let response = app
        .clone()
        .oneshot(
            Request::builder()
                .uri(format!("/editor/jobs/{job_id}/outputs/video"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let output = dir.path().join("verified.mp4");
    tokio::fs::write(
        &output,
        to_bytes(response.into_body(), 20_000_000).await.unwrap(),
    )
    .await
    .unwrap();
    let decoded = tokio::process::Command::new("ffmpeg")
        .args(["-hide_banner", "-loglevel", "error", "-i"])
        .arg(output)
        .args(["-an", "-f", "rawvideo", "-pix_fmt", "rgb24", "pipe:1"])
        .output()
        .await
        .unwrap();
    assert!(decoded.status.success());
    let frame_bytes = 160 * 90 * 3;
    assert_eq!(decoded.stdout.len(), frame_bytes * 36);
    assert!(decoded.stdout[0] < 10);
    assert!(
        decoded.stdout[23 * frame_bytes] > 220,
        "last ramp frame red={}",
        decoded.stdout[23 * frame_bytes]
    );
    let response = app
        .clone()
        .oneshot(
            Request::builder()
                .uri(format!("/editor/jobs/{job_id}/outputs/srt"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let subtitle = String::from_utf8(
        to_bytes(response.into_body(), 10000)
            .await
            .unwrap()
            .to_vec(),
    )
    .unwrap();
    assert!(subtitle.contains("00:00:00,250 --> 00:00:00,750"));
    assert!(subtitle.contains("Здравей {\\pos(1,2)} <plain>"));
    assert_eq!(
        tokio::fs::read(
            dir.path()
                .join("editor/assets")
                .join(asset_id)
                .join("source")
        )
        .await
        .unwrap(),
        bytes
    );
}

async fn upload_bytes(app: &Router, name: &str, bytes: Vec<u8>) -> Value {
    let (_, upload) = call(
        app,
        "POST",
        "/editor/uploads",
        json!({"name":name,"byte_length":bytes.len(),"deployment_id":null}),
    )
    .await;
    let id = upload["id"].as_str().unwrap();
    let response = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PUT")
                .uri(format!("/editor/uploads/{id}/chunks/0"))
                .body(Body::from(bytes))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let (status, completion) = call(
        app,
        "POST",
        &format!("/editor/uploads/{id}/complete"),
        Value::Null,
    )
    .await;
    assert_eq!(status, StatusCode::ACCEPTED, "{completion}");
    completion
}
#[tokio::test]
async fn proxy_normalizes_offset_video_and_aligns_audio_to_its_origin() {
    let (app, dir) = app().await;
    let source = dir.path().join("offset.mp4");
    let output = tokio::process::Command::new("ffmpeg")
        .args([
            "-hide_banner",
            "-loglevel",
            "error",
            "-y",
            "-f",
            "lavfi",
            "-i",
            "color=c=blue:s=160x90:r=24:d=2",
            "-f",
            "lavfi",
            "-i",
            r"aevalsrc=sin(2*PI*if(lt(t\,2)\,440\,880)*t):s=48000:d=4",
            "-vf",
            "setpts=PTS+2/TB",
            "-fps_mode",
            "passthrough",
            "-c:v",
            "libx264",
            "-c:a",
            "aac",
        ])
        .arg(&source)
        .output()
        .await;
    if output
        .as_ref()
        .is_err_and(|e| e.kind() == std::io::ErrorKind::NotFound)
    {
        eprintln!("SKIP offset proof: ffmpeg missing");
        return;
    }
    let output = output.unwrap();
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let completion =
        upload_bytes(&app, "offset.mp4", tokio::fs::read(&source).await.unwrap()).await;
    let job = wait_job(&app, completion["job_id"].as_str().unwrap()).await;
    assert_eq!(job["status"], "completed", "{job}");
    let proxy = dir
        .path()
        .join("editor/assets")
        .join(completion["asset_id"].as_str().unwrap())
        .join("proxy.mp4");
    let output = tokio::process::Command::new("ffprobe")
        .args([
            "-v",
            "error",
            "-show_streams",
            "-show_format",
            "-of",
            "json",
        ])
        .arg(&proxy)
        .output()
        .await
        .unwrap();
    assert!(output.status.success());
    let probe: Value = serde_json::from_slice(&output.stdout).unwrap();
    let streams = probe["streams"].as_array().unwrap();
    for stream in streams {
        let start = stream["start_time"]
            .as_str()
            .unwrap()
            .parse::<f64>()
            .unwrap();
        let duration = stream["duration"].as_str().unwrap().parse::<f64>().unwrap();
        assert!(start.abs() < 0.025, "{probe}");
        assert!((duration - 2.0).abs() < 0.1, "{probe}");
    }
    assert!(
        (probe["format"]["duration"]
            .as_str()
            .unwrap()
            .parse::<f64>()
            .unwrap()
            - 2.0)
            .abs()
            < 0.1,
        "{probe}"
    );
    let output = tokio::process::Command::new("ffmpeg")
        .args(["-hide_banner", "-loglevel", "error", "-i"])
        .arg(&proxy)
        .args([
            "-map", "0:a:0", "-t", "0.25", "-ac", "1", "-ar", "48000", "-f", "f32le", "pipe:1",
        ])
        .output()
        .await
        .unwrap();
    assert!(output.status.success());
    let samples = output
        .stdout
        .chunks_exact(4)
        .map(|v| f32::from_le_bytes(v.try_into().unwrap()))
        .collect::<Vec<_>>();
    let crossings = samples
        .windows(2)
        .filter(|p| p[0] <= 0.0 && p[1] > 0.0)
        .count();
    assert!(
        (200..=240).contains(&crossings),
        "expected880Hz after skipping first2s, got{crossings} positive crossings/0.25s"
    );
    let mut doc = document();
    let id = completion["asset_id"].as_str().unwrap();
    doc["canvas"]["width"] = json!(160);
    doc["canvas"]["height"] = json!(90);
    doc["clips"] = json!([{"id":"video","asset_id":id,"source_start":{"n":"0","d":"1"},"frame_count":12,"speed":{"n":"1","d":"1"},"fit":"fit","muted":true}]);
    doc["audio_clips"] = json!([{"id":"extracted","asset_id":id,"start_frame":0,"source_start":{"n":"0","d":"1"},"frame_count":12,"muted":false}]);
    let (status, project) = call(
        &app,
        "POST",
        "/editor/projects",
        json!({"title":"Offset sound","deployment_id":null,"document":doc}),
    )
    .await;
    assert_eq!(status, StatusCode::CREATED, "{project}");
    let (status, queued) = call(
        &app,
        "POST",
        &format!("/editor/projects/{}/jobs", project["id"].as_str().unwrap()),
        json!({"revision":1,"kind":"export","idempotency_key":"offset-sound"}),
    )
    .await;
    assert_eq!(status, StatusCode::ACCEPTED, "{queued}");
    let rendered = wait_job(&app, queued["id"].as_str().unwrap()).await;
    assert_eq!(rendered["status"], "completed", "{rendered}");
    let samples = audio_samples(&dir.path().join(format!(
        "editor/jobs/{}/output.mp4",
        rendered["id"].as_str().unwrap()
    )))
    .await;
    assert!(window_power(&samples, 0.1, 0.35, 880.0) > 0.5);
    assert!(window_power(&samples, 0.1, 0.35, 440.0) < 0.01);
}
#[tokio::test]
async fn malformed_ingest_cleans_unpublished_media_and_retains_recoverable_chunks() {
    let (app, dir) = app().await;
    let complete = upload_bytes(&app, "broken.mp4", b"this is malformed media".to_vec()).await;
    let job = wait_job(&app, complete["job_id"].as_str().unwrap()).await;
    assert_eq!(job["status"], "failed", "{job}");
    let asset = dir
        .path()
        .join("editor/assets")
        .join(complete["asset_id"].as_str().unwrap());
    assert!(!asset.exists());
    let chunks = dir
        .path()
        .join("editor/uploads")
        .join(complete["id"].as_str().unwrap());
    assert_eq!(
        tokio::fs::read(chunks.join("0.chunk")).await.unwrap(),
        b"this is malformed media"
    );
    assert_eq!(
        call(
            &app,
            "DELETE",
            &format!("/editor/uploads/{}", complete["id"].as_str().unwrap()),
            Value::Null
        )
        .await
        .0,
        StatusCode::NO_CONTENT
    );
    assert!(!chunks.exists());
}
#[tokio::test]
async fn upload_finalization_rollback_removes_unpublished_asset_directory() {
    let (service, pool, dir) = service().await;
    let app = router(service);
    let (_, upload) = call(
        &app,
        "POST",
        "/editor/uploads",
        json!({"name":"x.mp4","byte_length":3,"deployment_id":null}),
    )
    .await;
    let id = upload["id"].as_str().unwrap();
    let response = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PUT")
                .uri(format!("/editor/uploads/{id}/chunks/0"))
                .body(Body::from("abc"))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    sqlx::query("CREATE TRIGGER fail_editor_job BEFORE INSERT ON ext_nexus_video_ltx23__editor_jobs BEGIN SELECT RAISE(ABORT,'test persistence failure'); END").execute(&pool).await.unwrap();
    assert_eq!(
        call(
            &app,
            "POST",
            &format!("/editor/uploads/{id}/complete"),
            Value::Null
        )
        .await
        .0,
        StatusCode::INTERNAL_SERVER_ERROR
    );
    let mut assets = tokio::fs::read_dir(dir.path().join("editor/assets"))
        .await
        .unwrap();
    assert!(assets.next_entry().await.unwrap().is_none());
    assert_eq!(
        call(&app, "GET", &format!("/editor/uploads/{id}"), Value::Null)
            .await
            .1["status"],
        "accepting"
    );
    assert!(dir
        .path()
        .join("editor/uploads")
        .join(id)
        .join("0.chunk")
        .exists());
    let count: i64 =
        sqlx::query_scalar("SELECT COUNT(*) FROM ext_nexus_video_ltx23__editor_assets")
            .fetch_one(&pool)
            .await
            .unwrap();
    assert_eq!(count, 0);
}

#[tokio::test]
async fn realistic_720p_zoom_and_caption_export_finishes_and_decodes() {
    let (app, dir) = app().await;
    let source = dir.path().join("720p-source.mp4");
    let output = tokio::process::Command::new("ffmpeg")
        .args([
            "-hide_banner",
            "-loglevel",
            "error",
            "-y",
            "-f",
            "lavfi",
            "-i",
            "testsrc2=s=640x360:r=24:d=1",
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
        ])
        .arg(&source)
        .output()
        .await;
    if output
        .as_ref()
        .is_err_and(|e| e.kind() == std::io::ErrorKind::NotFound)
    {
        eprintln!("SKIP720p performance proof: ffmpeg missing");
        return;
    }
    let output = output.unwrap();
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let complete = upload_bytes(
        &app,
        "720p-source.mp4",
        tokio::fs::read(source).await.unwrap(),
    )
    .await;
    let ingest = wait_job(&app, complete["job_id"].as_str().unwrap()).await;
    assert_eq!(ingest["status"], "completed", "{ingest}");
    for portrait in [false, true] {
        let mut doc = document();
        doc["clips"] = json!([{"id":"720p-clip","asset_id":complete["asset_id"],"source_start":{"n":"0","d":"1"},"frame_count":24,"speed":{"n":"1","d":"1"},"fit":"fit","curves":{"zoom":[{"id":"zoom-key","time":{"n":"0","d":"1"},"value":1.2,"interpolation":"linear"}]},"captions":[{"id":"caption","start":{"n":"0","d":"1"},"end":{"n":"1","d":"1"},"text":"Synthetic720p export"}]}]);
        if portrait {
            doc["canvas"]["width"] = json!(720);
            doc["canvas"]["height"] = json!(1280);
            doc["clips"][0]["fit"] = json!("fill");
            doc["clips"][0]["curves"]["zoom"][0]["value"] = json!(4);
        }
        let (_, project) = call(
            &app,
            "POST",
            "/editor/projects",
            json!({"title":"720p proof","deployment_id":null,"document":doc}),
        )
        .await;
        let id = project["id"].as_str().unwrap();
        let started = std::time::Instant::now();
        let (status, queued) = call(
        &app,
        "POST",
        &format!("/editor/projects/{id}/jobs"),
        json!({"revision":1,"kind":"export","idempotency_key":"720p-proof","burn_captions":true}),
    )
    .await;
        assert_eq!(status, StatusCode::ACCEPTED, "{queued}");
        let job_id = queued["id"].as_str().unwrap();
        let job = wait_job(&app, job_id).await;
        assert_eq!(job["status"], "completed", "{job}");
        eprintln!(
            "720p24-frame zoom+burned-caption full export (portrait={portrait}): {:?}",
            started.elapsed()
        );
        let output = dir
            .path()
            .join("editor/jobs")
            .join(job_id)
            .join("output.mp4");
        let decoded = tokio::process::Command::new("ffmpeg")
            .args(["-hide_banner", "-loglevel", "error", "-xerror", "-i"])
            .arg(output)
            .args(["-map", "0:v:0", "-f", "framemd5", "pipe:1"])
            .output()
            .await
            .unwrap();
        assert!(
            decoded.status.success(),
            "{}",
            String::from_utf8_lossy(&decoded.stderr)
        );
        let frames = String::from_utf8(decoded.stdout)
            .unwrap()
            .lines()
            .filter(|line| !line.starts_with('#'))
            .count();
        assert_eq!(frames, 24);
    }
}

async fn audio_samples(path: &std::path::Path) -> Vec<f32> {
    let decoded = tokio::process::Command::new("ffmpeg")
        .args(["-hide_banner", "-loglevel", "error", "-i"])
        .arg(path)
        .args([
            "-map", "0:a:0", "-ac", "1", "-ar", "48000", "-f", "f32le", "pipe:1",
        ])
        .output()
        .await
        .unwrap();
    assert!(
        decoded.status.success(),
        "{}",
        String::from_utf8_lossy(&decoded.stderr)
    );
    decoded
        .stdout
        .chunks_exact(4)
        .map(|s| f32::from_le_bytes(s.try_into().unwrap()))
        .collect()
}
fn window_power(samples: &[f32], start: f64, end: f64, frequency: f64) -> f64 {
    let a = (start * 48000.0) as usize;
    let b = (end * 48000.0) as usize;
    assert!(
        b <= samples.len(),
        "audio ended at {}s",
        samples.len() as f64 / 48000.0
    );
    let mut re = 0.0;
    let mut im = 0.0;
    for (i, sample) in samples[a..b].iter().enumerate() {
        let phase = std::f64::consts::TAU * frequency * i as f64 / 48000.0;
        re += f64::from(*sample) * phase.cos();
        im += f64::from(*sample) * phase.sin();
    }
    (re * re + im * im).sqrt() * 2.0 / (b - a) as f64
}
async fn fixture(path: &std::path::Path, args: &[&str]) {
    let output = tokio::process::Command::new("ffmpeg")
        .args(["-hide_banner", "-loglevel", "error", "-y"])
        .args(args)
        .arg(path)
        .output()
        .await
        .unwrap();
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
}
#[tokio::test]
async fn audio_formats_ingest_as_seekable_audio_proxies() {
    if tokio::process::Command::new("ffmpeg")
        .arg("-version")
        .output()
        .await
        .as_ref()
        .is_err_and(|e| e.kind() == std::io::ErrorKind::NotFound)
    {
        eprintln!("SKIP audio format proof: ffmpeg missing");
        return;
    }
    let (app, dir) = app().await;
    for ext in ["mp3", "wav", "m4a", "flac", "ogg"] {
        let source = dir.path().join(format!("sound.{ext}"));
        let mut args = vec![
            "-f",
            "lavfi",
            "-i",
            "sine=frequency=880:sample_rate=48000:duration=1",
        ];
        if ext == "m4a" {
            args.extend(["-af", "asetpts=PTS+2/TB"]);
        }
        fixture(&source, &args).await;
        let completion = upload_bytes(
            &app,
            &format!("sound.{ext}"),
            tokio::fs::read(source).await.unwrap(),
        )
        .await;
        let job = wait_job(&app, completion["job_id"].as_str().unwrap()).await;
        assert_eq!(job["status"], "completed", "{ext}: {job}");
        let id = completion["asset_id"].as_str().unwrap();
        let (status, asset) = call(&app, "GET", &format!("/editor/assets/{id}"), Value::Null).await;
        assert_eq!(status, StatusCode::OK);
        assert_eq!(asset["kind"], "audio");
        assert_eq!(asset["width"], 0);
        assert_eq!(asset["height"], 0);
        assert_eq!(asset["fps"], json!({"n":"1","d":"1"}));
        assert_eq!(asset["has_audio"], true);
        let response = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri(format!("/editor/assets/{id}/media"))
                    .header("range", "bytes=0-31")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::PARTIAL_CONTENT);
        assert_eq!(response.headers()["content-type"], "audio/mp4");
        assert_eq!(to_bytes(response.into_body(), 100).await.unwrap().len(), 32);
        assert_eq!(
            call(
                &app,
                "GET",
                &format!("/editor/assets/{id}?deployment_id=other"),
                Value::Null
            )
            .await
            .0,
            StatusCode::NOT_FOUND
        );
        let samples =
            audio_samples(&dir.path().join(format!("editor/assets/{id}/proxy.m4a"))).await;
        assert!(
            window_power(&samples, 0.2, 0.7, 880.0) > 0.08,
            "{ext}: missing signal"
        );
    }
}
#[tokio::test]
async fn independent_sounds_mix_trim_mute_crop_and_rebase_in_real_outputs() {
    if tokio::process::Command::new("ffmpeg")
        .arg("-version")
        .output()
        .await
        .as_ref()
        .is_err_and(|e| e.kind() == std::io::ErrorKind::NotFound)
    {
        eprintln!("SKIP sound mixing proof: ffmpeg missing");
        return;
    }
    let (app, dir) = app().await;
    let video = dir.path().join("video.mp4");
    fixture(
        &video,
        &[
            "-f",
            "lavfi",
            "-i",
            "color=c=blue:s=160x90:r=24:d=3",
            "-f",
            "lavfi",
            "-i",
            "sine=frequency=220:sample_rate=48000:duration=3",
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
        ],
    )
    .await;
    let sound = dir.path().join("sound.wav");
    fixture(&sound, &["-f", "lavfi", "-i", r"aevalsrc=if(lt(t\,1)\,0\,if(lt(t\,2)\,0.2*sin(2*PI*880*t)\,0.1*sin(2*PI*440*t))):s=48000:d=4", "-c:a", "pcm_s16le"]).await;
    let mut ids = vec![];
    for (name, path) in [("video.mp4", &video), ("sound.wav", &sound)] {
        let complete = upload_bytes(&app, name, tokio::fs::read(path).await.unwrap()).await;
        let job = wait_job(&app, complete["job_id"].as_str().unwrap()).await;
        assert_eq!(job["status"], "completed", "{job}");
        ids.push(complete["asset_id"].clone());
    }
    let mut doc = document();
    doc["canvas"]["width"] = json!(160);
    doc["canvas"]["height"] = json!(90);
    doc["clips"] = json!([{"id":"video","asset_id":ids[0],"source_start":{"n":"0","d":"1"},"frame_count":72,"speed":{"n":"1","d":"1"},"fit":"fit","muted":true}]);
    doc["audio_clips"] = json!([
        {"id":"early","asset_id":ids[1],"start_frame":12,"source_start":{"n":"1","d":"1"},"frame_count":24,"muted":false},
        {"id":"overlap","asset_id":ids[1],"start_frame":24,"source_start":{"n":"2","d":"1"},"frame_count":24,"muted":false},
        {"id":"crop","asset_id":ids[1],"start_frame":60,"source_start":{"n":"2","d":"1"},"frame_count":48,"muted":false},
        {"id":"muted","asset_id":ids[1],"start_frame":0,"source_start":{"n":"1","d":"1"},"frame_count":72,"muted":true}
    ]);
    for mode in ["mix", "mute-sound", "original", "preview"] {
        let mut current = doc.clone();
        if mode == "mute-sound" {
            current["audio_clips"][0]["muted"] = json!(true);
        }
        if mode == "original" {
            current["clips"][0]["muted"] = json!(false);
            for clip in current["audio_clips"].as_array_mut().unwrap() {
                clip["muted"] = json!(true);
            }
        }
        let (status, project) = call(
            &app,
            "POST",
            "/editor/projects",
            json!({"title":mode,"deployment_id":null,"document":current}),
        )
        .await;
        assert_eq!(status, StatusCode::CREATED, "{project}");
        let id = project["id"].as_str().unwrap();
        let request = if mode == "preview" {
            json!({"revision":1,"kind":"preview","idempotency_key":mode,"preview_start_frame":24,"preview_frame_count":24})
        } else {
            json!({"revision":1,"kind":"export","idempotency_key":mode})
        };
        let (status, queued) = call(
            &app,
            "POST",
            &format!("/editor/projects/{id}/jobs"),
            request,
        )
        .await;
        assert_eq!(status, StatusCode::ACCEPTED, "{queued}");
        let job = wait_job(&app, queued["id"].as_str().unwrap()).await;
        assert_eq!(job["status"], "completed", "{mode}: {job}");
        let samples = audio_samples(&dir.path().join(format!(
            "editor/jobs/{}/output.mp4",
            job["id"].as_str().unwrap()
        )))
        .await;
        if mode == "preview" {
            assert!(samples.len() >= 48000 && samples.len() < 50000);
            assert!(window_power(&samples, 0.1, 0.35, 880.0) > 0.1);
            assert!(window_power(&samples, 0.1, 0.35, 440.0) > 0.05);
            assert!(window_power(&samples, 0.6, 0.85, 880.0) < 0.002);
            assert!(window_power(&samples, 0.6, 0.85, 440.0) > 0.05);
        } else if mode == "original" {
            assert!(window_power(&samples, 0.1, 0.35, 220.0) > 0.05);
            assert!(window_power(&samples, 0.6, 0.85, 880.0) < 0.002);
            assert!(window_power(&samples, 1.1, 1.35, 440.0) < 0.002);
        } else {
            assert!(
                samples.len() >= 144000 && samples.len() < 146000,
                "sounds extended video"
            );
            assert!(window_power(&samples, 0.1, 0.35, 880.0) < 0.002);
            let early = window_power(&samples, 0.6, 0.85, 880.0);
            assert!(
                if mode == "mix" {
                    early > 0.1
                } else {
                    early < 0.002
                },
                "{mode}: {early}"
            );
            assert!(window_power(&samples, 1.1, 1.35, 440.0) > 0.05);
            assert!(window_power(&samples, 1.6, 1.85, 880.0) < 0.002);
            assert!(window_power(&samples, 1.6, 1.85, 440.0) > 0.05);
            assert!(window_power(&samples, 2.1, 2.35, 440.0) < 0.002);
            assert!(window_power(&samples, 2.6, 2.85, 440.0) > 0.05);
            assert!(window_power(&samples, 2.1, 2.35, 220.0) < 0.002);
        }
    }
    let (status, project) = call(
        &app,
        "POST",
        "/editor/projects",
        json!({"title":"Sound hash","deployment_id":null,"document":doc}),
    )
    .await;
    assert_eq!(status, StatusCode::CREATED, "{project}");
    tokio::fs::write(
        dir.path()
            .join(format!("editor/assets/{}/source", ids[1].as_str().unwrap())),
        b"changed source",
    )
    .await
    .unwrap();
    let (status, queued) = call(
        &app,
        "POST",
        &format!("/editor/projects/{}/jobs", project["id"].as_str().unwrap()),
        json!({"revision":1,"kind":"export","idempotency_key":"changed-sound"}),
    )
    .await;
    assert_eq!(status, StatusCode::ACCEPTED, "{queued}");
    let rejected = wait_job(&app, queued["id"].as_str().unwrap()).await;
    assert_eq!(rejected["status"], "failed", "{rejected}");
    assert!(rejected["error"]
        .as_str()
        .unwrap()
        .contains("Immutable source hash changed"));
}

async fn insert_asset(
    pool: &sqlx::SqlitePool,
    id: &str,
    kind: Option<&str>,
    has_audio: bool,
    scope: Option<&str>,
) {
    let mut asset = json!({"id":id,"name":id,"deployment_id":scope,"sha256":"","status":"ready","duration":{"n":"4","d":"1"},"width":160,"height":90,"fps":{"n":"24","d":"1"},"has_audio":has_audio,"audio_stream_index":if has_audio {Some(0)} else {None},"origin_run_id":null,"error":null,"media_url":""});
    if let Some(kind) = kind {
        asset["kind"] = json!(kind);
    }
    let payload = json!({"asset":asset,"source":format!("assets/{id}/source"),"proxy":null,"video_stream_index":0,"start_offset":{"n":"0","d":"1"},"audio_start_offset":{"n":"0","d":"1"},"color_transfer":"bt709","rotation":0});
    sqlx::query("INSERT INTO ext_nexus_video_ltx23__editor_assets(id,scope,payload,created_at) VALUES(?,?,?,'now')")
        .bind(id).bind(scope).bind(payload.to_string()).execute(pool).await.unwrap();
}
#[tokio::test]
async fn sound_source_scope_and_kind_validation_preserve_saved_revision() {
    let (service, pool, _dir) = service().await;
    let app = router(service);
    insert_asset(&pool, "legacy-video", None, true, None).await;
    insert_asset(&pool, "sound", Some("audio"), true, None).await;
    insert_asset(&pool, "foreign-sound", Some("audio"), true, Some("other")).await;
    insert_asset(&pool, "silent-video", Some("video"), false, None).await;
    let mut doc = document();
    doc["clips"] = json!([{"id":"video","asset_id":"legacy-video","source_start":{"n":"0","d":"1"},"frame_count":24,"speed":{"n":"1","d":"1"},"fit":"fit"}]);
    let (status, legacy) = call(
        &app,
        "POST",
        "/editor/projects",
        json!({"title":"Legacy","deployment_id":null,"document":doc}),
    )
    .await;
    assert_eq!(status, StatusCode::CREATED, "{legacy}");
    assert_eq!(legacy["document"]["audio_clips"], json!([]));
    assert_eq!(legacy["document"]["clips"][0]["muted"], false);
    assert_eq!(
        call(&app, "GET", "/editor/assets/legacy-video", Value::Null)
            .await
            .1["kind"],
        "video"
    );
    doc["audio_clips"] = json!([{"id":"sound-clip","asset_id":"sound","start_frame":0,"source_start":{"n":"0","d":"1"},"frame_count":24,"muted":false}]);
    let (status, created) = call(
        &app,
        "POST",
        "/editor/projects",
        json!({"title":"Sounds","deployment_id":null,"document":doc}),
    )
    .await;
    assert_eq!(status, StatusCode::CREATED, "{created}");
    let id = created["id"].as_str().unwrap();
    for variant in ["source", "scope", "silent", "video-kind", "duplicate"] {
        let mut invalid = doc.clone();
        match variant {
            "source" => invalid["audio_clips"][0]["source_start"] = json!({"n":"4","d":"1"}),
            "scope" => invalid["audio_clips"][0]["asset_id"] = json!("foreign-sound"),
            "silent" => invalid["audio_clips"][0]["asset_id"] = json!("silent-video"),
            "video-kind" => invalid["clips"][0]["asset_id"] = json!("sound"),
            _ => invalid["audio_clips"][0]["id"] = json!("video"),
        }
        let (status, response) = call(
            &app,
            "PUT",
            &format!("/editor/projects/{id}"),
            json!({"expected_revision":1,"title":"Invalid","document":invalid}),
        )
        .await;
        assert_eq!(
            status,
            if variant == "scope" {
                StatusCode::NOT_FOUND
            } else {
                StatusCode::UNPROCESSABLE_ENTITY
            },
            "{variant}: {response}"
        );
        let (_, saved) = call(&app, "GET", &format!("/editor/projects/{id}"), Value::Null).await;
        assert_eq!(saved["revision"], 1);
        assert_eq!(saved["document"], created["document"]);
    }
    doc["audio_clips"][0]["asset_id"] = json!("legacy-video");
    assert_eq!(
        call(
            &app,
            "PUT",
            &format!("/editor/projects/{id}"),
            json!({"expected_revision":1,"title":"Extracted audio","document":doc})
        )
        .await
        .0,
        StatusCode::OK
    );
    doc["clips"] = json!([]);
    assert_eq!(
        call(
            &app,
            "PUT",
            &format!("/editor/projects/{id}"),
            json!({"expected_revision":2,"title":"Retained sound edits","document":doc})
        )
        .await
        .0,
        StatusCode::OK
    );
    assert_eq!(
        call(
            &app,
            "POST",
            &format!("/editor/projects/{id}/jobs"),
            json!({"revision":3,"kind":"export","idempotency_key":"empty-video"})
        )
        .await
        .0,
        StatusCode::UNPROCESSABLE_ENTITY
    );
}

#[tokio::test]
async fn sound_from_late_video_audio_preserves_offset_and_trimmed_silence() {
    if tokio::process::Command::new("ffmpeg")
        .arg("-version")
        .output()
        .await
        .as_ref()
        .is_err_and(|e| e.kind() == std::io::ErrorKind::NotFound)
    {
        eprintln!("SKIP positive audio offset proof: ffmpeg missing");
        return;
    }
    let (app, dir) = app().await;
    let source = dir.path().join("late-audio.mp4");
    fixture(
        &source,
        &[
            "-f",
            "lavfi",
            "-i",
            "color=c=blue:s=160x90:r=24:d=2",
            "-itsoffset",
            "0.5",
            "-f",
            "lavfi",
            "-i",
            "sine=frequency=880:sample_rate=48000:duration=1",
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
        ],
    )
    .await;
    let complete = upload_bytes(
        &app,
        "late-audio.mp4",
        tokio::fs::read(&source).await.unwrap(),
    )
    .await;
    let ingest = wait_job(&app, complete["job_id"].as_str().unwrap()).await;
    assert_eq!(ingest["status"], "completed", "{ingest}");
    let mut doc = document();
    doc["canvas"]["width"] = json!(160);
    doc["canvas"]["height"] = json!(90);
    doc["clips"] = json!([{"id":"video","asset_id":complete["asset_id"],"source_start":{"n":"0","d":"1"},"frame_count":48,"speed":{"n":"1","d":"1"},"fit":"fit","muted":true}]);
    doc["audio_clips"] = json!([{"id":"sound","asset_id":complete["asset_id"],"start_frame":0,"source_start":{"n":"1","d":"4"},"frame_count":36,"muted":false}]);
    let (status, project) = call(
        &app,
        "POST",
        "/editor/projects",
        json!({"title":"Late audio","deployment_id":null,"document":doc}),
    )
    .await;
    assert_eq!(status, StatusCode::CREATED, "{project}");
    let (status, queued) = call(
        &app,
        "POST",
        &format!("/editor/projects/{}/jobs", project["id"].as_str().unwrap()),
        json!({"revision":1,"kind":"export","idempotency_key":"late-audio"}),
    )
    .await;
    assert_eq!(status, StatusCode::ACCEPTED, "{queued}");
    let rendered = wait_job(&app, queued["id"].as_str().unwrap()).await;
    assert_eq!(rendered["status"], "completed", "{rendered}");
    let samples = audio_samples(&dir.path().join(format!(
        "editor/jobs/{}/output.mp4",
        rendered["id"].as_str().unwrap()
    )))
    .await;
    assert!(window_power(&samples, 0.02, 0.15, 880.0) < 0.002);
    assert!(window_power(&samples, 0.4, 0.7, 880.0) > 0.05);
    assert!(window_power(&samples, 1.5, 1.8, 880.0) < 0.002);
}

fn narration_zip(entries: &[(&str, Vec<u8>)]) -> Vec<u8> {
    use std::io::Write;
    let mut writer = zip::ZipWriter::new(std::io::Cursor::new(vec![]));
    let options = zip::write::SimpleFileOptions::default()
        .compression_method(zip::CompressionMethod::Deflated);
    for (name, bytes) in entries {
        writer.start_file(*name, options).unwrap();
        writer.write_all(bytes).unwrap();
    }
    writer.finish().unwrap().into_inner()
}
async fn tone(path: &std::path::Path, frequency: u32, seconds: &str) -> Vec<u8> {
    let filter = format!("sine=frequency={frequency}:sample_rate=24000:duration={seconds}");
    fixture(path, &["-f", "lavfi", "-i", &filter]).await;
    tokio::fs::read(path).await.unwrap()
}
async fn ffmpeg_missing() -> bool {
    tokio::process::Command::new("ffmpeg")
        .arg("-version")
        .output()
        .await
        .is_err()
}
#[tokio::test]
async fn narration_bundle_becomes_one_ordered_track_with_decoded_cue_times() {
    if ffmpeg_missing().await {
        eprintln!("SKIP narration proof: ffmpeg missing");
        return;
    }
    let (app, dir) = app().await;
    let first = tone(&dir.path().join("first.wav"), 440, "0.5").await;
    let third = tone(&dir.path().join("third.flac"), 880, "0.75").await;
    let manifest = json!({"run_id":"r","partial":true,"entries":[
        {"global_index":3,"status":"completed","text":"Third.","filename":"third.flac","duration_ms":9000},
        {"global_index":1,"status":"completed","text":"First.","filename":"first.wav","duration_ms":10},
        {"global_index":2,"status":"failed","text":"Second.","filename":"second.wav","duration_ms":null}
    ]});
    let bundle = narration_zip(&[
        ("audio/third.flac", third),
        ("audio/first.wav", first),
        ("../../escape.txt", b"never written".to_vec()),
        ("manifest.json", manifest.to_string().into_bytes()),
    ]);
    let complete = upload_bytes(&app, "Scene one.zip", bundle).await;
    let job = wait_job(&app, complete["job_id"].as_str().unwrap()).await;
    assert_eq!(job["status"], "completed", "{job}");
    let id = complete["asset_id"].as_str().unwrap();
    let (_, asset) = call(&app, "GET", &format!("/editor/assets/{id}"), Value::Null).await;
    assert_eq!(asset["name"], "Scene one");
    assert_eq!(asset["kind"], "audio");
    assert_eq!(asset["duration"], json!({"n":"3","d":"2"}));
    assert_eq!(
        asset["narration"],
        json!({"passage_count":2,"skipped_count":1,"cues":[
            {"start":{"n":"0","d":"1"},"end":{"n":"1","d":"2"},"text":"First."},
            {"start":{"n":"3","d":"4"},"end":{"n":"3","d":"2"},"text":"Third."}
        ]})
    );
    let asset_dir = dir.path().join(format!("editor/assets/{id}"));
    let samples = audio_samples(&asset_dir.join("source")).await;
    assert_eq!(samples.len(), 72_000);
    assert!(window_power(&samples, 0.05, 0.45, 440.0) > 0.08);
    assert!(samples[24_000..36_000].iter().all(|sample| *sample == 0.0));
    assert!(window_power(&samples, 0.8, 1.45, 880.0) > 0.08);
    let mut stored = std::fs::read_dir(&asset_dir)
        .unwrap()
        .map(|entry| entry.unwrap().file_name().into_string().unwrap())
        .collect::<Vec<_>>();
    stored.sort();
    assert_eq!(stored, ["proxy.m4a", "source"]);
    assert!(!dir.path().join("escape.txt").exists());
    assert!(!dir.path().join("editor/escape.txt").exists());
}
#[tokio::test]
async fn unusable_narration_bundles_fail_clearly_and_leave_no_media() {
    let (app, dir) = app().await;
    let listed = |status: &str, filename: &str| {
        json!({"entries":[{"global_index":1,"status":status,"text":"x","filename":filename}]})
            .to_string()
            .into_bytes()
    };
    let zeros = vec![0; 8 * 1024 * 1024];
    for (bundle, expected) in [
        (
            narration_zip(&[("audio/a.wav", vec![1])]),
            "no manifest.json",
        ),
        (
            narration_zip(&[("manifest.json", b"{".to_vec())]),
            "not valid",
        ),
        (
            narration_zip(&[("manifest.json", listed("failed", "a.wav"))]),
            "no completed passages",
        ),
        (
            narration_zip(&[("manifest.json", listed("completed", "../a.wav"))]),
            "unsafe file name",
        ),
        (
            narration_zip(&[
                ("manifest.json", listed("completed", "a.wav")),
                ("audio/a.wav", zeros),
            ]),
            "safe limit",
        ),
        (
            narration_zip(&[
                ("manifest.json", listed("completed", "a.wav")),
                ("audio/a.wav", b"not audio".to_vec()),
            ]),
            "passage 1 could not be decoded",
        ),
    ] {
        if expected.contains("decoded") && ffmpeg_missing().await {
            continue;
        }
        let complete = upload_bytes(&app, "bad.zip", bundle).await;
        let job = wait_job(&app, complete["job_id"].as_str().unwrap()).await;
        assert_eq!(job["status"], "failed", "{job}");
        let error = job["error"].as_str().unwrap();
        assert!(error.contains(expected), "{expected}: {error}");
        let asset_id = complete["asset_id"].as_str().unwrap();
        assert!(!dir
            .path()
            .join(format!("editor/assets/{asset_id}"))
            .exists());
        let upload_id = complete["id"].as_str().unwrap();
        let aborted = call(
            &app,
            "DELETE",
            &format!("/editor/uploads/{upload_id}"),
            Value::Null,
        )
        .await;
        assert_eq!(aborted.0, StatusCode::NO_CONTENT);
    }
}
async fn output_text(app: &Router, job_id: &str, output: &str) -> String {
    let response = app
        .clone()
        .oneshot(
            Request::builder()
                .uri(format!("/editor/jobs/{job_id}/outputs/{output}"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let bytes = to_bytes(response.into_body(), 100_000).await.unwrap();
    String::from_utf8(bytes.to_vec()).unwrap()
}
async fn brightest_pixel_per_frame(path: &std::path::Path, frame_bytes: usize) -> Vec<u8> {
    let decoded = tokio::process::Command::new("ffmpeg")
        .args(["-hide_banner", "-loglevel", "error", "-i"])
        .arg(path)
        .args(["-an", "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1"])
        .output()
        .await
        .unwrap();
    assert!(decoded.status.success());
    decoded
        .stdout
        .chunks_exact(frame_bytes)
        .map(|frame| *frame.iter().max().unwrap())
        .collect()
}
#[tokio::test]
async fn document_captions_burn_in_and_reach_sidecars_within_the_video() {
    if ffmpeg_missing().await {
        eprintln!("SKIP document caption proof: ffmpeg missing");
        return;
    }
    let (app, dir) = app().await;
    let video = dir.path().join("black.mp4");
    fixture(
        &video,
        &[
            "-f",
            "lavfi",
            "-i",
            "color=c=black:s=160x90:r=24:d=2",
            "-pix_fmt",
            "yuv420p",
        ],
    )
    .await;
    let bytes = tokio::fs::read(&video).await.unwrap();
    let complete = upload_bytes(&app, "black.mp4", bytes).await;
    let job = wait_job(&app, complete["job_id"].as_str().unwrap()).await;
    assert_eq!(job["status"], "completed", "{job}");
    let mut doc = document();
    doc["canvas"]["width"] = json!(160);
    doc["canvas"]["height"] = json!(90);
    doc["caption_style"]["size"] = json!(16);
    doc["clips"] = json!([{"id":"video","asset_id":complete["asset_id"],"source_start":{"n":"0","d":"1"},"frame_count":48,"speed":{"n":"1","d":"1"},"fit":"fit"}]);
    doc["captions"] = json!([
        {"id":"a","start":{"n":"1","d":"2"},"end":{"n":"1","d":"1"},"text":"NARRATED"},
        {"id":"b","start":{"n":"3","d":"2"},"end":{"n":"9","d":"1"},"text":"LONGER"}
    ]);
    for hidden in [false, true] {
        doc["captions_hidden"] = json!(hidden);
        let (status, project) = call(
            &app,
            "POST",
            "/editor/projects",
            json!({"title":"Narrated","deployment_id":null,"document":doc}),
        )
        .await;
        assert_eq!(status, StatusCode::CREATED, "{project}");
        assert_eq!(project["document"]["captions"], doc["captions"]);
        let (_, queued) = call(
            &app,
            "POST",
            &format!("/editor/projects/{}/jobs", project["id"].as_str().unwrap()),
            json!({"revision":1,"kind":"export","idempotency_key":"narrated","burn_captions":true}),
        )
        .await;
        let job_id = queued["id"].as_str().unwrap();
        let job = wait_job(&app, job_id).await;
        assert_eq!(job["status"], "completed", "{job}");
        let output = dir.path().join(format!("editor/jobs/{job_id}/output.mp4"));
        let brightness = brightest_pixel_per_frame(&output, 160 * 90).await;
        assert_eq!(brightness.len(), 48);
        for (frame, brightest) in brightness.iter().enumerate() {
            let captioned = !hidden && ((12..24).contains(&frame) || frame >= 36);
            assert_eq!(*brightest > 150, captioned, "frame {frame}: {brightest}");
        }
        let srt = output_text(&app, job_id, "srt").await;
        let vtt = output_text(&app, job_id, "vtt").await;
        assert_eq!(
            srt.contains("00:00:01,500 --> 00:00:02,000\nLONGER"),
            !hidden
        );
        assert_eq!(
            vtt.contains("00:00:00.500 --> 00:00:01.000\nNARRATED"),
            !hidden
        );
    }
}
#[tokio::test]
async fn projects_saved_before_document_captions_still_load() {
    let (service, pool, _dir) = service().await;
    let payload = json!({"id":"old","title":"Old","deployment_id":null,"revision":4,"document":document(),"created_at":"then","updated_at":"then"});
    sqlx::query("INSERT INTO ext_nexus_video_ltx23__editor_projects(id,scope,revision,payload,updated_at) VALUES('old',NULL,4,?,'then')")
        .bind(payload.to_string()).execute(&pool).await.unwrap();
    let app = router(service);
    let (status, project) = call(&app, "GET", "/editor/projects/old", Value::Null).await;
    assert_eq!(status, StatusCode::OK, "{project}");
    assert_eq!(project["document"]["schema_version"], 1);
    assert_eq!(project["document"]["captions"], json!([]));
    assert_eq!(project["document"]["captions_hidden"], false);
}

#[tokio::test]
async fn repeating_a_create_after_a_lost_reply_returns_the_first_project() {
    let (app, _dir) = app().await;
    let path = "/editor/projects?deployment_id=alpha";
    let body = json!({
        "create_key": "first-save",
        "title": "Draft",
        "deployment_id": "alpha",
        "document": document()
    });

    let (_, first) = call(&app, "POST", path, body.clone()).await;
    let (status, second) = call(&app, "POST", path, body.clone()).await;

    assert_eq!(status, StatusCode::CREATED, "{second}");
    assert_eq!(first["id"], second["id"]);
    let (_, listed) = call(&app, "GET", path, Value::Null).await;
    assert_eq!(listed.as_array().unwrap().len(), 1);

    let mut foreign = body.clone();
    foreign["deployment_id"] = json!("beta");
    let (status, _) = call(&app, "POST", "/editor/projects?deployment_id=beta", foreign).await;
    assert_eq!(status, StatusCode::NOT_FOUND);

    let mut unsafe_key = body;
    unsafe_key["create_key"] = json!("../escape");
    let (status, _) = call(&app, "POST", path, unsafe_key).await;
    assert_eq!(status, StatusCode::UNPROCESSABLE_ENTITY);
}
