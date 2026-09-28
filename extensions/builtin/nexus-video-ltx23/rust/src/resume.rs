//! LTX-2.5 resume-from-segment: which retries may reopen a failed or cancelled run.

use std::path::{Path, PathBuf};

use chrono::{DateTime, Duration, Utc};

use crate::errors::{ExtensionError, Result};
use crate::storage::{RenderSegmentRow, Repos};

const RESUMABLE_RUN_STATUSES: [&str; 2] = ["failed", "cancelled"];
const EXPIRED_MESSAGE: &str = "segments expired; start a new render";
pub const RETAINED_WORKDIR_MAX_AGE_DAYS: i64 = 7;
pub const RETAINED_WORKDIR_KEEP: usize = 5;

/// True when `profile` retries by resuming the whole chain, keeping its workdir after failure.
#[must_use]
pub fn resumes_terminal_runs(profile: &str) -> bool {
    crate::runtime_selection::is_ltx25_family(profile)
}

/// Where a resume restarts the chain.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ResumePoint {
    FromSegment(u32),
    FinalizeOnly,
}

impl ResumePoint {
    /// The `resumed_from_segment` offset sent to the worker.
    #[must_use]
    pub const fn offset(self, segment_count: u32) -> u32 {
        match self {
            Self::FromSegment(k) => k,
            Self::FinalizeOnly => segment_count,
        }
    }
}

/// Admit a resume from segment `index`, or return the `Conflict` the API answers with 409.
///
/// Segments before `index` must be completed and still on disk (`raw.mp4` + `last_frame.png`).
/// When every segment is finished, any `index` in `0..=segment_count` means finalize-only.
pub fn check_resume(
    run_status: &str,
    segments: &[RenderSegmentRow],
    index: u32,
    workdir: &Path,
    segment_count: u32,
) -> Result<ResumePoint> {
    if !RESUMABLE_RUN_STATUSES.contains(&run_status) {
        return Err(ExtensionError::Conflict(format!(
            "run is '{run_status}'; only a failed or cancelled run can be resumed"
        )));
    }
    if !workdir.is_dir() {
        return Err(ExtensionError::Conflict(EXPIRED_MESSAGE.into()));
    }
    let status_of = |i: u32| {
        segments
            .iter()
            .find(|s| s.segment_index == i64::from(i))
            .map(|s| s.status.as_str())
    };
    let all_finished = segment_count > 0
        && (0..segment_count)
            .all(|j| status_of(j) == Some("completed") && segment_on_disk(workdir, j));
    if all_finished && index <= segment_count {
        return Ok(ResumePoint::FinalizeOnly);
    }
    if index >= segment_count {
        return Err(ExtensionError::Conflict(format!(
            "segments are not all finished; resume from segment {index} is not possible"
        )));
    }
    if status_of(index) == Some("completed") {
        return Err(ExtensionError::Conflict(format!(
            "segment {index} already completed; resume from the first unfinished segment"
        )));
    }
    let earlier_gone =
        (0..index).any(|j| status_of(j) != Some("completed") || !segment_on_disk(workdir, j));
    if earlier_gone {
        return Err(ExtensionError::Conflict(format!(
            "segments before {index} are gone; start a new render"
        )));
    }
    Ok(ResumePoint::FromSegment(index))
}

/// Delete `runs/<id>/work` of retained failed/cancelled LTX-2.5 runs beyond the keep-count or age.
///
/// Newest first by `cancelled_at`, then `completed_at`, then `created_at`. Returns dirs removed.
pub async fn sweep_retained_workdirs(repos: &Repos, runs_dir: &Path, now: DateTime<Utc>) -> usize {
    let runs = match repos.list_runs_by_status(&RESUMABLE_RUN_STATUSES).await {
        Ok(runs) => runs,
        Err(e) => {
            tracing::warn!(error = %e, "retention sweep: listing runs failed");
            return 0;
        }
    };
    let mut candidates: Vec<(DateTime<Utc>, PathBuf)> = runs
        .into_iter()
        .filter(|r| {
            r.runtime_profile
                .as_deref()
                .is_some_and(resumes_terminal_runs)
        })
        .map(|r| {
            let at = r.cancelled_at.or(r.completed_at).unwrap_or(r.created_at);
            (at, runs_dir.join(&r.id).join("work"))
        })
        .filter(|(_, dir)| dir.is_dir())
        .collect();
    candidates.sort_by(|a, b| b.0.cmp(&a.0));
    let max_age = Duration::days(RETAINED_WORKDIR_MAX_AGE_DAYS);
    let mut removed = 0;
    for (rank, (at, dir)) in candidates.iter().enumerate() {
        if rank < RETAINED_WORKDIR_KEEP && now - *at <= max_age {
            continue;
        }
        match tokio::fs::remove_dir_all(dir).await {
            Ok(()) => removed += 1,
            Err(e) => {
                tracing::warn!(dir = %dir.display(), error = %e, "retention sweep: remove failed");
            }
        }
    }
    removed
}

