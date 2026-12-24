//! Bundle chosen takes, possibly from different runs, into one export ZIP.

use std::collections::{HashMap, HashSet};

use chrono::Utc;
use sqlx::sqlite::SqliteRow;
use sqlx::{QueryBuilder, Row, Sqlite};

use crate::dispatcher::export::{store_export, ExportTarget};
use crate::domain::emotion::EmotionSource;
use crate::domain::filenames::build_filename;
use crate::domain::manifest::{build_manifest, ManifestEntry};
use crate::domain::{DeploymentId, EmotionTtsError, ExportId, Result};
use crate::host_contract::HostArtifactStore;
use crate::operators::export_bundle::SegmentFile;
use crate::storage::Repos;

/// The video importer accepts 5000 files, and the bundle adds a manifest and an index.
const MAX_SCENE_LINES: usize = 4998;
const IDS_PER_QUERY: usize = 500;

struct Take {
    utterance_id: String,
    run_id: String,
    character_display: String,
    character_sanitised: String,
    text: String,
    resolved_seed: Option<i64>,
    content_hash: Option<String>,
    duration_ms: Option<i64>,
    cache_hit: bool,
    audio_ref: String,
    output_format: String,
    speed_factor: f64,
    speed_mode: String,
}

pub async fn export_scene(
    repos: &Repos,
    store: &dyn HostArtifactStore,
    deployment_id: &DeploymentId,
    utterance_ids: &[String],
    extension_version: &str,
) -> Result<ExportId> {
    validate_selection(utterance_ids)?;
    let takes = fetch_takes(repos, deployment_id, utterance_ids).await?;
    let (entries, segment_files) = bundle_contents(store, &takes).await?;

    let export_id = ExportId::new();
    let first = &takes[0];
    let manifest = build_manifest(
        export_id.as_str(),
        deployment_id.as_str(),
        extension_version,
        first.output_format.as_str(),
        first.speed_factor,
        first.speed_mode.as_str(),
        None,
        None,
        None,
        Utc::now().timestamp(),
        entries,
    );
    let target = ExportTarget {
        export_id: export_id.clone(),
        deployment_id: deployment_id.clone(),
        run_id: None,
        utterance_count: i64::try_from(takes.len()).unwrap_or(i64::MAX),
        partial: false,
    };
    store_export(repos, store, target, manifest, segment_files).await?;
    Ok(export_id)
}

fn validate_selection(utterance_ids: &[String]) -> Result<()> {
    if utterance_ids.is_empty() || utterance_ids.len() > MAX_SCENE_LINES {
        return Err(EmotionTtsError::validation(format!(
            "utteranceIds must hold 1 to {MAX_SCENE_LINES} ids"
        )));
    }
    let unique: HashSet<&String> = utterance_ids.iter().collect();
    if unique.len() != utterance_ids.len() {
        return Err(EmotionTtsError::validation("utteranceIds has duplicates"));
    }
    Ok(())
}

/// Takes in request order; any id outside this deployment's playable audio is a 404.
async fn fetch_takes(
    repos: &Repos,
    deployment_id: &DeploymentId,
    utterance_ids: &[String],
) -> Result<Vec<Take>> {
    let mut found: HashMap<String, Take> = HashMap::with_capacity(utterance_ids.len());
    for chunk in utterance_ids.chunks(IDS_PER_QUERY) {
        let mut query = takes_query(deployment_id, chunk);
        for row in query.build().fetch_all(&repos.pool).await? {
            let take = map_take(&row)?;
            found.insert(take.utterance_id.clone(), take);
        }
    }
    utterance_ids
        .iter()
        .map(|id| {
            found
                .remove(id)
                .ok_or_else(|| EmotionTtsError::not_found(format!("artifact {id}")))
        })
        .collect()
}

