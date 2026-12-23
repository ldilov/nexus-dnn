//! GPU memory check shared by every worker that loads a large model.
//!
//! Before loading, a worker asks for room. When the card is short, idle workers that agreed to it
//! unload their models. A worker that is still short is told so; nothing is ever blocked.

use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

use async_trait::async_trait;
use tokio::process::Command;

const PROBE_TIMEOUT: Duration = Duration::from_secs(5);
const READING_MAX_AGE: Duration = Duration::from_secs(10);
#[cfg(windows)]
const CREATE_NO_WINDOW: u32 = 0x0800_0000;
const UNLOAD_WAIT: Duration = Duration::from_secs(20);

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct GpuMemory {
    pub free_mib: u64,
    pub total_mib: u64,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct GpuRoom {
    pub memory: GpuMemory,
    pub workers_unloaded: usize,
    pub is_low: bool,
}

#[async_trait]
pub trait GpuProbe: Send + Sync {
    /// `None` when there is no readable GPU, for example on unified-memory machines.
    async fn read(&self) -> Option<GpuMemory>;
}

/// A group of workers whose owner can unload the ones that are not working.
///
/// The owner must keep an unloading worker away from new work until it is done.
#[async_trait]
pub trait IdleGpuWorkers: Send + Sync {
    /// Returns how many workers were unloaded.
    async fn unload_idle(&self) -> usize;
}

/// Reads the first GPU through `nvidia-smi`.
pub struct NvidiaSmiProbe;

#[async_trait]
impl GpuProbe for NvidiaSmiProbe {
    async fn read(&self) -> Option<GpuMemory> {
        let mut command = Command::new("nvidia-smi");
        command
            .args([
                "--query-gpu=memory.free,memory.total",
                "--format=csv,noheader,nounits",
            ])
            .kill_on_drop(true);
        #[cfg(windows)]
        command.creation_flags(CREATE_NO_WINDOW);
        let output = tokio::time::timeout(PROBE_TIMEOUT, command.output())
            .await
            .ok()?
            .ok()?;
        if !output.status.success() {
            return None;
        }
        parse_memory(&String::from_utf8_lossy(&output.stdout))
    }
}

fn parse_memory(csv: &str) -> Option<GpuMemory> {
    let mut columns = csv.lines().next()?.split(',');
    let free_mib = columns.next()?.trim().parse().ok()?;
    let total_mib = columns.next()?.trim().parse().ok()?;
    Some(GpuMemory {
        free_mib,
        total_mib,
    })
}

struct Reading {
    taken_at: Instant,
    memory: Option<GpuMemory>,
}

struct WorkerGroup {
    owner: String,
    workers: Arc<dyn IdleGpuWorkers>,
}

pub struct GpuGuard {
    probe: Arc<dyn GpuProbe>,
    last_reading: Mutex<Option<Reading>>,
    groups: Mutex<Vec<WorkerGroup>>,
}

impl GpuGuard {
    #[must_use]
    pub fn new(probe: Arc<dyn GpuProbe>) -> Self {
        Self {
            probe,
            last_reading: Mutex::new(None),
            groups: Mutex::new(Vec::new()),
        }
    }

    pub fn register(&self, owner: &str, workers: Arc<dyn IdleGpuWorkers>) {
        let group = WorkerGroup {
            owner: owner.to_owned(),
            workers,
        };
        self.groups
            .lock()
            .expect("gpu groups mutex poisoned")
            .push(group);
    }

    /// A reading at most a few seconds old, for status polling.
    /// While one caller refreshes it, the others get the previous reading instead of waiting.
    pub async fn memory(&self) -> Option<GpuMemory> {
        if let Some(memory) = self.recent_or_claim_refresh() {
            return memory;
        }
        self.fresh_memory().await
    }

    fn recent_or_claim_refresh(&self) -> Option<Option<GpuMemory>> {
        let mut last_reading = self
            .last_reading
            .lock()
            .expect("gpu reading mutex poisoned");
        let reading = last_reading.as_mut()?;
        if reading.taken_at.elapsed() < READING_MAX_AGE {
            return Some(reading.memory);
        }
        reading.taken_at = Instant::now();
        None
    }

    async fn fresh_memory(&self) -> Option<GpuMemory> {
        let memory = self.probe.read().await;
        let reading = Reading {
            taken_at: Instant::now(),
            memory,
        };
        *self
            .last_reading
            .lock()
            .expect("gpu reading mutex poisoned") = Some(reading);
        memory
    }

    /// Check for `needed_mib` free, unloading other owners' idle workers only when short.
    pub async fn make_room(&self, requester: &str, needed_mib: u64) -> Option<GpuRoom> {
        let before = self.fresh_memory().await?;
        let mut memory = before;
        let mut workers_unloaded = 0;
        if before.free_mib < needed_mib {
            workers_unloaded = self.unload_idle_workers(requester).await;
        }
        if workers_unloaded > 0 {
            memory = self.fresh_memory().await?;
        }
        let room = GpuRoom {
            memory,
            workers_unloaded,
            is_low: memory.free_mib < needed_mib,
        };
        log_room(requester, needed_mib, before, room);
        Some(room)
    }

    async fn unload_idle_workers(&self, requester: &str) -> usize {
        let others: Vec<Arc<dyn IdleGpuWorkers>> = self
            .groups
            .lock()
            .expect("gpu groups mutex poisoned")
            .iter()
            .filter(|group| group.owner != requester)
            .map(|group| group.workers.clone())
            .collect();
        let mut unloaded = 0;
        for workers in others {
            unloaded += unload_group(workers).await;
        }
        unloaded
    }
}

/// Runs on its own task: giving up waiting must not abandon a half-finished unload.
async fn unload_group(workers: Arc<dyn IdleGpuWorkers>) -> usize {
    let unloading = tokio::spawn(async move { workers.unload_idle().await });
    match tokio::time::timeout(UNLOAD_WAIT, unloading).await {
        Ok(Ok(unloaded)) => unloaded,
        Ok(Err(error)) => {
            tracing::warn!(%error, "unloading idle GPU workers failed");
            0
        }
        Err(_) => {
            tracing::warn!("idle GPU workers are still unloading; continuing without waiting");
            0
        }
    }
}

fn log_room(requester: &str, needed_mib: u64, before: GpuMemory, room: GpuRoom) {
    let free_before_mib = before.free_mib;
    let free_mib = room.memory.free_mib;
    let total_mib = room.memory.total_mib;
    let workers_unloaded = room.workers_unloaded;
    if room.is_low {
        tracing::warn!(
            requester,
            needed_mib,
            free_before_mib,
            free_mib,
            total_mib,
            workers_unloaded,
            "GPU memory is short; this job may run many times slower"
        );
        return;
    }
    tracing::info!(
        requester,
        needed_mib,
        free_before_mib,
        free_mib,
        total_mib,
        workers_unloaded,
        "GPU memory checked"
    );
}

#[cfg(test)]
mod tests {
    use std::sync::atomic::{AtomicUsize, Ordering};

    use super::*;

    struct ScriptedProbe {
        free_mib: Vec<Option<u64>>,
        reads: AtomicUsize,
    }

    #[async_trait]
    impl GpuProbe for ScriptedProbe {
        async fn read(&self) -> Option<GpuMemory> {
            let index = self.reads.fetch_add(1, Ordering::SeqCst);
            let free_mib = self.free_mib[index.min(self.free_mib.len() - 1)]?;
            Some(GpuMemory {
                free_mib,
                total_mib: 16_000,
            })
        }
    }

    fn guard(free_mib: Vec<Option<u64>>) -> (GpuGuard, Arc<ScriptedProbe>) {
        let probe = Arc::new(ScriptedProbe {
            free_mib,
            reads: AtomicUsize::new(0),
        });
        let guard = GpuGuard::new(probe.clone());
        (guard, probe)
    }

    #[test]
    fn parses_the_first_gpu_and_rejects_unreadable_memory() {
        let parsed = parse_memory("13014, 16303\r\n900, 8192\r\n");
        assert_eq!(
            parsed,
            Some(GpuMemory {
                free_mib: 13_014,
                total_mib: 16_303
            })
        );
        assert_eq!(parse_memory("[N/A], [N/A]\n"), None);
        assert_eq!(parse_memory(""), None);
    }

    #[tokio::test]
    async fn enough_memory_is_not_low() {
        let (guard, probe) = guard(vec![Some(12_000)]);
        let room = guard.make_room("video", 10_000).await.unwrap();
        assert!(!room.is_low);
        assert_eq!(room.workers_unloaded, 0);
        assert_eq!(probe.reads.load(Ordering::SeqCst), 1);
    }

    #[tokio::test]
    async fn short_memory_with_nobody_to_unload_is_reported_low() {
        let (guard, _) = guard(vec![Some(3_000)]);
        let room = guard.make_room("video", 10_000).await.unwrap();
        assert!(room.is_low);
    }

    #[tokio::test]
    async fn no_readable_gpu_reports_nothing() {
        let (guard, _) = guard(vec![None]);
        assert_eq!(guard.make_room("video", 10_000).await, None);
    }

    #[tokio::test]
    async fn polling_reuses_a_recent_reading_but_a_job_check_does_not() {
        let (guard, probe) = guard(vec![Some(9_000), Some(2_000)]);
        guard.memory().await;
        guard.memory().await;
        assert_eq!(probe.reads.load(Ordering::SeqCst), 1);
        let room = guard.make_room("video", 5_000).await.unwrap();
        assert_eq!(room.memory.free_mib, 2_000);
    }

    struct CountingWorkers {
        idle: usize,
        calls: AtomicUsize,
    }

    #[async_trait]
    impl IdleGpuWorkers for CountingWorkers {
        async fn unload_idle(&self) -> usize {
            self.calls.fetch_add(1, Ordering::SeqCst);
            self.idle
        }
    }

    fn workers(idle: usize) -> Arc<CountingWorkers> {
        Arc::new(CountingWorkers {
            idle,
            calls: AtomicUsize::new(0),
        })
    }

    #[tokio::test]
    async fn a_short_card_unloads_other_owners_only() {
        let (guard, _) = guard(vec![Some(7_000), Some(13_000)]);
        let speech = workers(1);
        let own = workers(1);
        guard.register("speech", speech.clone());
        guard.register("video", own.clone());

        let room = guard.make_room("video", 12_000).await.unwrap();

        assert_eq!(room.workers_unloaded, 1);
        assert_eq!(room.memory.free_mib, 13_000);
        assert!(!room.is_low);
        assert_eq!(own.calls.load(Ordering::SeqCst), 0);
    }

    #[tokio::test]
    async fn a_free_card_leaves_idle_workers_loaded() {
        let (guard, _) = guard(vec![Some(13_000)]);
        let speech = workers(1);
        guard.register("speech", speech.clone());

        guard.make_room("video", 12_000).await.unwrap();

        assert_eq!(speech.calls.load(Ordering::SeqCst), 0);
    }
}
