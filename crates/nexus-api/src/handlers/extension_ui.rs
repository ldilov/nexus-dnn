use std::collections::{HashMap, HashSet};
use std::path::PathBuf;

use axum::Json;
use axum::body::Body;
use axum::extract::{Path, State};
use axum::http::{HeaderValue, StatusCode, header};
use axum::response::{IntoResponse, Response};
use serde::Serialize;
use sha2::{Digest, Sha256};
use tokio::io::AsyncReadExt;

use nexus_extension::ExtensionRegistry;
use semver::Version;

use crate::AppState;
use crate::handlers::extension_ui_revision::assets_revision;
use crate::handlers::ui_components::{
    CATALOG_SCHEMA_VERSION, ExtensionComponentSummary, ExtensionComponentsEnvelope,
};

#[derive(Serialize)]
struct ApiErrorBody {
    status: &'static str,
    code: &'static str,
    message: String,
}

fn error_response(status: StatusCode, code: &'static str, message: impl Into<String>) -> Response {
    let body = ApiErrorBody {
        status: "error",
        code,
        message: message.into(),
    };
    (status, Json(body)).into_response()
}

pub async fn reload_extension(State(state): State<AppState>, Path(id): Path<String>) -> Response {
    let host_version = Version::new(1, 0, 0);
    let protocol_version = Version::new(1, 0, 0);
    match state
        .extension_registry
        .reload_extension(&id, &host_version, &protocol_version)
    {
        Ok(()) => (StatusCode::OK, Json(ReloadSuccess { status: "ok", id })).into_response(),
        Err(nexus_extension::ExtensionError::ExtensionNotFound(_)) => error_response(
            StatusCode::NOT_FOUND,
            "extension_not_found",
            format!("extension '{id}' is not installed"),
        ),
        Err(nexus_extension::ExtensionError::DuplicateCustomElementTag { .. }) => error_response(
            StatusCode::CONFLICT,
            "duplicate_custom_element_tag",
            format!("reload rejected: '{id}' would collide with a registered tag"),
        ),
        Err(err) => error_response(
            StatusCode::CONFLICT,
            "reload_failed",
            format!("reload of '{id}' failed: {err}"),
        ),
    }
}

#[derive(Serialize)]
struct ReloadSuccess {
    status: &'static str,
    id: String,
}

pub async fn list_extension_components(State(state): State<AppState>) -> Response {
    let host_tags: HashSet<String> = HashSet::new();
    let registrations = match state.extension_registry.collect_custom_elements(&host_tags) {
        Ok(registrations) => registrations,
        Err(error) => {
            tracing::error!(%error, "extension component catalog collection failed");
            return catalog_unavailable();
        }
    };
    let components = match tokio::task::spawn_blocking(move || {
        let mut revisions: HashMap<PathBuf, String> = HashMap::new();
        let mut components = Vec::with_capacity(registrations.len());
        for registration in registrations {
            let revision = match revisions.entry(registration.assets_root_abs.clone()) {
                std::collections::hash_map::Entry::Occupied(entry) => entry.get().clone(),
                std::collections::hash_map::Entry::Vacant(entry) => entry
                    .insert(
                        assets_revision(&registration.assets_root_abs).map_err(|error| {
                            std::io::Error::new(
                                error.kind(),
                                format!(
                                    "cannot read assets for extension {}: {error}",
                                    registration.extension_id,
                                ),
                            )
                        })?,
                    )
                    .clone(),
            };
            components.push(ExtensionComponentSummary {
                asset_href: format!(
                    "/api/v1/extensions/{}/ui/_rev/{revision}/{}",
                    registration.extension_id, registration.module,
                ),
                extension_id: registration.extension_id,
                tag: registration.tag,
                entry: registration.entry,
                asset_revision: Some(revision),
            });
        }
        Ok::<_, std::io::Error>(components)
    })
    .await
    {
        Ok(Ok(components)) => components,
        Ok(Err(error)) => {
            tracing::error!(%error, "extension component content revision failed");
            return catalog_unavailable();
        }
        Err(error) => {
            tracing::error!(%error, "extension component content revision task failed");
            return catalog_unavailable();
        }
    };
    let mut response = Json(ExtensionComponentsEnvelope {
        schema_version: CATALOG_SCHEMA_VERSION.to_string(),
        components,
    })
    .into_response();
    response
        .headers_mut()
        .insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
    response
}

fn catalog_unavailable() -> Response {
    let mut response = error_response(
        StatusCode::INTERNAL_SERVER_ERROR,
        "catalog_unavailable",
        "extension component catalog could not be read; retry later",
    );
    response
        .headers_mut()
        .insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
    response
}

