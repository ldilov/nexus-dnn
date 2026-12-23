//! WS-I #3 (revised 2026-07-11) — `POST /runtime/start` preloads exactly the
//! REQUESTED worker count (`numWorkers`, default 1), never the full env
//! ceiling (opt-out via `{"warmup": false}`), and `/runtime/health` reports
//! warm/warming counts. The start response stays non-blocking 202; warming
//! runs in the background, so the test polls the pool until it settles.

use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::Arc;
use std::time::Duration;

use async_trait::async_trait;
use axum::body::{to_bytes, Body};
use axum::http::{Method, Request, StatusCode};
use emotion_tts_extension::backend_client::{LeaseFactory, LeaseProvider};
use emotion_tts_extension::dispatcher::{LeaseProviderPool, RunChannelRegistry};
use emotion_tts_extension::domain::{Result as DomainResult, RuntimeLeaseId};
use emotion_tts_extension::families::FamilyRegistry;
use emotion_tts_extension::host_contract::{
    BackendRuntimeLease, LeaseError, LeaseState, NotificationEnvelope, NotificationStream,
    SharedLease,
};
use emotion_tts_extension::queue::RuntimeQueue;
use emotion_tts_extension::router::{build_router_with_families, families::default_reconciler};
use emotion_tts_extension::storage::Repos;
use emotion_tts_extension::MIGRATIONS;
use futures::stream::StreamExt;
use serde_json::{json, Value};
use sqlx::sqlite::SqlitePoolOptions;
use sqlx::SqlitePool;
use tower::ServiceExt;

struct ReadyLease {
    id: RuntimeLeaseId,
}

#[async_trait]
impl BackendRuntimeLease for ReadyLease {
    fn id(&self) -> RuntimeLeaseId {
        self.id.clone()
    }
    fn state(&self) -> LeaseState {
        LeaseState::Ready
    }
    async fn send_rpc(
        &self,
        _method: &str,
        _params: serde_json::Value,
    ) -> Result<serde_json::Value, LeaseError> {
        Ok(serde_json::json!({}))
    }
    async fn subscribe_notifications(&self) -> NotificationStream {
        futures::stream::iter(Vec::<NotificationEnvelope>::new()).boxed()
    }
    async fn release(&self) -> Result<(), LeaseError> {
        Ok(())
    }
}

/// Records every `acquire()` so the test can assert how many providers were
/// warmed (= how many leases were minted).
struct CountingAcquireFactory {
    acquired: Arc<AtomicUsize>,
}

#[async_trait]
impl LeaseFactory for CountingAcquireFactory {
    async fn acquire(&self) -> DomainResult<SharedLease> {
        self.acquired.fetch_add(1, Ordering::SeqCst);
        Ok(Arc::new(ReadyLease {
            id: RuntimeLeaseId::new(),
        }))
    }
}

async fn fresh_pool() -> SqlitePool {
    let pool = SqlitePoolOptions::new()
        .max_connections(1)
        .connect("sqlite::memory:")
        .await
        .expect("in-memory pool");
    for m in MIGRATIONS {
        sqlx::raw_sql(m.sql)
            .execute(&pool)
            .await
            .unwrap_or_else(|e| panic!("migration {} failed: {e}", m.name));
    }
    pool
}

struct Harness {
    router: axum::Router,
    pool: Arc<LeaseProviderPool>,
    acquired: Arc<AtomicUsize>,
}

async fn harness(ceiling: usize) -> Harness {
    let acquired = Arc::new(AtomicUsize::new(0));
    let factory = Arc::new(CountingAcquireFactory {
        acquired: acquired.clone(),
    });
    let provider = Arc::new(LeaseProvider::new(factory.clone()));
    let pool = Arc::new(LeaseProviderPool::with_ceiling(
        factory,
        provider.clone(),
        ceiling,
    ));
    let repos = Repos::from_pool(fresh_pool().await);
    let queue = Arc::new(RuntimeQueue::new());
    let router = build_router_with_families(
        repos,
        queue,
        "0.0.0-test",
        Some(provider),
        Some(pool.clone()),
        None,
        Arc::new(RunChannelRegistry::new()),
        Arc::new(FamilyRegistry::new(Vec::new())),
        default_reconciler(),
    );
    Harness {
        router,
        pool,
        acquired,
    }
}

