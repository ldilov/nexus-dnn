//! Typed client on top of a host-issued [`BackendRuntimeLease`].
//!
//! The extension never frames bytes or owns a subprocess directly —
//! the host's lease abstracts that. This module provides:
//!
//! * [`BackendClient`] — wraps a shared lease, offers typed request builders.
//! * [`LeaseProvider`] — lazy acquisition/release shim around a pluggable
//!   factory so the extension can drive the Q1 stay-warm-until-Stop lifecycle.
//! * [`rpc`] — JSON-RPC method/params shapes + error mapping.
//! * [`notifications`] — broadcast fan-out over the lease notification stream.

pub mod notifications;
pub mod params;
pub mod rpc;

use std::sync::Arc;

use async_trait::async_trait;
use serde::Deserialize;
use tokio::sync::Mutex;

use crate::domain::{EmotionTtsError, Result};
use crate::host_contract::{LeaseState, SharedLease};

/// Parsed worker `handshake` response. Kept on `LeaseProvider` so the
/// dispatcher can populate cache-key fields (`runtime_version`,
/// `model_version`, `model_family`) without acquiring a fresh lease.
///
/// The handshake-side fields not used for cache keys are still captured
/// so the same struct can back the `/runtime/handshake` HTTP route once
/// it switches from `serde_json::Value` to a typed shape.
#[derive(Clone, Debug, Default, PartialEq, Eq, Deserialize)]
#[serde(rename_all = "snake_case")]
pub struct HandshakeInfo {
    pub protocol_version: Option<String>,
    pub worker_version: Option<String>,
    pub runtime_id: Option<String>,
    pub python_version: Option<String>,
    pub torch_version: Option<String>,
    pub cuda_available: Option<bool>,
    pub device: Option<String>,
    pub model_family_id: Option<String>,
    pub model_version: Option<String>,
    pub model_identity_version: Option<u32>,
    pub model_present: Option<bool>,
}

impl HandshakeInfo {
    /// Cache-key string for `runtime_version`. Falls back to a deterministic
    /// "unknown-runtime" sentinel that deliberately differs from any real
    /// `worker_version`, so a cache row written before the first handshake
    /// will not collide with a row written after.
    #[must_use]
    pub fn runtime_version_for_cache(&self) -> &str {
        self.worker_version
            .as_deref()
            .unwrap_or(FALLBACK_RUNTIME_VERSION)
    }

    /// Prefer immutable model identity; legacy workers retain their family key.
    #[must_use]
    pub fn model_version_for_cache(&self) -> &str {
        self.model_version
            .as_deref()
            .filter(|version| !version.is_empty())
            .or(self.model_family_id.as_deref())
            .unwrap_or(FALLBACK_MODEL_VERSION)
    }

    /// Cache-key string for `model_family`. Same source as `model_version`
    /// today — distinct accessor so call sites read intentionally.
    #[must_use]
    pub fn model_family_for_cache(&self) -> &str {
        self.model_family_id
            .as_deref()
            .unwrap_or(FALLBACK_MODEL_FAMILY)
    }
}

/// Sentinels used when no handshake has been observed yet. They MUST NOT
/// collide with any real `worker_version` / `model_family_id` strings.
pub const FALLBACK_RUNTIME_VERSION: &str = "unknown-runtime";
pub const FALLBACK_MODEL_VERSION: &str = "unknown-model-version";
pub const FALLBACK_MODEL_FAMILY: &str = "unknown-model-family";

#[derive(Clone)]
pub struct BackendClient {
    lease: SharedLease,
    fanout: Arc<notifications::NotificationFanout>,
}

impl BackendClient {
    #[must_use]
    pub fn new(lease: SharedLease) -> Self {
        let fanout = Arc::new(notifications::NotificationFanout::new());
        Self { lease, fanout }
    }

    #[must_use]
    pub fn lease(&self) -> &SharedLease {
        &self.lease
    }

    #[must_use]
    pub fn notifications(&self) -> &Arc<notifications::NotificationFanout> {
        &self.fanout
    }

