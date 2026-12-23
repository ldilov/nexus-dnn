use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::SqlitePool;

use crate::errors::{ExtensionError, Result};
use crate::schemas::{RenderRunPage, RenderRunSummary};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RenderRunRow {
    pub id: String,
    pub project_id: String,
    pub status: String,
    pub runtime_profile: Option<String>,
    pub requested_duration_seconds: f64,
    pub planned_duration_seconds: Option<f64>,
    pub width: i64,
    pub height: i64,
    pub base_fps: i64,
    pub output_fps: i64,
    pub segment_count: i64,
    pub seed: Option<i64>,
    pub quality_preset: String,
    pub render_mode: String,
    pub request_json: String,
    pub plan_json: Option<String>,
    pub error_code: Option<String>,
    pub error_message: Option<String>,
    pub final_artifact_id: Option<String>,
    pub created_at: DateTime<Utc>,
    pub started_at: Option<DateTime<Utc>>,
    pub completed_at: Option<DateTime<Utc>>,
    pub cancelled_at: Option<DateTime<Utc>>,
    /// How many transparent restarts the VRAM supervisor triggered on
    /// this run. 0 means a clean chain; non-zero means the supervisor
    /// halted at least once + the runner successfully resumed. Used by
    /// the UI to show a "restart N/M" badge so operators can correlate
    /// long render times with restart events.
    pub restart_count: i64,
    /// Cap that this run ran under, snapshotted from
    /// `NEXUS_VIDEO_LTX23_VRAM_MAX_RESTARTS` at `insert_run` time.
    /// Surfaced on the DTO so the UI can show "restart 1/3" without a
    /// separate config probe. Historical rows persist the value they
    /// ran with even if the env was later retuned.
    pub max_restart_count: i64,
    /// Most recent VRAM-supervisor breach reason. NULL for runs that
    /// never tripped the supervisor. The UI renders this as a tooltip
    /// on the restart badge so an operator can see *why* a run had
    /// to restart, not just *that* it did.
    pub last_breach_reason: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RenderSegmentRow {
    pub id: String,
    pub run_id: String,
    pub segment_index: i64,
    pub status: String,
    pub start_time_seconds: f64,
    pub duration_seconds: f64,
    pub overlap_seconds: f64,
    pub frame_count: i64,
    pub seed: Option<i64>,
    pub prompt: Option<String>,
    pub negative_prompt: Option<String>,
    pub preview_artifact_id: Option<String>,
    pub raw_video_artifact_id: Option<String>,
    pub error_code: Option<String>,
    pub error_message: Option<String>,
    pub started_at: Option<DateTime<Utc>>,
    pub completed_at: Option<DateTime<Utc>>,
}

#[derive(Clone)]
pub struct Repos {
    pool: SqlitePool,
}

impl Repos {
    #[must_use]
    pub const fn from_pool(pool: SqlitePool) -> Self {
        Self { pool }
    }

    #[must_use]
    pub const fn pool(&self) -> &SqlitePool {
        &self.pool
    }

    pub async fn insert_run(&self, run: &RenderRunRow) -> Result<()> {
        sqlx::query(
            "INSERT INTO ext_nexus_video_ltx23__runs (\
                id, project_id, status, runtime_profile, runtime_id, runtime_install_id, \
                runtime_lease_id, requested_duration_seconds, planned_duration_seconds, \
                width, height, base_fps, output_fps, segment_count, seed, quality_preset, \
                render_mode, request_json, plan_json, error_code, error_message, \
                final_artifact_id, created_at, started_at, completed_at, cancelled_at, \
                restart_count, max_restart_count, last_breach_reason, deployment_id\
             ) VALUES (\
                ?, ?, ?, ?, NULL, NULL, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?\
             )",
        )
        .bind(&run.id)
        .bind(&run.project_id)
        .bind(&run.status)
        .bind(&run.runtime_profile)
        .bind(run.requested_duration_seconds)
        .bind(run.planned_duration_seconds)
        .bind(run.width)
        .bind(run.height)
        .bind(run.base_fps)
        .bind(run.output_fps)
        .bind(run.segment_count)
        .bind(run.seed)
        .bind(&run.quality_preset)
        .bind(&run.render_mode)
        .bind(&run.request_json)
        .bind(&run.plan_json)
        .bind(&run.error_code)
        .bind(&run.error_message)
        .bind(&run.final_artifact_id)
        .bind(run.created_at.to_rfc3339())
        .bind(run.started_at.map(|t| t.to_rfc3339()))
        .bind(run.completed_at.map(|t| t.to_rfc3339()))
        .bind(run.cancelled_at.map(|t| t.to_rfc3339()))
        .bind(run.restart_count)
        .bind(run.max_restart_count)
        .bind(&run.last_breach_reason)
        .bind(serde_json::from_str::<serde_json::Value>(&run.request_json).ok()
            .and_then(|request| request["deployment_id"].as_str().map(str::to_owned)))
        .execute(&self.pool)
        .await?;
        Ok(())
    }

    /// Bump the persisted restart counter. Called by the runner after
    /// each successful transparent restart (Rung 7L) so the UI can
    /// display "restart N/M" without re-deriving from logs.
    pub async fn increment_restart_count(&self, run_id: &str) -> Result<()> {
        sqlx::query(
            "UPDATE ext_nexus_video_ltx23__runs \
             SET restart_count = restart_count + 1 \
             WHERE id = ?",
        )
        .bind(run_id)
        .execute(&self.pool)
        .await?;
        Ok(())
    }

    /// Stash the most recent VRAM-supervisor breach reason. Called
    /// alongside `increment_restart_count` on every restart attempt
    /// and again on the budget-exhausted halt path so the final UI
    /// state always reflects the breach that ended the chain.
    pub async fn update_last_breach_reason(&self, run_id: &str, reason: &str) -> Result<()> {
        sqlx::query(
            "UPDATE ext_nexus_video_ltx23__runs \
             SET last_breach_reason = ? \
             WHERE id = ?",
        )
        .bind(reason)
        .bind(run_id)
        .execute(&self.pool)
        .await?;
        Ok(())
    }

    pub async fn get_run(&self, run_id: &str) -> Result<RenderRunRow> {
        let row = sqlx::query_as::<_, RenderRunRowRaw>(
            "SELECT id, project_id, status, runtime_profile, requested_duration_seconds, \
                 planned_duration_seconds, width, height, base_fps, output_fps, segment_count, \
                 seed, quality_preset, render_mode, request_json, plan_json, error_code, \
                 error_message, final_artifact_id, created_at, started_at, completed_at, \
                 cancelled_at, restart_count, max_restart_count, last_breach_reason \
             FROM ext_nexus_video_ltx23__runs WHERE id = ?",
        )
        .bind(run_id)
        .fetch_optional(&self.pool)
        .await?
        .ok_or_else(|| ExtensionError::NotFound(format!("run {run_id}")))?;
        row.try_into()
    }

    pub async fn list_deployment_runs(&self, deployment_id: &str) -> Result<Vec<RenderRunRow>> {
        let rows = sqlx::query_as::<_, RenderRunRowRaw>(
            "SELECT id, project_id, status, runtime_profile, requested_duration_seconds,
                 planned_duration_seconds, width, height, base_fps, output_fps, segment_count,
                 seed, quality_preset, render_mode, request_json, plan_json, error_code,
                 error_message, final_artifact_id, created_at, started_at, completed_at,
                 cancelled_at, restart_count, max_restart_count, last_breach_reason
             FROM ext_nexus_video_ltx23__runs
             WHERE deployment_id = ? OR deployment_id IS NULL
             ORDER BY created_at DESC, id DESC",
        )
        .bind(deployment_id)
        .fetch_all(&self.pool)
        .await?;
        rows.into_iter().map(TryInto::try_into).collect()
    }

    pub async fn get_deployment_run(
        &self,
        deployment_id: &str,
        run_id: &str,
    ) -> Result<RenderRunRow> {
        let visible: bool = sqlx::query_scalar(
            "SELECT EXISTS(SELECT 1 FROM ext_nexus_video_ltx23__runs
             WHERE id = ? AND (deployment_id = ? OR deployment_id IS NULL))",
        )
        .bind(run_id)
        .bind(deployment_id)
        .fetch_one(&self.pool)
        .await?;
        if !visible {
            return Err(ExtensionError::NotFound(format!("run {run_id}")));
        }
        self.get_run(run_id).await
    }

    /// Runs whose status is one of `statuses`, in no particular order.
    pub async fn list_runs_by_status(&self, statuses: &[&str]) -> Result<Vec<RenderRunRow>> {
        let marks = vec!["?"; statuses.len()].join(", ");
        let sql = format!(
            "SELECT id, project_id, status, runtime_profile, requested_duration_seconds,                  planned_duration_seconds, width, height, base_fps, output_fps, segment_count,                  seed, quality_preset, render_mode, request_json, plan_json, error_code,                  error_message, final_artifact_id, created_at, started_at, completed_at,                  cancelled_at, restart_count, max_restart_count, last_breach_reason              FROM ext_nexus_video_ltx23__runs WHERE status IN ({marks})"
        );
        let mut query = sqlx::query_as::<_, RenderRunRowRaw>(&sql);
        for status in statuses {
            query = query.bind(*status);
        }
        let rows = query.fetch_all(&self.pool).await?;
        rows.into_iter().map(TryInto::try_into).collect()
    }

    pub async fn update_run_status(
        &self,
        run_id: &str,
        status: &str,
        final_artifact_id: Option<&str>,
        error_code: Option<&str>,
        error_message: Option<&str>,
    ) -> Result<()> {
        let now = Utc::now().to_rfc3339();
        let started = matches!(status, "rendering" | "joining" | "encoding").then(|| now.clone());
        let completed = matches!(status, "completed" | "failed").then(|| now.clone());
        let cancelled = (status == "cancelled").then(|| now.clone());

        sqlx::query(
            "UPDATE ext_nexus_video_ltx23__runs \
             SET status = ?, \
                 final_artifact_id = COALESCE(?, final_artifact_id), \
                 error_code = COALESCE(?, error_code), \
                 error_message = COALESCE(?, error_message), \
                 started_at = COALESCE(started_at, ?), \
                 completed_at = COALESCE(completed_at, ?), \
                 cancelled_at = COALESCE(cancelled_at, ?) \
             WHERE id = ?",
        )
        .bind(status)
        .bind(final_artifact_id)
        .bind(error_code)
        .bind(error_message)
        .bind(started)
        .bind(completed)
        .bind(cancelled)
        .bind(run_id)
        .execute(&self.pool)
        .await?;
        Ok(())
    }

    /// Race-safe terminal-status guard: refuses to overwrite a row that
    /// already terminated. Used by `cancel_render` so a cancel that
    /// lands between `get_run` + this write can't clobber a `completed`
    /// row. Returns the number of rows actually updated; 0 means the
    /// row was already terminal, which is a noop, not an error.
    pub async fn update_run_status_if_not_terminal(
        &self,
        run_id: &str,
        new_status: &str,
    ) -> Result<u64> {
        let now = Utc::now().to_rfc3339();
        let cancelled = (new_status == "cancelled").then(|| now.clone());
        let result = sqlx::query(
            "UPDATE ext_nexus_video_ltx23__runs \
             SET status = ?, \
                 cancelled_at = COALESCE(cancelled_at, ?) \
             WHERE id = ? AND status NOT IN ('completed', 'failed', 'cancelled')",
        )
        .bind(new_status)
        .bind(cancelled)
        .bind(run_id)
        .execute(&self.pool)
        .await?;
        Ok(result.rows_affected())
    }

    /// Fail every run a previous host process left unfinished, so it can be resumed.
    /// Call once at startup, before any render starts. Returns the number of runs ended.
    pub async fn settle_interrupted(&self) -> Result<u64> {
        let now = Utc::now().to_rfc3339();
        let mut tx = self.pool.begin().await?;
        sqlx::query(
            "UPDATE ext_nexus_video_ltx23__segments SET status = 'failed', \
             error_code = 'interrupted', completed_at = ? \
             WHERE status = 'rendering' AND run_id IN \
             (SELECT id FROM ext_nexus_video_ltx23__runs \
              WHERE status NOT IN ('completed', 'failed', 'cancelled'))",
        )
        .bind(&now)
        .execute(&mut *tx)
        .await?;
        let settled = sqlx::query(
            "UPDATE ext_nexus_video_ltx23__runs SET status = 'failed', \
             error_code = 'interrupted', completed_at = ?, \
             error_message = 'The app closed or restarted while this render was in progress.' \
             WHERE status NOT IN ('completed', 'failed', 'cancelled')",
        )
        .bind(&now)
        .execute(&mut *tx)
        .await?;
        tx.commit().await?;
        Ok(settled.rows_affected())
    }

    /// Reopen a `failed`/`cancelled` run for a resume from `from_index`, atomically.
    ///
    /// Clears the error, terminal timestamps and restart counters, and requeues
    /// segments `from_index..`. Returns `false` (no writes) when the run is not
    /// resumable, which makes concurrent resume clicks race-safe.
    pub async fn reopen_for_resume(&self, run_id: &str, from_index: i64) -> Result<bool> {
        let mut tx = self.pool.begin().await?;
        let reopened = sqlx::query(
            "UPDATE ext_nexus_video_ltx23__runs              SET status = 'waiting_for_runtime', error_code = NULL, error_message = NULL,                  final_artifact_id = NULL, completed_at = NULL, cancelled_at = NULL,                  restart_count = 0, last_breach_reason = NULL              WHERE id = ? AND status IN ('failed', 'cancelled')",
        )
        .bind(run_id)
        .execute(&mut *tx)
        .await?
        .rows_affected();
        if reopened == 0 {
            tx.rollback().await?;
            return Ok(false);
        }
        sqlx::query(
            "UPDATE ext_nexus_video_ltx23__segments              SET status = 'queued', started_at = NULL, completed_at = NULL,                  error_code = NULL, error_message = NULL              WHERE run_id = ? AND segment_index >= ?",
        )
        .bind(run_id)
        .bind(from_index)
        .execute(&mut *tx)
        .await?;
        tx.commit().await?;
        Ok(true)
    }

    /// Atomic multi-row insert via a single sqlx transaction. Avoids the
    /// N+1 round-trip pattern of the old loop-based insert + makes
    /// partial-failure invisible to readers (either all segments land
    /// or none do).
    pub async fn insert_segments(&self, segments: &[RenderSegmentRow]) -> Result<()> {
        if segments.is_empty() {
            return Ok(());
        }
        let mut tx = self.pool.begin().await?;
        for seg in segments {
            sqlx::query(
                "INSERT INTO ext_nexus_video_ltx23__segments (\
                    id, run_id, segment_index, status, start_time_seconds, duration_seconds, \
                    overlap_seconds, frame_count, seed, prompt, negative_prompt, \
                    input_start_frame_artifact_id, raw_video_artifact_id, last_frame_artifact_id, \
                    preview_artifact_id, log_artifact_id, error_code, error_message, \
                    started_at, completed_at\
                 ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, NULL, ?, NULL, ?, ?, ?, ?)",
            )
            .bind(&seg.id)
            .bind(&seg.run_id)
            .bind(seg.segment_index)
            .bind(&seg.status)
            .bind(seg.start_time_seconds)
            .bind(seg.duration_seconds)
            .bind(seg.overlap_seconds)
            .bind(seg.frame_count)
            .bind(seg.seed)
            .bind(&seg.prompt)
            .bind(&seg.negative_prompt)
            .bind(&seg.raw_video_artifact_id)
            .bind(&seg.preview_artifact_id)
            .bind(&seg.error_code)
            .bind(&seg.error_message)
            .bind(seg.started_at.map(|t| t.to_rfc3339()))
            .bind(seg.completed_at.map(|t| t.to_rfc3339()))
            .execute(&mut *tx)
            .await?;
        }
        tx.commit().await?;
        Ok(())
    }

    pub async fn list_segments(&self, run_id: &str) -> Result<Vec<RenderSegmentRow>> {
        let rows = sqlx::query_as::<_, RenderSegmentRowRaw>(
            "SELECT id, run_id, segment_index, status, start_time_seconds, duration_seconds, \
                 overlap_seconds, frame_count, seed, prompt, negative_prompt, \
                 raw_video_artifact_id, preview_artifact_id, error_code, error_message, \
                 started_at, completed_at \
             FROM ext_nexus_video_ltx23__segments \
             WHERE run_id = ? \
             ORDER BY segment_index ASC",
        )
        .bind(run_id)
        .fetch_all(&self.pool)
        .await?;
        rows.into_iter().map(TryInto::try_into).collect()
    }

    pub async fn update_segment_status(
        &self,
        run_id: &str,
        index: i64,
        status: &str,
        preview_artifact_id: Option<&str>,
    ) -> Result<()> {
        let now = Utc::now().to_rfc3339();
        let started = (status == "rendering").then(|| now.clone());
        let completed = matches!(status, "completed" | "failed").then(|| now.clone());

        sqlx::query(
            "UPDATE ext_nexus_video_ltx23__segments \
             SET status = ?, \
                 preview_artifact_id = COALESCE(?, preview_artifact_id), \
                 started_at = COALESCE(started_at, ?), \
                 completed_at = COALESCE(completed_at, ?) \
             WHERE run_id = ? AND segment_index = ?",
        )
        .bind(status)
        .bind(preview_artifact_id)
        .bind(started)
        .bind(completed)
        .bind(run_id)
        .bind(index)
        .execute(&self.pool)
        .await?;
        Ok(())
    }

    /// Batched analogue of `update_segment_status` — applies every
    /// pending write inside one sqlx transaction. The
    /// `notification_buffer` flusher uses this to fold ~120 round-
    /// trips per 60-segment render into ~5 commits. Each row is
    /// applied in the order received, so `started → completed`
    /// transitions preserve their `started_at` timestamps via the
    /// same `COALESCE` semantics the single-row method uses.
    pub async fn update_segment_status_batch(
        &self,
        batch: &[crate::notification_buffer::SegmentStatusWrite],
    ) -> Result<()> {
        if batch.is_empty() {
            return Ok(());
        }
        let mut tx = self.pool.begin().await?;
        for write in batch {
            let now = Utc::now().to_rfc3339();
            let started = (write.status == "rendering").then(|| now.clone());
            let completed =
                matches!(write.status.as_str(), "completed" | "failed").then(|| now.clone());

            sqlx::query(
                "UPDATE ext_nexus_video_ltx23__segments \
                 SET status = ?, \
                     preview_artifact_id = COALESCE(?, preview_artifact_id), \
                     started_at = COALESCE(started_at, ?), \
                     completed_at = COALESCE(completed_at, ?) \
                 WHERE run_id = ? AND segment_index = ?",
            )
            .bind(&write.status)
            .bind(write.preview_artifact_id.as_deref())
            .bind(started)
            .bind(completed)
            .bind(&write.run_id)
            .bind(write.segment_index)
            .execute(&mut *tx)
            .await?;
        }
        tx.commit().await?;
        Ok(())
    }

    /// Newest-first page of run summaries strictly after the `(created_at, id)`
    /// cursor. A bare `created_at` (`before_id` None) skips that whole timestamp.
    pub async fn list_run_summaries(
        &self,
        limit: u32,
        before: Option<&str>,
        before_id: Option<&str>,
        deployment_id: Option<&str>,
    ) -> Result<RenderRunPage> {
        let rows = sqlx::query_as::<_, RunSummaryRaw>(
            "SELECT r.id, r.status, r.runtime_profile, r.created_at, r.started_at,                     r.completed_at, r.cancelled_at, r.requested_duration_seconds, r.width,                     r.height, r.output_fps, r.segment_count,                     (SELECT COUNT(*) FROM ext_nexus_video_ltx23__segments s                       WHERE s.run_id = r.id AND s.status = 'completed') AS done,                     r.request_json, r.final_artifact_id, r.error_code              FROM ext_nexus_video_ltx23__runs r              WHERE (?1 IS NULL OR r.created_at < ?1 OR (r.created_at = ?1 AND r.id < ?2))              AND (?4 IS NULL OR r.deployment_id = ?4 OR r.deployment_id IS NULL)              ORDER BY r.created_at DESC, r.id DESC LIMIT ?3",
        )
        .bind(before)
        .bind(before_id)
        .bind(i64::from(limit) + 1)
        .bind(deployment_id)
        .fetch_all(&self.pool)
        .await?;
        let has_more = rows.len() > limit as usize;
        let runs: Vec<RenderRunSummary> = rows
            .into_iter()
            .take(limit as usize)
            .map(RunSummaryRaw::into_summary)
            .collect();
        let next_before = has_more
            .then(|| {
                runs.last()
                    .map(|r| format!("{}{CURSOR_SEP}{}", r.created_at, r.id))
            })
            .flatten();
        Ok(RenderRunPage { runs, next_before })
    }
}

