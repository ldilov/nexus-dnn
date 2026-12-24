//! Single-run handler — pulled out so it can be tested independently
//! and so the outer loop can panic-isolate each iteration.

use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::Duration;

use chrono::Utc;
use futures::StreamExt;

use crate::backend_client::LeaseProvider;
use crate::dispatcher::prepare::{prepare, PrepareConfig};
use crate::dispatcher::{RunChannelRegistry, RunEvent};
use crate::domain::EmotionTtsError;
use crate::host_contract::{HostArtifactStore, NotificationEnvelope};
use crate::operators::batch_synthesize::{BatchSynthesizeOperator, Output as BatchOutput};
use crate::operators::Operator;
use crate::queue::QueuedRun;
use crate::storage::repo_traits::UtteranceRow;
use crate::storage::Repos;

#[cfg(test)]
#[path = "commit_tests.rs"]
mod commit_tests;

async fn log_gpu(lease_provider: &LeaseProvider, run_id: &str, moment: &str) {
    let Some(gpu) = lease_provider.gpu_status().await else {
        return;
    };
    tracing::info!(
        target: "emotion_tts::dispatch",
        run_id,
        moment,
        free_mib = gpu.free_mib,
        total_mib = gpu.total_mib,
        is_low = gpu.is_low,
        "GPU memory around run"
    );
}

pub(crate) async fn process_one(
    qrun: QueuedRun,
    repos: Repos,
    lease_provider: Arc<LeaseProvider>,
    registry: Arc<RunChannelRegistry>,
    artifact_store: Option<Arc<dyn HostArtifactStore>>,
    extension_version: String,
    output_root_base: PathBuf,
    workers: usize,
) {
    let run_id = qrun.run_id.clone();
    let run_id_str = run_id.as_str().to_string();
    let deployment_id_str = qrun.deployment_id.clone();
    let (tx, _guard) = registry.register(run_id_str.clone()).await;
    let started = std::time::Instant::now();

    // Lifecycle: run dispatched. Pairs with the lifecycle="terminal"
    // event below so a `grep run_id=... lifecycle=` shows the full arc.
    tracing::info!(
        target: "emotion_tts::dispatch",
        run_id = %run_id_str,
        deployment_id = %deployment_id_str,
        lifecycle = "dispatched",
        "run dispatched"
    );
    log_gpu(&lease_provider, &run_id_str, "before").await;

    let result = dispatch_inner(
        &qrun,
        &repos,
        &lease_provider,
        &tx,
        artifact_store,
        &extension_version,
        &output_root_base,
        workers,
    )
    .await;

    log_gpu(&lease_provider, &run_id_str, "after").await;

    let terminal_status = match result {
        Ok(status) => status,
        Err(err) => {
            tracing::error!(
                target: "emotion_tts::dispatch",
                run_id = %run_id_str,
                deployment_id = %deployment_id_str,
                error = %err,
                "dispatch failed"
            );
            "failed".to_string()
        }
    };

    let _ = repos
        .runs
        .update_status(&run_id, &terminal_status, Some(Utc::now().timestamp()))
        .await;

    // Lifecycle: terminal. Emit at INFO with elapsed_ms so wall-clock
    // run latency is queryable from the log without a separate metric.
    let elapsed_ms = started.elapsed().as_millis() as u64;
    match terminal_status.as_str() {
        "failed" => tracing::error!(
            target: "emotion_tts::dispatch",
            run_id = %run_id_str,
            deployment_id = %deployment_id_str,
            lifecycle = "terminal",
            terminal_status = %terminal_status,
            elapsed_ms,
            "run terminal"
        ),
        "cancelled" | "partial" => tracing::warn!(
            target: "emotion_tts::dispatch",
            run_id = %run_id_str,
            deployment_id = %deployment_id_str,
            lifecycle = "terminal",
            terminal_status = %terminal_status,
            elapsed_ms,
            "run terminal"
        ),
        _ => tracing::info!(
            target: "emotion_tts::dispatch",
            run_id = %run_id_str,
            deployment_id = %deployment_id_str,
            lifecycle = "terminal",
            terminal_status = %terminal_status,
            elapsed_ms,
            "run terminal"
        ),
    }

    let _ = tx.send(RunEvent::RunTerminal {
        run_id: run_id_str,
        status: terminal_status,
    });
}