fn takes_query<'a>(
    deployment_id: &'a DeploymentId,
    utterance_ids: &'a [String],
) -> QueryBuilder<'a, Sqlite> {
    let mut query = QueryBuilder::new(
        "SELECT u.utterance_id, u.run_id, u.character_display, u.character_sanitised, u.text, \
                u.resolved_seed, u.content_hash, u.duration_ms, u.cache_hit, \
                COALESCE(u.derived_artifact_ref, u.audio_artifact_ref) AS audio_ref, \
                r.output_format, r.speed_factor, r.speed_mode \
         FROM ext_emotion_tts__utterances u \
         INNER JOIN ext_emotion_tts__runs r ON r.run_id = u.run_id \
         WHERE u.status = 'completed' AND u.audio_artifact_ref IS NOT NULL \
           AND r.deployment_id = ",
    );
    query.push_bind(deployment_id.as_str());
    query.push(" AND u.utterance_id IN (");
    let mut ids = query.separated(", ");
    for id in utterance_ids {
        ids.push_bind(id.as_str());
    }
    query.push(")");
    query
}

fn map_take(row: &SqliteRow) -> Result<Take> {
    Ok(Take {
        utterance_id: row.try_get("utterance_id")?,
        run_id: row.try_get("run_id")?,
        character_display: row.try_get("character_display")?,
        character_sanitised: row.try_get("character_sanitised")?,
        text: row.try_get("text")?,
        resolved_seed: row.try_get("resolved_seed")?,
        content_hash: row.try_get("content_hash")?,
        duration_ms: row.try_get("duration_ms")?,
        cache_hit: row.try_get::<i64, _>("cache_hit")? != 0,
        audio_ref: row.try_get("audio_ref")?,
        output_format: row.try_get("output_format")?,
        speed_factor: row.try_get("speed_factor")?,
        speed_mode: row.try_get("speed_mode")?,
    })
}

async fn bundle_contents(
    store: &dyn HostArtifactStore,
    takes: &[Take],
) -> Result<(Vec<ManifestEntry>, Vec<SegmentFile>)> {
    let mut lines_by_speaker: HashMap<String, i64> = HashMap::new();
    let mut entries = Vec::with_capacity(takes.len());
    let mut segment_files = Vec::with_capacity(takes.len());
    for (global_index, take) in (1_i64..).zip(takes) {
        let speaker = take.character_display.to_lowercase();
        let character_index = lines_by_speaker.entry(speaker).or_insert(0);
        *character_index += 1;
        let filename = build_filename(
            global_index,
            &take.character_display,
            *character_index,
            &take.output_format,
        )
        .filename;
        segment_files.push(SegmentFile {
            filename: filename.clone(),
            source_path_abs: existing_audio(store, take, global_index).await?,
        });
        entries.push(manifest_entry(
            take,
            global_index,
            *character_index,
            filename,
        ));
    }
    Ok((entries, segment_files))
}

async fn existing_audio(
    store: &dyn HostArtifactStore,
    take: &Take,
    line_number: i64,
) -> Result<String> {
    let path = store.resolve_path(&take.audio_ref).await?;
    if tokio::fs::try_exists(&path).await.unwrap_or(false) {
        return Ok(path);
    }
    Err(EmotionTtsError::Conflict(format!(
        "the audio of line {line_number} is no longer on disk — retake that line"
    )))
}

fn manifest_entry(
    take: &Take,
    global_index: i64,
    character_index: i64,
    filename: String,
) -> ManifestEntry {
    ManifestEntry {
        global_index,
        character_display: take.character_display.clone(),
        character_sanitised: take.character_sanitised.clone(),
        character_index,
        text: take.text.clone(),
        resolved_mapping_id: None,
        resolved_emotion_mode: None,
        resolved_emotion_source: EmotionSource::None,
        resolved_seed: take.resolved_seed,
        content_hash: take.content_hash.clone(),
        status: "completed".into(),
        source_run_id: Some(take.run_id.clone()),
        cache_hit: take.cache_hit,
        audio_artifact_ref: Some(take.audio_ref.clone()),
        duration_ms: take.duration_ms,
        filename: Some(filename),
        failure_category: None,
        reference_variant: None,
        alignment: None,
    }
}
