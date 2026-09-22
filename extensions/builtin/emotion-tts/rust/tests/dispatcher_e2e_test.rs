mod fixtures;

use std::collections::BTreeMap;
use std::sync::Arc;
use std::time::Duration;

use fixtures::fake_artifact_store::FakeArtifactStore;

use async_trait::async_trait;
use chrono::Utc;
use emotion_tts_extension::backend_client::{LeaseFactory, LeaseProvider};
use emotion_tts_extension::dispatcher::{spawn_dispatcher, RunChannelRegistry, RunEvent};
use emotion_tts_extension::domain::cache_key::{build as build_cache_key, CacheKeyInput};
use emotion_tts_extension::domain::emotion::EmotionPayload;
use emotion_tts_extension::domain::{DeploymentId, MappingId, PresetId, RunId, VoiceAssetId};
use emotion_tts_extension::host_contract::{
    BackendRuntimeLease, LeaseError, LeaseState, NotificationEnvelope, NotificationStream,
    SharedLease,
};
use emotion_tts_extension::queue::{RunClass, RuntimeQueue};
use emotion_tts_extension::storage::repo_traits::{
    CharacterMappingRow, DeploymentRow, RunRow, SynthesisCacheRow, VectorPresetRow, VoiceAssetRow,
};
use emotion_tts_extension::storage::Repos;
use emotion_tts_extension::{domain::RuntimeLeaseId, MIGRATIONS};
use serde_json::json;
use sqlx::sqlite::SqlitePoolOptions;
use sqlx::SqlitePool;
use tokio::sync::mpsc;

struct ChannelLease {
    id: RuntimeLeaseId,
    released: std::sync::atomic::AtomicBool,
    /// Receiver wrapped in a Mutex so `subscribe_notifications` can take it
    /// exactly once (the dispatcher only subscribes once per run).
    notif_rx: tokio::sync::Mutex<Option<mpsc::UnboundedReceiver<NotificationEnvelope>>>,
    /// Synchronous RPC handler — returns Ok(value) or Err(LeaseError).
    handler:
        Arc<dyn Fn(&str, serde_json::Value) -> Result<serde_json::Value, LeaseError> + Send + Sync>,
}

impl ChannelLease {
    fn new(
        handler: impl Fn(&str, serde_json::Value) -> Result<serde_json::Value, LeaseError>
            + Send
            + Sync
            + 'static,
    ) -> (Arc<Self>, mpsc::UnboundedSender<NotificationEnvelope>) {
        let (tx, rx) = mpsc::unbounded_channel();
        let lease = Arc::new(Self {
            id: RuntimeLeaseId::new(),
            released: std::sync::atomic::AtomicBool::new(false),
            notif_rx: tokio::sync::Mutex::new(Some(rx)),
            handler: Arc::new(handler),
        });
        (lease, tx)
    }
}

#[async_trait]
impl BackendRuntimeLease for ChannelLease {
    fn id(&self) -> RuntimeLeaseId {
        self.id.clone()
    }

    fn state(&self) -> LeaseState {
        if self.released.load(std::sync::atomic::Ordering::SeqCst) {
            LeaseState::Released
        } else {
            LeaseState::Ready
        }
    }

    async fn send_rpc(
        &self,
        method: &str,
        params: serde_json::Value,
    ) -> Result<serde_json::Value, LeaseError> {
        (self.handler)(method, params)
    }

    async fn subscribe_notifications(&self) -> NotificationStream {
        let rx = self
            .notif_rx
            .lock()
            .await
            .take()
            .expect("subscribe_notifications called more than once on ChannelLease");
        let stream = tokio_stream::wrappers::UnboundedReceiverStream::new(rx);
        Box::pin(stream)
    }

    async fn release(&self) -> Result<(), LeaseError> {
        self.released
            .store(true, std::sync::atomic::Ordering::SeqCst);
        Ok(())
    }
}

// ---------------------------------------------------------------------------
// StaticLeaseFactory — always hands out the same pre-built Arc<dyn Lease>.

struct StaticLeaseFactory(SharedLease);

#[async_trait]
impl LeaseFactory for StaticLeaseFactory {
    async fn acquire(&self) -> emotion_tts_extension::domain::Result<SharedLease> {
        Ok(self.0.clone())
    }
}

async fn fresh_pool() -> SqlitePool {
    let pool = SqlitePoolOptions::new()
        .max_connections(1)
        .connect("sqlite::memory:")
        .await
        .expect("in-memory SQLite pool");
    for m in MIGRATIONS {
        sqlx::raw_sql(m.sql)
            .execute(&pool)
            .await
            .unwrap_or_else(|e| panic!("migration {} failed: {e}", m.name));
    }
    pool
}

struct SelectedFamilyFactory {
    requested: std::sync::Mutex<Vec<String>>,
    leases: std::sync::Mutex<Vec<Arc<ChannelLease>>>,
    timeout_batch: bool,
    cancel_startup: bool,
}

#[async_trait]
impl LeaseFactory for SelectedFamilyFactory {
    async fn acquire(&self) -> emotion_tts_extension::domain::Result<SharedLease> {
        self.acquire_for_family("indextts-2").await
    }
    async fn acquire_for_family_cancellable(
        &self,
        family: &str,
        cancel: &tokio_util::sync::CancellationToken,
    ) -> emotion_tts_extension::domain::Result<SharedLease> {
        if self.cancel_startup && family == "indextts-2-5" {
            self.requested.lock().unwrap().push(family.into());
            cancel.cancel();
            return Err(
                emotion_tts_extension::domain::EmotionTtsError::RuntimeUnavailable(
                    "cold startup failed after cancellation".into(),
                ),
            );
        }
        self.acquire_for_family(family).await
    }
    async fn acquire_for_family(
        &self,
        family: &str,
    ) -> emotion_tts_extension::domain::Result<SharedLease> {
        self.requested.lock().unwrap().push(family.into());
        let family = family.to_string();
        let timeout_batch = self.timeout_batch;
        let sender = Arc::new(std::sync::Mutex::new(
            None::<mpsc::UnboundedSender<NotificationEnvelope>>,
        ));
        let notifications = sender.clone();
        let (lease, tx) = ChannelLease::new(move |method, params| {
            if method == "handshake" {
                return Ok(
                    json!({"model_family_id": family, "model_version": format!("{family}@revision-test"), "worker_version": "test"}),
                );
            }
            assert_eq!(method, "synthesize.batch");
            if timeout_batch {
                return Err(LeaseError::Timeout);
            }
            for segment in params["segments"].as_array().unwrap() {
                notifications.lock().unwrap().as_ref().unwrap().send(NotificationEnvelope {
                    method: "segment_completed".into(),
                    params: json!({"segmentId": segment["segment_id"], "runId": params["run_id"], "durationMs": 100, "outputPathAbs": segment["output_target_abs"]}),
                }).unwrap();
            }
            Ok(json!({"request_id": params["request_id"], "status": "ok", "segments": []}))
        });
        *sender.lock().unwrap() = Some(tx);
        self.leases.lock().unwrap().push(lease.clone());
        Ok(lease)
    }
}

#[tokio::test]
async fn dispatcher_switches_to_persisted_family_and_caches_its_revision() {
    assert_selected_dispatch(false, false).await;
}

#[tokio::test]
async fn dispatcher_terminates_timed_out_worker_before_finishing_run() {
    assert_selected_dispatch(true, false).await;
}

#[tokio::test]
async fn dispatcher_preserves_cancelled_when_startup_later_fails() {
    assert_selected_dispatch(false, true).await;
}

async fn assert_selected_dispatch(timeout_batch: bool, cancel_startup: bool) {
    let repos = Repos::from_pool(fresh_pool().await);
    let dep = DeploymentId::new();
    let voice = VoiceAssetId::new();
    let run_id = RunId::new();
    let deployment: DeploymentRow = serde_json::from_value(json!({
        "deployment_id": dep.as_str(), "host_extension_instance_ref": "host:test",
        "display_name": "Family dispatch", "default_output_format": "wav",
        "default_speed_factor": 1.0, "default_generation_overrides_json": "{}",
        "created_at": 1, "updated_at": 1
    }))
    .unwrap();
    repos.deployments.insert(&deployment).await.unwrap();
    repos
        .deployments
        .patch_engine_settings(&dep, None, None, None, Some("indextts-2-5"))
        .await
        .unwrap();
    let voice_row: VoiceAssetRow = serde_json::from_value(json!({
        "voice_asset_id": voice.as_str(), "deployment_id": dep.as_str(), "display_name": "Reference",
        "kind": "speaker", "audio_artifact_ref": "/tmp/reference.wav", "content_sha256": "a".repeat(64),
        "source_type": "upload", "is_active": true, "created_at": 1, "updated_at": 1
    })).unwrap();
    repos.voice_assets.insert(&voice_row).await.unwrap();
    let run: RunRow = serde_json::from_value(json!({
        "run_id": run_id.as_str(), "deployment_id": dep.as_str(), "kind": "batch", "status": "queued",
        "script_snapshot": "A complete passage.", "parser_mode": "raw_text", "generation_settings_json": "{}",
        "output_format": "wav", "speed_factor": 1.0, "speed_mode": "preserve_pitch",
        "cache_policy": "force_regenerate", "seed_strategy": "fixed", "base_seed": 42,
        "extension_version": "test", "queued_at": 1,
        "prebuilt_segments_json": json!([{"text": "A complete passage.", "voice_asset_id": voice.as_str()}]).to_string()
    })).unwrap();
    repos.runs.insert(&run).await.unwrap();
    let factory = Arc::new(SelectedFamilyFactory {
        requested: std::sync::Mutex::new(vec![]),
        leases: std::sync::Mutex::new(vec![]),
        timeout_batch,
        cancel_startup,
    });
    let provider = Arc::new(LeaseProvider::new(factory.clone()));
    provider.spawn_for_family("indextts-2").await.unwrap();
    let queue = Arc::new(RuntimeQueue::new());
    queue
        .enqueue(run_id.clone(), dep.as_str(), RunClass::Batch)
        .await;
    let output = tempfile::tempdir().unwrap();
    let handle = spawn_dispatcher(
        queue,
        repos.clone(),
        provider.clone(),
        Arc::new(RunChannelRegistry::new()),
        None,
        "test",
        output.path().into(),
    );
    tokio::time::timeout(Duration::from_secs(5), async {
        loop {
            let status = repos.runs.get(&run_id).await.unwrap().unwrap().status;
            if status
                == if cancel_startup {
                    "cancelled"
                } else if timeout_batch {
                    "failed"
                } else {
                    "completed"
                }
            {
                break;
            }
            if !timeout_batch {
                assert_ne!(status, "failed");
            }
            tokio::time::sleep(Duration::from_millis(10)).await;
        }
    })
    .await
    .unwrap();
    assert_eq!(
        *factory.requested.lock().unwrap(),
        ["indextts-2", "indextts-2-5"]
    );
    if timeout_batch || cancel_startup {
        assert!(provider.current().await.is_none());
        assert!(factory
            .leases
            .lock()
            .unwrap()
            .iter()
            .all(|lease| lease.state() == LeaseState::Released));
        handle.abort();
        return;
    }
    let utterance = repos
        .utterances
        .list_by_run(&run_id)
        .await
        .unwrap()
        .remove(0);
    let hash = emotion_tts_extension::domain::ContentHash::try_from(
        utterance.content_hash.unwrap().as_str(),
    )
    .unwrap();
    let cached = repos.cache.get(&hash).await.unwrap().unwrap();
    assert_eq!(cached.model_version, "indextts-2-5@revision-test");
    handle.abort();
}

