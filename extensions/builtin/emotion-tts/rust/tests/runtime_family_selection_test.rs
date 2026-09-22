use std::sync::{Arc, Mutex};

use async_trait::async_trait;
use emotion_tts_extension::backend_client::{LeaseFactory, LeaseProvider};
use emotion_tts_extension::domain::{EmotionTtsError, Result, RuntimeLeaseId};
use emotion_tts_extension::host_contract::{
    BackendRuntimeLease, LeaseError, LeaseState, NotificationStream, SharedLease,
};
use futures::StreamExt;
use serde_json::{json, Value};

struct FamilyLease {
    id: RuntimeLeaseId,
    family: String,
    state: Mutex<LeaseState>,
    fail_handshake: bool,
    fail_release: std::sync::atomic::AtomicBool,
    revision: Mutex<String>,
    model_loaded: std::sync::atomic::AtomicBool,
}

#[async_trait]
impl BackendRuntimeLease for FamilyLease {
    fn id(&self) -> RuntimeLeaseId {
        self.id.clone()
    }
    fn state(&self) -> LeaseState {
        *self.state.lock().unwrap()
    }
    async fn send_rpc(
        &self,
        method: &str,
        _params: Value,
    ) -> std::result::Result<Value, LeaseError> {
        if method == "model.load" {
            self.model_loaded
                .store(true, std::sync::atomic::Ordering::SeqCst);
            return Ok(json!({}));
        }
        assert_eq!(method, "handshake");
        if self.fail_handshake {
            return Err(LeaseError::Timeout);
        }
        Ok(
            json!({"model_family_id": self.family, "worker_version": "test",
            "model_version": self.revision.lock().unwrap().clone(), "model_identity_version": 1,
            "model_present": self.model_loaded.load(std::sync::atomic::Ordering::SeqCst)}),
        )
    }
    async fn subscribe_notifications(&self) -> NotificationStream {
        futures::stream::empty().boxed()
    }
    async fn release(&self) -> std::result::Result<(), LeaseError> {
        if self.fail_release.load(std::sync::atomic::Ordering::SeqCst) {
            return Err(LeaseError::Transport("termination unconfirmed".into()));
        }
        *self.state.lock().unwrap() = LeaseState::Released;
        Ok(())
    }
}

#[tokio::test]
async fn start_resolves_persisted_selection_for_lazy_and_warm_requests() {
    use axum::{
        body::Body,
        http::{Request, StatusCode},
    };
    use emotion_tts_extension::{
        domain::DeploymentId,
        queue::RuntimeQueue,
        storage::{repo_traits::DeploymentRow, Repos},
        MIGRATIONS,
    };
    use tower::ServiceExt;
    for warmup in [false, true] {
        let pool = sqlx::sqlite::SqlitePoolOptions::new()
            .max_connections(1)
            .connect("sqlite::memory:")
            .await
            .unwrap();
        for migration in MIGRATIONS {
            sqlx::raw_sql(migration.sql).execute(&pool).await.unwrap();
        }
        let repos = Repos::from_pool(pool);
        let id = DeploymentId::new();
        let row: DeploymentRow = serde_json::from_value(json!({
            "deployment_id": id.as_str(), "host_extension_instance_ref": "host:test",
            "display_name": "Selected family", "default_output_format": "wav",
            "default_speed_factor": 1.0, "default_generation_overrides_json": "{}",
            "model_family": "indextts-2-5", "created_at": 1, "updated_at": 1
        }))
        .unwrap();
        repos.deployments.insert(&row).await.unwrap();
        repos
            .deployments
            .patch_engine_settings(&id, None, None, None, Some("indextts-2-5"))
            .await
            .unwrap();
        let factory = Arc::new(FamilyFactory::default());
        let provider = Arc::new(LeaseProvider::new(factory.clone()));
        let old = provider.spawn_for_family("indextts-2").await.unwrap();
        let router = emotion_tts_extension::router::build_router(
            repos,
            Arc::new(RuntimeQueue::new()),
            "test",
            Some(provider.clone()),
            None,
        );
        let response = router
            .oneshot(
                Request::post("/runtime/start")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        json!({"deploymentId": id.as_str(), "warmup": warmup}).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::ACCEPTED);
        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                if provider
                    .cached_handshake()
                    .await
                    .is_some_and(|info| info.model_family_id.as_deref() == Some("indextts-2-5"))
                {
                    break;
                }
                tokio::task::yield_now().await;
            }
        })
        .await
        .unwrap();
        assert_eq!(old.lease().state(), LeaseState::Released);
        assert_eq!(factory.leases.lock().unwrap().len(), 2);
    }
}

