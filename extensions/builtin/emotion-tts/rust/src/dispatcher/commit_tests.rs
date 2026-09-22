use super::*;
use crate::backend_client::LeaseFactory;
use crate::domain::{DeploymentId, RunId, RuntimeLeaseId, VoiceAssetId};
use crate::host_contract::{
    BackendRuntimeLease, LeaseError, LeaseState, NotificationStream, SharedLease,
};
use crate::queue::RunClass;
use crate::storage::repo_traits::{DeploymentRow, RunRow, VoiceAssetRow};
use async_trait::async_trait;
use serde_json::{json, Value};
use tokio_util::sync::CancellationToken;

struct CommitLease {
    id: RuntimeLeaseId,
    cancel: CancellationToken,
    scenario: &'static str,
}

#[async_trait]
impl BackendRuntimeLease for CommitLease {
    fn id(&self) -> RuntimeLeaseId {
        self.id.clone()
    }
    fn state(&self) -> LeaseState {
        LeaseState::Ready
    }
    async fn subscribe_notifications(&self) -> NotificationStream {
        Box::pin(futures::stream::empty())
    }
    async fn release(&self) -> Result<(), LeaseError> {
        Ok(())
    }
    async fn send_rpc(&self, method: &str, params: Value) -> Result<Value, LeaseError> {
        if method == "handshake" {
            return Ok(json!({"model_family_id": "indextts-2"}));
        }
        assert_eq!(method, "synthesize.batch");
        let input = params["segments"].as_array().unwrap();
        let mut segments: Vec<Value> = input.iter().enumerate().map(|(index, segment)| json!({
            "segment_id": segment["segment_id"],
            "status": if self.scenario == "partial" && index == 1 { "cancelled" } else { "completed" },
            "output_path_abs": segment["output_target_abs"],
            "duration_ms": 1000, "sample_rate": 22050,
            "failure_category": null, "failure_detail": null
        })).collect();
        if self.scenario == "wrong_path" {
            segments[0]["output_path_abs"] = json!("unrequested.wav");
        }
        if self.scenario == "duplicate" {
            segments[1] = segments[0].clone();
        }
        self.cancel.cancel();
        Ok(json!({
            "request_id": if self.scenario == "wrong_request" { json!("other") } else { params["request_id"].clone() },
            "status": if self.scenario == "partial" { "partial" } else { "completed" },
            "segments": segments
        }))
    }
}

struct CommitFactory(SharedLease);

#[async_trait]
impl LeaseFactory for CommitFactory {
    async fn acquire(&self) -> crate::domain::Result<SharedLease> {
        Ok(self.0.clone())
    }
}

async fn cancelled_commit(scenario: &'static str) -> (String, Vec<UtteranceRow>, Repos) {
    let pool = sqlx::sqlite::SqlitePoolOptions::new()
        .max_connections(1)
        .connect("sqlite::memory:")
        .await
        .unwrap();
    for migration in crate::MIGRATIONS {
        sqlx::raw_sql(migration.sql).execute(&pool).await.unwrap();
    }
    let repos = Repos::from_pool(pool);
    let dep = DeploymentId::new();
    let voice = VoiceAssetId::new();
    let run_id = RunId::new();
    let deployment: DeploymentRow = serde_json::from_value(json!({
        "deployment_id": dep.as_str(), "host_extension_instance_ref": "host:test",
        "display_name": "Commit race", "default_output_format": "wav",
        "default_speed_factor": 1.0, "default_generation_overrides_json": "{}",
        "created_at": 1, "updated_at": 1
    }))
    .unwrap();
    repos.deployments.insert(&deployment).await.unwrap();
    let voice_row: VoiceAssetRow = serde_json::from_value(json!({
        "voice_asset_id": voice.as_str(), "deployment_id": dep.as_str(), "display_name": "Reference",
        "kind": "speaker", "audio_artifact_ref": "/tmp/reference.wav", "content_sha256": "a".repeat(64),
        "source_type": "upload", "is_active": true, "created_at": 1, "updated_at": 1
    })).unwrap();
    repos.voice_assets.insert(&voice_row).await.unwrap();
    let count = if matches!(scenario, "partial" | "duplicate") {
        2
    } else {
        1
    };
    let prebuilt: Vec<Value> = (0..count)
        .map(|index| {
            json!({
                "text": format!("Passage {index}."), "voice_asset_id": voice.as_str()
            })
        })
        .collect();
    let run: RunRow = serde_json::from_value(json!({
        "run_id": run_id.as_str(), "deployment_id": dep.as_str(), "kind": "batch",
        "status": "queued", "script_snapshot": "Passage.", "parser_mode": "raw_text",
        "generation_settings_json": "{}", "output_format": "wav", "speed_factor": 1.0,
        "speed_mode": "preserve_pitch", "cache_policy": "force_regenerate",
        "seed_strategy": "fixed", "base_seed": 42, "extension_version": "test", "queued_at": 1,
        "prebuilt_segments_json": serde_json::to_string(&prebuilt).unwrap()
    }))
    .unwrap();
    repos.runs.insert(&run).await.unwrap();
    let cancel = CancellationToken::new();
    let provider = Arc::new(LeaseProvider::new(Arc::new(CommitFactory(Arc::new(
        CommitLease {
            id: RuntimeLeaseId::new(),
            cancel: cancel.clone(),
            scenario,
        },
    )))));
    let output = tempfile::tempdir().unwrap();
    process_one(
        QueuedRun {
            run_id: run_id.clone(),
            deployment_id: dep.as_str().into(),
            class: RunClass::Batch,
            cancel,
        },
        repos.clone(),
        provider,
        Arc::new(RunChannelRegistry::new()),
        None,
        "test".into(),
        output.path().to_path_buf(),
        1,
    )
    .await;
    let status = repos.runs.get(&run_id).await.unwrap().unwrap().status;
    let utterances = repos.utterances.list_by_run(&run_id).await.unwrap();
    (status, utterances, repos)
}