    pub async fn call<P: serde::Serialize, R: serde::de::DeserializeOwned>(
        &self,
        method: &str,
        params: &P,
    ) -> Result<R> {
        let json_params = serde_json::to_value(params)?;
        let response = self
            .lease
            .send_rpc(method, json_params)
            .await
            .map_err(rpc::lease_error_to_domain)?;
        serde_json::from_value::<R>(response).map_err(|err| {
            EmotionTtsError::internal(format!("decode response for {method}: {err}"))
        })
    }

    /// Like [`Self::call`] but with an explicit per-request timeout, for RPCs
    /// whose legitimate runtime exceeds the transport's short default (e.g.
    /// `synthesize.batch` runs minutes of GPU work per reply).
    pub async fn call_with_timeout<P: serde::Serialize, R: serde::de::DeserializeOwned>(
        &self,
        method: &str,
        params: &P,
        timeout: std::time::Duration,
    ) -> Result<R> {
        let json_params = serde_json::to_value(params)?;
        let response = self
            .lease
            .send_rpc_with_timeout(method, json_params, timeout)
            .await
            .map_err(rpc::lease_error_to_domain)?;
        serde_json::from_value::<R>(response).map_err(|err| {
            EmotionTtsError::internal(format!("decode response for {method}: {err}"))
        })
    }

    /// Spec 034 / US5 (T104) — typed wrapper for `family.list`.
    /// Dispatcher (T120 backlog) calls this once per reconciliation tick
    /// to find out which family the worker currently has loaded.
    pub async fn family_list(&self) -> Result<params::FamilyListResult> {
        self.call(
            rpc::methods::FAMILY_LIST,
            &serde_json::Map::<String, serde_json::Value>::new(),
        )
        .await
    }

    /// Spec 034 / US5 (T104) — typed wrapper for `family.switch`. Instructs
    /// the worker to unload the active weights and load ``family_id``.
    /// Errors map per contracts/rpc §family.switch (-32012 not_installed,
    /// -32013 incompatible).
    pub async fn family_switch(
        &self,
        family_id: impl Into<String>,
    ) -> Result<params::FamilySwitchResult> {
        let params = params::FamilySwitchParams {
            family_id: family_id.into(),
        };
        self.call(rpc::methods::FAMILY_SWITCH, &params).await
    }

    /// Spec 034 / US1 (T037) — typed wrapper for `voice.preprocess`.
    ///
    /// Runs the reference-audio preprocessing chain on the file at
    /// `source_artifact_abs`, writing the result to `output_artifact_abs`.
    /// Errors map to domain errors per the `-32010 / -32011` contract.
    pub async fn voice_preprocess(
        &self,
        request_id: impl Into<String>,
        source_artifact_abs: impl Into<String>,
        output_artifact_abs: impl Into<String>,
    ) -> Result<params::VoicePreprocessResult> {
        let params = params::VoicePreprocessParams {
            request_id: request_id.into(),
            source_artifact_abs: source_artifact_abs.into(),
            output_artifact_abs: output_artifact_abs.into(),
            pipeline_version: params::PreprocessingReport::default_pipeline_version().to_string(),
        };
        self.call(rpc::methods::VOICE_PREPROCESS, &params).await
    }

    /// Spec 036 / US1 — typed wrapper for `audio.edit`. Materialises the
    /// declarative `chain` against the source artifact at
    /// `source_artifact_abs`, writing the derived audio to
    /// `output_artifact_abs`. Returns the worker's typed report including
    /// the canonical `chain_digest`, source/derived durations, optional
    /// measured LUFS, and per-op timing.
    pub async fn audio_edit(
        &self,
        request_id: impl Into<String>,
        source_artifact_abs: impl Into<String>,
        output_artifact_abs: impl Into<String>,
        chain: serde_json::Value,
        chain_digest: impl Into<String>,
    ) -> Result<params::AudioEditResult> {
        let params = params::AudioEditParams {
            request_id: request_id.into(),
            source_artifact_abs: source_artifact_abs.into(),
            output_artifact_abs: output_artifact_abs.into(),
            chain,
            chain_digest: chain_digest.into(),
        };
        self.call(rpc::methods::AUDIO_EDIT, &params).await
    }