async fn dispatch_inner(
    qrun: &QueuedRun,
    repos: &Repos,
    lease_provider: &Arc<LeaseProvider>,
    tx: &crate::dispatcher::RunEventSender,
    artifact_store: Option<Arc<dyn HostArtifactStore>>,
    extension_version: &str,
    output_root_base: &Path,
    workers: usize,
) -> crate::domain::Result<String> {
    let run_id = &qrun.run_id;

    // Output dir: <base>/<deployment_id>/<run_id>/. The base is supplied
    // by the caller — typically `<host_data_dir>/extensions/<id>/runs`
    let output_root = output_root_base
        .join(qrun.deployment_id.as_str())
        .join(run_id.as_str());

    // Pre-fetch all voice assets for this deployment so the prepare()
    // step's voice_path_resolver can be a synchronous HashMap lookup —
    let dep_id = crate::domain::DeploymentId::try_from(qrun.deployment_id.as_str())
        .map_err(|e| EmotionTtsError::internal(format!("invalid deployment id: {e}")))?;
    let dep_row = repos
        .deployments
        .get(&dep_id)
        .await?
        .ok_or_else(|| EmotionTtsError::not_found(format!("deployment {dep_id}")))?;
    let voice_rows = repos.voice_assets.list_by_deployment(&dep_id).await?;
    let mut voice_paths: std::collections::HashMap<String, String> =
        std::collections::HashMap::new();
    let mut voice_sha256s: std::collections::HashMap<String, String> =
        std::collections::HashMap::new();
    for row in voice_rows {
        let key = row.voice_asset_id.as_str().to_string();
        let path_ref = row
            .derived_artifact_ref
            .clone()
            .unwrap_or_else(|| row.audio_artifact_ref.clone());
        let resolved_path = if let Some(store) = artifact_store.as_ref() {
            match store.resolve_path(&path_ref).await {
                Ok(abs) => abs,
                Err(err) => {
                    tracing::warn!(
                        target: "emotion_tts::dispatch",
                        voice_asset_id = key.as_str(),
                        artifact_ref = %path_ref,
                        error = %err,
                        "artifact store could not resolve voice path; \
                         falling back to raw ref (worker will likely fail)"
                    );
                    path_ref
                }
            }
        } else {
            path_ref
        };
        voice_paths.insert(key.clone(), resolved_path);
        voice_sha256s.insert(key, row.content_sha256);
    }

    let voice_resolver: Arc<dyn Fn(&str) -> Option<String> + Send + Sync> =
        Arc::new(move |voice_asset_id: &str| -> Option<String> {
            voice_paths.get(voice_asset_id).cloned()
        });

    let voice_sha256_resolver: Arc<dyn Fn(&str) -> Option<String> + Send + Sync> =
        Arc::new(move |voice_asset_id: &str| -> Option<String> {
            voice_sha256s.get(voice_asset_id).cloned()
        });

    if qrun.cancel.is_cancelled() {
        return Ok("cancelled".to_string());
    }
    // Acquire the selected worker before computing cache identity; cold starts can take minutes.
    let lease_started = std::time::Instant::now();
    let client = lease_provider
        .spawn_for_family_cancellable(&dep_row.model_family, &qrun.cancel)
        .await;
    let lease_elapsed_ms = lease_started.elapsed().as_millis() as u64;
    if lease_elapsed_ms > 60_000 {
        tracing::warn!(
            target: "emotion_tts::dispatch",
            run_id = %run_id.as_str(),
            elapsed_ms = lease_elapsed_ms,
            "lease acquisition exceeded 60s — likely cold-start"
        );
    } else if lease_elapsed_ms > 1_000 {
        tracing::info!(
            target: "emotion_tts::dispatch",
            run_id = %run_id.as_str(),
            elapsed_ms = lease_elapsed_ms,
            "lease acquisition finished"
        );
    }
    if qrun.cancel.is_cancelled() {
        if client.is_ok() {
            lease_provider.stop().await?;
        }
        return Ok("cancelled".to_string());
    }
    let client = client?;
    let mut runtime_meta = lease_provider.cached_handshake().await.unwrap_or_default();
    runtime_meta.model_family_id = Some(dep_row.model_family.clone());
    let runtime_meta = Some(runtime_meta);

    let cfg = PrepareConfig {
        output_root,
        voice_path_resolver: voice_resolver,
        voice_sha256_resolver,
        default_voice_asset_id: dep_row.default_voice_asset_id.clone(),
        runtime_meta: runtime_meta.clone(),
    };
    let prepared = prepare(repos, run_id, &cfg, extension_version).await?;

    // Cache reads are disabled with >1 concurrent worker so every parallel
    // item synthesises fresh instead of some completing instantly from cache.
    let policy_uses_cache =
        matches!(prepared.run.cache_policy.as_str(), "use_cache") && workers <= 1;

    let hashes: Vec<crate::domain::ContentHash> = prepared
        .utterances
        .iter()
        .filter_map(|p| p.content_hash.clone())
        .collect();
    let lookups = if policy_uses_cache && !hashes.is_empty() {
        repos.cache.lookup_many(&hashes).await.unwrap_or_default()
    } else {
        Vec::new()
    };

    // Build a map from hash → cache row.
    let mut hit_by_hash: std::collections::HashMap<
        String,
        crate::storage::repo_traits::SynthesisCacheRow,
    > = std::collections::HashMap::new();
    for (h, maybe_row) in hashes.iter().zip(lookups.into_iter()) {
        if let Some(row) = maybe_row {
            hit_by_hash.insert(h.as_str().to_string(), row);
        }
    }

    // Insert utterance rows. Cache hits land directly in `completed`
    // state with the cached audio_artifact_ref. Misses go in as `queued`.
    let utterance_rows: Vec<UtteranceRow> = prepared
        .utterances
        .iter()
        .map(|p| {
            let hit = p
                .content_hash
                .as_ref()
                .and_then(|h| hit_by_hash.get(h.as_str()));
            if let Some(row) = hit {
                UtteranceRow {
                    utterance_id: p.utterance_id.clone(),
                    run_id: run_id.clone(),
                    global_index: p.global_index,
                    character_display: p.character_display.clone(),
                    character_sanitised: p.character_sanitised.clone(),
                    character_index: p.character_index,
                    text: p.text.clone(),
                    source_line_number: p.global_index,
                    inline_overrides_json: "{}".to_string(),
                    legacy_emotion_ref: None,
                    resolved_mapping_id: None,
                    resolved_speaker_voice_asset_id: None,
                    resolved_emotion_mode: Some("none".to_string()),
                    resolved_emotion_payload_json: None,
                    resolved_seed: Some(p.resolved_seed),
                    resolved_generation_json: None,
                    content_hash: p.content_hash.as_ref().map(|h| h.as_str().to_string()),
                    status: "completed".to_string(),
                    source_run_id: prepared.source_run_id.clone(),
                    audio_artifact_ref: Some(row.audio_artifact_ref.clone()),
                    cache_hit: true,
                    duration_ms: None,
                    started_at: Some(Utc::now().timestamp()),
                    finished_at: Some(Utc::now().timestamp()),
                    failure_category: None,
                    failure_detail: None,
                    edit_chain_json: None,
                    derived_artifact_ref: None,
                    updated_at: None,
                    line_id: p.line_id.clone(),
                    line_inputs_json: p.line_inputs_json.clone(),
                }
            } else {
                UtteranceRow {
                    utterance_id: p.utterance_id.clone(),
                    run_id: run_id.clone(),
                    global_index: p.global_index,
                    character_display: p.character_display.clone(),
                    character_sanitised: p.character_sanitised.clone(),
                    character_index: p.character_index,
                    text: p.text.clone(),
                    source_line_number: p.global_index,
                    inline_overrides_json: "{}".to_string(),
                    legacy_emotion_ref: None,
                    resolved_mapping_id: None,
                    resolved_speaker_voice_asset_id: None,
                    resolved_emotion_mode: Some("none".to_string()),
                    resolved_emotion_payload_json: None,
                    resolved_seed: Some(p.resolved_seed),
                    resolved_generation_json: None,
                    content_hash: p.content_hash.as_ref().map(|h| h.as_str().to_string()),
                    status: "queued".to_string(),
                    source_run_id: prepared.source_run_id.clone(),
                    audio_artifact_ref: None,
                    cache_hit: false,
                    duration_ms: None,
                    started_at: None,
                    finished_at: None,
                    failure_category: None,
                    failure_detail: None,
                    edit_chain_json: None,
                    derived_artifact_ref: None,
                    updated_at: None,
                    line_id: p.line_id.clone(),
                    line_inputs_json: p.line_inputs_json.clone(),
                }
            }
        })
        .collect();
    repos.utterances.insert_many(&utterance_rows).await?;

    // Fire SegmentCompleted SSE events up-front for cache hits so the
    // frontend's progress table fills immediately without waiting for the
    for plan in &prepared.utterances {
        let is_hit = plan
            .content_hash
            .as_ref()
            .map(|h| hit_by_hash.contains_key(h.as_str()))
            .unwrap_or(false);
        if is_hit {
            let _ = tx.send(crate::dispatcher::RunEvent::SegmentCompleted {
                run_id: run_id.as_str().to_string(),
                utterance_id: plan.utterance_id.as_str().to_string(),
                global_index: plan.global_index,
                duration_ms: 0,
            });
        }
    }

    // Race-safe queued → running transition. If a cancel arrived between
    // `insert_many` (above) and this call, the row is already in
    let started = repos
        .runs
        .set_started_guarded(run_id, Utc::now().timestamp())
        .await?;
    if !started {
        // Mirror the cancel cleanup that runs after the dispatch loop:
        // mark any queued utterances cancelled so reads of the run row's
        let utts = repos
            .utterances
            .list_by_run(run_id)
            .await
            .unwrap_or_default();
        for u in utts {
            if u.status == "queued" {
                if let Err(err) = repos
                    .utterances
                    .update_status(&u.utterance_id, "cancelled")
                    .await
                {
                    tracing::warn!(
                        target: "emotion_tts::dispatch",
                        utterance_id = u.utterance_id.as_str(),
                        error = %err,
                        "failed to mark queued utterance cancelled after lost set_started race"
                    );
                }
            }
        }
        return Ok("cancelled".to_string());
    }

    // Record synthesis start separately from dispatch and lease acquisition.
    tracing::info!(
        target: "emotion_tts::dispatch",
        run_id = %run_id.as_str(),
        deployment_id = %qrun.deployment_id,
        lifecycle = "started",
        utterance_count = prepared.utterances.len(),
        cache_hits = hit_by_hash.len(),
        "run started"
    );

    let mut notifications = client.lease().subscribe_notifications().await;

    // Filter the batch payload to miss segments only — cache hits have
    // already been inserted as `completed` and don't need synthesis.
    let miss_segment_ids: std::collections::HashSet<String> = prepared
        .utterances
        .iter()
        .filter(|p| {
            p.content_hash
                .as_ref()
                .map(|h| !hit_by_hash.contains_key(h.as_str()))
                .unwrap_or(true)
        })
        .map(|p| p.utterance_id.as_str().to_string())
        .collect();

    let mut batch_input = prepared.batch_input.clone();
    batch_input
        .segments
        .retain(|s| miss_segment_ids.contains(&s.segment_id));

    // Drain per-segment notifications while the batch RPC is in flight.
    let segment_total = batch_input.segments.len();
    let segment_lookup: std::collections::HashMap<String, i64> = prepared
        .utterances
        .iter()
        .map(|p| (p.utterance_id.as_str().to_string(), p.global_index))
        .collect();

    let cancel = qrun.cancel.clone();
    let tx_for_drain = tx.clone();
    let repos_for_drain = repos.clone();
    let segment_lookup_drain = segment_lookup.clone();
    let drain = tokio::spawn(async move {
        let mut completed = 0usize;
        let mut failed = 0usize;
        loop {
            tokio::select! {
                biased;
                _ = cancel.cancelled() => break,
                next = notifications.next() => {
                    let Some(env) = next else { break };
                    forward_notification(
                        env,
                        &tx_for_drain,
                        &repos_for_drain,
                        &segment_lookup_drain,
                        &mut completed,
                        &mut failed,
                    ).await;
                    if completed + failed >= segment_total {
                        break;
                    }
                }
            }
        }
        (completed, failed)
    });

    let batch_op = BatchSynthesizeOperator::new(Arc::new(client.clone()));
    let rpc_result: crate::domain::Result<BatchOutput> = if batch_input.segments.is_empty() {
        // All segments were cache hits — skip the worker RPC entirely.
        Ok(BatchOutput {
            request_id: batch_input.request_id.clone(),
            status: "ok".into(),
            segments: vec![],
        })
    } else if qrun.cancel.is_cancelled() {
        Err(EmotionTtsError::Conflict("run cancelled".into()))
    } else {
        let batch = batch_op.execute(batch_input.clone());
        tokio::pin!(batch);
        tokio::select! {
            biased;
            // Poll the batch send before cancellation can enqueue its control request.
            result = &mut batch => result,
            _ = qrun.cancel.cancelled() => {
                // Acknowledgement only requests cancellation; retain the queue slot until
                // the original batch exits, with its existing transport timeout intact.
                let params = serde_json::json!({"request_id": batch_input.request_id});
                let cancel = client.call::<_, serde_json::Value>("cancel", &params);
                let (result, _) = tokio::join!(biased; &mut batch, cancel);
                result
            }
        }
    };

    if matches!(&rpc_result, Err(EmotionTtsError::Timeout { .. })) {
        drain.abort();
        lease_provider.stop().await?;
    }

    // Bound trailing notification drain time, then abort to prevent late writes.
    let mut drain = drain;
    if tokio::time::timeout(Duration::from_secs(2), &mut drain)
        .await
        .is_err()
    {
        drain.abort();
        let _ = drain.await;
    }

    // The terminal reply is authoritative when cancellation stopped notification delivery.
    let batch_committed = match &rpc_result {
        Ok(output) => reconcile_completed_batch(repos, tx, &batch_input, output).await?,
        Err(_) => false,
    };

    if qrun.cancel.is_cancelled() && !batch_committed {
        // Mark in-flight utterances as cancelled so the recomputed
        // terminal status (above) and any future read of the run reflect
        let utts = repos
            .utterances
            .list_by_run(run_id)
            .await
            .unwrap_or_default();
        for u in utts {
            if u.status == "running" || u.status == "queued" {
                if let Err(err) = repos
                    .utterances
                    .update_status(&u.utterance_id, "cancelled")
                    .await
                {
                    tracing::warn!(
                        target: "emotion_tts::dispatch",
                        utterance_id = u.utterance_id.as_str(),
                        error = %err,
                        "failed to mark in-flight utterance cancelled"
                    );
                }
            }
        }
        return Ok("cancelled".to_string());
    }

    let _output = rpc_result?;

    // Test-line runs are single-segment fast-lane previews — they MUST
    // NOT pollute the cache (the user is iterating on a line, each run
    let is_test_line = prepared.run.kind == "test_line";

    // `read_only_cache` is the policy a user picks when they want to
    // benefit from existing cache rows but not pollute the table with
    let policy_writes_cache = matches!(
        prepared.run.cache_policy.as_str(),
        "use_cache" | "force_regenerate"
    );

    // Insert new cache rows for completed miss segments so future runs
    // with the same hash can be served from cache. Duplicate inserts
    let now = Utc::now().timestamp();
    let utts_after = repos.utterances.list_by_run(run_id).await?;
    if !is_test_line && policy_writes_cache {
        for u in &utts_after {
            if u.cache_hit {
                continue;
            }
            if u.status != "completed" {
                continue;
            }
            let Some(hash_str) = u.content_hash.clone() else {
                continue;
            };
            let Some(audio_ref) = u.audio_artifact_ref.clone() else {
                continue;
            };
            let hash = match crate::domain::ContentHash::from_hex(hash_str) {
                Ok(h) => h,
                Err(_) => continue,
            };
            let cache_row = crate::storage::repo_traits::SynthesisCacheRow {
                content_hash: hash,
                audio_artifact_ref: audio_ref,
                extension_version: extension_version.to_string(),
                runtime_version: runtime_meta
                    .as_ref()
                    .map_or(
                        crate::backend_client::FALLBACK_RUNTIME_VERSION,
                        crate::backend_client::HandshakeInfo::runtime_version_for_cache,
                    )
                    .to_string(),
                model_version: runtime_meta
                    .as_ref()
                    .map_or(
                        crate::backend_client::FALLBACK_MODEL_VERSION,
                        crate::backend_client::HandshakeInfo::model_version_for_cache,
                    )
                    .to_string(),
                size_bytes: 0,
                hit_count: 0,
                created_at: now,
                last_hit_at: now,
            };
            if let Err(e) = repos.cache.insert(&cache_row).await {
                tracing::debug!(
                    target: "emotion_tts::dispatch",
                    error = %e,
                    "cache insert failed (likely duplicate)"
                );
            }
        }
    }

    // Recompute terminal status from utterance rows — the most reliable
    // source given that not every notification is guaranteed to arrive.
    let utts = repos.utterances.list_by_run(run_id).await?;
    let mut completed = 0;
    let mut failed = 0;
    for u in &utts {
        match u.status.as_str() {
            "completed" => completed += 1,
            "failed" => failed += 1,
            _ => {}
        }
    }
    let status = if failed == 0 && completed == utts.len() {
        "completed"
    } else if completed == 0 {
        "failed"
    } else {
        "partial"
    };

    if !is_test_line && (status == "completed" || status == "partial") && artifact_store.is_some() {
        let store = artifact_store.clone().unwrap();
        match crate::dispatcher::export::write_export_zip(
            repos,
            run_id,
            &prepared.utterances,
            extension_version,
            store,
        )
        .await
        {
            Ok(export_id) => {
                tracing::info!(
                    target: "emotion_tts::dispatch",
                    run_id = run_id.as_str(),
                    export_id = export_id.as_str(),
                    "export ZIP written"
                );
            }
            Err(err) => {
                tracing::warn!(
                    target: "emotion_tts::dispatch",
                    run_id = run_id.as_str(),
                    error = %err,
                    "export ZIP build failed — audio files still on disk"
                );
            }
        }
    }

    Ok(status.to_string())
}