/// Separates `created_at` from `id` in a page cursor; URL-unreserved, absent from RFC3339.
pub const CURSOR_SEP: char = '~';

const PROMPT_EXCERPT_CHARS: usize = 120;

#[derive(sqlx::FromRow)]
struct RunSummaryRaw {
    id: String,
    status: String,
    runtime_profile: Option<String>,
    created_at: String,
    started_at: Option<String>,
    completed_at: Option<String>,
    cancelled_at: Option<String>,
    requested_duration_seconds: f64,
    width: i64,
    height: i64,
    output_fps: i64,
    segment_count: i64,
    done: i64,
    request_json: String,
    final_artifact_id: Option<String>,
    error_code: Option<String>,
}

impl RunSummaryRaw {
    fn into_summary(self) -> RenderRunSummary {
        let request: serde_json::Value =
            serde_json::from_str(&self.request_json).unwrap_or_default();
        let prompt_excerpt = request["prompt"]
            .as_str()
            .unwrap_or_default()
            .chars()
            .take(PROMPT_EXCERPT_CHARS)
            .collect();
        let input_image_artifact_id = request["input_image_artifact_id"]
            .as_str()
            .map(str::to_owned);
        RenderRunSummary {
            id: self.id,
            status: self.status,
            runtime_profile: self.runtime_profile,
            created_at: self.created_at,
            started_at: self.started_at,
            completed_at: self.completed_at,
            cancelled_at: self.cancelled_at,
            requested_duration_seconds: self.requested_duration_seconds,
            width: u32::try_from(self.width).unwrap_or(0),
            height: u32::try_from(self.height).unwrap_or(0),
            output_fps: u32::try_from(self.output_fps).unwrap_or(0),
            segment_count: u32::try_from(self.segment_count).unwrap_or(0),
            completed_segments: u32::try_from(self.done).unwrap_or(0),
            prompt_excerpt,
            input_image_artifact_id,
            final_artifact_id: self.final_artifact_id,
            error_code: self.error_code,
        }
    }
}