#[tokio::test]
async fn final_commit_wins_late_cancel_without_completion_notifications() {
    let (status, utterances, _) = cancelled_commit("complete").await;
    assert_eq!(status, "completed");
    assert_eq!(utterances[0].status, "completed");
    assert!(utterances[0].audio_artifact_ref.is_some());
    assert_eq!(utterances[0].duration_ms, Some(1000));
}

#[tokio::test]
async fn cancellation_keeps_already_committed_segment_metadata() {
    let (status, utterances, _) = cancelled_commit("partial").await;
    assert_eq!(status, "cancelled");
    assert_eq!(utterances[0].status, "completed");
    assert!(utterances[0].audio_artifact_ref.is_some());
    assert_eq!(utterances[1].status, "cancelled");
    assert!(utterances[1].audio_artifact_ref.is_none());
}

#[tokio::test]
async fn untrusted_reply_cannot_override_cancellation() {
    for scenario in ["wrong_path", "wrong_request", "duplicate"] {
        let (status, utterances, _) = cancelled_commit(scenario).await;
        assert_eq!(status, "cancelled", "{scenario}");
        assert!(
            utterances
                .iter()
                .any(|row| row.audio_artifact_ref.is_none()),
            "{scenario}"
        );
    }
}

#[tokio::test]
async fn terminal_reply_preserves_notification_timestamp_and_emits_no_duplicate() {
    use crate::operators::batch_synthesize::{
        BatchOptimisations, Input, SegmentOutcome, SynthesisSegment,
    };
    let (_, utterances, repos) = cancelled_commit("complete").await;
    let row = &utterances[0];
    let path = row.audio_artifact_ref.clone().unwrap();
    let (tx, mut events) = tokio::sync::broadcast::channel(4);
    let lookup = [(row.utterance_id.as_str().to_owned(), row.global_index)]
        .into_iter()
        .collect();
    forward_notification(
        NotificationEnvelope {
            method: "segment_completed".into(),
            params: json!({
                "runId": row.run_id.as_str(), "segmentId": row.utterance_id.as_str(),
                "durationMs": 1000, "outputPathAbs": path
            }),
        },
        &tx,
        &repos,
        &lookup,
        &mut 0,
        &mut 0,
    )
    .await;
    assert!(matches!(
        events.try_recv().unwrap(),
        RunEvent::SegmentCompleted { .. }
    ));
    sqlx::query("UPDATE ext_emotion_tts__utterances SET finished_at = 123 WHERE utterance_id = ?")
        .bind(row.utterance_id.as_str())
        .execute(&repos.pool)
        .await
        .unwrap();
    let input = Input {
        request_id: "committed".into(),
        run_id: row.run_id.as_str().into(),
        deployment_id: "dep".into(),
        optimisations: BatchOptimisations::default(),
        segments: vec![SynthesisSegment {
            segment_id: row.utterance_id.as_str().into(),
            global_index: row.global_index,
            character_display: row.character_display.clone(),
            character_sanitised: row.character_sanitised.clone(),
            character_index: row.character_index,
            text: row.text.clone(),
            speaker_audio_ref_abs: "ref.wav".into(),
            emotion: crate::domain::emotion::EmotionPayload::None,
            generation: json!({}),
            output_target_abs: path.clone(),
        }],
    };
    let output = BatchOutput {
        request_id: input.request_id.clone(),
        status: "completed".into(),
        segments: vec![SegmentOutcome {
            segment_id: row.utterance_id.as_str().into(),
            status: "completed".into(),
            output_path_abs: Some(path),
            duration_ms: Some(1000),
            sample_rate: Some(22050),
            failure_category: None,
            failure_detail: None,
        }],
    };
    assert!(reconcile_completed_batch(&repos, &tx, &input, &output)
        .await
        .unwrap());
    assert!(events.try_recv().is_err());
    assert_eq!(
        repos
            .utterances
            .get(&row.utterance_id)
            .await
            .unwrap()
            .unwrap()
            .finished_at,
        Some(123)
    );
}