async fn reconcile_completed_batch(
    repos: &Repos,
    tx: &crate::dispatcher::RunEventSender,
    input: &crate::operators::batch_synthesize::Input,
    output: &BatchOutput,
) -> crate::domain::Result<bool> {
    if output.request_id != input.request_id {
        return Ok(false);
    }
    let expected: std::collections::HashMap<_, _> = input
        .segments
        .iter()
        .map(|segment| (segment.segment_id.as_str(), segment))
        .collect();
    let mut committed = std::collections::HashSet::new();
    for outcome in &output.segments {
        let Some(segment) = expected.get(outcome.segment_id.as_str()) else {
            continue;
        };
        let Some(path) = outcome.output_path_abs.as_deref() else {
            continue;
        };
        if outcome.status != "completed"
            || Path::new(path) != Path::new(&segment.output_target_abs)
            || !committed.insert(outcome.segment_id.as_str())
        {
            continue;
        }
        let id = crate::domain::UtteranceId::try_from(outcome.segment_id.as_str())?;
        let row = repos.utterances.get(&id).await?;
        if row.is_some_and(|row| {
            row.status == "completed"
                && row.audio_artifact_ref.as_deref() == Some(path)
                && row.duration_ms == outcome.duration_ms
        }) {
            continue;
        }
        repos
            .utterances
            .mark_completed(&id, path, false, outcome.duration_ms)
            .await?;
        let _ = tx.send(RunEvent::SegmentCompleted {
            run_id: input.run_id.clone(),
            utterance_id: outcome.segment_id.clone(),
            global_index: segment.global_index,
            duration_ms: outcome.duration_ms.unwrap_or(0),
        });
    }
    Ok(output.status == "completed" && !expected.is_empty() && committed.len() == expected.len())
}