#[tokio::test]
async fn cancelled_acquisition_releases_a_returned_lease() {
    let factory = FamilyFactory::default();
    let cancel = tokio_util::sync::CancellationToken::new();
    cancel.cancel();
    assert!(matches!(
        factory
            .acquire_for_family_cancellable("indextts-2", &cancel)
            .await,
        Err(EmotionTtsError::Cancelled)
    ));
    assert_eq!(
        factory.leases.lock().unwrap()[0].state(),
        LeaseState::Released
    );
}

#[derive(Default)]
struct FamilyFactory {
    leases: Mutex<Vec<Arc<FamilyLease>>>,
    reject_experimental: bool,
    wrong_identity: bool,
    fail_replacement_handshake: bool,
}

#[async_trait]
impl LeaseFactory for FamilyFactory {
    async fn acquire(&self) -> Result<SharedLease> {
        self.acquire_for_family("indextts-2").await
    }
    async fn acquire_for_family(&self, family_id: &str) -> Result<SharedLease> {
        if self.reject_experimental && family_id == "indextts-2-5" {
            return Err(EmotionTtsError::ModelMissing("2.5 missing".into()));
        }
        let lease = Arc::new(FamilyLease {
            id: RuntimeLeaseId::new(),
            family: if self.wrong_identity {
                "indextts-2"
            } else {
                family_id
            }
            .into(),
            state: Mutex::new(LeaseState::Ready),
            fail_handshake: self.fail_replacement_handshake
                && !self.leases.lock().unwrap().is_empty(),
            fail_release: std::sync::atomic::AtomicBool::new(false),
            revision: Mutex::new("revision1".into()),
            model_loaded: std::sync::atomic::AtomicBool::new(true),
        });
        self.leases.lock().unwrap().push(lease.clone());
        Ok(lease)
    }
}

#[tokio::test]
async fn failed_termination_quarantines_worker_until_successful_stop() {
    let factory = Arc::new(FamilyFactory::default());
    let provider = LeaseProvider::new(factory.clone());
    provider.spawn_if_needed().await.unwrap();
    let lease = factory.leases.lock().unwrap()[0].clone();
    lease
        .fail_release
        .store(true, std::sync::atomic::Ordering::SeqCst);
    assert!(provider.stop().await.is_err());
    assert!(provider.spawn_if_needed().await.is_err());
    assert!(provider.spawn_for_family("indextts-2-5").await.is_err());
    assert_eq!(factory.leases.lock().unwrap().len(), 1);
    lease
        .fail_release
        .store(false, std::sync::atomic::Ordering::SeqCst);
    provider.stop().await.unwrap();
    provider.spawn_if_needed().await.unwrap();
    assert_eq!(factory.leases.lock().unwrap().len(), 2);
}

#[tokio::test]
async fn same_family_replacement_handshake_failure_rejects_unverified_cache_identity() {
    let factory = Arc::new(FamilyFactory {
        fail_replacement_handshake: true,
        ..Default::default()
    });
    let provider = LeaseProvider::new(factory.clone());
    provider.spawn_if_needed().await.unwrap();
    assert_eq!(
        provider
            .cached_handshake()
            .await
            .unwrap()
            .runtime_version_for_cache(),
        "test"
    );
    *factory.leases.lock().unwrap()[0].state.lock().unwrap() = LeaseState::Failed;

    assert!(provider.spawn_for_family("indextts-2").await.is_err());
    assert!(provider.current().await.is_none());
    assert_eq!(
        factory.leases.lock().unwrap()[1].state(),
        LeaseState::Released
    );
    assert_eq!(factory.leases.lock().unwrap().len(), 2);
    assert!(provider.cached_handshake().await.is_none());
    let metadata = provider.cached_handshake().await.unwrap_or_default();
    assert_eq!(metadata.runtime_version_for_cache(), "unknown-runtime");
    assert_eq!(metadata.model_version_for_cache(), "unknown-model-version");
    assert_eq!(metadata.model_family_for_cache(), "unknown-model-family");
}

