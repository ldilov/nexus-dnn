mod common;

use std::path::{Path, PathBuf};
use std::sync::Arc;

use axum::body::Body;
use axum::http::{Request, StatusCode};
use common::{StubHf, harness_with_fixtures};
use http_body_util::BodyExt;
use serde_json::Value;
use tower::ServiceExt;

const FIXTURE_ID: &str = "nexus.test.custom-element";

fn fixture_path() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests")
        .join("fixtures")
        .join("custom-element-ext")
}

async fn call(
    state: nexus_api::AppState,
    method: &str,
    path: &str,
) -> (StatusCode, Vec<u8>, Option<String>) {
    let app = nexus_api::router::build(state);
    let req = Request::builder()
        .method(method)
        .uri(path)
        .body(Body::empty())
        .expect("request");
    let res = app.oneshot(req).await.expect("route");
    let status = res.status();
    let content_type = res
        .headers()
        .get(axum::http::header::CONTENT_TYPE)
        .and_then(|v| v.to_str().ok().map(str::to_string));
    let bytes = res
        .into_body()
        .collect()
        .await
        .expect("body")
        .to_bytes()
        .to_vec();
    (status, bytes, content_type)
}

#[tokio::test]
async fn serves_declared_file() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let (status, body, content_type) = call(
        harness.state,
        "GET",
        &format!("/api/v1/extensions/{FIXTURE_ID}/ui/fixture.js"),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert!(
        content_type
            .as_deref()
            .map(|ct| ct.starts_with("text/javascript"))
            .unwrap_or(false),
        "expected JS MIME, got {content_type:?}"
    );
    let text = String::from_utf8(body).expect("asset is utf8");
    assert!(
        text.contains("register"),
        "fixture should export register()"
    );
}

#[tokio::test]
async fn asset_served_with_no_cache_header() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let app = nexus_api::router::build(harness.state);
    let req = Request::builder()
        .method("GET")
        .uri(format!("/api/v1/extensions/{FIXTURE_ID}/ui/fixture.js"))
        .body(Body::empty())
        .expect("request");
    let res = app.oneshot(req).await.expect("route");
    assert_eq!(res.status(), StatusCode::OK);
    let cache_control = res
        .headers()
        .get(axum::http::header::CACHE_CONTROL)
        .and_then(|v| v.to_str().ok());
    assert_eq!(
        cache_control,
        Some("no-cache"),
        "redeployed extension bundles must always revalidate"
    );
}

#[tokio::test]
async fn path_traversal_blocked() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let (status, body, _) = call(
        harness.state,
        "GET",
        &format!("/api/v1/extensions/{FIXTURE_ID}/ui/..%2Fmanifest.yaml"),
    )
    .await;
    assert_eq!(status, StatusCode::BAD_REQUEST);
    let json: Value = serde_json::from_slice(&body).expect("error json");
    assert_eq!(json["code"], "path_escaped_root");
}

#[tokio::test]
async fn unknown_extension_returns_not_found() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let (status, body, _) = call(
        harness.state,
        "GET",
        "/api/v1/extensions/does.not.exist/ui/anything.js",
    )
    .await;
    assert_eq!(status, StatusCode::NOT_FOUND);
    let json: Value = serde_json::from_slice(&body).expect("error json");
    assert_eq!(json["code"], "extension_not_found");
}

#[tokio::test]
async fn not_found_after_uninstall() {
    let harness_before =
        harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let (status_before, _, _) = call(
        harness_before.state,
        "GET",
        &format!("/api/v1/extensions/{FIXTURE_ID}/ui/fixture.js"),
    )
    .await;
    assert_eq!(
        status_before,
        StatusCode::OK,
        "asset served before uninstall"
    );

    let harness_after = harness_with_fixtures(Arc::new(StubHf::default()), &[]).await;
    let (status_after, body_after, _) = call(
        harness_after.state,
        "GET",
        &format!("/api/v1/extensions/{FIXTURE_ID}/ui/fixture.js"),
    )
    .await;
    assert_eq!(status_after, StatusCode::NOT_FOUND);
    let json: Value = serde_json::from_slice(&body_after).expect("error json");
    assert_eq!(json["code"], "extension_not_found");
}