async fn forward_notification(
    env: NotificationEnvelope,
    tx: &crate::dispatcher::RunEventSender,
    repos: &Repos,
    lookup: &std::collections::HashMap<String, i64>,
    completed: &mut usize,
    failed: &mut usize,
) {
    // Worker payload conventions: notifications are camelCase per the
    // worker's `synthesis.py::_emit_*` builders. We translate to our
    let segment_id = env
        .params
        .get("segmentId")
        .and_then(|v| v.as_str())
        .unwrap_or_default()
        .to_string();
    let global_index = lookup.get(&segment_id).copied().unwrap_or(-1);
    let run_id_str = env
        .params
        .get("runId")
        .and_then(|v| v.as_str())
        .unwrap_or_default()
        .to_string();

    match env.method.as_str() {
        "segment_started" => {
            if let Ok(uid) = crate::domain::UtteranceId::try_from(segment_id.as_str()) {
                if let Err(err) = repos.utterances.update_status(&uid, "running").await {
                    tracing::warn!(
                        target: "emotion_tts::dispatch",
                        utterance_id = uid.as_str(),
                        error = %err,
                        "failed to persist segment_started status — terminal status may be incorrect"
                    );
                }
            }
            let _ = tx.send(RunEvent::SegmentStarted {
                run_id: run_id_str,
                utterance_id: segment_id,
                global_index,
            });
        }
        "segment_completed" => {
            let duration_ms = env
                .params
                .get("durationMs")
                .and_then(|v| v.as_i64())
                .unwrap_or(0);
            let audio_ref = env
                .params
                .get("outputPathAbs")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .to_string();
            if let Ok(uid) = crate::domain::UtteranceId::try_from(segment_id.as_str()) {
                if let Err(err) = repos
                    .utterances
                    .mark_completed(&uid, &audio_ref, false, Some(duration_ms))
                    .await
                {
                    tracing::warn!(
                        target: "emotion_tts::dispatch",
                        utterance_id = uid.as_str(),
                        error = %err,
                        "failed to persist segment_completed status — terminal status may be incorrect"
                    );
                }
            }
            *completed += 1;
            let _ = tx.send(RunEvent::SegmentCompleted {
                run_id: run_id_str,
                utterance_id: segment_id,
                global_index,
                duration_ms,
            });
        }
        "segment_failed" => {
            let failure_category = env
                .params
                .get("failureCategory")
                .and_then(|v| v.as_str())
                .unwrap_or("synthesis_failed")
                .to_string();
            let failure_detail = env
                .params
                .get("failureDetail")
                .and_then(|v| v.as_str())
                .map(|s| s.to_string());
            if let Ok(uid) = crate::domain::UtteranceId::try_from(segment_id.as_str()) {
                if let Err(err) = repos.utterances.update_status(&uid, "failed").await {
                    tracing::warn!(
                        target: "emotion_tts::dispatch",
                        utterance_id = uid.as_str(),
                        error = %err,
                        "failed to persist segment_failed status — terminal status may be incorrect"
                    );
                }
            }
            *failed += 1;
            let _ = tx.send(RunEvent::SegmentFailed {
                run_id: run_id_str,
                utterance_id: segment_id,
                global_index,
                failure_category,
                failure_detail,
            });
        }
        _ => {
            // Other notifications (model.load.progress, log, warning) are
            // not part of the SSE contract — drop them.
        }
    }
}
