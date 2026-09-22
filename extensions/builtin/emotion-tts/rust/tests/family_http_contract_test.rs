//! T097 — HTTP contract tests for /families endpoints (spec 034 US5).
//!
//! Drives the real router with the on-disk YAML descriptors plus a mock
//! reconciler so we can assert the shipped contract shape without
//! standing up a host model-store.

use std::path::PathBuf;
use std::sync::Arc;

use axum::body::{to_bytes, Body};
use axum::http::{Method, Request, StatusCode};
use emotion_tts_extension::families::{FamilyRegistry, FamilyStatus, FamilyStatusSnapshot};
use emotion_tts_extension::queue::RuntimeQueue;
use emotion_tts_extension::router::{build_router_with_families, families::BoxReconciler};
use emotion_tts_extension::storage::Repos;
use emotion_tts_extension::MIGRATIONS;
use futures::FutureExt;
use serde_json::Value;
use sqlx::sqlite::SqlitePoolOptions;
use sqlx::SqlitePool;
use tower::ServiceExt;

async fn fresh_pool() -> SqlitePool {
    let pool = SqlitePoolOptions::new()
        .max_connections(1)
        .connect("sqlite::memory:")
        .await
        .expect("in-memory pool");
    for m in MIGRATIONS {
        sqlx::raw_sql(m.sql).execute(&pool).await.unwrap();
    }
    pool
}

fn families_dir() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .unwrap()
        .join("recipes")
        .join("families")
}

fn mixed_reconciler() -> BoxReconciler {
    Arc::new(|id: &str| {
        let id = id.to_string();
        async move {
            let snap = match id.as_str() {
                "indextts-2" => FamilyStatusSnapshot::available(),
                "indextts-2-5" => FamilyStatusSnapshot::not_installed(),
                _ => FamilyStatusSnapshot::partial(vec!["gpt.pth".into()]),
            };
            Ok(snap)
        }
        .boxed()
    })
}

#[derive(Default)]
struct SnapshotInstaller {
    calls: std::sync::Mutex<Vec<(String, Vec<String>)>>,
}

#[async_trait::async_trait]
impl emotion_tts_extension::host_contract::ModelArtifactLocator for SnapshotInstaller {
    async fn locate_family(&self, _family_id: &str) -> Option<PathBuf> {
        None
    }
    async fn start_download_family(
        &self,
        family_id: &str,
        files: &[String],
    ) -> Result<String, String> {
        self.calls
            .lock()
            .unwrap()
            .push((family_id.into(), files.to_vec()));
        Ok("snapshot-job".into())
    }
}

#[tokio::test]
async fn opt_in_install_downloads_all_matched_files_in_one_snapshot_job() {
    let registry = Arc::new(FamilyRegistry::load_from_dir(&families_dir()).unwrap());
    let installer = Arc::new(SnapshotInstaller::default());
    let router =
        emotion_tts_extension::router::families::install_router(registry, Some(installer.clone()));
    assert!(installer.calls.lock().unwrap().is_empty());
    let response = router
        .oneshot(
            Request::builder()
                .method(Method::POST)
                .uri("/families/indextts-2-5/install")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::ACCEPTED);
    let body: Value =
        serde_json::from_slice(&to_bytes(response.into_body(), usize::MAX).await.unwrap()).unwrap();
    assert_eq!(body["jobId"], "snapshot-job");
    let calls = installer.calls.lock().unwrap();
    assert_eq!(calls.len(), 1);
    assert_eq!(calls[0].0, "huggingface:IndexTeam/IndexTTS-2.5");
    assert_eq!(calls[0].1.len(), 8);
    for required in [
        "config.yaml",
        "gpt.pth",
        "s2mel.pth",
        "codec.pth",
        "feat1.pt",
        "feat2.pt",
        "wav2vec2bert_stats.pt",
        "multilingual_zh_ja_yue_char_del.tiktoken",
    ] {
        assert!(calls[0].1.iter().any(|file| file == required));
    }
}

#[tokio::test]
async fn model_settings_default_to_v2_reject_unknown_and_block_busy_switches() {
    let pool = fresh_pool().await;
    let dep = emotion_tts_extension::domain::DeploymentId::new();
    sqlx::query("INSERT INTO ext_emotion_tts__deployments (deployment_id, host_extension_instance_ref, display_name, default_output_format, default_speed_factor, default_generation_overrides_json, created_at, updated_at) VALUES (?, 'test', 'Models', 'wav', 1.0, '{}', 0, 0)")
        .bind(dep.as_str()).execute(&pool).await.unwrap();
    let repos = Repos::from_pool(pool);
    let queue = Arc::new(RuntimeQueue::new());
    let router = emotion_tts_extension::router::engine_settings::router_with_queue(
        repos.clone(),
        Some(queue.clone()),
    );
    let uri = format!("/deployments/{dep}/engine-settings");
    assert_eq!(
        repos
            .deployments
            .get(&dep)
            .await
            .unwrap()
            .unwrap()
            .model_family,
        "indextts-2"
    );
    let patch = |family: &str| {
        Request::builder()
            .method(Method::PATCH)
            .uri(&uri)
            .header("content-type", "application/json")
            .body(Body::from(
                serde_json::json!({"modelFamily":family}).to_string(),
            ))
            .unwrap()
    };
    assert_eq!(
        router
            .clone()
            .oneshot(patch("fictional-v3"))
            .await
            .unwrap()
            .status(),
        StatusCode::BAD_REQUEST
    );
    let run = emotion_tts_extension::domain::RunId::new();
    queue.enqueue_batch(run.clone(), dep.as_str()).await;
    assert_eq!(
        router
            .clone()
            .oneshot(patch("indextts-2-5"))
            .await
            .unwrap()
            .status(),
        StatusCode::CONFLICT
    );
    assert_eq!(
        repos
            .deployments
            .get(&dep)
            .await
            .unwrap()
            .unwrap()
            .model_family,
        "indextts-2"
    );
    queue.cancel(&run).await;
    assert_eq!(
        router
            .oneshot(patch("indextts-2-5"))
            .await
            .unwrap()
            .status(),
        StatusCode::OK
    );
    assert_eq!(
        repos
            .deployments
            .get(&dep)
            .await
            .unwrap()
            .unwrap()
            .model_family,
        "indextts-2-5"
    );
}

