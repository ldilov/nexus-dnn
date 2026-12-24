#[path = "fixtures/takes.rs"]
mod takes;

use std::sync::{Arc, Mutex};
use std::time::Duration;

use async_trait::async_trait;
use axum::http::{Method, StatusCode};
use emotion_tts_extension::backend_client::{LeaseFactory, LeaseProvider};
use emotion_tts_extension::dispatcher::{spawn_dispatcher, RunChannelRegistry};
use emotion_tts_extension::domain::{DeploymentId, RunId, RuntimeLeaseId, VoiceAssetId};
use emotion_tts_extension::host_contract::{
    BackendRuntimeLease, LeaseError, LeaseState, NotificationStream, SharedLease,
};
use emotion_tts_extension::storage::repo_traits::{UtteranceRow, VoiceAssetRow};
use serde_json::{json, Value};
use takes::{utterance, Harness};

async fn takes_of(h: &Harness, dep: &DeploymentId) -> Vec<Value> {
    let reply = h.get(&format!("/deployments/{}/takes", dep.as_str())).await;
    assert_eq!(reply.status, StatusCode::OK);
    reply.json["takes"].as_array().unwrap().clone()
}

fn take_row(run: &RunId, index: i64, line: &str, finished_at: i64) -> UtteranceRow {
    UtteranceRow {
        line_id: Some(line.into()),
        line_inputs_json: Some(format!("{{ \"n\": {index} }}")),
        resolved_seed: Some(index),
        finished_at: Some(finished_at),
        ..utterance(run, index, "blobs/a.wav")
    }
}

fn texts(takes: &[Value]) -> Vec<&str> {
    takes.iter().map(|t| t["text"].as_str().unwrap()).collect()
}

async fn create_run(h: &Harness, dep: &DeploymentId, segment: Value) -> takes::Reply {
    let body = json!({"script": "", "outputFormat": "wav", "prebuiltSegments": [segment]});
    h.post(&format!("/deployments/{}/runs", dep.as_str()), body)
        .await
}

#[tokio::test]
async fn returns_stored_fields_of_each_take() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    let id = h.insert(take_row(&run, 7, "intro", 500)).await;

    let takes = takes_of(&h, &dep).await;

    assert_eq!(
        takes,
        vec![json!({
            "utteranceId": id.as_str(), "lineId": "intro", "text": "line 7", "seed": 7,
            "inputs": "{ \"n\": 7 }", "durationMs": 1000, "finishedAt": 500, "edited": false
        })]
    );
}

#[tokio::test]
async fn lists_newest_first_and_breaks_ties_by_latest_insertion() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    h.insert(take_row(&run, 1, "a", 200)).await;
    h.insert(take_row(&run, 2, "a", 100)).await;
    h.insert(take_row(&run, 3, "b", 200)).await;

    let takes = takes_of(&h, &dep).await;

    assert_eq!(texts(&takes), ["line 3", "line 1", "line 2"]);
}

#[tokio::test]
async fn keeps_only_the_hundred_newest_takes_of_each_line() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    for i in 1..=103 {
        h.insert(take_row(&run, i, "busy", i)).await;
    }
    h.insert(take_row(&run, 104, "quiet", 0)).await;

    let takes = takes_of(&h, &dep).await;

    let busy: Vec<i64> = takes
        .iter()
        .filter(|t| t["lineId"] == "busy")
        .map(|t| t["seed"].as_i64().unwrap())
        .collect();
    assert_eq!(busy, (4..=103).rev().collect::<Vec<i64>>());
    assert_eq!(takes.len(), 101);
}

#[tokio::test]
async fn skips_utterances_without_line_id_audio_or_completion() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    h.insert(utterance(&run, 1, "blobs/a.wav")).await;
    h.insert(UtteranceRow {
        status: "failed".into(),
        ..take_row(&run, 2, "a", 1)
    })
    .await;
    h.insert(UtteranceRow {
        audio_artifact_ref: None,
        ..take_row(&run, 3, "a", 1)
    })
    .await;

    assert!(takes_of(&h, &dep).await.is_empty());
}

#[tokio::test]
async fn hides_takes_of_other_deployments() {
    let h = Harness::new().await;
    let mine = h.deployment().await;
    let theirs = h.deployment().await;
    let run = h.run(&theirs, "wav").await;
    h.insert(take_row(&run, 1, "a", 1)).await;

    assert!(takes_of(&h, &mine).await.is_empty());
    assert_eq!(takes_of(&h, &theirs).await.len(), 1);
}