#[derive(sqlx::FromRow)]
struct RenderRunRowRaw {
    id: String,
    project_id: String,
    status: String,
    runtime_profile: Option<String>,
    requested_duration_seconds: f64,
    planned_duration_seconds: Option<f64>,
    width: i64,
    height: i64,
    base_fps: i64,
    output_fps: i64,
    segment_count: i64,
    seed: Option<i64>,
    quality_preset: String,
    render_mode: String,
    request_json: String,
    plan_json: Option<String>,
    error_code: Option<String>,
    error_message: Option<String>,
    final_artifact_id: Option<String>,
    created_at: String,
    started_at: Option<String>,
    completed_at: Option<String>,
    cancelled_at: Option<String>,
    restart_count: i64,
    max_restart_count: i64,
    last_breach_reason: Option<String>,
}

fn parse_dt(raw: &str) -> Result<DateTime<Utc>> {
    DateTime::parse_from_rfc3339(raw)
        .map(|t| t.with_timezone(&Utc))
        .map_err(|e| ExtensionError::Storage(format!("bad timestamp '{raw}': {e}")))
}

fn parse_dt_opt(raw: Option<&str>) -> Result<Option<DateTime<Utc>>> {
    raw.map(parse_dt).transpose()
}

impl TryFrom<RenderRunRowRaw> for RenderRunRow {
    type Error = ExtensionError;

