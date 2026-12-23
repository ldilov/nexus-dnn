//! Storage layer — repo traits + SQLite implementations.
//!
//! The extension owns every `ext_emotion_tts__*` table. Access happens via
//! the repo traits in [`repo_traits`]; the SQLite impls are separate files
//! (one per table) to keep each file focused.

pub mod repo_traits;

pub mod audio_edit_atomic;
pub mod audit_log_repo;
pub mod deployments_repo;
pub mod export_history_repo;
pub mod mappings_repo;
pub mod presets_repo;
pub mod runs_repo;
pub mod synthesis_cache_repo;
pub mod utterances_repo;
pub mod voice_assets_repo;
pub mod workflows_repo;

pub use audit_log_repo::{AuditEntry, AuditLogRepo, TargetKind};
pub use repo_traits::{
    DeploymentsRepo, ExportHistoryRepo, MappingsRepo, PresetsRepo, RunsRepo, SynthesisCacheRepo,
    UtterancesRepo, VoiceAssetsRepo, WorkflowsRepo,
};

use std::sync::Arc;

use sqlx::SqlitePool;

use crate::host_contract::HostStoragePool;

/// Bundle of every repo — constructed once at extension registration.
#[derive(Clone)]
pub struct Repos {
    pub deployments: Arc<dyn DeploymentsRepo>,
    pub voice_assets: Arc<dyn VoiceAssetsRepo>,
    pub mappings: Arc<dyn MappingsRepo>,
    pub presets: Arc<dyn PresetsRepo>,
    pub runs: Arc<dyn RunsRepo>,
    pub utterances: Arc<dyn UtterancesRepo>,
    pub cache: Arc<dyn SynthesisCacheRepo>,
    pub exports: Arc<dyn ExportHistoryRepo>,
    pub workflows: Arc<dyn WorkflowsRepo>,
    pub audio_edit_log: Arc<dyn AuditLogRepo>,
    pub pool: SqlitePool,
}

impl Repos {
    #[must_use]
    pub fn from_pool(pool: SqlitePool) -> Self {
        Self {
            deployments: Arc::new(deployments_repo::SqliteDeploymentsRepo::new(pool.clone())),
            voice_assets: Arc::new(voice_assets_repo::SqliteVoiceAssetsRepo::new(pool.clone())),
            mappings: Arc::new(mappings_repo::SqliteMappingsRepo::new(pool.clone())),
            presets: Arc::new(presets_repo::SqlitePresetsRepo::new(pool.clone())),
            runs: Arc::new(runs_repo::SqliteRunsRepo::new(pool.clone())),
            utterances: Arc::new(utterances_repo::SqliteUtterancesRepo::new(pool.clone())),
            cache: Arc::new(synthesis_cache_repo::SqliteSynthesisCacheRepo::new(
                pool.clone(),
            )),
            exports: Arc::new(export_history_repo::SqliteExportHistoryRepo::new(
                pool.clone(),
            )),
            workflows: Arc::new(workflows_repo::SqliteWorkflowsRepo::new(pool.clone())),
            audio_edit_log: Arc::new(audit_log_repo::SqliteAuditLogRepo::new(pool.clone())),
            pool,
        }
    }
}

/// Best effort: a failure here must not keep the extension from starting.
pub async fn settle_interrupted_runs(repos: &Repos) {
    match repos
        .runs
        .settle_interrupted(chrono::Utc::now().timestamp())
        .await
    {
        Ok(0) => {}
        Ok(runs) => tracing::info!(runs, "ended runs interrupted by a host restart"),
        Err(err) => tracing::warn!(error = %err, "could not end interrupted runs"),
    }
}

pub async fn build_repos(pool: Arc<dyn HostStoragePool>) -> crate::domain::Result<Repos> {
    let sqlite = pool
        .acquire()
        .await
        .map_err(crate::domain::EmotionTtsError::from)?;
    Ok(Repos::from_pool(sqlite))
}