#[tokio::test]
async fn marks_edited_takes_and_drops_deleted_ones() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    let id = h.insert(take_row(&run, 1, "a", 1)).await;
    h.repos
        .utterances
        .set_derived_artifact_ref(&id, Some("blobs/edit.wav"))
        .await
        .unwrap();
    assert_eq!(takes_of(&h, &dep).await[0]["edited"], true);

    let uri = format!("/deployments/{}/artifacts/{}", dep.as_str(), id.as_str());
    let deleted = h.request(Method::DELETE, &uri, None).await;

    assert_eq!(deleted.status, StatusCode::NO_CONTENT);
    assert!(takes_of(&h, &dep).await.is_empty());
}

#[tokio::test]
async fn run_detail_exposes_line_id_and_seed_or_null() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    h.insert(take_row(&run, 1, "a", 1)).await;
    h.insert(utterance(&run, 2, "blobs/a.wav")).await;

    let uri = format!("/deployments/{}/runs/{}", dep.as_str(), run.as_str());
    let detail = h.get(&uri).await;

    let utts = &detail.json["utterances"];
    assert_eq!(utts[0]["lineId"], "a");
    assert_eq!(utts[0]["resolvedSeed"], 1);
    assert_eq!(utts[1]["lineId"], Value::Null);
    assert_eq!(utts[1]["resolvedSeed"], Value::Null);
}

#[tokio::test]
async fn rejects_invalid_line_fields_before_storing_a_run() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let invalid = [
        json!({"line_id": ""}),
        json!({"line_id": "a".repeat(65)}),
        json!({"line_id": "has space"}),
        json!({"line_id": 5}),
        json!({"seed": -1}),
        json!({"seed": 2_147_483_648_i64}),
        json!({"seed": 1.5}),
        json!({"inputs": "x".repeat(65_537)}),
        json!({"inputs": {"nested": true}}),
    ];
    for fields in invalid {
        let mut segment = json!({"text": "hi", "voice_asset_id": "va"});
        segment
            .as_object_mut()
            .unwrap()
            .extend(fields.as_object().unwrap().clone());

        let reply = create_run(&h, &dep, segment).await;

        assert_eq!(reply.status, StatusCode::BAD_REQUEST, "{fields}");
    }
    let runs = h.repos.runs.list_by_deployment(&dep, 10).await.unwrap();
    assert!(runs.is_empty());
}

#[tokio::test]
async fn accepts_boundary_line_fields_and_requests_without_them() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let segments = [
        json!({"text": "hi", "voice_asset_id": "va"}),
        json!({"text": "hi", "voice_asset_id": "va", "line_id": null, "seed": null, "inputs": null}),
        json!({"text": "hi", "voice_asset_id": "va", "line_id": "A-z_9".repeat(12),
               "seed": 2_147_483_647_i64, "inputs": "x".repeat(65_536)}),
    ];
    for segment in segments {
        let reply = create_run(&h, &dep, segment).await;

        assert_eq!(reply.status, StatusCode::ACCEPTED, "{}", reply.json);
    }
}

#[tokio::test]
async fn accepts_a_long_storyboard_with_full_size_inputs() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let segment = json!({"text": "hi", "voice_asset_id": "va", "line_id": "a",
                         "inputs": "x".repeat(8192)});
    let body = json!({"script": "", "outputFormat": "wav", "prebuiltSegments": vec![segment; 400]});

    let reply = h
        .post(&format!("/deployments/{}/runs", dep.as_str()), body)
        .await;

    assert_eq!(reply.status, StatusCode::ACCEPTED, "{}", reply.json);
}

/// Completes every segment in the terminal RPC reply and records what it was sent.
#[derive(Default)]
struct EchoLease {
    seeds: Mutex<Vec<i64>>,
}

#[async_trait]
impl BackendRuntimeLease for EchoLease {
    fn id(&self) -> RuntimeLeaseId {
        RuntimeLeaseId::new()
    }

    fn state(&self) -> LeaseState {
        LeaseState::Ready
    }

    async fn send_rpc(&self, method: &str, params: Value) -> Result<Value, LeaseError> {
        if method != "synthesize.batch" {
            return Ok(
                json!({"model_family_id": "indextts-2", "model_version": "test",
                             "worker_version": "test"}),
            );
        }
        let mut outcomes = Vec::new();
        for segment in params["segments"].as_array().unwrap() {
            let seed = segment["generation"]["seed"].as_i64().unwrap();
            self.seeds.lock().unwrap().push(seed);
            outcomes.push(
                json!({"segment_id": segment["segment_id"], "status": "completed",
                "output_path_abs": segment["output_target_abs"], "duration_ms": 10}),
            );
        }
        Ok(json!({"request_id": params["request_id"], "status": "ok", "segments": outcomes}))
    }