    fn try_from(r: RenderRunRowRaw) -> Result<Self> {
        Ok(Self {
            id: r.id,
            project_id: r.project_id,
            status: r.status,
            runtime_profile: r.runtime_profile,
            requested_duration_seconds: r.requested_duration_seconds,
            planned_duration_seconds: r.planned_duration_seconds,
            width: r.width,
            height: r.height,
            base_fps: r.base_fps,
            output_fps: r.output_fps,
            segment_count: r.segment_count,
            seed: r.seed,
            quality_preset: r.quality_preset,
            render_mode: r.render_mode,
            request_json: r.request_json,
            plan_json: r.plan_json,
            error_code: r.error_code,
            error_message: r.error_message,
            final_artifact_id: r.final_artifact_id,
            created_at: parse_dt(&r.created_at)?,
            started_at: parse_dt_opt(r.started_at.as_deref())?,
            completed_at: parse_dt_opt(r.completed_at.as_deref())?,
            cancelled_at: parse_dt_opt(r.cancelled_at.as_deref())?,
            restart_count: r.restart_count,
            max_restart_count: r.max_restart_count,
            last_breach_reason: r.last_breach_reason,
        })
    }
}

#[derive(sqlx::FromRow)]
struct RenderSegmentRowRaw {
    id: String,
    run_id: String,
    segment_index: i64,
    status: String,
    start_time_seconds: f64,
    duration_seconds: f64,
    overlap_seconds: f64,
    frame_count: i64,
    seed: Option<i64>,
    prompt: Option<String>,
    negative_prompt: Option<String>,
    raw_video_artifact_id: Option<String>,
    preview_artifact_id: Option<String>,
    error_code: Option<String>,
    error_message: Option<String>,
    started_at: Option<String>,
    completed_at: Option<String>,
}

impl TryFrom<RenderSegmentRowRaw> for RenderSegmentRow {
    type Error = ExtensionError;

    fn try_from(r: RenderSegmentRowRaw) -> Result<Self> {
        Ok(Self {
            id: r.id,
            run_id: r.run_id,
            segment_index: r.segment_index,
            status: r.status,
            start_time_seconds: r.start_time_seconds,
            duration_seconds: r.duration_seconds,
            overlap_seconds: r.overlap_seconds,
            frame_count: r.frame_count,
            seed: r.seed,
            prompt: r.prompt,
            negative_prompt: r.negative_prompt,
            preview_artifact_id: r.preview_artifact_id,
            raw_video_artifact_id: r.raw_video_artifact_id,
            error_code: r.error_code,
            error_message: r.error_message,
            started_at: parse_dt_opt(r.started_at.as_deref())?,
            completed_at: parse_dt_opt(r.completed_at.as_deref())?,
        })
    }
}