async fn build_test_router() -> axum::Router {
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);
    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(FamilyRegistry::load_from_dir(&families_dir()).expect("load"));
    build_router_with_families(
        repos,
        queue,
        "0.2.0",
        None,
        None,
        None,
        Arc::new(emotion_tts_extension::dispatcher::RunChannelRegistry::new()),
        registry,
        mixed_reconciler(),
    )
}

#[tokio::test]
async fn get_families_lists_reconciled_entries() {
    let router = build_test_router().await;

    let response = router
        .oneshot(
            Request::builder()
                .method(Method::GET)
                .uri("/families")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let body: Value =
        serde_json::from_slice(&to_bytes(response.into_body(), usize::MAX).await.unwrap()).unwrap();

    let families = body["families"].as_array().expect("families array");
    assert!(families.len() >= 2);
    let v2 = families
        .iter()
        .find(|f| f["familyId"] == "indextts-2")
        .unwrap();
    assert_eq!(v2["status"], "available");
    assert_eq!(v2["modelFamilyRef"], "IndexTeam/IndexTTS-2");
    assert!(v2["supportedLanguages"]
        .as_array()
        .unwrap()
        .contains(&Value::String("zh".into())));
    let v25 = families
        .iter()
        .find(|f| f["familyId"] == "indextts-2-5")
        .unwrap();
    assert_eq!(v25["status"], "not_installed");
    assert!(v25["supportedLanguages"]
        .as_array()
        .unwrap()
        .contains(&Value::String("JA".into())));
}

#[tokio::test]
async fn get_family_id_returns_single_entry() {
    let router = build_test_router().await;
    let response = router
        .oneshot(
            Request::builder()
                .method(Method::GET)
                .uri("/families/indextts-2")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let body: Value =
        serde_json::from_slice(&to_bytes(response.into_body(), usize::MAX).await.unwrap()).unwrap();
    assert_eq!(body["familyId"], "indextts-2");
    assert_eq!(body["status"], "available");
    assert_eq!(body["expectedArtifacts"].as_array().unwrap().len(), 11);
}

#[tokio::test]
async fn get_unknown_family_returns_404() {
    let router = build_test_router().await;
    let response = router
        .oneshot(
            Request::builder()
                .method(Method::GET)
                .uri("/families/fictional-v3")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::NOT_FOUND);
}

#[tokio::test]
async fn get_install_hint_returns_real_host_download_request() {
    let router = build_test_router().await;
    let response = router
        .oneshot(
            Request::builder()
                .method(Method::GET)
                .uri("/families/indextts-2/install-hint")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let body: Value =
        serde_json::from_slice(&to_bytes(response.into_body(), usize::MAX).await.unwrap()).unwrap();
    assert_eq!(body["modelFamilyRef"], "IndexTeam/IndexTTS-2");
    assert_eq!(
        body["hostEndpoint"],
        "/api/v1/extensions/nexus.audio.emotiontts/families/indextts-2/install"
    );
    assert_eq!(body["installRequest"], serde_json::json!({}));
}

#[tokio::test]
async fn partial_status_propagates_missing_detail() {
    // Force every descriptor through the `partial` branch via a custom
    // reconciler (the shipped YAMLs both hit other branches in
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);
    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(FamilyRegistry::load_from_dir(&families_dir()).expect("load"));
    let reconciler: BoxReconciler = Arc::new(|_id: &str| {
        async {
            Ok(FamilyStatusSnapshot::partial(vec![
                "gpt.pth".into(),
                "bpe.model".into(),
            ]))
        }
        .boxed()
    });

    let router = build_router_with_families(
        repos,
        queue,
        "0.2.0",
        None,
        None,
        None,
        Arc::new(emotion_tts_extension::dispatcher::RunChannelRegistry::new()),
        registry,
        reconciler,
    );

    let response = router
        .oneshot(
            Request::builder()
                .method(Method::GET)
                .uri("/families")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let body: Value =
        serde_json::from_slice(&to_bytes(response.into_body(), usize::MAX).await.unwrap()).unwrap();
    for entry in body["families"].as_array().unwrap() {
        assert_eq!(entry["status"], "partial");
        let detail = entry["statusDetail"].as_str().unwrap();
        assert!(detail.contains("gpt.pth"));
    }

    // FamilyStatus enum round-trip sanity.
    for variant in [
        FamilyStatus::Available,
        FamilyStatus::NotInstalled,
        FamilyStatus::Partial,
    ] {
        let v = serde_json::to_value(variant).unwrap();
        assert!(v.is_string());
    }
}
