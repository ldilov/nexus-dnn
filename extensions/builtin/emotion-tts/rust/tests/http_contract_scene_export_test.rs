#[path = "fixtures/takes.rs"]
mod takes;

use std::io::{Cursor, Read};

use axum::http::StatusCode;
use emotion_tts_extension::domain::{DeploymentId, ExportId, UtteranceId};
use emotion_tts_extension::storage::repo_traits::UtteranceRow;
use serde_json::{json, Value};
use takes::{utterance, Harness, Reply};
use zip::ZipArchive;

async fn export(h: &Harness, dep: &DeploymentId, ids: &[&str]) -> Reply {
    let uri = format!("/deployments/{}/scene-exports", dep.as_str());
    h.post(&uri, json!({ "utteranceIds": ids })).await
}

async fn download(h: &Harness, reply: &Reply) -> ZipArchive<Cursor<Vec<u8>>> {
    assert_eq!(reply.status, StatusCode::CREATED, "{}", reply.json);
    let id = reply.json["exportId"].as_str().unwrap();
    let zip = h.get(&format!("/exports/{id}/download")).await;
    assert_eq!(zip.status, StatusCode::OK);
    ZipArchive::new(Cursor::new(zip.bytes)).unwrap()
}

fn read(zip: &mut ZipArchive<Cursor<Vec<u8>>>, name: &str) -> String {
    let mut text = String::new();
    zip.by_name(name)
        .unwrap_or_else(|e| panic!("{name}: {e}"))
        .read_to_string(&mut text)
        .unwrap();
    text
}

async fn history_count(h: &Harness, dep: &DeploymentId) -> usize {
    h.repos
        .exports
        .list_by_deployment(dep, 100)
        .await
        .unwrap()
        .len()
}

#[tokio::test]
async fn bundles_takes_from_two_runs_in_requested_order() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let first = h.run(&dep, "wav").await;
    let second = h.run(&dep, "mp3").await;
    let audio_a = h.audio("a.wav").await;
    let audio_b = h.audio("b.mp3").await;
    let audio_c = h.audio("c.wav").await;
    let a = h.insert(utterance(&first, 1, &audio_a)).await;
    let b = h
        .insert(UtteranceRow {
            character_display: "Alice".into(),
            character_sanitised: "Alice".into(),
            resolved_seed: Some(77),
            content_hash: Some("b".repeat(64)),
            duration_ms: Some(2500),
            ..utterance(&second, 1, &audio_b)
        })
        .await;
    let c = h.insert(utterance(&first, 2, &audio_c)).await;

    let reply = export(&h, &dep, &[c.as_str(), b.as_str(), a.as_str()]).await;
    assert_eq!(reply.json["lineCount"], 3);
    let mut zip = download(&h, &reply).await;

    assert_eq!(read(&mut zip, "audio/001_Bob_001.wav"), "c.wav");
    assert_eq!(read(&mut zip, "audio/002_Alice_001.mp3"), "b.mp3");
    assert_eq!(read(&mut zip, "audio/003_Bob_002.wav"), "a.wav");
    assert!(read(&mut zip, "utterances.csv").contains("002_Alice_001.mp3"));
    let manifest: Value = serde_json::from_str(&read(&mut zip, "manifest.json")).unwrap();
    assert_eq!(manifest["run_id"], reply.json["exportId"]);
    assert_eq!(manifest["partial"], false);
    let entry = &manifest["entries"][1];
    assert_eq!(entry["global_index"], 2);
    assert_eq!(entry["status"], "completed");
    assert_eq!(entry["source_run_id"], second.as_str());
    assert_eq!(entry["resolved_seed"], 77);
    assert_eq!(entry["content_hash"], "b".repeat(64));
    assert_eq!(entry["duration_ms"], 2500);

    let export_id = ExportId::try_from(reply.json["exportId"].as_str().unwrap()).unwrap();
    let row = h.repos.exports.get(&export_id).await.unwrap().unwrap();
    assert_eq!(
        (row.run_id, row.partial, row.utterance_count),
        (None, false, 3)
    );
}