    /// Spec 036 / US1 — typed wrapper for `audio.edit.preview`. Worker
    /// writes the materialised audio to a temp file under its scratch
    /// directory and returns the absolute path; the calling Rust route is
    /// responsible for streaming the bytes back and deleting the temp file
    /// once the response body has been drained (or the connection closes).
    pub async fn audio_edit_preview(
        &self,
        request_id: impl Into<String>,
        source_artifact_abs: impl Into<String>,
        chain: serde_json::Value,
        format_hint: Option<String>,
    ) -> Result<params::AudioEditPreviewResult> {
        let params = params::AudioEditPreviewParams {
            request_id: request_id.into(),
            source_artifact_abs: source_artifact_abs.into(),
            chain,
            format_hint,
        };
        self.call(rpc::methods::AUDIO_EDIT_PREVIEW, &params).await
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct GpuStatus {
    pub free_mib: u64,
    pub total_mib: u64,
    pub is_low: bool,
}

/// Factory contract the host implements to mint new leases on demand.
///
/// Kept as a trait so the extension can test against a mock (see
/// `rust/tests/fixtures/mock_backend.rs`) without importing the host's
/// concrete `backend-runtime-installs` crate (Principle XIII).
#[async_trait]
pub trait LeaseFactory: Send + Sync {
    async fn acquire(&self) -> Result<SharedLease>;

    async fn acquire_for_family(&self, family_id: &str) -> Result<SharedLease> {
        if family_id != crate::families::DEFAULT_FAMILY_ID {
            return Err(EmotionTtsError::RuntimeUnavailable(format!(
                "runtime does not support {family_id}"
            )));
        }
        self.acquire().await
    }

    async fn acquire_for_family_cancellable(
        &self,
        family_id: &str,
        cancel: &tokio_util::sync::CancellationToken,
    ) -> Result<SharedLease> {
        let lease = self.acquire_for_family(family_id).await?;
        if cancel.is_cancelled() {
            lease.release().await.map_err(rpc::lease_error_to_domain)?;
            return Err(EmotionTtsError::Cancelled);
        }
        Ok(lease)
    }

    /// Free GPU memory before a live worker loads its model again.
    async fn make_gpu_room(&self) {}

    /// Card-wide memory, judged against what a loaded or a cold worker needs.
    async fn gpu_status(&self, _is_warm: bool) -> Option<GpuStatus> {
        None
    }
}

/// Lazy lease holder implementing the Q1 lifecycle: acquire once on first
/// task, stay warm until explicit stop, never auto-release.
pub struct LeaseProvider {
    factory: Arc<dyn LeaseFactory>,
    state: Mutex<LeaseSlot>,
    /// Most recent successful `handshake` response. Populated lazily as a
    /// best-effort side effect of `spawn_if_needed` and the
    /// `/runtime/handshake` HTTP route, so the dispatcher can fetch the
    /// real `worker_version` + `model_family_id` for the cache key
    /// without paying for a cold-start handshake on every cache check.
    cached_handshake: Arc<Mutex<Option<HandshakeInfo>>>,
    last_activity: std::sync::Mutex<Option<std::time::Instant>>,
    priming: std::sync::atomic::AtomicBool,
}

/// Longer than any stalled first synthesis seen so far (10 minutes under GPU memory pressure).
const PRIME_TIMEOUT: std::time::Duration = std::time::Duration::from_secs(900);
const STATUS_WAIT: std::time::Duration = std::time::Duration::from_millis(250);
const UNLOAD_TIMEOUT: std::time::Duration = std::time::Duration::from_secs(60);

/// Marks a worker as warming up until dropped.
pub struct PrimingFlag<'a>(&'a std::sync::atomic::AtomicBool);

impl<'a> PrimingFlag<'a> {
    fn raise(flag: &'a std::sync::atomic::AtomicBool) -> Self {
        flag.store(true, std::sync::atomic::Ordering::SeqCst);
        Self(flag)
    }
}

impl Drop for PrimingFlag<'_> {
    fn drop(&mut self) {
        self.0.store(false, std::sync::atomic::Ordering::SeqCst);
    }
}

