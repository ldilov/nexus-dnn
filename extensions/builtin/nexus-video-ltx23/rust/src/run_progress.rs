//! In-memory per-run progress fed by worker notifications (never persisted).

use std::collections::HashMap;
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct RunProgress {
    pub current_step: Option<u32>,
    pub total_steps: Option<u32>,
    pub post_fallbacks: Vec<String>,
    pub gpu_memory_low: bool,
}

#[derive(Debug, Clone, Default)]
struct Entry {
    progress: RunProgress,
    terminal_at: Option<Instant>,
}

#[derive(Debug, Clone, Default)]
pub struct RunProgressStore(Arc<Mutex<HashMap<String, Entry>>>);

impl RunProgressStore {
    fn update(&self, run_id: &str, f: impl FnOnce(&mut RunProgress)) {
        if let Ok(mut map) = self.0.lock() {
            let entry = map.entry(run_id.to_string()).or_default();
            entry.terminal_at = None;
            f(&mut entry.progress);
        }
    }

    /// Clear the live step and stamp the run terminal so the entry can later be evicted.
    pub fn mark_terminal(&self, run_id: &str) {
        self.update(run_id, clear_step);
        if let Ok(mut map) = self.0.lock() {
            if let Some(entry) = map.get_mut(run_id) {
                entry.terminal_at = Some(Instant::now());
            }
        }
    }

    /// Drop entries that have been terminal for longer than `max_age` as of `now`.
    pub fn evict_terminal_older_than(&self, max_age: Duration, now: Instant) {
        if let Ok(mut map) = self.0.lock() {
            map.retain(|_, e| {
                e.terminal_at
                    .is_none_or(|at| now.saturating_duration_since(at) <= max_age)
            });
        }
    }

    pub fn gpu_checked(&self, run_id: &str, is_low: bool) {
        self.update(run_id, |p| p.gpu_memory_low = is_low);
    }

    pub fn segment_started(&self, run_id: &str) {
        self.update(run_id, clear_step);
    }

    pub fn step(&self, run_id: &str, step: u32, total: u32) {
        self.update(run_id, |p| {
            p.current_step = Some(step);
            p.total_steps = Some(total);
        });
    }

    pub fn segment_finished(&self, run_id: &str) {
        self.update(run_id, clear_step);
    }

    pub fn done(&self, run_id: &str, fallbacks: Vec<String>) {
        self.update(run_id, |p| {
            clear_step(p);
            p.post_fallbacks = fallbacks;
        });
    }

    #[must_use]
    pub fn get(&self, run_id: &str) -> RunProgress {
        self.0
            .lock()
            .map(|m| {
                m.get(run_id)
                    .map(|e| e.progress.clone())
                    .unwrap_or_default()
            })
            .unwrap_or_default()
    }
}

const fn clear_step(p: &mut RunProgress) {
    p.current_step = None;
    p.total_steps = None;
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn step_records_and_segment_start_resets() {
        let store = RunProgressStore::default();
        store.step("r", 3, 8);
        let p = store.get("r");
        assert_eq!((p.current_step, p.total_steps), (Some(3), Some(8)));
        store.segment_started("r");
        let p = store.get("r");
        assert_eq!((p.current_step, p.total_steps), (None, None));
    }

    #[test]
    fn done_keeps_fallbacks_and_clears_step() {
        let store = RunProgressStore::default();
        store.step("r", 1, 2);
        store.done("r", vec!["upscale".into()]);
        let p = store.get("r");
        assert_eq!(p.post_fallbacks, vec!["upscale".to_string()]);
        assert_eq!(p.current_step, None);
    }

    #[test]
    fn mark_terminal_clears_a_step_left_by_an_error() {
        let store = RunProgressStore::default();
        store.step("r", 4, 8);
        store.mark_terminal("r");
        assert_eq!(store.get("r").current_step, None);
    }

    #[test]
    fn terminal_entries_are_evicted_only_after_the_max_age() {
        let store = RunProgressStore::default();
        let hour = Duration::from_secs(3600);
        store.done("r", vec!["upscale".into()]);
        store.mark_terminal("r");
        let stamped = Instant::now();
        store.evict_terminal_older_than(hour, stamped + Duration::from_secs(59 * 60));
        assert_eq!(store.get("r").post_fallbacks, vec!["upscale".to_string()]);
        store.evict_terminal_older_than(hour, stamped + Duration::from_secs(61 * 60));
        assert_eq!(store.get("r"), RunProgress::default());
    }

    #[test]
    fn a_new_update_makes_a_terminal_entry_live_again() {
        let store = RunProgressStore::default();
        store.done("r", vec!["x".into()]);
        store.mark_terminal("r");
        store.step("r", 1, 2);
        let later = Instant::now() + Duration::from_secs(7200);
        store.evict_terminal_older_than(Duration::from_secs(3600), later);
        assert_eq!(store.get("r").current_step, Some(1));
    }

    #[test]
    fn unknown_run_is_default() {
        assert_eq!(RunProgressStore::default().get("x"), RunProgress::default());
    }
}