#[tokio::test]
async fn reused_worker_reloads_and_refreshes_model_revision() {
    let factory = Arc::new(FamilyFactory::default());
    let provider = LeaseProvider::new(factory.clone());
    let original = provider.spawn_if_needed().await.unwrap();
    let lease = factory.leases.lock().unwrap()[0].clone();
    *lease.revision.lock().unwrap() = "revision2".into();
    lease
        .model_loaded
        .store(false, std::sync::atomic::Ordering::SeqCst);
    let reused = provider.spawn_for_family("indextts-2").await.unwrap();
    assert_eq!(reused.lease().id(), original.lease().id());
    assert!(lease.model_loaded.load(std::sync::atomic::Ordering::SeqCst));
    assert_eq!(
        provider
            .cached_handshake()
            .await
            .unwrap()
            .model_version_for_cache(),
        "revision2"
    );
}

#[tokio::test]
async fn modern_worker_missing_identity_is_released_instead_of_using_family_cache() {
    let factory = Arc::new(FamilyFactory::default());
    let provider = LeaseProvider::new(factory.clone());
    provider.spawn_if_needed().await.unwrap();
    let lease = factory.leases.lock().unwrap()[0].clone();
    lease.revision.lock().unwrap().clear();
    assert!(provider.spawn_for_family("indextts-2").await.is_err());
    assert!(provider.cached_handshake().await.is_none());
    assert_eq!(lease.state(), LeaseState::Released);
}

#[tokio::test]
async fn default_stays_v2_and_opt_in_restarts_with_real_family_metadata() {
    let factory = Arc::new(FamilyFactory::default());
    let provider = LeaseProvider::new(factory.clone());
    let original = provider.spawn_if_needed().await.unwrap();
    assert_eq!(
        provider
            .cached_handshake()
            .await
            .unwrap()
            .model_family_id
            .as_deref(),
        Some("indextts-2")
    );
    let selected = provider.spawn_for_family("indextts-2-5").await.unwrap();
    assert_ne!(selected.lease().id(), original.lease().id());
    assert_eq!(original.lease().state(), LeaseState::Released);
    assert_eq!(
        provider
            .cached_handshake()
            .await
            .unwrap()
            .model_family_id
            .as_deref(),
        Some("indextts-2-5")
    );
    assert_eq!(
        provider.spawn_if_needed().await.unwrap().lease().id(),
        selected.lease().id()
    );
    assert_eq!(factory.leases.lock().unwrap().len(), 2);
    provider.spawn_for_family("indextts-2").await.unwrap();
    assert_eq!(selected.lease().state(), LeaseState::Released);
}

#[tokio::test]
async fn busy_worker_rejects_switch_without_release() {
    let factory = Arc::new(FamilyFactory::default());
    let provider = LeaseProvider::new(factory.clone());
    provider.spawn_if_needed().await.unwrap();
    *factory.leases.lock().unwrap()[0].state.lock().unwrap() = LeaseState::Busy;
    assert!(matches!(
        provider.spawn_for_family("indextts-2-5").await,
        Err(EmotionTtsError::Conflict(_))
    ));
    assert_eq!(factory.leases.lock().unwrap().len(), 1);
    assert_eq!(
        provider.current().await.unwrap().lease().state(),
        LeaseState::Busy
    );
}

#[tokio::test]
async fn missing_experimental_model_fails_without_default_fallback() {
    let factory = Arc::new(FamilyFactory {
        reject_experimental: true,
        ..Default::default()
    });
    let provider = LeaseProvider::new(factory.clone());
    assert!(matches!(
        provider.spawn_for_family("indextts-2-5").await,
        Err(EmotionTtsError::ModelMissing(_))
    ));
    assert!(provider.current().await.is_none());
    assert!(factory.leases.lock().unwrap().is_empty());
}

#[tokio::test]
async fn reported_family_mismatch_is_rejected_and_released() {
    let factory = Arc::new(FamilyFactory {
        wrong_identity: true,
        ..Default::default()
    });
    let provider = LeaseProvider::new(factory.clone());
    assert!(matches!(
        provider.spawn_for_family("indextts-2-5").await,
        Err(EmotionTtsError::RuntimeUnavailable(_))
    ));
    assert_eq!(
        factory.leases.lock().unwrap()[0].state(),
        LeaseState::Released
    );
    assert!(provider.current().await.is_none());
    assert!(provider.cached_handshake().await.is_none());
}