struct LeaseSlot {
    quarantined: bool,
    client: Option<BackendClient>,
    model_family: Option<String>,
}

impl Default for LeaseSlot {
    fn default() -> Self {
        Self {
            quarantined: false,
            client: None,
            model_family: None,
        }
    }
}

impl LeaseProvider {
    #[must_use]
    pub fn new(factory: Arc<dyn LeaseFactory>) -> Self {
        Self {
            factory,
            state: Mutex::new(LeaseSlot::default()),
            cached_handshake: Arc::new(Mutex::new(None)),
            last_activity: std::sync::Mutex::new(None),
            priming: std::sync::atomic::AtomicBool::new(false),
        }
    }

    pub async fn spawn_if_needed(&self) -> Result<BackendClient> {
        self.spawn_selected_family(None, &tokio_util::sync::CancellationToken::new())
            .await
    }

    pub async fn spawn_for_family(&self, family_id: &str) -> Result<BackendClient> {
        crate::families::validate_family_id(family_id)?;
        self.spawn_for_family_cancellable(family_id, &tokio_util::sync::CancellationToken::new())
            .await
    }

    pub async fn spawn_for_family_cancellable(
        &self,
        family_id: &str,
        cancel: &tokio_util::sync::CancellationToken,
    ) -> Result<BackendClient> {
        crate::families::validate_family_id(family_id)?;
        self.spawn_selected_family(Some(family_id), cancel).await
    }

    async fn spawn_selected_family(
        &self,
        requested: Option<&str>,
        cancel: &tokio_util::sync::CancellationToken,
    ) -> Result<BackendClient> {
        let mut slot = self.state.lock().await;
        if cancel.is_cancelled() {
            return Err(EmotionTtsError::Cancelled);
        }
        if slot.quarantined {
            return Err(EmotionTtsError::RuntimeUnavailable(
                "worker termination is unconfirmed; stop the runtime before retrying".into(),
            ));
        }
        let family_id = requested
            .unwrap_or_else(|| {
                slot.model_family
                    .as_deref()
                    .unwrap_or(crate::families::DEFAULT_FAMILY_ID)
            })
            .to_string();
        if slot
            .model_family
            .as_deref()
            .is_some_and(|active| active != family_id)
        {
            if let Some(existing) = slot.client.as_ref() {
                if existing.lease().state() == crate::host_contract::LeaseState::Busy {
                    return Err(EmotionTtsError::conflict(
                        "cannot switch models while the worker is busy",
                    ));
                }
            }
            release_slot(&mut slot).await?;
            *self.cached_handshake.lock().await = None;
        }
        let reuse = slot
            .client
            .as_ref()
            .filter(|c| is_serviceable(c.lease().state()))
            .cloned();
        // Refresh metadata even on reuse: an explicit unload may have changed weights.
        *self.cached_handshake.lock().await = None;
        let client = match reuse {
            Some(existing) => existing,
            None => BackendClient::new(
                self.factory
                    .acquire_for_family_cancellable(&family_id, cancel)
                    .await?,
            ),
        };
        slot.client = Some(client.clone());
        slot.model_family = Some(family_id.clone());
        let handshake_params = serde_json::json!({
            "protocol_version": "1.0",
            "client": "emotion-tts-extension",
            "client_version": env!("CARGO_PKG_VERSION"),
        });
        let info = tokio::select! {
            biased;
            _ = cancel.cancelled() => Err(EmotionTtsError::Cancelled),
            result = async {
                let mut info = client.call::<_, HandshakeInfo>(rpc::methods::HANDSHAKE, &handshake_params).await?;
                if info.model_present == Some(false) {
                    self.factory.make_gpu_room().await;
                    client.call_with_timeout::<_, serde_json::Value>(rpc::methods::MODEL_LOAD, &serde_json::json!({}), std::time::Duration::from_secs(600)).await?;
                    info = client.call::<_, HandshakeInfo>(rpc::methods::HANDSHAKE, &handshake_params).await?;
                }
                Ok(info)
            } => result,
        };
        if cancel.is_cancelled() {
            release_slot(&mut slot).await?;
            return Err(EmotionTtsError::Cancelled);
        }
        match info {
            Ok(info) => {
                if info
                    .model_identity_version
                    .is_some_and(|version| version >= 1)
                    && info.model_version.as_deref().is_none_or(str::is_empty)
                {
                    release_slot(&mut slot).await?;
                    return Err(EmotionTtsError::RuntimeUnavailable(
                        "worker did not report loaded model content identity".into(),
                    ));
                }
                if info
                    .model_family_id
                    .as_deref()
                    .is_some_and(|actual| actual != family_id)
                    || (family_id != crate::families::DEFAULT_FAMILY_ID
                        && info.model_family_id.is_none())
                {
                    release_slot(&mut slot).await?;
                    return Err(EmotionTtsError::RuntimeUnavailable(format!(
                        "worker did not load requested model {family_id}"
                    )));
                }
                *self.cached_handshake.lock().await = Some(info);
            }
            Err(err) => {
                release_slot(&mut slot).await?;
                return Err(err);
            }
        }
        slot.client = Some(client.clone());
        slot.model_family = Some(family_id);
        self.touch();

        Ok(client)
    }