struct CancellableLease {
    id: RuntimeLeaseId,
    calls: mpsc::UnboundedSender<(String, serde_json::Value)>,
    cancel_acked: std::sync::atomic::AtomicBool,
    first_finished: std::sync::atomic::AtomicBool,
    batch_count: std::sync::atomic::AtomicUsize,
    finish_first: tokio::sync::Notify,
    notifications: std::sync::Mutex<Option<mpsc::UnboundedSender<NotificationEnvelope>>>,
    writer: Option<mpsc::Sender<(String, serde_json::Value)>>,
    cancel_on_first_poll: std::sync::Mutex<Option<tokio_util::sync::CancellationToken>>,
    batch_waker: std::sync::Mutex<Option<std::task::Waker>>,
}

#[async_trait]
impl BackendRuntimeLease for CancellableLease {
    fn id(&self) -> RuntimeLeaseId {
        self.id.clone()
    }

    fn state(&self) -> LeaseState {
        LeaseState::Ready
    }

    async fn send_rpc(
        &self,
        method: &str,
        params: serde_json::Value,
    ) -> Result<serde_json::Value, LeaseError> {
        if let Some(writer) = &self.writer {
            if method != "handshake" {
                if method == "synthesize.batch" {
                    let cancel = self.cancel_on_first_poll.lock().unwrap().take();
                    if let Some(cancel) = cancel {
                        self.calls
                            .send(("batch_enqueue_delayed".into(), params.clone()))
                            .unwrap();
                        cancel.cancel();
                        futures::pending!();
                    }
                }
                writer
                    .send((method.to_string(), params.clone()))
                    .await
                    .unwrap();
            }
        }
        self.calls
            .send((method.to_string(), params.clone()))
            .unwrap();
        match method {
            "handshake" => Ok(json!({"model_family_id": "indextts-2"})),
            "synthesize.batch" => {
                use std::sync::atomic::Ordering::SeqCst;

                if self.batch_count.fetch_add(1, SeqCst) == 0 {
                    let finish = self.finish_first.notified();
                    tokio::pin!(finish);
                    let mut waiting_reported = false;
                    std::future::poll_fn(|cx| {
                        *self.batch_waker.lock().unwrap() = Some(cx.waker().clone());
                        if self.cancel_acked.load(SeqCst) && !waiting_reported {
                            waiting_reported = true;
                            self.calls
                                .send(("waiting_for_terminal".into(), json!({})))
                                .unwrap();
                        }
                        std::future::Future::poll(finish.as_mut(), cx)
                    })
                    .await;
                    self.first_finished.store(true, SeqCst);
                    return Err(LeaseError::Cancelled);
                }
                assert!(
                    self.first_finished.load(SeqCst),
                    "next batch reached a busy worker"
                );
                for segment in params["segments"].as_array().unwrap() {
                    self.notifications
                        .lock()
                        .unwrap()
                        .as_ref()
                        .unwrap()
                        .send(NotificationEnvelope {
                            method: "segment_completed".into(),
                            params: json!({
                                "segmentId": segment["segment_id"], "runId": params["run_id"],
                                "durationMs": 100, "outputPathAbs": segment["output_target_abs"]
                            }),
                        })
                        .unwrap();
                }
                Ok(json!({"request_id": params["request_id"], "status": "ok", "segments": []}))
            }
            "cancel" => {
                self.cancel_acked
                    .store(true, std::sync::atomic::Ordering::SeqCst);
                if let Some(waker) = self.batch_waker.lock().unwrap().as_ref() {
                    waker.wake_by_ref();
                }
                Ok(json!({"request_id": params["request_id"], "cancel_acked": true}))
            }
            _ => panic!("unexpected RPC: {method}"),
        }
    }

    async fn subscribe_notifications(&self) -> NotificationStream {
        let (tx, rx) = mpsc::unbounded_channel();
        *self.notifications.lock().unwrap() = Some(tx);
        Box::pin(tokio_stream::wrappers::UnboundedReceiverStream::new(rx))
    }

    async fn release(&self) -> Result<(), LeaseError> {
        Ok(())
    }
}

#[tokio::test]
async fn cancellation_waits_for_active_batch_before_starting_next_run() {
    assert_cancellation_ordering(false).await;
}

#[tokio::test]
async fn cancellation_cannot_overtake_delayed_batch_on_full_sender() {
    assert_cancellation_ordering(true).await;
}

