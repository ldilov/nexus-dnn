//! GPU memory check shared by every worker that loads a large model.
//!
//! Before loading, a worker asks for room. When the card is short, idle workers that agreed to it
//! unload their models. A worker that is still short is told so; nothing is ever blocked.

use std::sync::Arc;
use std::time::{Duration, Instant};

use async_trait::async_trait;
use tokio::process::Command;
use tokio::sync::Mutex;

use super::enums::OwnerKind;
use super::ids::{RuntimeInstallId, RuntimeLeaseId};
use super::leases::manager::RegisterMeta;
use super::leases::release_memory::fan_out_release_memory_with_timeout;
use super::leases::{BackendRuntimeLease, LeaseManager, StdioLease};

const PROBE_TIMEOUT: Duration = Duration::from_secs(5);
const READING_MAX_AGE: Duration = Duration::from_secs(10);
/// Unloading several gigabytes takes longer than the host-wide sweep allows for.
const UNLOAD_TIMEOUT: Duration = Duration::from_secs(20);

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

/// Reads the first GPU through `nvidia-smi`.
pub struct NvidiaSmiProbe;

#[async_trait]
impl GpuProbe for NvidiaSmiProbe {
    async fn read(&self) -> Option<GpuMemory> {
        let command = Command::new("nvidia-smi")
            .args([
                "--query-gpu=memory.free,memory.total",
                "--format=csv,noheader,nounits",
            ])
            .kill_on_drop(true)
            .output();
        let output = tokio::time::timeout(PROBE_TIMEOUT, command)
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

pub struct GpuGuard {
    leases: Arc<LeaseManager>,
    probe: Arc<dyn GpuProbe>,
    last_reading: Mutex<Option<(Instant, Option<GpuMemory>)>>,
}

impl GpuGuard {
    #[must_use]
    pub fn new(leases: Arc<LeaseManager>, probe: Arc<dyn GpuProbe>) -> Self {
        Self {
            leases,
            probe,
            last_reading: Mutex::new(None),
        }
    }

    /// A reading at most a few seconds old, cheap enough for status polling.
    pub async fn memory(&self) -> Option<GpuMemory> {
        let mut last_reading = self.last_reading.lock().await;
        if let Some((read_at, memory)) = *last_reading {
            if read_at.elapsed() < READING_MAX_AGE {
                return memory;
            }
        }
        let memory = self.probe.read().await;
        *last_reading = Some((Instant::now(), memory));
        memory
    }

    async fn fresh_memory(&self) -> Option<GpuMemory> {
        *self.last_reading.lock().await = None;
        self.memory().await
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

    /// Workers refuse this call while they are working, so only idle ones unload.
    async fn unload_idle_workers(&self, requester: &str) -> usize {
        let handles = self
            .leases
            .yielding_handles(requester)
            .await
            .into_iter()
            .map(|lease| lease as Arc<dyn BackendRuntimeLease>)
            .collect();
        let (unloaded, _) = fan_out_release_memory_with_timeout(handles, UNLOAD_TIMEOUT).await;
        unloaded
    }

    /// Offer `lease` for unloading while it is idle. The owner keeps its lifecycle.
    pub async fn offer(&self, owner: &str, lease: Arc<StdioLease>) {
        let meta = RegisterMeta::new(RuntimeInstallId::new(), OwnerKind::Run, owner.to_owned())
            .with_idle_reapable(false)
            .with_yields_memory(true);
        self.leases.register_with_meta(lease, meta).await;
    }

    pub async fn withdraw(&self, lease_id: &RuntimeLeaseId) {
        self.leases.deregister(lease_id).await;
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
        let guard = GpuGuard::new(Arc::new(LeaseManager::new()), probe.clone());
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
}
