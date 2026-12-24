//! `POST /deployments/{id}/scene-exports` — one ZIP from chosen takes, in order.

use std::sync::Arc;

use axum::extract::{Path, State};
use axum::http::StatusCode;
use axum::response::{IntoResponse, Json, Response};
use axum::routing::post;
use axum::Router;
use serde::Deserialize;
use serde_json::json;

use crate::dispatcher::scene_export::export_scene;
use crate::domain::{DeploymentId, ExportId, Result};
use crate::host_contract::HostArtifactStore;
use crate::router::artifacts::not_configured_response;
use crate::storage::Repos;

#[derive(Clone)]
pub struct SceneExportsState {
    pub repos: Repos,
    pub artifact_store: Option<Arc<dyn HostArtifactStore>>,
    pub extension_version: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SceneExportBody {
    utterance_ids: Vec<String>,
}

pub fn router(state: SceneExportsState) -> Router {
    Router::new()
        .route(
            "/deployments/{deployment_id}/scene-exports",
            post(create_scene_export),
        )
        .with_state(state)
}

async fn create_scene_export(
    State(state): State<SceneExportsState>,
    Path(deployment_id): Path<String>,
    Json(body): Json<SceneExportBody>,
) -> Response {
    let Some(store) = state.artifact_store.clone() else {
        return not_configured_response();
    };
    match create(&state, store.as_ref(), &deployment_id, &body.utterance_ids).await {
        Ok(export_id) => {
            let reply = json!({
                "exportId": export_id.as_str(),
                "lineCount": body.utterance_ids.len(),
            });
            (StatusCode::CREATED, Json(reply)).into_response()
        }
        Err(err) => err.into_response(),
    }
}

async fn create(
    state: &SceneExportsState,
    store: &dyn HostArtifactStore,
    deployment_id: &str,
    utterance_ids: &[String],
) -> Result<ExportId> {
    let deployment_id = DeploymentId::try_from(deployment_id)?;
    export_scene(
        &state.repos,
        store,
        &deployment_id,
        utterance_ids,
        &state.extension_version,
    )
    .await
}