    /// Returns the most recent successful handshake response, if any.
    /// Non-blocking against the lease slot — safe to call from cache-key
    /// hot paths without risking a cold-start lease acquisition.
    pub async fn cached_handshake(&self) -> Option<HandshakeInfo> {
        self.cached_handshake.lock().await.clone()
    }

    /// Overwrite the cached handshake. Used by the
    /// `/runtime/handshake` HTTP route after a successful explicit
    /// handshake so the freshest values feed the cache key.
    pub async fn set_cached_handshake(&self, info: HandshakeInfo) {
        *self.cached_handshake.lock().await = Some(info);
    }

    /// The live worker for status polling; outer `None` while a worker is being started.
    /// Starting one can take minutes, and polling must not queue up behind it.
    pub async fn current_or_busy(&self) -> Option<Option<BackendClient>> {
        let slot = tokio::time::timeout(STATUS_WAIT, self.state.lock())
            .await
            .ok()?;
        Some(slot.client.clone())
    }

    pub async fn current(&self) -> Option<BackendClient> {
        self.state.lock().await.client.clone()
    }

    pub async fn stop(&self) -> Result<()> {
        let mut slot = self.state.lock().await;
        release_slot(&mut slot).await?;
        // Drop the cached handshake so a restart can't accidentally serve
        // stale `worker_version`/`model_family_id` to the cache key.
        *self.cached_handshake.lock().await = None;
        Ok(())
    }

    pub async fn restart(&self) -> Result<BackendClient> {
        self.stop().await?;
        self.spawn_if_needed().await
    }

    /// Time since the worker was last handed out or returned; `None` without a lease.
    /// Says nothing about work in progress: see `LeaseProviderPool::release_idle`.
    pub async fn idle_for(&self) -> Option<std::time::Duration> {
        let slot = self.state.lock().await;
        if slot.client.is_none() {
            return None;
        }
        self.last_activity
            .lock()
            .expect("activity mutex poisoned")
            .map(|at| at.elapsed())
    }

    pub async fn gpu_status(&self) -> Option<GpuStatus> {
        let current = self.current_or_busy().await;
        // A worker that is loading fills the card itself; that is not a shortage.
        let is_warm = current.is_none_or(|client| client.is_some());
        self.factory.gpu_status(is_warm).await
    }

    /// Restart the idle clock.
    pub fn touch(&self) {
        *self.last_activity.lock().expect("activity mutex poisoned") =
            Some(std::time::Instant::now());
    }

    /// True while warmup runs its first synthesis, before the worker is really ready.
    #[must_use]
    pub fn is_priming(&self) -> bool {
        self.priming.load(std::sync::atomic::Ordering::SeqCst)
    }