pub async fn serve_extension_asset(
    State(state): State<AppState>,
    Path((id, asset_path)): Path<(String, String)>,
) -> Response {
    if unsafe_asset_path(&asset_path) {
        return error_response(
            StatusCode::BAD_REQUEST,
            "path_escaped_root",
            format!("requested path '{asset_path}' is not permitted"),
        );
    }

    let Some(ext) = state.extension_registry.get_extension(&id) else {
        return error_response(
            StatusCode::NOT_FOUND,
            "extension_not_found",
            format!("extension '{id}' is not installed"),
        );
    };

    let Some(ui) = ext.manifest.ui.as_ref() else {
        return error_response(
            StatusCode::NOT_FOUND,
            "no_ui_assets",
            format!("extension '{id}' declares no UI assets"),
        );
    };
    let Some(assets) = ui.assets.as_ref() else {
        return error_response(
            StatusCode::NOT_FOUND,
            "no_ui_assets",
            format!("extension '{id}' has no ui.assets declaration"),
        );
    };

    let assets_root_abs = match nexus_extension::registry::custom_elements::canonical_assets_root(
        &ext.directory,
        assets,
        &id,
    ) {
        Ok(p) => p,
        Err(_) => {
            return error_response(
                StatusCode::NOT_FOUND,
                "no_ui_assets",
                format!("extension '{id}' assets root is invalid"),
            );
        }
    };

    let asset_path = match unversioned_asset_path(&asset_path, &assets_root_abs) {
        Ok(path) => path,
        Err(()) => {
            return error_response(
                StatusCode::BAD_REQUEST,
                "invalid_asset_revision",
                "extension asset revision prefix is invalid",
            );
        }
    };
    if unsafe_asset_path(asset_path) {
        return error_response(
            StatusCode::BAD_REQUEST,
            "path_escaped_root",
            format!("requested path '{asset_path}' is not permitted"),
        );
    }
    let requested_rel = PathBuf::from(asset_path);
    let candidate = assets_root_abs.join(&requested_rel);
    let canonical = match std::fs::canonicalize(&candidate) {
        Ok(p) => p,
        Err(_) => {
            return error_response(
                StatusCode::NOT_FOUND,
                "asset_not_found",
                format!("asset '{asset_path}' not found in extension '{id}'"),
            );
        }
    };
    if !canonical.starts_with(&assets_root_abs) {
        return error_response(
            StatusCode::BAD_REQUEST,
            "path_escaped_root",
            format!(
                "asset path '{asset_path}' resolved outside the extension assets root via symlink or traversal"
            ),
        );
    }
    let metadata = match std::fs::metadata(&canonical) {
        Ok(m) => m,
        Err(_) => {
            return error_response(
                StatusCode::NOT_FOUND,
                "asset_not_found",
                format!("asset '{asset_path}' metadata unavailable"),
            );
        }
    };
    if !metadata.is_file() {
        return error_response(
            StatusCode::NOT_FOUND,
            "asset_not_found",
            format!("asset '{asset_path}' is not a file"),
        );
    }

    let mut file = match tokio::fs::File::open(&canonical).await {
        Ok(f) => f,
        Err(_) => {
            return error_response(
                StatusCode::NOT_FOUND,
                "asset_not_found",
                format!("asset '{asset_path}' could not be opened"),
            );
        }
    };
    let mut bytes = Vec::new();
    if file.read_to_end(&mut bytes).await.is_err() {
        return error_response(
            StatusCode::INTERNAL_SERVER_ERROR,
            "read_failed",
            format!("failed to read asset '{asset_path}'"),
        );
    }

    let content_type = guess_content_type(&canonical);
    let etag = format!("W/\"{:x}\"", Sha256::digest(&bytes));
    let content_length = bytes.len();
    let mut resp = Response::new(Body::from(bytes));
    resp.headers_mut().insert(
        header::CONTENT_TYPE,
        HeaderValue::from_str(content_type)
            .unwrap_or(HeaderValue::from_static("application/octet-stream")),
    );
    resp.headers_mut()
        .insert(header::CONTENT_LENGTH, HeaderValue::from(content_length));
    resp.headers_mut()
        .insert(header::CACHE_CONTROL, HeaderValue::from_static("no-cache"));
    if let Ok(value) = HeaderValue::from_str(&etag) {
        resp.headers_mut().insert(header::ETAG, value);
    }
    resp
}

fn unsafe_asset_path(asset_path: &str) -> bool {
    asset_path.contains("..")
        || asset_path.contains('\0')
        || asset_path.starts_with('/')
        || asset_path.starts_with('\\')
}

fn unversioned_asset_path<'a>(
    asset_path: &'a str,
    assets_root: &std::path::Path,
) -> Result<&'a str, ()> {
    if asset_path == "_rev" {
        return Err(());
    }
    let Some(versioned) = asset_path.strip_prefix("_rev/") else {
        return Ok(asset_path);
    };
    if std::fs::canonicalize(assets_root.join(asset_path)).is_ok_and(|path| path.is_file()) {
        return Ok(asset_path);
    }
    let (revision, path) = versioned.split_once('/').ok_or(())?;
    if revision.len() != 64
        || !revision.bytes().all(|byte| byte.is_ascii_hexdigit())
        || path.is_empty()
    {
        return Err(());
    }
    Ok(path)
}

fn guess_content_type(path: &std::path::Path) -> &'static str {
    let name = path
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or("")
        .to_ascii_lowercase();
    if name.ends_with(".js") || name.ends_with(".mjs") || name.ends_with(".esm.js") {
        "text/javascript; charset=utf-8"
    } else if name.ends_with(".css") {
        "text/css; charset=utf-8"
    } else if name.ends_with(".json") {
        "application/json; charset=utf-8"
    } else if name.ends_with(".html") || name.ends_with(".htm") {
        "text/html; charset=utf-8"
    } else if name.ends_with(".svg") {
        "image/svg+xml"
    } else if name.ends_with(".png") {
        "image/png"
    } else if name.ends_with(".wasm") {
        "application/wasm"
    } else {
        "application/octet-stream"
    }
}