#[tokio::test]
async fn prefers_edited_audio_and_reads_absolute_worker_outputs() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    let original = h.audio("original.wav").await;
    let edited = h.audio("edited.wav").await;
    let worker_output = h.store.dir.path().join("worker.wav");
    std::fs::write(&worker_output, "worker").unwrap();
    let a = h
        .insert(UtteranceRow {
            derived_artifact_ref: None,
            ..utterance(&run, 1, &original)
        })
        .await;
    h.repos
        .utterances
        .set_derived_artifact_ref(&a, Some(&edited))
        .await
        .unwrap();
    let b = h
        .insert(utterance(&run, 2, &worker_output.to_string_lossy()))
        .await;

    let reply = export(&h, &dep, &[a.as_str(), b.as_str()]).await;
    let mut zip = download(&h, &reply).await;

    assert_eq!(read(&mut zip, "audio/001_Bob_001.wav"), "edited.wav");
    assert_eq!(read(&mut zip, "audio/002_Bob_002.wav"), "worker");
}

#[tokio::test]
async fn handles_more_ids_than_one_query_chunk() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    let audio = h.audio("a.wav").await;
    let rows: Vec<UtteranceRow> = (1..=1201).map(|i| utterance(&run, i, &audio)).collect();
    h.repos.utterances.insert_many(&rows).await.unwrap();
    let ids: Vec<&str> = rows.iter().rev().map(|r| r.utterance_id.as_str()).collect();

    let reply = export(&h, &dep, &ids).await;

    assert_eq!(reply.status, StatusCode::CREATED, "{}", reply.json);
    assert_eq!(reply.json["lineCount"], 1201);
}

#[tokio::test]
async fn rejects_empty_oversized_and_duplicate_selections() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    let audio = h.audio("a.wav").await;
    let a = h.insert(utterance(&run, 1, &audio)).await;
    let many: Vec<String> = (0..4999)
        .map(|_| UtteranceId::new().as_str().to_string())
        .collect();
    let many: Vec<&str> = many.iter().map(String::as_str).collect();

    for ids in [vec![], many, vec![a.as_str(), a.as_str()]] {
        let reply = export(&h, &dep, &ids).await;

        assert_eq!(reply.status, StatusCode::BAD_REQUEST);
    }
    assert_eq!(history_count(&h, &dep).await, 0);
}

#[tokio::test]
async fn names_the_line_whose_audio_file_is_gone_without_revealing_its_path() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    let audio = h.audio("kept.wav").await;
    let kept = h.insert(utterance(&run, 1, &audio)).await;
    let gone = std::env::temp_dir().join("emotion-tts-no-such-take.wav");
    let lost = h.insert(utterance(&run, 2, &gone.to_string_lossy())).await;

    let reply = export(&h, &dep, &[kept.as_str(), lost.as_str()]).await;

    assert_eq!(reply.status, StatusCode::CONFLICT);
    let body = String::from_utf8_lossy(&reply.bytes).to_string();
    assert!(body.contains("line 2"), "{body}");
    assert!(!body.contains("no-such-take"), "{body}");
    assert_eq!(history_count(&h, &dep).await, 0);
}

#[tokio::test]
async fn stores_nothing_when_any_id_is_not_an_available_take() {
    let h = Harness::new().await;
    let dep = h.deployment().await;
    let other = h.deployment().await;
    let run = h.run(&dep, "wav").await;
    let other_run = h.run(&other, "wav").await;
    let audio = h.audio("a.wav").await;
    let good = h.insert(utterance(&run, 1, &audio)).await;
    let foreign = h.insert(utterance(&other_run, 1, &audio)).await;
    let failed = h
        .insert(UtteranceRow {
            status: "failed".into(),
            ..utterance(&run, 2, &audio)
        })
        .await;
    let silent = h
        .insert(UtteranceRow {
            audio_artifact_ref: None,
            ..utterance(&run, 3, &audio)
        })
        .await;
    let unknown = UtteranceId::new();

    for bad in [
        foreign.as_str(),
        failed.as_str(),
        silent.as_str(),
        unknown.as_str(),
        "not-an-id",
    ] {
        let reply = export(&h, &dep, &[good.as_str(), bad]).await;

        assert_eq!(reply.status, StatusCode::NOT_FOUND, "{bad}");
    }
    assert_eq!(history_count(&h, &dep).await, 0);
}