async fn assert_cancellation_ordering(delay_enqueue: bool) {
    let repos = Repos::from_pool(fresh_pool().await);
    let dep = DeploymentId::new();
    let voice = VoiceAssetId::new();
    let run_id = RunId::new();
    let now = Utc::now().timestamp();
    let deployment: DeploymentRow = serde_json::from_value(json!({
        "deployment_id": dep.as_str(), "host_extension_instance_ref": "host:test",
        "display_name": "Cancellation contract", "default_output_format": "wav",
        "default_speed_factor": 1.0, "default_generation_overrides_json": "{}",
        "created_at": now, "updated_at": now
    }))
    .unwrap();
    repos.deployments.insert(&deployment).await.unwrap();
    let voice_row: VoiceAssetRow = serde_json::from_value(json!({
        "voice_asset_id": voice.as_str(), "deployment_id": dep.as_str(),
        "display_name": "Reference", "kind": "speaker", "audio_artifact_ref": "/tmp/reference.wav",
        "content_sha256": "a".repeat(64), "source_type": "upload", "is_active": true,
        "created_at": now, "updated_at": now
    }))
    .unwrap();
    repos.voice_assets.insert(&voice_row).await.unwrap();
    let run: RunRow = serde_json::from_value(json!({
        "run_id": run_id.as_str(), "deployment_id": dep.as_str(), "kind": "batch",
        "status": "queued", "script_snapshot": "A complete passage.", "parser_mode": "raw_text",
        "generation_settings_json": "{}", "output_format": "wav", "speed_factor": 1.0,
        "speed_mode": "preserve_pitch", "cache_policy": "force_regenerate",
        "seed_strategy": "fixed", "base_seed": 42, "extension_version": "test", "queued_at": now,
        "prebuilt_segments_json": json!([{"text": "A complete passage.", "voice_asset_id": voice.as_str()}]).to_string()
    })).unwrap();
    repos.runs.insert(&run).await.unwrap();
    let next_run_id = RunId::new();
    let next_run = RunRow {
        run_id: next_run_id.clone(),
        ..run.clone()
    };
    repos.runs.insert(&next_run).await.unwrap();

    let (calls, mut received) = mpsc::unbounded_channel();
    let (writer, mut wire) = mpsc::channel(1);
    writer
        .send(("full_sender".into(), json!({})))
        .await
        .unwrap();
    let lease = Arc::new(CancellableLease {
        id: RuntimeLeaseId::new(),
        calls,
        cancel_acked: std::sync::atomic::AtomicBool::new(false),
        first_finished: std::sync::atomic::AtomicBool::new(false),
        batch_count: std::sync::atomic::AtomicUsize::new(0),
        finish_first: tokio::sync::Notify::new(),
        notifications: std::sync::Mutex::new(None),
        writer: delay_enqueue.then_some(writer),
        cancel_on_first_poll: std::sync::Mutex::new(None),
        batch_waker: std::sync::Mutex::new(None),
    });
    let provider = Arc::new(LeaseProvider::new(Arc::new(StaticLeaseFactory(
        lease.clone(),
    ))));
    let queue = Arc::new(RuntimeQueue::new());
    let first = queue
        .enqueue(run_id.clone(), dep.as_str(), RunClass::Batch)
        .await;
    queue
        .enqueue(next_run_id.clone(), dep.as_str(), RunClass::Batch)
        .await;
    if delay_enqueue {
        *lease.cancel_on_first_poll.lock().unwrap() = Some(first.cancel);
    }
    let output = tempfile::tempdir().unwrap();
    let dispatcher = spawn_dispatcher(
        queue.clone(),
        repos.clone(),
        provider,
        Arc::new(RunChannelRegistry::new()),
        None,
        "test",
        output.path().to_path_buf(),
    );
    tokio::time::timeout(Duration::from_secs(5), async {
        if delay_enqueue {
            loop {
                let (event, _) = received.recv().await.unwrap();
                if event == "batch_enqueue_delayed" {
                    break;
                }
            }
            assert_eq!(wire.recv().await.unwrap().0, "full_sender");
            assert_eq!(wire.recv().await.unwrap().0, "synthesize.batch");
            assert_eq!(wire.recv().await.unwrap().0, "cancel");
        }
        let batch = loop {
            let (method, params) = received.recv().await.unwrap();
            if method == "synthesize.batch" {
                break params;
            }
        };
        if !delay_enqueue {
            assert!(queue.cancel(&run_id).await);
        }
        let (method, params) = received.recv().await.unwrap();
        assert_eq!(method, "cancel");
        assert_eq!(params, json!({"request_id": batch["request_id"]}));
        assert!(batch["request_id"]
            .as_str()
            .is_some_and(|id| !id.is_empty()));
        let (event, _) = received.recv().await.unwrap();
        assert_eq!(event, "waiting_for_terminal");
        let snapshot = queue.snapshot().await;
        assert_eq!(snapshot.in_flight, vec![run_id.clone()]);
        assert_eq!(snapshot.pending, vec![next_run_id.clone()]);
        assert_eq!(
            repos.runs.get(&run_id).await.unwrap().unwrap().status,
            "running"
        );
        assert!(received.try_recv().is_err());
        lease.finish_first.notify_one();

        if delay_enqueue {
            assert_eq!(wire.recv().await.unwrap().0, "synthesize.batch");
        }
        let (refresh, _) = received.recv().await.unwrap();
        assert_eq!(refresh, "handshake");
        let (method, next_batch) = received.recv().await.unwrap();
        assert_eq!(method, "synthesize.batch");
        assert_eq!(next_batch["run_id"], next_run_id.as_str());
        loop {
            if repos.runs.get(&next_run_id).await.unwrap().unwrap().status == "completed" {
                break;
            }
            tokio::task::yield_now().await;
        }
        assert_eq!(
            repos.runs.get(&run_id).await.unwrap().unwrap().status,
            "cancelled"
        );
        let utterances = repos.utterances.list_by_run(&run_id).await.unwrap();
        assert_eq!(utterances.len(), 1);
        assert_eq!(utterances[0].status, "cancelled");
        assert!(utterances[0].audio_artifact_ref.is_none());
    })
    .await
    .expect("dispatcher must await cancellation completion before the next batch");
    dispatcher.abort();
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn dispatcher_emits_segment_events_and_runs_to_completion() {
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);

    let dep = DeploymentId::try_from("dep_test_dispatcher").unwrap();
    let now = Utc::now().timestamp();

    // Seed deployment.
    repos
        .deployments
        .insert(&DeploymentRow {
            deployment_id: dep.clone(),
            host_extension_instance_ref: "host:test".into(),
            display_name: "E2E Test Deployment".into(),
            backend_runtime_preference: None,
            default_output_format: "wav".into(),
            default_speed_factor: 1.0,
            default_generation_overrides_json: "{}".into(),
            most_recent_run_id: None,
            partial_run_id: None,
            reference_preprocess_enabled: true,
            oas_enabled: false,
            compile_gpt_enabled: false,
            model_family: "indextts-2".into(),
            oas_threshold_learned: None,
            oas_samples_seen: 0,
            default_voice_asset_id: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Seed voice asset — audio_artifact_ref is the path the voice resolver returns.
    let voice_id = VoiceAssetId::new();
    repos
        .voice_assets
        .insert(&VoiceAssetRow {
            voice_asset_id: voice_id.clone(),
            deployment_id: dep.clone(),
            display_name: "Narrator".into(),
            kind: "speaker".into(),
            audio_artifact_ref: "/tmp/fake_voice.wav".into(),
            content_sha256: "a".repeat(64),
            reference_text: None,
            sample_rate: Some(24000),
            duration_ms: Some(5000),
            source_type: "upload".into(),
            notes: None,
            is_active: true,
            preprocessed_artifact_ref: None,
            preprocessing_report_json: None,
            edit_chain_json: None,
            derived_artifact_ref: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Seed character mapping for "Narrator" → voice_id.
    repos
        .mappings
        .insert(&CharacterMappingRow {
            mapping_id: MappingId::new(),
            deployment_id: dep.clone(),
            character_name: "Narrator".into(),
            character_name_lower: "narrator".into(),
            speaker_voice_asset_id: voice_id.clone(),
            default_emotion_mode: "none".into(),
            default_emotion_voice_asset_id: None,
            default_vector_preset_id: None,
            default_qwen_template: None,
            default_speed_factor: None,
            default_generation_overrides_json: "{}".into(),
            is_active: true,
            notes: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Seed run row. The script is an untagged line so the parser assigns
    // character "Narrator" — matches the mapping above.
    let run_id = RunId::new();
    repos
        .runs
        .insert(&RunRow {
            run_id: run_id.clone(),
            deployment_id: dep.clone(),
            kind: "batch".into(),
            status: "queued".into(),
            script_snapshot: "Narrator: Hello world.".into(),
            parser_mode: "dialogue".into(),
            generation_settings_json: "{}".into(),
            global_emotion_snapshot_json: None,
            output_format: "wav".into(),
            speed_factor: 1.0,
            speed_mode: "preserve_pitch".into(),
            cache_policy: "force_regenerate".into(),
            seed_strategy: "fixed".into(),
            base_seed: 42,
            original_run_id: None,
            runtime_install_id: None,
            runtime_version: None,
            model_version: None,
            extension_version: "0.0.0-test".into(),
            queued_at: now,
            started_at: None,
            finished_at: None,
            error_category: None,
            error_detail: None,
            export_zip_stale_at: None,
            prebuilt_segments_json: None,
        })
        .await
        .unwrap();

    // Build ChannelLease. The RPC handler for `synthesize.batch` reads the
    // first segment_id from the params, then spawns a task that pushes
    let (lease, notif_tx) = ChannelLease::new(move |method, _params| {
        if method == "handshake" {
            return Ok(json!({}));
        }
        if method != "synthesize.batch" {
            return Err(LeaseError::Rpc {
                code: -32601,
                message: format!("method not found: {method}"),
            });
        }
        // Return immediately. Notifications are pushed by a separate task
        // polling the DB for the utterance row — no segment_id needed here.
        Ok(json!({"request_id": "x", "status": "ok", "segments": []}))
    });

    // Spawn the notification-pusher task.  We do this *before* handing the
    // lease to the provider so the channel is open, but the notifications
    let notif_tx_clone = notif_tx.clone();
    let run_id_notif = run_id.as_str().to_string();
    // We need the segment_id, but we don't know it until dispatch happens.
    // Instead, we watch the DB: once an utterance row appears for the run,
    let repos_for_notifier = repos.clone();
    let run_id_for_notifier = run_id.clone();
    tokio::spawn(async move {
        // Poll until the utterance row has been inserted by dispatch_inner.
        let segment_id = loop {
            tokio::time::sleep(Duration::from_millis(10)).await;
            let rows = repos_for_notifier
                .utterances
                .list_by_run(&run_id_for_notifier)
                .await
                .unwrap_or_default();
            if let Some(row) = rows.first() {
                break row.utterance_id.as_str().to_string();
            }
        };

        tokio::time::sleep(Duration::from_millis(20)).await;
        let _ = notif_tx_clone.send(NotificationEnvelope {
            method: "segment_started".into(),
            params: json!({
                "segmentId": segment_id,
                "runId": run_id_notif,
            }),
        });

        tokio::time::sleep(Duration::from_millis(20)).await;
        let _ = notif_tx_clone.send(NotificationEnvelope {
            method: "segment_completed".into(),
            params: json!({
                "segmentId": segment_id,
                "runId": run_id_notif,
                "durationMs": 1234,
                "outputPathAbs": "/tmp/out.wav",
            }),
        });
    });

    // Wire the dispatcher.
    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(RunChannelRegistry::new());
    let provider = Arc::new(LeaseProvider::new(Arc::new(StaticLeaseFactory(
        lease as SharedLease,
    ))));

    let _handle = spawn_dispatcher(
        queue.clone(),
        repos.clone(),
        provider,
        registry.clone(),
        None,
        "0.0.0-test",
        std::env::temp_dir().join(emotion_tts_extension::FALLBACK_RUNS_DIR),
    );

    // Enqueue the run.
    queue
        .enqueue(run_id.clone(), dep.as_str(), RunClass::Batch)
        .await;

    // Poll until the dispatcher registers the per-run channel (small race
    // window between enqueue and the dispatcher calling registry.register).
    let mut rx = None;
    for _ in 0..100 {
        if let Some(r) = registry.subscribe(run_id.as_str()).await {
            rx = Some(r);
            break;
        }
        tokio::time::sleep(Duration::from_millis(20)).await;
    }
    let mut rx = rx.expect("dispatcher should register run channel within 2s");

    // Drain events until RunTerminal arrives (or 10s timeout).
    let collected = tokio::time::timeout(Duration::from_secs(10), async {
        let mut events = Vec::new();
        loop {
            match rx.recv().await {
                Ok(ev) => {
                    let terminal = matches!(ev, RunEvent::RunTerminal { .. });
                    events.push(ev);
                    if terminal {
                        break;
                    }
                }
                Err(_) => break,
            }
        }
        events
    })
    .await
    .expect("dispatcher should reach RunTerminal within 10s");

    // Assert: SegmentStarted observed.
    assert!(
        collected
            .iter()
            .any(|e| matches!(e, RunEvent::SegmentStarted { .. })),
        "expected SegmentStarted event; got: {collected:?}"
    );

    // Assert: SegmentCompleted observed.
    assert!(
        collected
            .iter()
            .any(|e| matches!(e, RunEvent::SegmentCompleted { .. })),
        "expected SegmentCompleted event; got: {collected:?}"
    );

    // Assert: RunTerminal status is "completed".
    let terminal_status = collected
        .iter()
        .find_map(|e| match e {
            RunEvent::RunTerminal { status, .. } => Some(status.as_str()),
            _ => None,
        })
        .expect("RunTerminal must be present in collected events");
    assert_eq!(
        terminal_status, "completed",
        "expected terminal status 'completed', got {terminal_status:?}"
    );

    // Assert: DB run row reflects "completed".
    let final_row = repos
        .runs
        .get(&run_id)
        .await
        .unwrap()
        .expect("run row must exist");
    assert_eq!(
        final_row.status, "completed",
        "DB run row status should be 'completed', got {:?}",
        final_row.status
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn dispatcher_writes_export_history_on_completed_run() {
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);

    let dep = DeploymentId::try_from("dep_test_export").unwrap();
    let now = Utc::now().timestamp();

    repos
        .deployments
        .insert(&DeploymentRow {
            deployment_id: dep.clone(),
            host_extension_instance_ref: "host:test".into(),
            display_name: "Export Test Deployment".into(),
            backend_runtime_preference: None,
            default_output_format: "wav".into(),
            default_speed_factor: 1.0,
            default_generation_overrides_json: "{}".into(),
            most_recent_run_id: None,
            partial_run_id: None,
            reference_preprocess_enabled: true,
            oas_enabled: false,
            compile_gpt_enabled: false,
            model_family: "indextts-2".into(),
            oas_threshold_learned: None,
            oas_samples_seen: 0,
            default_voice_asset_id: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    let voice_id = VoiceAssetId::new();
    repos
        .voice_assets
        .insert(&VoiceAssetRow {
            voice_asset_id: voice_id.clone(),
            deployment_id: dep.clone(),
            display_name: "Narrator".into(),
            kind: "speaker".into(),
            audio_artifact_ref: "/tmp/fake_voice_export.wav".into(),
            content_sha256: "b".repeat(64),
            reference_text: None,
            sample_rate: Some(24000),
            duration_ms: Some(5000),
            source_type: "upload".into(),
            notes: None,
            is_active: true,
            preprocessed_artifact_ref: None,
            preprocessing_report_json: None,
            edit_chain_json: None,
            derived_artifact_ref: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    repos
        .mappings
        .insert(&CharacterMappingRow {
            mapping_id: MappingId::new(),
            deployment_id: dep.clone(),
            character_name: "Narrator".into(),
            character_name_lower: "narrator".into(),
            speaker_voice_asset_id: voice_id.clone(),
            default_emotion_mode: "none".into(),
            default_emotion_voice_asset_id: None,
            default_vector_preset_id: None,
            default_qwen_template: None,
            default_speed_factor: None,
            default_generation_overrides_json: "{}".into(),
            is_active: true,
            notes: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    let run_id = RunId::new();
    repos
        .runs
        .insert(&RunRow {
            run_id: run_id.clone(),
            deployment_id: dep.clone(),
            kind: "batch".into(),
            status: "queued".into(),
            script_snapshot: "Narrator: Hello world.".into(),
            parser_mode: "dialogue".into(),
            generation_settings_json: "{}".into(),
            global_emotion_snapshot_json: None,
            output_format: "wav".into(),
            speed_factor: 1.0,
            speed_mode: "preserve_pitch".into(),
            cache_policy: "force_regenerate".into(),
            seed_strategy: "fixed".into(),
            base_seed: 42,
            original_run_id: None,
            runtime_install_id: None,
            runtime_version: None,
            model_version: None,
            extension_version: "0.0.0-test".into(),
            queued_at: now,
            started_at: None,
            finished_at: None,
            error_category: None,
            error_detail: None,
            export_zip_stale_at: None,
            prebuilt_segments_json: None,
        })
        .await
        .unwrap();

    // Write a real WAV stub to a temp file so build_zip_bytes can read it.
    let wav_dir = std::env::temp_dir().join("nexus-emotion-tts-test-export");
    std::fs::create_dir_all(&wav_dir).unwrap();
    let wav_path = wav_dir.join("seg_000.wav");
    std::fs::write(&wav_path, b"RIFF\0\0\0\0WAVEfmt ").unwrap();
    let wav_path_str = wav_path.to_string_lossy().into_owned();

    let wav_path_for_notifier = wav_path_str.clone();
    let (lease, notif_tx) = ChannelLease::new(move |method, _params| {
        if method == "handshake" {
            return Ok(json!({}));
        }
        if method != "synthesize.batch" {
            return Err(LeaseError::Rpc {
                code: -32601,
                message: format!("method not found: {method}"),
            });
        }
        Ok(json!({"request_id": "x", "status": "ok", "segments": []}))
    });

    let notif_tx_clone = notif_tx.clone();
    let run_id_notif = run_id.as_str().to_string();
    let repos_for_notifier = repos.clone();
    let run_id_for_notifier = run_id.clone();
    tokio::spawn(async move {
        let segment_id = loop {
            tokio::time::sleep(Duration::from_millis(10)).await;
            let rows = repos_for_notifier
                .utterances
                .list_by_run(&run_id_for_notifier)
                .await
                .unwrap_or_default();
            if let Some(row) = rows.first() {
                break row.utterance_id.as_str().to_string();
            }
        };

        tokio::time::sleep(Duration::from_millis(20)).await;
        let _ = notif_tx_clone.send(NotificationEnvelope {
            method: "segment_started".into(),
            params: json!({
                "segmentId": segment_id,
                "runId": run_id_notif,
            }),
        });

        tokio::time::sleep(Duration::from_millis(20)).await;
        let _ = notif_tx_clone.send(NotificationEnvelope {
            method: "segment_completed".into(),
            params: json!({
                "segmentId": segment_id,
                "runId": run_id_notif,
                "durationMs": 1234,
                "outputPathAbs": wav_path_for_notifier,
            }),
        });
    });

    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(RunChannelRegistry::new());
    let provider = Arc::new(LeaseProvider::new(Arc::new(StaticLeaseFactory(
        lease as SharedLease,
    ))));

    let artifact_store: Arc<dyn emotion_tts_extension::host_contract::HostArtifactStore> =
        Arc::new(FakeArtifactStore::new());

    let _handle = spawn_dispatcher(
        queue.clone(),
        repos.clone(),
        provider,
        registry.clone(),
        Some(artifact_store),
        "0.0.0-test",
        std::env::temp_dir().join(emotion_tts_extension::FALLBACK_RUNS_DIR),
    );

    queue
        .enqueue(run_id.clone(), dep.as_str(), RunClass::Batch)
        .await;

    let mut rx = None;
    for _ in 0..100 {
        if let Some(r) = registry.subscribe(run_id.as_str()).await {
            rx = Some(r);
            break;
        }
        tokio::time::sleep(Duration::from_millis(20)).await;
    }
    let mut rx = rx.expect("dispatcher should register run channel within 2s");

    tokio::time::timeout(Duration::from_secs(10), async {
        loop {
            match rx.recv().await {
                Ok(ev) => {
                    if matches!(ev, RunEvent::RunTerminal { .. }) {
                        break;
                    }
                }
                Err(_) => break,
            }
        }
    })
    .await
    .expect("dispatcher should reach RunTerminal within 10s");

    // Give the export write a moment to complete — it runs after the terminal
    // event is emitted but in the same task as dispatch_inner.
    tokio::time::sleep(Duration::from_millis(50)).await;

    // Assert: an ExportHistoryRow was inserted for this run.
    let export_row = repos
        .exports
        .get_latest_for_run(&run_id)
        .await
        .expect("repo query must not fail")
        .expect("ExportHistoryRow must exist for a completed run with artifact store wired");

    assert_eq!(
        export_row.run_id.as_ref().map(|id| id.as_str()),
        Some(run_id.as_str()),
        "export row must reference the correct run"
    );

    // Smoke-check: the DB run row also reflects "completed".
    let final_row = repos
        .runs
        .get(&run_id)
        .await
        .unwrap()
        .expect("run row must exist");
    assert_eq!(
        final_row.status, "completed",
        "DB run row status should be 'completed', got {:?}",
        final_row.status
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn dispatcher_serves_cache_hits_without_calling_worker() {
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);

    let dep = DeploymentId::try_from("dep_test_cache_hit").unwrap();
    let now = Utc::now().timestamp();

    repos
        .deployments
        .insert(&DeploymentRow {
            deployment_id: dep.clone(),
            host_extension_instance_ref: "host:test".into(),
            display_name: "Cache Hit Test Deployment".into(),
            backend_runtime_preference: None,
            default_output_format: "wav".into(),
            default_speed_factor: 1.0,
            default_generation_overrides_json: "{}".into(),
            most_recent_run_id: None,
            partial_run_id: None,
            reference_preprocess_enabled: true,
            oas_enabled: false,
            compile_gpt_enabled: false,
            model_family: "indextts-2".into(),
            oas_threshold_learned: None,
            oas_samples_seen: 0,
            default_voice_asset_id: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Use "c".repeat(64) — valid 64-char lowercase hex, distinct from the
    // other two tests so their pools don't interfere.
    let voice_sha256 = "c".repeat(64);
    let voice_id = VoiceAssetId::new();
    repos
        .voice_assets
        .insert(&VoiceAssetRow {
            voice_asset_id: voice_id.clone(),
            deployment_id: dep.clone(),
            display_name: "Narrator".into(),
            kind: "speaker".into(),
            audio_artifact_ref: "/tmp/fake_voice_cache_hit.wav".into(),
            content_sha256: voice_sha256.clone(),
            reference_text: None,
            sample_rate: Some(24000),
            duration_ms: Some(5000),
            source_type: "upload".into(),
            notes: None,
            is_active: true,
            preprocessed_artifact_ref: None,
            preprocessing_report_json: None,
            edit_chain_json: None,
            derived_artifact_ref: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    repos
        .mappings
        .insert(&CharacterMappingRow {
            mapping_id: MappingId::new(),
            deployment_id: dep.clone(),
            character_name: "Narrator".into(),
            character_name_lower: "narrator".into(),
            speaker_voice_asset_id: voice_id.clone(),
            default_emotion_mode: "none".into(),
            default_emotion_voice_asset_id: None,
            default_vector_preset_id: None,
            default_qwen_template: None,
            default_speed_factor: None,
            default_generation_overrides_json: "{}".into(),
            is_active: true,
            notes: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Seed run with cache_policy="use_cache". Without this the dispatcher
    // skips the cache lookup entirely and the test would falsely pass for
    let run_id = RunId::new();
    repos
        .runs
        .insert(&RunRow {
            run_id: run_id.clone(),
            deployment_id: dep.clone(),
            kind: "batch".into(),
            status: "queued".into(),
            script_snapshot: "Narrator: Hello world.".into(),
            parser_mode: "dialogue".into(),
            generation_settings_json: "{}".into(),
            global_emotion_snapshot_json: None,
            output_format: "wav".into(),
            speed_factor: 1.0,
            speed_mode: "preserve_pitch".into(),
            cache_policy: "use_cache".into(),
            seed_strategy: "fixed".into(),
            base_seed: 42,
            original_run_id: None,
            runtime_install_id: None,
            runtime_version: None,
            model_version: None,
            extension_version: "0.0.0-test".into(),
            queued_at: now,
            started_at: None,
            finished_at: None,
            error_category: None,
            error_detail: None,
            export_zip_stale_at: None,
            prebuilt_segments_json: None,
        })
        .await
        .unwrap();

    let cache_input = CacheKeyInput {
        extension_version: "0.0.0-test".into(),
        runtime_version: emotion_tts_extension::backend_client::FALLBACK_RUNTIME_VERSION.into(),
        model_version: "indextts-2".into(),
        model_family: "indextts-2".into(),
        text: "Narrator: Hello world.".into(),
        speaker_ref_sha256: voice_sha256,
        emotion: EmotionPayload::None,
        generation_params: BTreeMap::from([
            ("num_beams".into(), "10".into()),
            ("speech_render_policy".into(), "legacy-v1".into()),
            (
                "text_normalization_revision".into(),
                "prose-dashes-v1".into(),
            ),
        ]),
        seed: 42,
        speed_factor: 1.0,
        speed_mode: "preserve_pitch".into(),
        output_format: "wav".into(),
        voice_asset_chain_digest: emotion_tts_extension::domain::ChainDigest::EMPTY.clone(),
    };
    let hash = build_cache_key(&cache_input).expect("cache key must build for valid inputs");

    repos
        .cache
        .insert(&SynthesisCacheRow {
            content_hash: hash.clone(),
            audio_artifact_ref: "/tmp/cached_seg.wav".into(),
            extension_version: "0.0.0-test".into(),
            runtime_version: emotion_tts_extension::backend_client::FALLBACK_RUNTIME_VERSION.into(),
            model_version: "indextts-2".into(),
            size_bytes: 100,
            hit_count: 0,
            created_at: now,
            last_hit_at: now,
        })
        .await
        .unwrap();

    // Build a lease whose synthesize.batch handler counts every call.
    // The count must remain zero — cache hits skip the RPC entirely.
    let call_count = Arc::new(std::sync::atomic::AtomicUsize::new(0));
    let counter = call_count.clone();
    let (lease, _notif_tx) = ChannelLease::new(move |method, _params| {
        if method == "synthesize.batch" {
            counter.fetch_add(1, std::sync::atomic::Ordering::SeqCst);
        }
        Ok(json!({"request_id": "x", "status": "ok", "segments": []}))
    });

    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(RunChannelRegistry::new());
    let provider = Arc::new(LeaseProvider::new(Arc::new(StaticLeaseFactory(
        lease as SharedLease,
    ))));

    let _handle = spawn_dispatcher(
        queue.clone(),
        repos.clone(),
        provider,
        registry.clone(),
        None,
        "0.0.0-test",
        std::env::temp_dir().join(emotion_tts_extension::FALLBACK_RUNS_DIR),
    );

    queue
        .enqueue(run_id.clone(), dep.as_str(), RunClass::Batch)
        .await;

    let mut rx = None;
    for _ in 0..100 {
        if let Some(r) = registry.subscribe(run_id.as_str()).await {
            rx = Some(r);
            break;
        }
        tokio::time::sleep(Duration::from_millis(20)).await;
    }
    let mut rx = rx.expect("dispatcher should register run channel within 2s");

    tokio::time::timeout(Duration::from_secs(10), async {
        loop {
            match rx.recv().await {
                Ok(ev) => {
                    if matches!(ev, RunEvent::RunTerminal { .. }) {
                        break;
                    }
                }
                Err(_) => break,
            }
        }
    })
    .await
    .expect("dispatcher should reach RunTerminal within 10s");

    assert_eq!(
        call_count.load(std::sync::atomic::Ordering::SeqCst),
        0,
        "synthesize.batch must not be called when every segment is a cache hit"
    );

    let final_row = repos
        .runs
        .get(&run_id)
        .await
        .unwrap()
        .expect("run row must exist");
    assert_eq!(
        final_row.status, "completed",
        "run must reach 'completed' on all-cache-hit path, got {:?}",
        final_row.status
    );

    // Utterance row must reflect cache_hit=true and the cached audio_artifact_ref.
    let utts = repos
        .utterances
        .list_by_run(&run_id)
        .await
        .expect("utterance query must not fail");
    assert_eq!(utts.len(), 1, "expected exactly one utterance row");
    let utt = &utts[0];
    assert!(utt.cache_hit, "utterance must have cache_hit=true");
    assert_eq!(
        utt.audio_artifact_ref.as_deref(),
        Some("/tmp/cached_seg.wav"),
        "utterance must reference the pre-seeded cached audio file"
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn resume_run_reuses_cache_from_original() {
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);

    let dep = DeploymentId::try_from("dep_test_resume_cache").unwrap();
    let now = Utc::now().timestamp();

    repos
        .deployments
        .insert(&DeploymentRow {
            deployment_id: dep.clone(),
            host_extension_instance_ref: "host:test".into(),
            display_name: "Resume Cache Test Deployment".into(),
            backend_runtime_preference: None,
            default_output_format: "wav".into(),
            default_speed_factor: 1.0,
            default_generation_overrides_json: "{}".into(),
            most_recent_run_id: None,
            partial_run_id: None,
            reference_preprocess_enabled: true,
            oas_enabled: false,
            compile_gpt_enabled: false,
            model_family: "indextts-2".into(),
            oas_threshold_learned: None,
            oas_samples_seen: 0,
            default_voice_asset_id: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Use "d".repeat(64) — distinct from the other three tests.
    let voice_sha256 = "d".repeat(64);
    let voice_id = VoiceAssetId::new();
    repos
        .voice_assets
        .insert(&VoiceAssetRow {
            voice_asset_id: voice_id.clone(),
            deployment_id: dep.clone(),
            display_name: "Narrator".into(),
            kind: "speaker".into(),
            audio_artifact_ref: "/tmp/fake_voice_resume.wav".into(),
            content_sha256: voice_sha256.clone(),
            reference_text: None,
            sample_rate: Some(24000),
            duration_ms: Some(5000),
            source_type: "upload".into(),
            notes: None,
            is_active: true,
            preprocessed_artifact_ref: None,
            preprocessing_report_json: None,
            edit_chain_json: None,
            derived_artifact_ref: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    repos
        .mappings
        .insert(&CharacterMappingRow {
            mapping_id: MappingId::new(),
            deployment_id: dep.clone(),
            character_name: "Narrator".into(),
            character_name_lower: "narrator".into(),
            speaker_voice_asset_id: voice_id.clone(),
            default_emotion_mode: "none".into(),
            default_emotion_voice_asset_id: None,
            default_vector_preset_id: None,
            default_qwen_template: None,
            default_speed_factor: None,
            default_generation_overrides_json: "{}".into(),
            is_active: true,
            notes: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Insert an original run that ended in `partial`.
    let original_run_id = RunId::new();
    repos
        .runs
        .insert(&RunRow {
            run_id: original_run_id.clone(),
            deployment_id: dep.clone(),
            kind: "batch".into(),
            status: "partial".into(),
            script_snapshot: "Narrator: Hello world.".into(),
            parser_mode: "dialogue".into(),
            generation_settings_json: "{}".into(),
            global_emotion_snapshot_json: None,
            output_format: "wav".into(),
            speed_factor: 1.0,
            speed_mode: "preserve_pitch".into(),
            cache_policy: "use_cache".into(),
            seed_strategy: "fixed".into(),
            base_seed: 42,
            original_run_id: None,
            runtime_install_id: None,
            runtime_version: None,
            model_version: None,
            extension_version: "0.0.0-test".into(),
            queued_at: now,
            started_at: Some(now),
            finished_at: Some(now),
            error_category: None,
            error_detail: None,
            export_zip_stale_at: None,
            prebuilt_segments_json: None,
        })
        .await
        .unwrap();

    // Pre-seed the cache row with the same hash prepare() will compute for the
    // single segment in "Narrator: Hello world." with the voice above.
    let cache_input = CacheKeyInput {
        extension_version: "0.0.0-test".into(),
        runtime_version: emotion_tts_extension::backend_client::FALLBACK_RUNTIME_VERSION.into(),
        model_version: "indextts-2".into(),
        model_family: "indextts-2".into(),
        text: "Narrator: Hello world.".into(),
        speaker_ref_sha256: voice_sha256,
        emotion: EmotionPayload::None,
        generation_params: BTreeMap::from([
            ("num_beams".into(), "10".into()),
            ("speech_render_policy".into(), "legacy-v1".into()),
            (
                "text_normalization_revision".into(),
                "prose-dashes-v1".into(),
            ),
        ]),
        seed: 42,
        speed_factor: 1.0,
        speed_mode: "preserve_pitch".into(),
        output_format: "wav".into(),
        voice_asset_chain_digest: emotion_tts_extension::domain::ChainDigest::EMPTY.clone(),
    };
    let hash = build_cache_key(&cache_input).expect("cache key must build for valid inputs");

    repos
        .cache
        .insert(&SynthesisCacheRow {
            content_hash: hash.clone(),
            audio_artifact_ref: "/tmp/resume_cached_seg.wav".into(),
            extension_version: "0.0.0-test".into(),
            runtime_version: emotion_tts_extension::backend_client::FALLBACK_RUNTIME_VERSION.into(),
            model_version: "indextts-2".into(),
            size_bytes: 100,
            hit_count: 0,
            created_at: now,
            last_hit_at: now,
        })
        .await
        .unwrap();

    // Insert the resume run: same script, points at the original via original_run_id.
    let resume_run_id = RunId::new();
    repos
        .runs
        .insert(&RunRow {
            run_id: resume_run_id.clone(),
            deployment_id: dep.clone(),
            kind: "batch".into(),
            status: "queued".into(),
            script_snapshot: "Narrator: Hello world.".into(),
            parser_mode: "dialogue".into(),
            generation_settings_json: "{}".into(),
            global_emotion_snapshot_json: None,
            output_format: "wav".into(),
            speed_factor: 1.0,
            speed_mode: "preserve_pitch".into(),
            cache_policy: "use_cache".into(),
            seed_strategy: "fixed".into(),
            base_seed: 42,
            original_run_id: Some(original_run_id.clone()),
            runtime_install_id: None,
            runtime_version: None,
            model_version: None,
            extension_version: "0.0.0-test".into(),
            queued_at: now,
            started_at: None,
            finished_at: None,
            error_category: None,
            error_detail: None,
            export_zip_stale_at: None,
            prebuilt_segments_json: None,
        })
        .await
        .unwrap();

    // Build a lease whose synthesize.batch handler counts every call.
    // The count must remain zero — cache hits skip the RPC entirely.
    let call_count = Arc::new(std::sync::atomic::AtomicUsize::new(0));
    let counter = call_count.clone();
    let (lease, _notif_tx) = ChannelLease::new(move |method, _params| {
        if method == "synthesize.batch" {
            counter.fetch_add(1, std::sync::atomic::Ordering::SeqCst);
        }
        Ok(json!({"request_id": "x", "status": "ok", "segments": []}))
    });

    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(RunChannelRegistry::new());
    let provider = Arc::new(LeaseProvider::new(Arc::new(StaticLeaseFactory(
        lease as SharedLease,
    ))));

    let _handle = spawn_dispatcher(
        queue.clone(),
        repos.clone(),
        provider,
        registry.clone(),
        None,
        "0.0.0-test",
        std::env::temp_dir().join(emotion_tts_extension::FALLBACK_RUNS_DIR),
    );

    queue
        .enqueue(resume_run_id.clone(), dep.as_str(), RunClass::Resume)
        .await;

    let mut rx = None;
    for _ in 0..100 {
        if let Some(r) = registry.subscribe(resume_run_id.as_str()).await {
            rx = Some(r);
            break;
        }
        tokio::time::sleep(Duration::from_millis(20)).await;
    }
    let mut rx = rx.expect("dispatcher should register run channel within 2s");

    tokio::time::timeout(Duration::from_secs(10), async {
        loop {
            match rx.recv().await {
                Ok(ev) => {
                    if matches!(ev, RunEvent::RunTerminal { .. }) {
                        break;
                    }
                }
                Err(_) => break,
            }
        }
    })
    .await
    .expect("dispatcher should reach RunTerminal within 10s");

    assert_eq!(
        call_count.load(std::sync::atomic::Ordering::SeqCst),
        0,
        "synthesize.batch must not be called when every segment is a cache hit on resume"
    );

    let final_row = repos
        .runs
        .get(&resume_run_id)
        .await
        .unwrap()
        .expect("resume run row must exist");
    assert_eq!(
        final_row.status, "completed",
        "resume run must reach 'completed' on all-cache-hit path, got {:?}",
        final_row.status
    );

    // All utterance rows for the resume run must have cache_hit=true and
    // source_run_id pointing at the original run (C2 fix).
    let utts = repos
        .utterances
        .list_by_run(&resume_run_id)
        .await
        .expect("utterance query must not fail");
    assert_eq!(
        utts.len(),
        1,
        "expected exactly one utterance row for resume run"
    );
    let utt = &utts[0];
    assert!(
        utt.cache_hit,
        "utterance must have cache_hit=true on resume"
    );
    assert_eq!(
        utt.source_run_id.as_ref().map(|id| id.as_str()),
        Some(original_run_id.as_str()),
        "utterance source_run_id must equal the original run id (C2 fix)"
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn raw_text_run_uses_deployment_default_voice() {
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);

    let dep = DeploymentId::try_from("dep_test_quick").unwrap();
    let now = Utc::now().timestamp();

    // Voice asset — the default voice the deployment will fall back to.
    // Use "f".repeat(64) — distinct sha256 from all other tests.
    let voice_sha256 = "f".repeat(64);
    let voice_id = VoiceAssetId::new();
    let voice_wav = std::env::temp_dir().join(format!("voice-quick-{}.wav", voice_id.as_str()));
    std::fs::write(&voice_wav, b"RIFF\0\0\0\0WAVEfmt ").unwrap();
    let voice_wav_str = voice_wav.to_string_lossy().into_owned();

    // Insert order matters under FK enforcement (migration 014):
    //   1. Deployment FIRST (voice_assets.deployment_id FK -> deployments).
    repos
        .deployments
        .insert(&DeploymentRow {
            deployment_id: dep.clone(),
            host_extension_instance_ref: "host:test".into(),
            display_name: "Quick Mode Test Deployment".into(),
            backend_runtime_preference: None,
            default_output_format: "wav".into(),
            default_speed_factor: 1.0,
            default_generation_overrides_json: "{}".into(),
            most_recent_run_id: None,
            partial_run_id: None,
            reference_preprocess_enabled: true,
            oas_enabled: false,
            compile_gpt_enabled: false,
            model_family: "indextts-2".into(),
            oas_threshold_learned: None,
            oas_samples_seen: 0,
            default_voice_asset_id: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    repos
        .voice_assets
        .insert(&VoiceAssetRow {
            voice_asset_id: voice_id.clone(),
            deployment_id: dep.clone(),
            display_name: "Default".into(),
            kind: "speaker".into(),
            audio_artifact_ref: voice_wav_str,
            content_sha256: voice_sha256,
            reference_text: None,
            sample_rate: Some(24000),
            duration_ms: Some(5000),
            source_type: "upload".into(),
            notes: None,
            is_active: true,
            preprocessed_artifact_ref: None,
            preprocessing_report_json: None,
            edit_chain_json: None,
            derived_artifact_ref: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    repos
        .deployments
        .set_default_voice(&dep, Some(&voice_id))
        .await
        .unwrap();

    // NO character mappings — this is the whole point of the test.

    // Run with parser_mode="raw_text" and a two-line script. The raw_text
    // parser attributes both lines to "Narrator"; without a mapping and
    let run_id = RunId::new();
    repos
        .runs
        .insert(&RunRow {
            run_id: run_id.clone(),
            deployment_id: dep.clone(),
            kind: "batch".into(),
            status: "queued".into(),
            script_snapshot: "Hello.\nWorld.".into(),
            parser_mode: "raw_text".into(),
            generation_settings_json: "{}".into(),
            global_emotion_snapshot_json: None,
            output_format: "wav".into(),
            speed_factor: 1.0,
            speed_mode: "preserve_pitch".into(),
            cache_policy: "force_regenerate".into(),
            seed_strategy: "fixed".into(),
            base_seed: 42,
            original_run_id: None,
            runtime_install_id: None,
            runtime_version: None,
            model_version: None,
            extension_version: "0.0.0-test".into(),
            queued_at: now,
            started_at: None,
            finished_at: None,
            error_category: None,
            error_detail: None,
            export_zip_stale_at: None,
            prebuilt_segments_json: None,
        })
        .await
        .unwrap();

    // The two-line script produces 2 utterances. We write a WAV stub for the
    // output of each segment so any downstream read succeeds.
    let wav_dir = std::env::temp_dir().join("nexus-emotion-tts-test-quick");
    std::fs::create_dir_all(&wav_dir).unwrap();

    let (lease, notif_tx) = ChannelLease::new(move |method, _params| {
        if method == "handshake" {
            return Ok(json!({}));
        }
        if method != "synthesize.batch" {
            return Err(LeaseError::Rpc {
                code: -32601,
                message: format!("method not found: {method}"),
            });
        }
        Ok(json!({"request_id": "x", "status": "ok", "segments": []}))
    });

    // Notification pusher: poll until both utterance rows exist, then push
    // segment_started + segment_completed for each one in sequence.
    let notif_tx_clone = notif_tx.clone();
    let run_id_notif = run_id.as_str().to_string();
    let repos_for_notifier = repos.clone();
    let run_id_for_notifier = run_id.clone();
    let wav_dir_for_notifier = wav_dir.clone();
    tokio::spawn(async move {
        // Poll until both utterance rows appear (prepare() inserts them before
        // starting the worker RPC).
        let segment_ids = loop {
            tokio::time::sleep(Duration::from_millis(10)).await;
            let rows = repos_for_notifier
                .utterances
                .list_by_run(&run_id_for_notifier)
                .await
                .unwrap_or_default();
            if rows.len() >= 2 {
                break rows
                    .into_iter()
                    .map(|r| r.utterance_id.as_str().to_string())
                    .collect::<Vec<_>>();
            }
        };

        for segment_id in segment_ids {
            // Write a stub WAV to the expected output path so downstream
            // reads succeed if anything tries to open the file.
            let stub_path = wav_dir_for_notifier.join(format!("{}.wav", &segment_id));
            let _ = std::fs::write(&stub_path, b"RIFF\0\0\0\0WAVEfmt ");
            let output_path = stub_path.to_string_lossy().into_owned();

            tokio::time::sleep(Duration::from_millis(20)).await;
            let _ = notif_tx_clone.send(NotificationEnvelope {
                method: "segment_started".into(),
                params: json!({
                    "segmentId": segment_id,
                    "runId": run_id_notif,
                }),
            });

            tokio::time::sleep(Duration::from_millis(20)).await;
            let _ = notif_tx_clone.send(NotificationEnvelope {
                method: "segment_completed".into(),
                params: json!({
                    "segmentId": segment_id,
                    "runId": run_id_notif,
                    "durationMs": 500,
                    "outputPathAbs": output_path,
                }),
            });
        }
    });

    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(RunChannelRegistry::new());
    let provider = Arc::new(LeaseProvider::new(Arc::new(StaticLeaseFactory(
        lease as SharedLease,
    ))));

    let _handle = spawn_dispatcher(
        queue.clone(),
        repos.clone(),
        provider,
        registry.clone(),
        None,
        "0.0.0-test",
        std::env::temp_dir().join(emotion_tts_extension::FALLBACK_RUNS_DIR),
    );

    queue
        .enqueue(run_id.clone(), dep.as_str(), RunClass::Batch)
        .await;

    // Poll until the dispatcher registers the per-run channel.
    let mut rx = None;
    for _ in 0..100 {
        if let Some(r) = registry.subscribe(run_id.as_str()).await {
            rx = Some(r);
            break;
        }
        tokio::time::sleep(Duration::from_millis(20)).await;
    }
    let mut rx = rx.expect("dispatcher should register run channel within 2s");

    // Drain events until RunTerminal arrives (or 15s timeout for 2 segments).
    tokio::time::timeout(Duration::from_secs(15), async {
        loop {
            match rx.recv().await {
                Ok(ev) => {
                    if matches!(ev, RunEvent::RunTerminal { .. }) {
                        break;
                    }
                }
                Err(_) => break,
            }
        }
    })
    .await
    .expect("dispatcher should reach RunTerminal within 15s");

    // Assert 1: utterance rows exist — prepare() ran and produced segments
    // without erroring on "no mapping for Narrator".
    let utts = repos
        .utterances
        .list_by_run(&run_id)
        .await
        .expect("utterance query must not fail");
    assert!(
        !utts.is_empty(),
        "prepare() should have produced utterance rows for raw_text script with default voice"
    );

    // Assert 2: run did not fail with an unmapped-character error. The
    // G3 fallback must have delivered the default voice for every utterance.
    let final_row = repos
        .runs
        .get(&run_id)
        .await
        .unwrap()
        .expect("run row must exist");
    assert_ne!(
        final_row.status, "failed",
        "run should not fail on unmapped characters when default voice is set; got status {:?}",
        final_row.status
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn test_line_skips_cache_and_export() {
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);

    let dep = DeploymentId::try_from("dep_test_line_gates").unwrap();
    let now = Utc::now().timestamp();

    repos
        .deployments
        .insert(&DeploymentRow {
            deployment_id: dep.clone(),
            host_extension_instance_ref: "host:test".into(),
            display_name: "Test-Line Gate Test Deployment".into(),
            backend_runtime_preference: None,
            default_output_format: "wav".into(),
            default_speed_factor: 1.0,
            default_generation_overrides_json: "{}".into(),
            most_recent_run_id: None,
            partial_run_id: None,
            reference_preprocess_enabled: true,
            oas_enabled: false,
            compile_gpt_enabled: false,
            model_family: "indextts-2".into(),
            oas_threshold_learned: None,
            oas_samples_seen: 0,
            default_voice_asset_id: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Use "e".repeat(64) — distinct sha256 from all other tests.
    let voice_sha256 = "e".repeat(64);
    let voice_id = VoiceAssetId::new();
    repos
        .voice_assets
        .insert(&VoiceAssetRow {
            voice_asset_id: voice_id.clone(),
            deployment_id: dep.clone(),
            display_name: "Narrator".into(),
            kind: "speaker".into(),
            audio_artifact_ref: "/tmp/fake_voice_test_line.wav".into(),
            content_sha256: voice_sha256,
            reference_text: None,
            sample_rate: Some(24000),
            duration_ms: Some(5000),
            source_type: "upload".into(),
            notes: None,
            is_active: true,
            preprocessed_artifact_ref: None,
            preprocessing_report_json: None,
            edit_chain_json: None,
            derived_artifact_ref: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    repos
        .mappings
        .insert(&CharacterMappingRow {
            mapping_id: MappingId::new(),
            deployment_id: dep.clone(),
            character_name: "Narrator".into(),
            character_name_lower: "narrator".into(),
            speaker_voice_asset_id: voice_id.clone(),
            default_emotion_mode: "none".into(),
            default_emotion_voice_asset_id: None,
            default_vector_preset_id: None,
            default_qwen_template: None,
            default_speed_factor: None,
            default_generation_overrides_json: "{}".into(),
            is_active: true,
            notes: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    let run_id = RunId::new();
    repos
        .runs
        .insert(&RunRow {
            run_id: run_id.clone(),
            deployment_id: dep.clone(),
            kind: "test_line".into(),
            status: "queued".into(),
            script_snapshot: "Narrator: Hello world.".into(),
            parser_mode: "dialogue".into(),
            generation_settings_json: "{}".into(),
            global_emotion_snapshot_json: None,
            output_format: "wav".into(),
            speed_factor: 1.0,
            speed_mode: "preserve_pitch".into(),
            cache_policy: "use_cache".into(),
            seed_strategy: "fixed".into(),
            base_seed: 42,
            original_run_id: None,
            runtime_install_id: None,
            runtime_version: None,
            model_version: None,
            extension_version: "0.0.0-test".into(),
            queued_at: now,
            started_at: None,
            finished_at: None,
            error_category: None,
            error_detail: None,
            export_zip_stale_at: None,
            prebuilt_segments_json: None,
        })
        .await
        .unwrap();

    let wav_dir = std::env::temp_dir().join("nexus-emotion-tts-test-test-line");
    std::fs::create_dir_all(&wav_dir).unwrap();
    let wav_path = wav_dir.join("seg_000_tl.wav");
    std::fs::write(&wav_path, b"RIFF\0\0\0\0WAVEfmt ").unwrap();
    let wav_path_str = wav_path.to_string_lossy().into_owned();

    let wav_path_for_notifier = wav_path_str.clone();
    let (lease, notif_tx) = ChannelLease::new(move |method, _params| {
        if method == "handshake" {
            return Ok(json!({}));
        }
        if method != "synthesize.batch" {
            return Err(LeaseError::Rpc {
                code: -32601,
                message: format!("method not found: {method}"),
            });
        }
        Ok(json!({"request_id": "x", "status": "ok", "segments": []}))
    });

    let notif_tx_clone = notif_tx.clone();
    let run_id_notif = run_id.as_str().to_string();
    let repos_for_notifier = repos.clone();
    let run_id_for_notifier = run_id.clone();
    tokio::spawn(async move {
        let segment_id = loop {
            tokio::time::sleep(Duration::from_millis(10)).await;
            let rows = repos_for_notifier
                .utterances
                .list_by_run(&run_id_for_notifier)
                .await
                .unwrap_or_default();
            if let Some(row) = rows.first() {
                break row.utterance_id.as_str().to_string();
            }
        };

        tokio::time::sleep(Duration::from_millis(20)).await;
        let _ = notif_tx_clone.send(NotificationEnvelope {
            method: "segment_started".into(),
            params: json!({
                "segmentId": segment_id,
                "runId": run_id_notif,
            }),
        });

        tokio::time::sleep(Duration::from_millis(20)).await;
        let _ = notif_tx_clone.send(NotificationEnvelope {
            method: "segment_completed".into(),
            params: json!({
                "segmentId": segment_id,
                "runId": run_id_notif,
                "durationMs": 1234,
                "outputPathAbs": wav_path_for_notifier,
            }),
        });
    });

    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(RunChannelRegistry::new());
    let provider = Arc::new(LeaseProvider::new(Arc::new(StaticLeaseFactory(
        lease as SharedLease,
    ))));

    // Wire a real FakeArtifactStore so the export-write code path would run
    // if the is_test_line gate were absent.
    let artifact_store: Arc<dyn emotion_tts_extension::host_contract::HostArtifactStore> =
        Arc::new(FakeArtifactStore::new());

    let _handle = spawn_dispatcher(
        queue.clone(),
        repos.clone(),
        provider,
        registry.clone(),
        Some(artifact_store),
        "0.0.0-test",
        std::env::temp_dir().join(emotion_tts_extension::FALLBACK_RUNS_DIR),
    );

    queue
        .enqueue_test_line(run_id.clone(), dep.as_str())
        .await
        .expect("test-line slot must be free");

    let mut rx = None;
    for _ in 0..100 {
        if let Some(r) = registry.subscribe(run_id.as_str()).await {
            rx = Some(r);
            break;
        }
        tokio::time::sleep(Duration::from_millis(20)).await;
    }
    let mut rx = rx.expect("dispatcher should register run channel within 2s");

    tokio::time::timeout(Duration::from_secs(10), async {
        loop {
            match rx.recv().await {
                Ok(ev) => {
                    if matches!(ev, RunEvent::RunTerminal { .. }) {
                        break;
                    }
                }
                Err(_) => break,
            }
        }
    })
    .await
    .expect("dispatcher should reach RunTerminal within 10s");

    // Give any async post-terminal writes a moment to settle — they should not
    // exist for test_line, but we want to catch any latent write, not race past it.
    tokio::time::sleep(Duration::from_millis(50)).await;

    // Assert: cache table is empty — test_line must NOT pollute the cache.
    assert_eq!(
        repos.cache.total_size_bytes().await.unwrap(),
        0,
        "test_line must NOT pollute the synthesis cache"
    );

    // Assert: no export history row — test_line must NOT produce an export ZIP.
    assert!(
        repos
            .exports
            .get_latest_for_run(&run_id)
            .await
            .unwrap()
            .is_none(),
        "test_line must NOT produce an export ZIP"
    );

    // Smoke: run row reached "completed".
    let final_row = repos
        .runs
        .get(&run_id)
        .await
        .unwrap()
        .expect("run row must exist");
    assert_eq!(
        final_row.status, "completed",
        "test_line run must still reach 'completed', got {:?}",
        final_row.status
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn mapping_vector_preset_default_applied_to_cache_key() {
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);

    let dep = DeploymentId::try_from("dep_test_vec_preset").unwrap();
    let now = Utc::now().timestamp();

    repos
        .deployments
        .insert(&DeploymentRow {
            deployment_id: dep.clone(),
            host_extension_instance_ref: "host:test".into(),
            display_name: "Vector Preset Mapping Default Test".into(),
            backend_runtime_preference: None,
            default_output_format: "wav".into(),
            default_speed_factor: 1.0,
            default_generation_overrides_json: "{}".into(),
            most_recent_run_id: None,
            partial_run_id: None,
            reference_preprocess_enabled: true,
            oas_enabled: false,
            compile_gpt_enabled: false,
            model_family: "indextts-2".into(),
            oas_threshold_learned: None,
            oas_samples_seen: 0,
            default_voice_asset_id: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Distinct sha256 from all other tests in this file.
    let voice_sha256 = "9".repeat(64);
    let voice_id = VoiceAssetId::new();
    repos
        .voice_assets
        .insert(&VoiceAssetRow {
            voice_asset_id: voice_id.clone(),
            deployment_id: dep.clone(),
            display_name: "Narrator".into(),
            kind: "speaker".into(),
            audio_artifact_ref: "/tmp/fake_voice_vec_preset.wav".into(),
            content_sha256: voice_sha256.clone(),
            reference_text: None,
            sample_rate: Some(24000),
            duration_ms: Some(5000),
            source_type: "upload".into(),
            notes: None,
            is_active: true,
            preprocessed_artifact_ref: None,
            preprocessing_report_json: None,
            edit_chain_json: None,
            derived_artifact_ref: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    let preset_id = PresetId::new();
    let vector: [f64; 8] = [0.7, 0.0, 0.0, 0.0, 0.0, 0.0, 0.2, 0.1];
    let vector_json = serde_json::to_string(&vector).unwrap();
    repos
        .presets
        .insert(&VectorPresetRow {
            preset_id: preset_id.clone(),
            deployment_id: dep.clone(),
            preset_name: "happy_calm".into(),
            vector_json,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Mapping with vector_preset default — the unit under test.
    repos
        .mappings
        .insert(&CharacterMappingRow {
            mapping_id: MappingId::new(),
            deployment_id: dep.clone(),
            character_name: "Narrator".into(),
            character_name_lower: "narrator".into(),
            speaker_voice_asset_id: voice_id.clone(),
            default_emotion_mode: "vector_preset".into(),
            default_emotion_voice_asset_id: None,
            default_vector_preset_id: Some(preset_id.clone()),
            default_qwen_template: None,
            default_speed_factor: None,
            default_generation_overrides_json: "{}".into(),
            is_active: true,
            notes: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Run with cache_policy="use_cache" so the cache lookup path runs.
    let run_id = RunId::new();
    repos
        .runs
        .insert(&RunRow {
            run_id: run_id.clone(),
            deployment_id: dep.clone(),
            kind: "batch".into(),
            status: "queued".into(),
            script_snapshot: "Narrator: Hello world.".into(),
            parser_mode: "dialogue".into(),
            generation_settings_json: "{}".into(),
            global_emotion_snapshot_json: None,
            output_format: "wav".into(),
            speed_factor: 1.0,
            speed_mode: "preserve_pitch".into(),
            cache_policy: "use_cache".into(),
            seed_strategy: "fixed".into(),
            base_seed: 42,
            original_run_id: None,
            runtime_install_id: None,
            runtime_version: None,
            model_version: None,
            extension_version: "0.0.0-test".into(),
            queued_at: now,
            started_at: None,
            finished_at: None,
            error_category: None,
            error_detail: None,
            export_zip_stale_at: None,
            prebuilt_segments_json: None,
        })
        .await
        .unwrap();

    let expected_cache_input = CacheKeyInput {
        extension_version: "0.0.0-test".into(),
        runtime_version: emotion_tts_extension::backend_client::FALLBACK_RUNTIME_VERSION.into(),
        model_version: "indextts-2".into(),
        model_family: "indextts-2".into(),
        text: "Narrator: Hello world.".into(),
        speaker_ref_sha256: voice_sha256.clone(),
        emotion: EmotionPayload::EmotionVector { vector, alpha: 1.0 },
        generation_params: BTreeMap::from([
            ("num_beams".into(), "10".into()),
            ("speech_render_policy".into(), "legacy-v1".into()),
            (
                "text_normalization_revision".into(),
                "prose-dashes-v1".into(),
            ),
        ]),
        seed: 42,
        speed_factor: 1.0,
        speed_mode: "preserve_pitch".into(),
        output_format: "wav".into(),
        voice_asset_chain_digest: emotion_tts_extension::domain::ChainDigest::EMPTY.clone(),
    };
    let expected_hash = build_cache_key(&expected_cache_input)
        .expect("expected cache key must build for valid inputs");

    // Sanity: the same hash with EmotionPayload::None must differ — this
    // is what would land if the regression returned (mapping ignored).
    let regression_input = CacheKeyInput {
        emotion: EmotionPayload::None,
        ..expected_cache_input.clone()
    };
    let regression_hash = build_cache_key(&regression_input)
        .expect("regression cache key must build for valid inputs");
    assert_ne!(
        expected_hash.as_str(),
        regression_hash.as_str(),
        "test setup invariant: mapping-applied hash MUST differ from no-emotion hash"
    );

    repos
        .cache
        .insert(&SynthesisCacheRow {
            content_hash: expected_hash.clone(),
            audio_artifact_ref: "/tmp/cached_vec_preset_seg.wav".into(),
            extension_version: "0.0.0-test".into(),
            runtime_version: emotion_tts_extension::backend_client::FALLBACK_RUNTIME_VERSION.into(),
            model_version: "indextts-2".into(),
            size_bytes: 100,
            hit_count: 0,
            created_at: now,
            last_hit_at: now,
        })
        .await
        .unwrap();

    let call_count = Arc::new(std::sync::atomic::AtomicUsize::new(0));
    let counter = call_count.clone();
    let (lease, _notif_tx) = ChannelLease::new(move |method, _params| {
        if method == "synthesize.batch" {
            counter.fetch_add(1, std::sync::atomic::Ordering::SeqCst);
        }
        Ok(json!({"request_id": "x", "status": "ok", "segments": []}))
    });

    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(RunChannelRegistry::new());
    let provider = Arc::new(LeaseProvider::new(Arc::new(StaticLeaseFactory(
        lease as SharedLease,
    ))));

    let _handle = spawn_dispatcher(
        queue.clone(),
        repos.clone(),
        provider,
        registry.clone(),
        None,
        "0.0.0-test",
        std::env::temp_dir().join(emotion_tts_extension::FALLBACK_RUNS_DIR),
    );

    queue
        .enqueue(run_id.clone(), dep.as_str(), RunClass::Batch)
        .await;

    let mut rx = None;
    for _ in 0..100 {
        if let Some(r) = registry.subscribe(run_id.as_str()).await {
            rx = Some(r);
            break;
        }
        tokio::time::sleep(Duration::from_millis(20)).await;
    }
    let mut rx = rx.expect("dispatcher should register run channel within 2s");

    tokio::time::timeout(Duration::from_secs(10), async {
        loop {
            match rx.recv().await {
                Ok(ev) => {
                    if matches!(ev, RunEvent::RunTerminal { .. }) {
                        break;
                    }
                }
                Err(_) => break,
            }
        }
    })
    .await
    .expect("dispatcher should reach RunTerminal within 10s");

    // Worker must NOT be invoked — the seeded cache row only matches when
    // prepare() correctly applied the mapping vector preset default.
    assert_eq!(
        call_count.load(std::sync::atomic::Ordering::SeqCst),
        0,
        "synthesize.batch must not be called: the cache row matches only \
         when the per-character vector_preset default flows into the cache key"
    );

    let utts = repos
        .utterances
        .list_by_run(&run_id)
        .await
        .expect("utterance query must not fail");
    assert_eq!(utts.len(), 1, "expected exactly one utterance row");
    let utt = &utts[0];
    assert!(
        utt.cache_hit,
        "utterance must be a cache hit — proves prepare() applied the \
         mapping vector_preset default through domain::emotion::resolve()"
    );
    assert_eq!(
        utt.content_hash.as_deref(),
        Some(expected_hash.as_str()),
        "utterance content_hash must equal the hash built with the \
         mapping's vector emotion (vs. EmotionPayload::None regression hash {})",
        regression_hash.as_str()
    );
    assert_eq!(
        utt.audio_artifact_ref.as_deref(),
        Some("/tmp/cached_vec_preset_seg.wav"),
        "utterance must reference the pre-seeded cached audio file"
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn inline_emotion_vector_override_applied_to_cache_key() {
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);

    let dep = DeploymentId::try_from("dep_test_inline_vec").unwrap();
    let now = Utc::now().timestamp();

    repos
        .deployments
        .insert(&DeploymentRow {
            deployment_id: dep.clone(),
            host_extension_instance_ref: "host:test".into(),
            display_name: "Inline Vector Override Test".into(),
            backend_runtime_preference: None,
            default_output_format: "wav".into(),
            default_speed_factor: 1.0,
            default_generation_overrides_json: "{}".into(),
            most_recent_run_id: None,
            partial_run_id: None,
            reference_preprocess_enabled: true,
            oas_enabled: false,
            compile_gpt_enabled: false,
            model_family: "indextts-2".into(),
            oas_threshold_learned: None,
            oas_samples_seen: 0,
            default_voice_asset_id: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    let voice_sha256 = "8".repeat(64);
    let voice_id = VoiceAssetId::new();
    repos
        .voice_assets
        .insert(&VoiceAssetRow {
            voice_asset_id: voice_id.clone(),
            deployment_id: dep.clone(),
            display_name: "Narrator".into(),
            kind: "speaker".into(),
            audio_artifact_ref: "/tmp/fake_voice_inline_vec.wav".into(),
            content_sha256: voice_sha256.clone(),
            reference_text: None,
            sample_rate: Some(24000),
            duration_ms: Some(5000),
            source_type: "upload".into(),
            notes: None,
            is_active: true,
            preprocessed_artifact_ref: None,
            preprocessing_report_json: None,
            edit_chain_json: None,
            derived_artifact_ref: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    // Mapping with default_emotion_mode="none" — so without the inline
    // override, prepare() would resolve to EmotionPayload::None.
    repos
        .mappings
        .insert(&CharacterMappingRow {
            mapping_id: MappingId::new(),
            deployment_id: dep.clone(),
            character_name: "Narrator".into(),
            character_name_lower: "narrator".into(),
            speaker_voice_asset_id: voice_id.clone(),
            default_emotion_mode: "none".into(),
            default_emotion_voice_asset_id: None,
            default_vector_preset_id: None,
            default_qwen_template: None,
            default_speed_factor: None,
            default_generation_overrides_json: "{}".into(),
            is_active: true,
            notes: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    let script = "[Narrator|emotion_vector:happy=0.9,calm=0.1] Hello world.";
    let run_id = RunId::new();
    repos
        .runs
        .insert(&RunRow {
            run_id: run_id.clone(),
            deployment_id: dep.clone(),
            kind: "batch".into(),
            status: "queued".into(),
            script_snapshot: script.into(),
            parser_mode: "dialogue".into(),
            generation_settings_json: "{}".into(),
            global_emotion_snapshot_json: None,
            output_format: "wav".into(),
            speed_factor: 1.0,
            speed_mode: "preserve_pitch".into(),
            cache_policy: "use_cache".into(),
            seed_strategy: "fixed".into(),
            base_seed: 42,
            original_run_id: None,
            runtime_install_id: None,
            runtime_version: None,
            model_version: None,
            extension_version: "0.0.0-test".into(),
            queued_at: now,
            started_at: None,
            finished_at: None,
            error_category: None,
            error_detail: None,
            export_zip_stale_at: None,
            prebuilt_segments_json: None,
        })
        .await
        .unwrap();

    let inline_vector: [f64; 8] = [0.9, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.1];

    let expected_cache_input = CacheKeyInput {
        extension_version: "0.0.0-test".into(),
        runtime_version: emotion_tts_extension::backend_client::FALLBACK_RUNTIME_VERSION.into(),
        model_version: "indextts-2".into(),
        model_family: "indextts-2".into(),
        text: "Hello world.".into(),
        speaker_ref_sha256: voice_sha256.clone(),
        emotion: EmotionPayload::EmotionVector {
            vector: inline_vector,
            alpha: 1.0,
        },
        generation_params: BTreeMap::from([
            ("num_beams".into(), "10".into()),
            ("speech_render_policy".into(), "legacy-v1".into()),
            (
                "text_normalization_revision".into(),
                "prose-dashes-v1".into(),
            ),
        ]),
        seed: 42,
        speed_factor: 1.0,
        speed_mode: "preserve_pitch".into(),
        output_format: "wav".into(),
        voice_asset_chain_digest: emotion_tts_extension::domain::ChainDigest::EMPTY.clone(),
    };
    let expected_hash = build_cache_key(&expected_cache_input)
        .expect("expected cache key must build for valid inputs");

    // Regression hash: same key, but with EmotionPayload::None — what
    // would land if `InlineOverrides::default()` were still passed.
    let regression_input = CacheKeyInput {
        emotion: EmotionPayload::None,
        ..expected_cache_input.clone()
    };
    let regression_hash = build_cache_key(&regression_input)
        .expect("regression cache key must build for valid inputs");
    assert_ne!(
        expected_hash.as_str(),
        regression_hash.as_str(),
        "test setup invariant: inline-applied hash MUST differ from no-emotion hash"
    );

    repos
        .cache
        .insert(&SynthesisCacheRow {
            content_hash: expected_hash.clone(),
            audio_artifact_ref: "/tmp/cached_inline_vec_seg.wav".into(),
            extension_version: "0.0.0-test".into(),
            runtime_version: emotion_tts_extension::backend_client::FALLBACK_RUNTIME_VERSION.into(),
            model_version: "indextts-2".into(),
            size_bytes: 100,
            hit_count: 0,
            created_at: now,
            last_hit_at: now,
        })
        .await
        .unwrap();

    let call_count = Arc::new(std::sync::atomic::AtomicUsize::new(0));
    let counter = call_count.clone();
    let (lease, _notif_tx) = ChannelLease::new(move |method, _params| {
        if method == "synthesize.batch" {
            counter.fetch_add(1, std::sync::atomic::Ordering::SeqCst);
        }
        Ok(json!({"request_id": "x", "status": "ok", "segments": []}))
    });

    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(RunChannelRegistry::new());
    let provider = Arc::new(LeaseProvider::new(Arc::new(StaticLeaseFactory(
        lease as SharedLease,
    ))));

    let _handle = spawn_dispatcher(
        queue.clone(),
        repos.clone(),
        provider,
        registry.clone(),
        None,
        "0.0.0-test",
        std::env::temp_dir().join(emotion_tts_extension::FALLBACK_RUNS_DIR),
    );

    queue
        .enqueue(run_id.clone(), dep.as_str(), RunClass::Batch)
        .await;

    let mut rx = None;
    for _ in 0..100 {
        if let Some(r) = registry.subscribe(run_id.as_str()).await {
            rx = Some(r);
            break;
        }
        tokio::time::sleep(Duration::from_millis(20)).await;
    }
    let mut rx = rx.expect("dispatcher should register run channel within 2s");

    tokio::time::timeout(Duration::from_secs(10), async {
        loop {
            match rx.recv().await {
                Ok(ev) => {
                    if matches!(ev, RunEvent::RunTerminal { .. }) {
                        break;
                    }
                }
                Err(_) => break,
            }
        }
    })
    .await
    .expect("dispatcher should reach RunTerminal within 10s");

    assert_eq!(
        call_count.load(std::sync::atomic::Ordering::SeqCst),
        0,
        "synthesize.batch must not be called: the cache row matches only \
         when the inline emotion_vector override flows into the cache key"
    );

    let utts = repos
        .utterances
        .list_by_run(&run_id)
        .await
        .expect("utterance query must not fail");
    assert_eq!(utts.len(), 1, "expected exactly one utterance row");
    let utt = &utts[0];
    assert!(
        utt.cache_hit,
        "utterance must be a cache hit — proves prepare() consumed the \
         inline emotion_vector override through domain::emotion::resolve()"
    );
    assert_eq!(
        utt.content_hash.as_deref(),
        Some(expected_hash.as_str()),
        "utterance content_hash must equal the hash built with the \
         inline emotion vector (vs. EmotionPayload::None regression hash {})",
        regression_hash.as_str()
    );
    assert_eq!(
        utt.audio_artifact_ref.as_deref(),
        Some("/tmp/cached_inline_vec_seg.wav"),
        "utterance must reference the pre-seeded cached audio file"
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn read_only_cache_policy_skips_cache_writes() {
    let pool = fresh_pool().await;
    let repos = Repos::from_pool(pool);

    let dep = DeploymentId::try_from("dep_test_read_only_cache").unwrap();
    let now = Utc::now().timestamp();

    repos
        .deployments
        .insert(&DeploymentRow {
            deployment_id: dep.clone(),
            host_extension_instance_ref: "host:test".into(),
            display_name: "Read-only cache test".into(),
            backend_runtime_preference: None,
            default_output_format: "wav".into(),
            default_speed_factor: 1.0,
            default_generation_overrides_json: "{}".into(),
            most_recent_run_id: None,
            partial_run_id: None,
            reference_preprocess_enabled: true,
            oas_enabled: false,
            compile_gpt_enabled: false,
            model_family: "indextts-2".into(),
            oas_threshold_learned: None,
            oas_samples_seen: 0,
            default_voice_asset_id: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    let voice_sha256 = "f".repeat(64);
    let voice_id = VoiceAssetId::new();
    repos
        .voice_assets
        .insert(&VoiceAssetRow {
            voice_asset_id: voice_id.clone(),
            deployment_id: dep.clone(),
            display_name: "Narrator".into(),
            kind: "speaker".into(),
            audio_artifact_ref: "/tmp/fake_voice_read_only.wav".into(),
            content_sha256: voice_sha256,
            reference_text: None,
            sample_rate: Some(24000),
            duration_ms: Some(5000),
            source_type: "upload".into(),
            notes: None,
            is_active: true,
            preprocessed_artifact_ref: None,
            preprocessing_report_json: None,
            edit_chain_json: None,
            derived_artifact_ref: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    repos
        .mappings
        .insert(&CharacterMappingRow {
            mapping_id: MappingId::new(),
            deployment_id: dep.clone(),
            character_name: "Narrator".into(),
            character_name_lower: "narrator".into(),
            speaker_voice_asset_id: voice_id.clone(),
            default_emotion_mode: "none".into(),
            default_emotion_voice_asset_id: None,
            default_vector_preset_id: None,
            default_qwen_template: None,
            default_speed_factor: None,
            default_generation_overrides_json: "{}".into(),
            is_active: true,
            notes: None,
            created_at: now,
            updated_at: now,
        })
        .await
        .unwrap();

    let run_id = RunId::new();
    repos
        .runs
        .insert(&RunRow {
            run_id: run_id.clone(),
            deployment_id: dep.clone(),
            kind: "batch".into(),
            status: "queued".into(),
            script_snapshot: "Narrator: Hello world.".into(),
            parser_mode: "dialogue".into(),
            generation_settings_json: "{}".into(),
            global_emotion_snapshot_json: None,
            output_format: "wav".into(),
            speed_factor: 1.0,
            speed_mode: "preserve_pitch".into(),
            cache_policy: "read_only_cache".into(),
            seed_strategy: "fixed".into(),
            base_seed: 42,
            original_run_id: None,
            runtime_install_id: None,
            runtime_version: None,
            model_version: None,
            extension_version: "0.0.0-test".into(),
            queued_at: now,
            started_at: None,
            finished_at: None,
            error_category: None,
            error_detail: None,
            export_zip_stale_at: None,
            prebuilt_segments_json: None,
        })
        .await
        .unwrap();

    let (lease, notif_tx) = ChannelLease::new(move |method, _params| {
        if method == "handshake" {
            return Ok(json!({}));
        }
        if method != "synthesize.batch" {
            return Err(LeaseError::Rpc {
                code: -32601,
                message: format!("method not found: {method}"),
            });
        }
        Ok(json!({"request_id": "x", "status": "ok", "segments": []}))
    });

    let notif_tx_clone = notif_tx.clone();
    let run_id_notif = run_id.as_str().to_string();
    let repos_for_notifier = repos.clone();
    let run_id_for_notifier = run_id.clone();
    tokio::spawn(async move {
        let segment_id = loop {
            tokio::time::sleep(Duration::from_millis(10)).await;
            let rows = repos_for_notifier
                .utterances
                .list_by_run(&run_id_for_notifier)
                .await
                .unwrap_or_default();
            if let Some(row) = rows.first() {
                break row.utterance_id.as_str().to_string();
            }
        };

        tokio::time::sleep(Duration::from_millis(20)).await;
        let _ = notif_tx_clone.send(NotificationEnvelope {
            method: "segment_started".into(),
            params: json!({
                "segmentId": segment_id,
                "runId": run_id_notif,
            }),
        });

        tokio::time::sleep(Duration::from_millis(20)).await;
        let _ = notif_tx_clone.send(NotificationEnvelope {
            method: "segment_completed".into(),
            params: json!({
                "segmentId": segment_id,
                "runId": run_id_notif,
                "durationMs": 1234,
                "outputPathAbs": "/tmp/out_read_only.wav",
            }),
        });
    });

    let queue = Arc::new(RuntimeQueue::new());
    let registry = Arc::new(RunChannelRegistry::new());
    let provider = Arc::new(LeaseProvider::new(Arc::new(StaticLeaseFactory(
        lease as SharedLease,
    ))));

    let _handle = spawn_dispatcher(
        queue.clone(),
        repos.clone(),
        provider,
        registry.clone(),
        None,
        "0.0.0-test",
        std::env::temp_dir().join(emotion_tts_extension::FALLBACK_RUNS_DIR),
    );

    queue
        .enqueue(run_id.clone(), dep.as_str(), RunClass::Batch)
        .await;

    let mut rx = None;
    for _ in 0..100 {
        if let Some(r) = registry.subscribe(run_id.as_str()).await {
            rx = Some(r);
            break;
        }
        tokio::time::sleep(Duration::from_millis(20)).await;
    }
    let mut rx = rx.expect("dispatcher should register run channel within 2s");

    tokio::time::timeout(Duration::from_secs(10), async {
        loop {
            match rx.recv().await {
                Ok(ev) => {
                    if matches!(ev, RunEvent::RunTerminal { .. }) {
                        break;
                    }
                }
                Err(_) => break,
            }
        }
    })
    .await
    .expect("dispatcher should reach RunTerminal within 10s");

    // Allow any post-terminal async tasks to settle so a latent late write
    // would still show up in the count.
    tokio::time::sleep(Duration::from_millis(50)).await;

    // The run should not have written any rows to the cache table —
    // read_only_cache means "consume existing rows; do not seal new ones".
    assert_eq!(
        repos.cache.total_size_bytes().await.unwrap(),
        0,
        "read_only_cache must NOT write new synthesis_cache rows"
    );
}