    async fn subscribe_notifications(&self) -> NotificationStream {
        Box::pin(tokio_stream::iter(Vec::new()))
    }

    async fn release(&self) -> Result<(), LeaseError> {
        Ok(())
    }
}

struct EchoFactory(Arc<EchoLease>);

#[async_trait]
impl LeaseFactory for EchoFactory {
    async fn acquire(&self) -> emotion_tts_extension::domain::Result<SharedLease> {
        Ok(self.0.clone())
    }
}

async fn voice(h: &Harness, dep: &DeploymentId) -> VoiceAssetId {
    let id = VoiceAssetId::new();
    let row: VoiceAssetRow = serde_json::from_value(json!({
        "voice_asset_id": id.as_str(), "deployment_id": dep.as_str(), "display_name": "Ref",
        "kind": "speaker", "audio_artifact_ref": "/tmp/reference.wav",
        "content_sha256": "a".repeat(64), "source_type": "upload", "is_active": true,
        "created_at": 1, "updated_at": 1
    }))
    .unwrap();
    h.repos.voice_assets.insert(&row).await.unwrap();
    id
}

async fn wait_until_completed(h: &Harness, run_id: &str) {
    let run_id = RunId::try_from(run_id).unwrap();
    tokio::time::timeout(Duration::from_secs(5), async {
        loop {
            let run = h.repos.runs.get(&run_id).await.unwrap().unwrap();
            if run.status == "completed" {
                break;
            }
            assert_ne!(run.status, "failed", "{:?}", run.error_detail);
            tokio::time::sleep(Duration::from_millis(10)).await;
        }
    })
    .await
    .unwrap();
}

#[tokio::test]
async fn dispatched_and_resumed_runs_keep_line_id_inputs_and_seed() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let voice = voice(&h, &dep).await;
    let lease = Arc::new(EchoLease::default());
    let provider = Arc::new(LeaseProvider::new(Arc::new(EchoFactory(lease.clone()))));
    let output = tempfile::tempdir().unwrap();
    let dispatcher = spawn_dispatcher(
        h.queue.clone(),
        h.repos.clone(),
        provider,
        Arc::new(RunChannelRegistry::new()),
        None,
        "test",
        output.path().into(),
    );
    let segment = json!({"text": "hi", "voice_asset_id": voice.as_str(), "line_id": "intro",
                         "seed": 1234, "inputs": "{\"v\":1}"});
    let created = create_run(&h, &dep, segment).await;
    let run_id = created.json["runId"].as_str().unwrap().to_string();
    wait_until_completed(&h, &run_id).await;
    sqlx::query("UPDATE ext_emotion_tts__runs SET status = 'partial' WHERE run_id = ?")
        .bind(&run_id)
        .execute(&h.repos.pool)
        .await
        .unwrap();

    let uri = format!("/deployments/{}/runs/{run_id}/resume", dep.as_str());
    let resumed = h.post(&uri, json!({})).await;
    wait_until_completed(&h, resumed.json["runId"].as_str().unwrap()).await;

    let takes = takes_of(&h, &dep).await;
    assert_eq!(takes.len(), 2);
    for take in &takes {
        assert_eq!(take["lineId"], "intro");
        assert_eq!(take["seed"], 1234);
        assert_eq!(take["inputs"], "{\"v\":1}");
    }
    assert!(lease.seeds.lock().unwrap().iter().all(|seed| *seed == 1234));
    dispatcher.abort();
}

#[tokio::test]
async fn script_runs_store_the_resolved_seed_without_a_line_id() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let voice = voice(&h, &dep).await;
    h.repos
        .deployments
        .set_default_voice(&dep, Some(&voice))
        .await
        .unwrap();
    let provider = Arc::new(LeaseProvider::new(Arc::new(EchoFactory(Arc::default()))));
    let output = tempfile::tempdir().unwrap();
    let dispatcher = spawn_dispatcher(
        h.queue.clone(),
        h.repos.clone(),
        provider,
        Arc::new(RunChannelRegistry::new()),
        None,
        "test",
        output.path().into(),
    );
    let body = json!({"script": "hello", "parserMode": "raw_text", "outputFormat": "wav",
                      "baseSeed": 9});

    let created = h
        .post(&format!("/deployments/{}/runs", dep.as_str()), body)
        .await;
    let run_id = created.json["runId"].as_str().expect("run id");
    wait_until_completed(&h, run_id).await;

    let run_id = RunId::try_from(run_id).unwrap();
    let rows = h.repos.utterances.list_by_run(&run_id).await.unwrap();
    assert_eq!(rows[0].resolved_seed, Some(9));
    assert_eq!(rows[0].line_id, None);
    dispatcher.abort();
}
