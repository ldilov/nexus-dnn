pub mod api;
pub mod compatibility;
mod deployment_history;
mod diagnostic_redaction;
pub mod editor;
mod editor_font;
mod editor_origin;
pub mod errors;
pub mod lease;
pub mod migrations;
pub mod notification_buffer;
pub mod planning;
pub mod profile_install;
pub mod register;
pub mod resume;
pub mod run_logs;
pub mod run_progress;
pub mod runner;
pub mod runtime_selection;
pub mod schemas;
pub mod storage;
pub mod vram_supervisor;

pub use errors::{ExtensionError, ExtensionErrorCode, Result};
pub use migrations::{Migration, MIGRATIONS};
pub use planning::{ltx_frame_count, plan_render, segment_count};
pub use register::{LtxProviderResources, LtxRouterProvider, EXTENSION_ID, EXTENSION_VERSION};
pub use schemas::{
    CreateRenderRequest, InterpolationMethod, QualityPreset, RenderMode, RenderPlan,
    RenderSegmentPlan, RuntimeProfilePreference, VramRisk,
};
