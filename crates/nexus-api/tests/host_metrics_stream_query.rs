//! Regression contract for `GET /api/host/metrics/stream` query parsing.
//!
//! The dashboard subscribes with one repeated `names` key per metric
//! (`URLSearchParams.append`), which `axum::extract::Query` rejected as
//! `duplicate field \`names\``. Both the repeated-key and the
//! comma-separated forms must yield an SSE stream over every name.

use std::collections::BTreeSet;
use std::time::Duration;

use axum::Router;
use axum::body::{Body, Bytes};
use axum::http::{Request, StatusCode};
use axum::routing::get;
use http_body_util::BodyExt;
use tower::ServiceExt;

use nexus_api::handlers::host::metrics_stream::stream_metrics;

const REPEATED: &str = "/api/host/metrics/stream\
    ?names=vram.utilization&names=ram.utilization\
    &names=leases.active&names=tokens_per_second.global&window_ms=100";
const CSV: &str = "/api/host/metrics/stream\
    ?names=vram.utilization,ram.utilization,leases.active,tokens_per_second.global\
    &window_ms=100";

fn router() -> Router {
    Router::new().route("/api/host/metrics/stream", get(stream_metrics))
}

async fn get_sse(uri: &str) -> (StatusCode, Body) {
    let resp = router()
        .oneshot(Request::builder().uri(uri).body(Body::empty()).unwrap())
        .await
        .expect("route responded");
    let status = resp.status();
    (status, resp.into_body())
}

/// Drains SSE frames until every expected `metric_name` has been seen or
/// the deadline expires. The stream is infinite, so `collect()` cannot be
/// used here.
async fn metric_names_seen(body: Body, expected: usize) -> BTreeSet<String> {
    let mut names = BTreeSet::new();
    let mut body = body;
    let deadline = tokio::time::Instant::now() + Duration::from_secs(5);
    while names.len() < expected && tokio::time::Instant::now() < deadline {
        let frame = match tokio::time::timeout(Duration::from_secs(2), body.frame()).await {
            Ok(Some(Ok(frame))) => frame,
            _ => break,
        };
        let Ok(chunk) = frame.into_data() else {
            continue;
        };
        for name in parse_metric_names(&chunk) {
            names.insert(name);
        }
    }
    names
}

fn parse_metric_names(chunk: &Bytes) -> Vec<String> {
    String::from_utf8_lossy(chunk)
        .lines()
        .filter_map(|line| line.strip_prefix("data: "))
        .filter_map(|json| serde_json::from_str::<serde_json::Value>(json).ok())
        .filter_map(|v| v["metric_name"].as_str().map(str::to_owned))
        .collect()
}

#[tokio::test]
async fn repeated_names_keys_stream_every_metric() {
    let (status, body) = get_sse(REPEATED).await;
    assert_eq!(status, StatusCode::OK, "repeated `names` keys must not 400");
    let names = metric_names_seen(body, 4).await;
    assert!(
        names.contains("vram.utilization")
            && names.contains("ram.utilization")
            && names.contains("leases.active")
            && names.contains("tokens_per_second.global"),
        "expected all four metrics, saw {names:?}"
    );
}

#[tokio::test]
async fn comma_separated_names_stream_every_metric() {
    let (status, body) = get_sse(CSV).await;
    assert_eq!(status, StatusCode::OK);
    let names = metric_names_seen(body, 4).await;
    assert_eq!(names.len(), 4, "expected all four metrics, saw {names:?}");
}

#[tokio::test]
async fn single_name_still_streams() {
    let (status, body) =
        get_sse("/api/host/metrics/stream?names=vram.utilization&window_ms=100").await;
    assert_eq!(status, StatusCode::OK);
    let names = metric_names_seen(body, 1).await;
    assert!(names.contains("vram.utilization"), "saw {names:?}");
}

#[tokio::test]
async fn percent_encoded_name_is_decoded() {
    let (status, body) =
        get_sse("/api/host/metrics/stream?names=gpu%2Eutilization&window_ms=100").await;
    assert_eq!(status, StatusCode::OK);
    let names = metric_names_seen(body, 1).await;
    assert!(names.contains("gpu.utilization"), "saw {names:?}");
}

#[tokio::test]
async fn missing_names_yields_empty_stream_not_error() {
    let (status, body) = get_sse("/api/host/metrics/stream?window_ms=100").await;
    assert_eq!(status, StatusCode::OK);
    let names = metric_names_seen(body, 1).await;
    assert!(names.is_empty(), "saw {names:?}");
}