#[tokio::test]
async fn list_extension_components_envelope() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let (status, body, _) = call(harness.state, "GET", "/api/v1/ui/extension-components").await;
    assert_eq!(status, StatusCode::OK);
    let json: Value = serde_json::from_slice(&body).expect("json");
    assert_eq!(json["schema_version"], "1");
    let components = json["components"].as_array().expect("components array");
    assert_eq!(components.len(), 1, "expected one custom element");
    let c = &components[0];
    assert_eq!(c["extension_id"], FIXTURE_ID);
    assert_eq!(c["tag"], "ext-fixture-widget");
    assert_eq!(c["entry"], "register");
    let revision = c["asset_revision"].as_str().expect("content revision");
    assert_eq!(revision.len(), 64);
    assert!(revision.bytes().all(|byte| byte.is_ascii_hexdigit()));
    assert_eq!(
        c["asset_href"],
        format!("/api/v1/extensions/{FIXTURE_ID}/ui/_rev/{revision}/fixture.js")
    );
}

async fn catalog_component(state: nexus_api::AppState) -> Value {
    let (status, body, _) = call(state, "GET", "/api/v1/ui/extension-components").await;
    assert_eq!(status, StatusCode::OK);
    serde_json::from_slice::<Value>(&body).expect("catalog")["components"][0].clone()
}

#[tokio::test]
async fn component_catalog_is_never_http_cached() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let response = nexus_api::router::build(harness.state)
        .oneshot(
            Request::builder()
                .uri("/api/v1/ui/extension-components")
                .body(Body::empty())
                .expect("request"),
        )
        .await
        .expect("route");
    assert_eq!(response.status(), StatusCode::OK);
    assert_eq!(response.headers()["cache-control"], "no-store");
}

#[tokio::test]
async fn unchanged_assets_keep_revision_across_reads_and_registry_restart() {
    let first = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let initial = catalog_component(first.state.clone()).await;
    assert_eq!(initial, catalog_component(first.state.clone()).await);
    let restarted = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    assert_eq!(initial, catalog_component(restarted.state.clone()).await);
}

#[tokio::test]
async fn same_length_javascript_edit_changes_revision() {
    use nexus_extension::ExtensionRegistry;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let module = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .expect("fixture")
        .directory
        .join("ui/fixture.js");
    std::fs::write(&module, "export const value = 1;\n").expect("initial JS");
    let initial = catalog_component(harness.state.clone()).await;
    std::fs::write(&module, "export const value = 2;\n").expect("changed JS");
    let changed = catalog_component(harness.state.clone()).await;
    assert_ne!(initial["asset_revision"], changed["asset_revision"]);
    assert_ne!(initial["asset_href"], changed["asset_href"]);
}

#[tokio::test]
async fn css_only_edit_changes_module_revision() {
    use nexus_extension::ExtensionRegistry;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let assets = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .expect("fixture")
        .directory
        .join("ui");
    let original_module = std::fs::read(assets.join("fixture.js")).expect("module");
    std::fs::write(assets.join("theme.css"), "a{color:red}").expect("initial CSS");
    let initial = catalog_component(harness.state.clone()).await;
    std::fs::write(assets.join("theme.css"), "a{color:tan}").expect("changed CSS");
    let changed = catalog_component(harness.state.clone()).await;
    assert_eq!(
        std::fs::read(assets.join("fixture.js")).unwrap(),
        original_module
    );
    assert_ne!(initial["asset_revision"], changed["asset_revision"]);
    assert_ne!(initial["asset_href"], changed["asset_href"]);
}

#[tokio::test]
async fn versioned_module_and_relative_css_and_chunk_are_served() {
    use nexus_extension::ExtensionRegistry;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let assets = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .expect("fixture")
        .directory
        .join("ui");
    std::fs::create_dir(assets.join("chunks")).expect("chunks");
    std::fs::write(assets.join("theme.css"), "a{color:red}").expect("CSS");
    std::fs::write(assets.join("chunks/lazy.js"), "export const value=42;").expect("chunk");
    let component = catalog_component(harness.state.clone()).await;
    let module_url = component["asset_href"].as_str().expect("URL");
    assert!(module_url.contains("/ui/_rev/"));
    let directory_url = module_url.rsplit_once('/').expect("module directory").0;
    for (path, expected) in [
        (module_url.to_owned(), "register"),
        (format!("{directory_url}/theme.css"), "a{color:red}"),
        (
            format!("{directory_url}/chunks/lazy.js"),
            "export const value=42;",
        ),
    ] {
        let (status, body, _) = call(harness.state.clone(), "GET", &path).await;
        assert_eq!(status, StatusCode::OK, "asset {path}");
        assert!(String::from_utf8(body).unwrap().contains(expected));
    }
}