async fn post_start(router: &axum::Router, body: Value) -> StatusCode {
    router
        .clone()
        .oneshot(
            Request::builder()
                .method(Method::POST)
                .uri("/runtime/start")
                .header("content-type", "application/json")
                .body(Body::from(body.to_string()))
                .unwrap(),
        )
        .await
        .unwrap()
        .status()
}

#[tokio::test]
async fn start_rejects_reserved_generation_worker_without_releasing_it() {
    for warmup in [false, true] {
        let h = harness(1).await;
        let slot = h.pool.acquire().await;
        let provider = slot.provider();
        let before = provider.spawn_if_needed().await.unwrap();
        let status = tokio::time::timeout(
            Duration::from_secs(1),
            post_start(&h.router, json!({"warmup": warmup})),
        )
        .await
        .unwrap();
        assert_eq!(status, StatusCode::CONFLICT);
        assert_eq!(h.acquired.load(Ordering::SeqCst), 1);
        assert_eq!(
            provider.current().await.unwrap().lease().id(),
            before.lease().id()
        );
    }
}

/// Poll an async predicate until it returns `true` or the deadline passes.
/// Awaits the predicate directly on the current runtime — no nested executor —
/// so it stays sound even if `warm_counts` ever performs tokio I/O.
async fn poll_until<F, Fut>(predicate: F) -> bool
where
    F: Fn() -> Fut,
    Fut: std::future::Future<Output = bool>,
{
    let deadline = tokio::time::Instant::now() + Duration::from_secs(2);
    loop {
        if predicate().await {
            return true;
        }
        if tokio::time::Instant::now() >= deadline {
            return predicate().await;
        }
        tokio::time::sleep(Duration::from_millis(10)).await;
    }
}

/// numWorkers=3 caps concurrency AND bounds the preload to 3 of 4 configured
/// workers. Warming the full env ceiling behind a smaller UI selection is the
/// 2026-07-11 memory-blowout bug.
#[tokio::test]
async fn start_with_warmup_true_warms_only_requested_workers() {
    let h = harness(4).await;

    let status = post_start(&h.router, json!({ "numWorkers": 3, "warmup": true })).await;
    assert_eq!(status, StatusCode::ACCEPTED, "start stays non-blocking 202");

    let acquired = h.acquired.clone();
    let warmed = poll_until(|| {
        let acquired = acquired.clone();
        async move { acquired.load(Ordering::SeqCst) >= 3 }
    })
    .await;
    assert!(
        warmed,
        "warmup must acquire the 3 requested workers, saw {}",
        h.acquired.load(Ordering::SeqCst)
    );

    // Let any (incorrect) extra warms land before asserting the exact count.
    tokio::time::sleep(Duration::from_millis(100)).await;
    assert_eq!(
        h.acquired.load(Ordering::SeqCst),
        3,
        "warmup preloads exactly numWorkers, never the full env ceiling"
    );

    let pool = h.pool.clone();
    let warm_ok = poll_until(|| {
        let pool = pool.clone();
        async move { pool.warm_counts().await.1 == 3 }
    })
    .await;
    assert!(warm_ok, "exactly the requested workers should report Ready");
}

/// No body ⇒ numWorkers defaults to 1 ⇒ exactly one worker spawns.
#[tokio::test]
async fn start_default_body_warms_single_worker() {
    let h = harness(4).await;

    let status = post_start(&h.router, json!({})).await;
    assert_eq!(status, StatusCode::ACCEPTED);

    let acquired = h.acquired.clone();
    let warmed = poll_until(|| {
        let acquired = acquired.clone();
        async move { acquired.load(Ordering::SeqCst) >= 1 }
    })
    .await;
    assert!(warmed, "default start must warm the primary");

    tokio::time::sleep(Duration::from_millis(100)).await;
    assert_eq!(
        h.acquired.load(Ordering::SeqCst),
        1,
        "numWorkers=1 (default) must never spawn more than one worker"
    );
}