fn segment_on_disk(workdir: &Path, index: u32) -> bool {
    let dir = workdir.join("segments").join(format!("{index:03}"));
    dir.join("raw.mp4").is_file() && dir.join("last_frame.png").is_file()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn seg(index: i64, status: &str) -> RenderSegmentRow {
        RenderSegmentRow {
            id: format!("s{index}"),
            run_id: "r".into(),
            segment_index: index,
            status: status.into(),
            start_time_seconds: 0.0,
            duration_seconds: 5.0,
            overlap_seconds: 0.0,
            frame_count: 121,
            seed: None,
            prompt: None,
            negative_prompt: None,
            preview_artifact_id: None,
            raw_video_artifact_id: None,
            error_code: None,
            error_message: None,
            started_at: None,
            completed_at: None,
        }
    }

    fn stage(workdir: &Path, index: u32) {
        let dir = workdir.join("segments").join(format!("{index:03}"));
        std::fs::create_dir_all(&dir).expect("mkdir");
        std::fs::write(dir.join("raw.mp4"), b"mp4").expect("raw");
        std::fs::write(dir.join("last_frame.png"), b"png").expect("tail");
    }

    fn conflict_text(r: Result<ResumePoint>) -> String {
        match r {
            Err(ExtensionError::Conflict(m)) => m,
            other => panic!("expected Conflict, got {other:?}"),
        }
    }

    #[test]
    fn only_ltx25_family_resumes_terminal_runs() {
        assert!(resumes_terminal_runs("nexus.video.ltx23.rtx50-ltx25-nvfp4"));
        assert!(resumes_terminal_runs("rtx50-ltx25-nvfp4"));
        assert!(!resumes_terminal_runs("nexus.video.ltx23.rtx50-ltx2-gguf"));
        assert!(!resumes_terminal_runs("fake"));
    }

    #[test]
    fn failed_and_cancelled_runs_resume_from_an_unfinished_segment() {
        let tmp = tempfile::tempdir().expect("tmp");
        stage(tmp.path(), 0);
        let segs = [seg(0, "completed"), seg(1, "failed"), seg(2, "queued")];
        assert_eq!(
            check_resume("failed", &segs, 1, tmp.path(), 3).expect("failed run resumes"),
            ResumePoint::FromSegment(1)
        );
        let cancelled = [seg(0, "completed"), seg(1, "rendering"), seg(2, "queued")];
        check_resume("cancelled", &cancelled, 1, tmp.path(), 3).expect("cancelled run resumes");
        check_resume("failed", &[seg(0, "failed")], 0, tmp.path(), 1)
            .expect("segment 0 needs no predecessor");
    }

    #[test]
    fn live_or_completed_runs_are_refused() {
        let tmp = tempfile::tempdir().expect("tmp");
        let segs = [seg(0, "failed")];
        for status in ["rendering", "waiting_for_runtime", "queued", "completed"] {
            let msg = conflict_text(check_resume(status, &segs, 0, tmp.path(), 1));
            assert!(
                msg.contains("only a failed or cancelled run"),
                "{status}: {msg}"
            );
        }
    }

    #[test]
    fn a_completed_segment_is_not_a_resume_point() {
        let tmp = tempfile::tempdir().expect("tmp");
        stage(tmp.path(), 0);
        let segs = [seg(0, "completed"), seg(1, "failed")];
        let msg = conflict_text(check_resume("failed", &segs, 0, tmp.path(), 2));
        assert!(msg.contains("segment 0 already completed"), "{msg}");
    }

    #[test]
    fn missing_or_unfinished_earlier_segments_are_gone() {
        let tmp = tempfile::tempdir().expect("tmp");
        stage(tmp.path(), 0);
        let segs = [seg(0, "completed"), seg(1, "completed"), seg(2, "failed")];
        let msg = conflict_text(check_resume("failed", &segs, 2, tmp.path(), 3));
        assert_eq!(msg, "segments before 2 are gone; start a new render");
        stage(tmp.path(), 1);
        std::fs::remove_file(tmp.path().join("segments/001/last_frame.png")).expect("rm");
        conflict_text(check_resume("failed", &segs, 2, tmp.path(), 3));
        stage(tmp.path(), 1);
        let unfinished = [seg(0, "failed"), seg(1, "completed"), seg(2, "failed")];
        conflict_text(check_resume("failed", &unfinished, 2, tmp.path(), 3));
        check_resume("failed", &segs, 2, tmp.path(), 3).expect("both predecessors on disk");
    }

    fn all_done(workdir: &Path, n: u32) -> Vec<RenderSegmentRow> {
        (0..n).for_each(|i| stage(workdir, i));
        (0..n).map(|i| seg(i64::from(i), "completed")).collect()
    }

    #[test]
    fn a_fully_finished_run_resumes_finalize_only_from_any_index() {
        let tmp = tempfile::tempdir().expect("tmp");
        let segs = all_done(tmp.path(), 3);
        for k in 0..=3 {
            let point = check_resume("failed", &segs, k, tmp.path(), 3).expect("finalize");
            assert_eq!(point, ResumePoint::FinalizeOnly, "k={k}");
            assert_eq!(point.offset(3), 3);
        }
    }

    #[test]
    fn index_at_segment_count_with_unfinished_segments_is_refused() {
        let tmp = tempfile::tempdir().expect("tmp");
        stage(tmp.path(), 0);
        let segs = [seg(0, "completed"), seg(1, "failed")];
        conflict_text(check_resume("failed", &segs, 2, tmp.path(), 2));
    }

    #[test]
    fn a_missing_raw_file_blocks_finalize_only() {
        let tmp = tempfile::tempdir().expect("tmp");
        let segs = all_done(tmp.path(), 3);
        std::fs::remove_file(tmp.path().join("segments/001/raw.mp4")).expect("rm");
        for k in [1, 3] {
            conflict_text(check_resume("failed", &segs, k, tmp.path(), 3));
        }
    }

    #[test]
    fn a_swept_workdir_reports_expired() {
        let gone = std::env::temp_dir().join("ltx23-no-such-workdir");
        let msg = conflict_text(check_resume("failed", &[seg(0, "failed")], 0, &gone, 1));
        assert_eq!(msg, "segments expired; start a new render");
    }
}