#[tokio::test]
async fn malformed_revision_prefixes_are_rejected() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let revision = "a".repeat(64);
    for path in [
        "_rev".to_owned(),
        "_rev/short/fixture.js".to_owned(),
        format!("_rev/{}/fixture.js", "z".repeat(64)),
        format!("_rev/{revision}"),
        format!("_rev/{revision}/"),
        format!("_rev/{revision}/..%2Fmanifest.yaml"),
        format!("_rev/{revision}/%5Cmanifest.yaml"),
    ] {
        let (status, _, _) = call(
            harness.state.clone(),
            "GET",
            &format!("/api/v1/extensions/{FIXTURE_ID}/ui/{path}"),
        )
        .await;
        assert_eq!(status, StatusCode::BAD_REQUEST, "path {path}");
    }
}

#[tokio::test]
async fn revision_routes_require_revalidation_and_use_content_etags() {
    use nexus_extension::ExtensionRegistry;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let component = catalog_component(harness.state.clone()).await;
    let url = component["asset_href"].as_str().expect("URL");
    let response = nexus_api::router::build(harness.state.clone())
        .oneshot(Request::builder().uri(url).body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    assert_eq!(response.headers()["cache-control"], "no-cache");
    let first_etag = response.headers()["etag"].to_str().unwrap().to_owned();
    assert!(first_etag.starts_with("W/\""));
    let module = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .unwrap()
        .directory
        .join("ui/fixture.js");
    std::fs::write(module, "export const changed = true;\n").unwrap();
    let changed = nexus_api::router::build(harness.state.clone())
        .oneshot(Request::builder().uri(url).body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(changed.status(), StatusCode::OK);
    assert_eq!(changed.headers()["cache-control"], "no-cache");
    assert_ne!(changed.headers()["etag"], first_etag);
}

#[tokio::test]
async fn broken_component_catalog_returns_retryable_error() {
    use nexus_extension::ExtensionRegistry;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let module = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .unwrap()
        .directory
        .join("ui/fixture.js");
    std::fs::remove_file(module).expect("remove module after activation");
    let (status, body, _) = call(
        harness.state.clone(),
        "GET",
        "/api/v1/ui/extension-components",
    )
    .await;
    assert_eq!(status, StatusCode::INTERNAL_SERVER_ERROR);
    assert_eq!(
        serde_json::from_slice::<Value>(&body).unwrap()["code"],
        "catalog_unavailable"
    );
}

#[tokio::test]
async fn compressed_assets_share_weak_content_validator() {
    use nexus_extension::ExtensionRegistry;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let module = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .unwrap()
        .directory
        .join("ui/fixture.js");
    std::fs::write(module, "export const repeated = 'content';\n".repeat(100)).unwrap();
    let app = nexus_api::router::build(harness.state.clone());
    let url = format!("/api/v1/extensions/{FIXTURE_ID}/ui/fixture.js");
    let plain = app
        .clone()
        .oneshot(Request::builder().uri(&url).body(Body::empty()).unwrap())
        .await
        .unwrap();
    let compressed = app
        .oneshot(
            Request::builder()
                .uri(&url)
                .header("accept-encoding", "gzip")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(compressed.headers()["content-encoding"], "gzip");
    assert_eq!(plain.headers()["etag"], compressed.headers()["etag"]);
    assert!(
        plain.headers()["etag"]
            .to_str()
            .unwrap()
            .starts_with("W/\"")
    );
}

#[cfg(unix)]
fn directory_link(target: &Path, link: &Path) {
    std::os::unix::fs::symlink(target, link).expect("directory symlink");
}

#[cfg(windows)]
fn directory_link(target: &Path, link: &Path) {
    let status = std::process::Command::new("cmd")
        .args(["/c", "mklink", "/J"])
        .arg(link.components().collect::<PathBuf>())
        .arg(target.components().collect::<PathBuf>())
        .stdout(std::process::Stdio::null())
        .status()
        .expect("create fixture junction");
    assert!(status.success(), "create fixture junction");
}

#[test]
fn legacy_component_summary_deserializes_without_revision() {
    let summary: nexus_api::handlers::ui_components::ExtensionComponentSummary =
        serde_json::from_value(serde_json::json!({
            "extension_id": FIXTURE_ID,
            "tag": "ext-fixture-widget",
            "asset_href": "/api/v1/extensions/fixture/ui/fixture.js",
            "entry": "register",
        }))
        .expect("legacy schema 1 component");
    assert_eq!(summary.asset_revision, None);
}

#[tokio::test]
async fn escaping_directory_link_is_rejected_by_catalog_and_versioned_assets() {
    use nexus_extension::ExtensionRegistry;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let ext = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .unwrap();
    directory_link(&ext.directory, &ext.directory.join("ui/escape"));
    let (status, _, _) = call(
        harness.state.clone(),
        "GET",
        &format!(
            "/api/v1/extensions/{FIXTURE_ID}/ui/_rev/{}/escape/manifest.yaml",
            "a".repeat(64)
        ),
    )
    .await;
    assert_eq!(status, StatusCode::BAD_REQUEST);
    let (status, body, _) = call(
        harness.state.clone(),
        "GET",
        "/api/v1/ui/extension-components",
    )
    .await;
    assert_eq!(status, StatusCode::INTERNAL_SERVER_ERROR);
    assert_eq!(
        serde_json::from_slice::<Value>(&body).unwrap()["code"],
        "catalog_unavailable"
    );
}

#[tokio::test]
async fn cyclic_directory_link_returns_retryable_error() {
    use nexus_extension::ExtensionRegistry;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let assets = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .unwrap()
        .directory
        .join("ui");
    directory_link(&assets, &assets.join("cycle"));
    let (status, body, _) = call(
        harness.state.clone(),
        "GET",
        "/api/v1/ui/extension-components",
    )
    .await;
    assert_eq!(status, StatusCode::INTERNAL_SERVER_ERROR);
    assert_eq!(
        serde_json::from_slice::<Value>(&body).unwrap()["code"],
        "catalog_unavailable"
    );
}

#[tokio::test]
async fn safe_directory_aliases_are_versioned_and_served() {
    use nexus_extension::ExtensionRegistry;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let assets = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .unwrap()
        .directory
        .join("ui");
    let shared = assets.join("shared");
    std::fs::create_dir(&shared).unwrap();
    std::fs::write(shared.join("theme.css"), "a{color:red}").unwrap();
    directory_link(&shared, &assets.join("alias-one"));
    directory_link(&shared, &assets.join("alias-two"));
    let initial = catalog_component(harness.state.clone()).await;
    let revision = initial["asset_revision"].as_str().unwrap();
    for alias in ["alias-one", "alias-two", "shared"] {
        let (status, body, _) = call(
            harness.state.clone(),
            "GET",
            &format!("/api/v1/extensions/{FIXTURE_ID}/ui/_rev/{revision}/{alias}/theme.css"),
        )
        .await;
        assert_eq!(status, StatusCode::OK);
        assert_eq!(body, b"a{color:red}");
    }
    assert_eq!(initial, catalog_component(harness.state.clone()).await);
    std::fs::write(shared.join("theme.css"), "a{color:tan}").unwrap();
    let changed = catalog_component(harness.state.clone()).await;
    assert_ne!(initial["asset_revision"], changed["asset_revision"]);
}

#[tokio::test]
async fn legacy_revision_directory_files_remain_accessible() {
    use nexus_extension::ExtensionRegistry;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let assets = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .unwrap()
        .directory
        .join("ui");
    std::fs::create_dir(assets.join("_rev")).unwrap();
    std::fs::write(assets.join("_rev/widget.js"), "export const widget=42;").unwrap();
    let component = catalog_component(harness.state.clone()).await;
    let revision = component["asset_revision"].as_str().unwrap();
    for url in [
        format!("/api/v1/extensions/{FIXTURE_ID}/ui/_rev/widget.js"),
        format!("/api/v1/extensions/{FIXTURE_ID}/ui/_rev/{revision}/_rev/widget.js"),
    ] {
        let (status, body, _) = call(harness.state.clone(), "GET", &url).await;
        assert_eq!(status, StatusCode::OK, "asset {url}");
        assert_eq!(body, b"export const widget=42;");
    }
}

#[cfg(unix)]
#[tokio::test]
async fn safe_file_symlink_is_versioned_and_served() {
    use nexus_extension::ExtensionRegistry;
    use std::os::unix::fs::symlink;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let assets = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .unwrap()
        .directory
        .join("ui");
    symlink(assets.join("fixture.js"), assets.join("alias.js")).unwrap();
    let component = catalog_component(harness.state.clone()).await;
    let revision = component["asset_revision"].as_str().unwrap();
    let (status, body, _) = call(
        harness.state.clone(),
        "GET",
        &format!("/api/v1/extensions/{FIXTURE_ID}/ui/_rev/{revision}/alias.js"),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    assert_eq!(body, std::fs::read(assets.join("fixture.js")).unwrap());
}

#[cfg(unix)]
#[tokio::test]
async fn escaped_symlink_is_rejected_by_versioned_assets_and_catalog() {
    use nexus_extension::ExtensionRegistry;
    use std::os::unix::fs::symlink;

    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let ext = harness
        .state
        .extension_registry
        .get_extension(FIXTURE_ID)
        .unwrap();
    symlink(
        ext.directory.join("manifest.yaml"),
        ext.directory.join("ui/escaped.js"),
    )
    .expect("escaping symlink");
    let (status, _, _) = call(
        harness.state.clone(),
        "GET",
        &format!(
            "/api/v1/extensions/{FIXTURE_ID}/ui/_rev/{}/escaped.js",
            "a".repeat(64)
        ),
    )
    .await;
    assert_eq!(status, StatusCode::BAD_REQUEST);
    let (status, body, _) = call(
        harness.state.clone(),
        "GET",
        "/api/v1/ui/extension-components",
    )
    .await;
    assert_eq!(status, StatusCode::INTERNAL_SERVER_ERROR);
    assert_eq!(
        serde_json::from_slice::<Value>(&body).unwrap()["code"],
        "catalog_unavailable"
    );
}

#[tokio::test]
async fn duplicate_tag_across_extensions_fails_collection() {
    let dup_path = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests")
        .join("fixtures")
        .join("custom-element-dup");
    let harness =
        harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path(), &dup_path]).await;
    let host_tags: std::collections::HashSet<String> = std::collections::HashSet::new();
    use nexus_extension::ExtensionRegistry;
    let err = harness
        .state
        .extension_registry
        .collect_custom_elements(&host_tags)
        .expect_err("duplicate tag must be rejected");
    let msg = format!("{err}");
    assert!(
        msg.contains("duplicate custom element tag 'ext-fixture-widget'"),
        "unexpected error: {msg}"
    );
}

#[tokio::test]
async fn reload_returns_ok_for_installed_extension() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let (status, body, _) = call(
        harness.state,
        "POST",
        &format!("/api/v1/extensions/{FIXTURE_ID}/reload"),
    )
    .await;
    assert_eq!(status, StatusCode::OK);
    let json: Value = serde_json::from_slice(&body).expect("json");
    assert_eq!(json["status"], "ok");
    assert_eq!(json["id"], FIXTURE_ID);
}

#[tokio::test]
async fn reload_returns_404_for_unknown_extension() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[]).await;
    let (status, body, _) = call(
        harness.state,
        "POST",
        "/api/v1/extensions/does.not.exist/reload",
    )
    .await;
    assert_eq!(status, StatusCode::NOT_FOUND);
    let json: Value = serde_json::from_slice(&body).expect("json");
    assert_eq!(json["code"], "extension_not_found");
}