    #[must_use]
    pub fn begin_priming(&self) -> PrimingFlag<'_> {
        PrimingFlag::raise(&self.priming)
    }

    /// Drop the model from GPU memory but keep the worker; its next run loads it again.
    /// Call only while no run can reach this worker: it refuses work until it is done.
    pub async fn unload_model(&self) -> bool {
        let Some(client) = self.current().await else {
            return false;
        };
        let outcome = client
            .call_with_timeout::<_, serde_json::Value>(
                rpc::methods::RELEASE_MEMORY,
                &serde_json::json!({}),
                UNLOAD_TIMEOUT,
            )
            .await;
        let Err(err) = outcome else {
            return true;
        };
        tracing::warn!(target: "emotion_tts::dispatch", error = %err, "worker did not unload");
        if matches!(err, EmotionTtsError::Timeout { .. }) {
            return self.stop().await.is_ok();
        }
        false
    }

    /// Run one throwaway synthesis so the first real request skips the cold path.
    /// A worker that cannot finish it is stopped, because it would refuse real work.
    pub async fn prime(&self, client: &BackendClient) -> Result<()> {
        let outcome = client
            .call_with_timeout::<_, serde_json::Value>(
                rpc::methods::MODEL_PRIME,
                &serde_json::json!({}),
                PRIME_TIMEOUT,
            )
            .await;
        if matches!(outcome, Err(EmotionTtsError::Timeout { .. })) {
            self.stop().await?;
        }
        self.touch();
        outcome.map(|_| ())
    }
}

async fn release_slot(slot: &mut LeaseSlot) -> Result<()> {
    slot.quarantined = true;
    if let Some(client) = slot.client.as_ref() {
        client
            .lease()
            .release()
            .await
            .map_err(rpc::lease_error_to_domain)?;
    }
    slot.client = None;
    slot.quarantined = false;
    Ok(())
}

/// A lease is serviceable iff a caller can still send RPCs through it
/// without hitting an immediate `InvalidState`. `Stopping`/`Failed`/
/// `Released` are dead ends and force a fresh spawn.
#[must_use]
const fn is_serviceable(state: LeaseState) -> bool {
    matches!(
        state,
        LeaseState::Starting | LeaseState::Ready | LeaseState::Busy
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn handshake_info_falls_back_to_unknown_runtime() {
        let info = HandshakeInfo::default();
        assert_eq!(info.runtime_version_for_cache(), FALLBACK_RUNTIME_VERSION);
        assert_eq!(info.model_version_for_cache(), FALLBACK_MODEL_VERSION);
        assert_eq!(info.model_family_for_cache(), FALLBACK_MODEL_FAMILY);
    }

    #[test]
    fn handshake_info_returns_real_worker_version_when_present() {
        let info = HandshakeInfo {
            worker_version: Some("0.2.0".into()),
            model_family_id: Some("indextts-2".into()),
            ..HandshakeInfo::default()
        };
        assert_eq!(info.runtime_version_for_cache(), "0.2.0");
        assert_eq!(info.model_version_for_cache(), "indextts-2");
        assert_eq!(info.model_family_for_cache(), "indextts-2");
    }

    #[test]
    fn handshake_info_deserializes_snake_case_payload() {
        let raw = serde_json::json!({
            "protocol_version": "1.0",
            "worker_version": "0.2.0",
            "runtime_id": "rt-abc",
            "python_version": "3.11.7",
            "torch_version": "2.4.0",
            "cuda_available": true,
            "device": "cuda:0",
            "model_family_id": "indextts-2",
            "model_present": true,
        });
        let parsed: HandshakeInfo = serde_json::from_value(raw).unwrap();
        assert_eq!(parsed.worker_version.as_deref(), Some("0.2.0"));
        assert_eq!(parsed.model_family_id.as_deref(), Some("indextts-2"));
        assert_eq!(parsed.cuda_available, Some(true));
    }

    #[test]
    fn fallback_sentinels_cannot_collide_with_real_values() {
        // Real handshake values are produced by the worker's __version__
        // (PEP 440 form) and model_family_id (slug). Neither shape can
        assert!(FALLBACK_RUNTIME_VERSION.starts_with("unknown-"));
        assert!(FALLBACK_MODEL_VERSION.starts_with("unknown-"));
        assert!(FALLBACK_MODEL_FAMILY.starts_with("unknown-"));
    }
}
