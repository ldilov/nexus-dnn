//! `GET /deployments/{id}/takes` — recent renders of each storyboard line.

use axum::extract::{Path, State};
use axum::response::{IntoResponse, Json, Response};
use axum::routing::get;
use axum::Router;
use serde_json::{json, Value};
use sqlx::sqlite::SqliteRow;
use sqlx::Row;

use crate::domain::{DeploymentId, Result};
use crate::storage::Repos;

/// High enough that a take the user kept does not drop out behind newer ones.
const TAKES_PER_LINE: i64 = 100;

const TAKES_QUERY: &str = "\
    SELECT * FROM ( \
        SELECT u.utterance_id, u.line_id, u.text, u.resolved_seed, u.line_inputs_json, \
               u.duration_ms, u.finished_at, u.rowid AS insertion_order, \
               u.derived_artifact_ref IS NOT NULL AS edited, \
               ROW_NUMBER() OVER ( \
                   PARTITION BY u.line_id ORDER BY u.finished_at DESC, u.rowid DESC \
               ) AS take_rank \
        FROM ext_emotion_tts__utterances u \
        INNER JOIN ext_emotion_tts__runs r ON r.run_id = u.run_id \
        WHERE r.deployment_id = ? AND u.line_id IS NOT NULL \
          AND u.status = 'completed' AND u.audio_artifact_ref IS NOT NULL \
    ) \
    WHERE take_rank <= ? \
    ORDER BY finished_at DESC, insertion_order DESC";

pub fn router(repos: Repos) -> Router {
    Router::new()
        .route("/deployments/{deployment_id}/takes", get(list_takes))
        .with_state(repos)
}

async fn list_takes(State(repos): State<Repos>, Path(deployment_id): Path<String>) -> Response {
    match fetch_takes(&repos, &deployment_id).await {
        Ok(takes) => Json(json!({ "takes": takes })).into_response(),
        Err(err) => err.into_response(),
    }
}

async fn fetch_takes(repos: &Repos, deployment_id: &str) -> Result<Vec<Value>> {
    let deployment_id = DeploymentId::try_from(deployment_id)?;
    let rows = sqlx::query(TAKES_QUERY)
        .bind(deployment_id.as_str())
        .bind(TAKES_PER_LINE)
        .fetch_all(&repos.pool)
        .await?;
    rows.iter().map(take_json).collect()
}

fn take_json(row: &SqliteRow) -> Result<Value> {
    Ok(json!({
        "utteranceId": row.try_get::<String, _>("utterance_id")?,
        "lineId": row.try_get::<String, _>("line_id")?,
        "text": row.try_get::<String, _>("text")?,
        "seed": row.try_get::<Option<i64>, _>("resolved_seed")?,
        "inputs": row.try_get::<Option<String>, _>("line_inputs_json")?,
        "durationMs": row.try_get::<Option<i64>, _>("duration_ms")?,
        "finishedAt": row.try_get::<Option<i64>, _>("finished_at")?,
        "edited": row.try_get::<bool, _>("edited")?,
    }))
}