#[tokio::test]
async fn reload_of_extension_in_duplicate_tag_state_returns_409() {
    let dup_path = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests")
        .join("fixtures")
        .join("custom-element-dup");
    let harness =
        harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path(), &dup_path]).await;
    // Reloading the duplicate extension re-runs validation — the duplicate tag
    // is already present in the registry, so collect_custom_elements detects
    let (status, body, _) = call(
        harness.state,
        "POST",
        "/api/v1/extensions/nexus.test.custom-element-dup/reload",
    )
    .await;
    assert_eq!(status, StatusCode::CONFLICT);
    let json: Value = serde_json::from_slice(&body).expect("json");
    assert_eq!(json["code"], "duplicate_custom_element_tag");
}

#[tokio::test]
async fn reload_is_idempotent_across_repeated_calls() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[&fixture_path()]).await;
    let app = nexus_api::router::build(harness.state);

    let make_request = || {
        axum::http::Request::builder()
            .method("POST")
            .uri(format!("/api/v1/extensions/{FIXTURE_ID}/reload"))
            .body(axum::body::Body::empty())
            .expect("request")
    };

    let res1 = app
        .clone()
        .oneshot(make_request())
        .await
        .expect("first call");
    assert_eq!(res1.status(), StatusCode::OK);
    let res2 = app.oneshot(make_request()).await.expect("second call");
    assert_eq!(res2.status(), StatusCode::OK);
}

#[tokio::test]
async fn tag_absent_from_list_after_uninstall() {
    let harness = harness_with_fixtures(Arc::new(StubHf::default()), &[]).await;
    let (status, body, _) = call(harness.state, "GET", "/api/v1/ui/extension-components").await;
    assert_eq!(status, StatusCode::OK);
    let json: Value = serde_json::from_slice(&body).expect("json");
    assert_eq!(
        json["components"].as_array().unwrap().len(),
        0,
        "no extensions installed → no tags"
    );
}