#[tokio::test]
async fn start_with_warmup_false_only_spawns_primary() {
    let h = harness(4).await;

    let status = post_start(&h.router, json!({ "numWorkers": 3, "warmup": false })).await;
    assert_eq!(status, StatusCode::ACCEPTED);

    // Give any (incorrect) background warm a chance to fire before asserting.
    tokio::time::sleep(Duration::from_millis(100)).await;
    assert!(
        h.acquired.load(Ordering::SeqCst) <= 1,
        "warmup:false must only spawn the primary (lazy), saw {}",
        h.acquired.load(Ordering::SeqCst)
    );
}

#[tokio::test]
async fn health_reports_warm_and_warming_counts() {
    let h = harness(4).await;

    let _ = post_start(&h.router, json!({ "numWorkers": 3, "warmup": true })).await;
    let pool = h.pool.clone();
    poll_until(|| {
        let pool = pool.clone();
        async move { pool.warm_counts().await.1 == 3 }
    })
    .await;

    let response = h
        .router
        .clone()
        .oneshot(
            Request::builder()
                .method(Method::GET)
                .uri("/runtime/health")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let body: Value =
        serde_json::from_slice(&to_bytes(response.into_body(), usize::MAX).await.unwrap()).unwrap();

    assert!(
        body.get("workersWarm").is_some(),
        "health must carry workersWarm: {body}"
    );
    assert!(
        body.get("workersWarming").is_some(),
        "health must carry workersWarming: {body}"
    );
    assert_eq!(
        body["workersWarm"].as_u64(),
        Some(3),
        "preload warms exactly numWorkers ⇒ workersWarm=3: {body}"
    );
}

// ---------------------------------------------------------------------------
// WS-I review IMPORTANT — warm-on-Start vs Stop race. A gated factory lets the

struct GatedLease {
    id: RuntimeLeaseId,
    released: Arc<AtomicUsize>,
}

#[async_trait]
impl BackendRuntimeLease for GatedLease {
    fn id(&self) -> RuntimeLeaseId {
        self.id.clone()
    }
    fn state(&self) -> LeaseState {
        LeaseState::Ready
    }
    async fn send_rpc(
        &self,
        _method: &str,
        _params: serde_json::Value,
    ) -> Result<serde_json::Value, LeaseError> {
        Ok(serde_json::json!({}))
    }
    async fn subscribe_notifications(&self) -> NotificationStream {
        futures::stream::iter(Vec::<NotificationEnvelope>::new()).boxed()
    }
    async fn release(&self) -> Result<(), LeaseError> {
        self.released.fetch_add(1, Ordering::SeqCst);
        Ok(())
    }
}

/// `acquire()` sleeps so a warm step stays briefly in-flight, then mints a
/// lease that counts its own release. Tracks acquired + released so the test can
/// assert net leases settle to zero.
struct SlowCountingFactory {
    acquired: Arc<AtomicUsize>,
    released: Arc<AtomicUsize>,
    acquire_delay: Duration,
}

#[async_trait]
impl LeaseFactory for SlowCountingFactory {
    async fn acquire(&self) -> DomainResult<SharedLease> {
        tokio::time::sleep(self.acquire_delay).await;
        self.acquired.fetch_add(1, Ordering::SeqCst);
        Ok(Arc::new(GatedLease {
            id: RuntimeLeaseId::new(),
            released: self.released.clone(),
        }))
    }
}

/// IMPORTANT regression — warm-on-Start vs Stop race, exercised through the real
/// HTTP `start` (background warm) + `stop` paths across many rapid cycles. The
/// per-acquire delay keeps the warm task in-flight when Stop lands, so an
/// UNFENCED warm re-acquires workers Stop already released and net leases drift
/// (acquired > released). The generation fence makes every superseded warm bail,
/// so acquired == released after every cycle. Many cycles make the unfenced
/// failure overwhelmingly likely (and in practice deterministic).
#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn stop_during_warmup_leaves_no_surviving_worker() {
    let acquired = Arc::new(AtomicUsize::new(0));
    let released = Arc::new(AtomicUsize::new(0));
    let factory = Arc::new(SlowCountingFactory {
        acquired: acquired.clone(),
        released: released.clone(),
        acquire_delay: Duration::from_millis(15),
    });
    let provider = Arc::new(LeaseProvider::new(factory.clone()));
    let pool = Arc::new(LeaseProviderPool::with_ceiling(
        factory,
        provider.clone(),
        4,
    ));
    let repos = Repos::from_pool(fresh_pool().await);
    let queue = Arc::new(RuntimeQueue::new());
    let router = build_router_with_families(
        repos,
        queue,
        "0.0.0-test",
        Some(provider),
        Some(pool.clone()),
        None,
        Arc::new(RunChannelRegistry::new()),
        Arc::new(FamilyRegistry::new(Vec::new())),
        default_reconciler(),
    );

    for cycle in 0..40 {
        let start = post_start(&router, json!({ "numWorkers": 4, "warmup": true })).await;
        assert_eq!(start, StatusCode::ACCEPTED, "cycle {cycle}: start 202");

        // Stop mid-warm: 4 × 15ms acquires ≈ 60ms; a few ms in, warm is in-flight.
        tokio::time::sleep(Duration::from_millis(5)).await;
        let stop = router
            .clone()
            .oneshot(
                Request::builder()
                    .method(Method::POST)
                    .uri("/runtime/stop")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap()
            .status();
        assert_eq!(stop, StatusCode::ACCEPTED, "cycle {cycle}: stop 202");

        // After Stop settles, the superseded warm must have bailed: every lease
        // it acquired is released, and nothing remains warm/warming.
        let balanced = poll_until(|| {
            let acquired = acquired.clone();
            let released = released.clone();
            async move { acquired.load(Ordering::SeqCst) == released.load(Ordering::SeqCst) }
        })
        .await;
        // Extra grace so any unfenced late re-acquire would have happened.
        tokio::time::sleep(Duration::from_millis(40)).await;

        let acquired_n = acquired.load(Ordering::SeqCst);
        let released_n = released.load(Ordering::SeqCst);
        assert!(
            balanced && acquired_n == released_n,
            "cycle {cycle}: Stop during warmup must leave no surviving worker \
             (acquired={acquired_n}, released={released_n})"
        );
        assert_eq!(
            pool.warm_counts().await,
            (0, 0),
            "cycle {cycle}: no provider may remain warm/warming after Stop"
        );
    }
}

// ---------------------------------------------------------------------------
// Bug #1 regression — warm-on-Start must AWAIT true model residency, not just a
// spawned process. A `spawn_if_needed` that returns a Starting-state worker (or
// any reused client) does NOT guarantee the model is loaded. The warm task must
// explicitly send + await `model.load` per warmed worker so "Warming N/M" and
// the ready badge reflect a genuinely-loaded model. This factory mints leases
// whose every `send_rpc` is recorded, so the test can assert the warm path
// issues exactly one `model.load` per warmed worker.

/// Lease that records each `model.load` RPC against a shared counter and always
/// reports `Ready`, so the provider's reuse path treats it as live.
struct LoadRecordingLease {
    id: RuntimeLeaseId,
    model_loads: Arc<AtomicUsize>,
}

#[async_trait]
impl BackendRuntimeLease for LoadRecordingLease {
    fn id(&self) -> RuntimeLeaseId {
        self.id.clone()
    }
    fn state(&self) -> LeaseState {
        LeaseState::Ready
    }
    async fn send_rpc(
        &self,
        method: &str,
        _params: serde_json::Value,
    ) -> Result<serde_json::Value, LeaseError> {
        if method == "model.load" {
            self.model_loads.fetch_add(1, Ordering::SeqCst);
        }
        Ok(serde_json::json!({}))
    }
    async fn subscribe_notifications(&self) -> NotificationStream {
        futures::stream::iter(Vec::<NotificationEnvelope>::new()).boxed()
    }
    async fn release(&self) -> Result<(), LeaseError> {
        Ok(())
    }
}

/// Mints a distinct `LoadRecordingLease` per acquire, all sharing one
/// `model_loads` counter so the test can assert how many `model.load` RPCs the
/// warm path issued across the whole pool.
struct CountingLoadFactory {
    model_loads: Arc<AtomicUsize>,
}

#[async_trait]
impl LeaseFactory for CountingLoadFactory {
    async fn acquire(&self) -> DomainResult<SharedLease> {
        Ok(Arc::new(LoadRecordingLease {
            id: RuntimeLeaseId::new(),
            model_loads: self.model_loads.clone(),
        }))
    }
}

struct LoadHarness {
    router: axum::Router,
    pool: Arc<LeaseProviderPool>,
    model_loads: Arc<AtomicUsize>,
}

async fn load_harness(ceiling: usize) -> LoadHarness {
    let model_loads = Arc::new(AtomicUsize::new(0));
    let factory = Arc::new(CountingLoadFactory {
        model_loads: model_loads.clone(),
    });
    let provider = Arc::new(LeaseProvider::new(factory.clone()));
    let pool = Arc::new(LeaseProviderPool::with_ceiling(
        factory,
        provider.clone(),
        ceiling,
    ));
    let repos = Repos::from_pool(fresh_pool().await);
    let queue = Arc::new(RuntimeQueue::new());
    let router = build_router_with_families(
        repos,
        queue,
        "0.0.0-test",
        Some(provider),
        Some(pool.clone()),
        None,
        Arc::new(RunChannelRegistry::new()),
        Arc::new(FamilyRegistry::new(Vec::new())),
        default_reconciler(),
    );
    LoadHarness {
        router,
        pool,
        model_loads,
    }
}

#[tokio::test]
async fn warmup_awaits_model_load_per_warmed_worker() {
    let h = load_harness(4).await;

    let status = post_start(&h.router, json!({ "numWorkers": 3, "warmup": true })).await;
    assert_eq!(status, StatusCode::ACCEPTED, "start stays non-blocking 202");

    // The warm path must issue exactly one `model.load` per warmed worker —
    // spawning the process is not enough; the model must be made resident.
    let model_loads = h.model_loads.clone();
    let loaded = poll_until(|| {
        let model_loads = model_loads.clone();
        async move { model_loads.load(Ordering::SeqCst) >= 3 }
    })
    .await;
    assert!(
        loaded,
        "warmup must await model.load for the 3 requested workers, saw {}",
        h.model_loads.load(Ordering::SeqCst)
    );

    // Let any (incorrect) extra loads land before asserting the exact count.
    tokio::time::sleep(Duration::from_millis(50)).await;
    assert_eq!(
        h.model_loads.load(Ordering::SeqCst),
        3,
        "warmup issues one model.load per requested worker, not the ceiling"
    );

    // And the pool reflects genuinely-warm workers once loads have settled.
    let pool = h.pool.clone();
    let warm_ok = poll_until(|| {
        let pool = pool.clone();
        async move { pool.warm_counts().await.1 == 3 }
    })
    .await;
    assert!(warm_ok, "the requested workers should report Ready");
}

/// Worker whose first synthesis blocks until the test lets it finish.
struct SlowPrimeLease {
    id: RuntimeLeaseId,
    finish: Arc<tokio::sync::Semaphore>,
    calls: Arc<std::sync::Mutex<Vec<String>>>,
}

#[async_trait]
impl BackendRuntimeLease for SlowPrimeLease {
    fn id(&self) -> RuntimeLeaseId {
        self.id.clone()
    }
    fn state(&self) -> LeaseState {
        LeaseState::Ready
    }
    async fn send_rpc(
        &self,
        method: &str,
        _params: serde_json::Value,
    ) -> Result<serde_json::Value, LeaseError> {
        self.calls.lock().unwrap().push(method.to_owned());
        if method == "model.prime" {
            let _finished = self.finish.acquire().await.unwrap();
        }
        Ok(serde_json::json!({}))
    }
    async fn subscribe_notifications(&self) -> NotificationStream {
        futures::stream::iter(Vec::<NotificationEnvelope>::new()).boxed()
    }
    async fn release(&self) -> Result<(), LeaseError> {
        Ok(())
    }
}

struct SlowPrimeFactory {
    finish: Arc<tokio::sync::Semaphore>,
    calls: Arc<std::sync::Mutex<Vec<String>>>,
}

#[async_trait]
impl LeaseFactory for SlowPrimeFactory {
    async fn acquire(&self) -> DomainResult<SharedLease> {
        Ok(Arc::new(SlowPrimeLease {
            id: RuntimeLeaseId::new(),
            finish: self.finish.clone(),
            calls: self.calls.clone(),
        }))
    }
}

async fn badge(router: &axum::Router) -> String {
    let request = Request::builder()
        .uri("/runtime/health")
        .body(Body::empty())
        .unwrap();
    let response = router.clone().oneshot(request).await.unwrap();
    let bytes = to_bytes(response.into_body(), usize::MAX).await.unwrap();
    let body: Value = serde_json::from_slice(&bytes).unwrap();
    body["badge"].as_str().unwrap().to_owned()
}

#[tokio::test]
async fn runtime_is_not_ready_until_the_first_synthesis_is_done() {
    let finish = Arc::new(tokio::sync::Semaphore::new(0));
    let calls = Arc::new(std::sync::Mutex::new(Vec::new()));
    let factory = Arc::new(SlowPrimeFactory {
        finish: finish.clone(),
        calls: calls.clone(),
    });
    let provider = Arc::new(LeaseProvider::new(factory.clone()));
    let pool = Arc::new(LeaseProviderPool::with_ceiling(
        factory,
        provider.clone(),
        1,
    ));
    let router = build_router_with_families(
        Repos::from_pool(fresh_pool().await),
        Arc::new(RuntimeQueue::new()),
        "0.0.0-test",
        Some(provider),
        Some(pool.clone()),
        None,
        Arc::new(RunChannelRegistry::new()),
        Arc::new(FamilyRegistry::new(Vec::new())),
        default_reconciler(),
    );

    post_start(&router, json!({})).await;
    let priming = poll_until(|| {
        let calls = calls.clone();
        async move {
            calls
                .lock()
                .unwrap()
                .iter()
                .any(|call| call == "model.prime")
        }
    })
    .await;
    assert!(priming, "warmup must run a first synthesis");
    assert_eq!(badge(&router).await, "starting");
    assert_eq!(pool.warm_counts().await, (1, 0));

    finish.add_permits(1);
    let warm = poll_until(|| {
        let pool = pool.clone();
        async move { pool.warm_counts().await == (0, 1) }
    })
    .await;
    assert!(warm);
    assert_eq!(badge(&router).await, "ready");
}

struct BlockedSpawnFactory {
    proceed: Arc<tokio::sync::Semaphore>,
}

#[async_trait]
impl LeaseFactory for BlockedSpawnFactory {
    async fn acquire(&self) -> DomainResult<SharedLease> {
        let _proceed = self.proceed.acquire().await.unwrap();
        Ok(Arc::new(ReadyLease {
            id: RuntimeLeaseId::new(),
        }))
    }
}

#[tokio::test]
async fn health_answers_while_a_worker_is_still_being_started() {
    let proceed = Arc::new(tokio::sync::Semaphore::new(0));
    let factory = Arc::new(BlockedSpawnFactory {
        proceed: proceed.clone(),
    });
    let provider = Arc::new(LeaseProvider::new(factory.clone()));
    let pool = Arc::new(LeaseProviderPool::with_ceiling(
        factory,
        provider.clone(),
        1,
    ));
    let router = build_router_with_families(
        Repos::from_pool(fresh_pool().await),
        Arc::new(RuntimeQueue::new()),
        "0.0.0-test",
        Some(provider),
        Some(pool),
        None,
        Arc::new(RunChannelRegistry::new()),
        Arc::new(FamilyRegistry::new(Vec::new())),
        default_reconciler(),
    );
    post_start(&router, json!({})).await;
    tokio::time::sleep(Duration::from_millis(50)).await;

    let answer = tokio::time::timeout(Duration::from_secs(3), badge(&router)).await;

    assert_eq!(
        answer.expect("health must not wait for the spawn"),
        "starting"
    );
    proceed.add_permits(1);
}
