//! The GPU guard against real worker processes: idle workers unload, busy ones are left alone.

use std::collections::HashMap;
use std::path::PathBuf;
use std::sync::Arc;
use std::sync::atomic::{AtomicU64, Ordering};

use async_trait::async_trait;
use nexus_backend_runtimes::generic::enums::LeaseState;
use nexus_backend_runtimes::generic::gpu::{GpuGuard, GpuMemory, GpuProbe};
use nexus_backend_runtimes::generic::ids::RuntimeLeaseId;
use nexus_backend_runtimes::generic::install_ctx::LaunchSpec;
use nexus_backend_runtimes::generic::leases::{BackendRuntimeLease, LeaseManager, StdioLease};

const WORKER: &str = r#"
import json, os, sys
for line in sys.stdin:
    request = json.loads(line)
    reply = {"jsonrpc": "2.0", "id": request["id"]}
    if request["method"] == "runtime.release_memory" and os.environ["BUSY"] == "1":
        reply["error"] = {"code": -33000, "message": "worker is busy"}
    else:
        reply["result"] = {"freed_mb": 6000}
    print(json.dumps(reply), flush=True)
"#;

const NEEDED_MIB: u64 = 12_000;
const SHORT_MIB: u64 = 7_000;

struct FixedProbe(AtomicU64);

#[async_trait]
impl GpuProbe for FixedProbe {
    async fn read(&self) -> Option<GpuMemory> {
        Some(GpuMemory {
            free_mib: self.0.load(Ordering::SeqCst),
            total_mib: 16_000,
        })
    }
}

async fn spawn_worker(is_busy: bool) -> Arc<StdioLease> {
    let program = if cfg!(windows) { "python" } else { "python3" };
    let busy = if is_busy { "1" } else { "0" };
    let spec = LaunchSpec {
        program: PathBuf::from(program),
        args: vec!["-u".into(), "-c".into(), WORKER.into()],
        env: HashMap::from([("BUSY".to_owned(), busy.to_owned())]),
        working_dir: None,
    };
    let lease = StdioLease::spawn(spec, RuntimeLeaseId::new())
        .await
        .expect("python is required for this test");
    lease.set_state(LeaseState::Ready);
    lease
}

fn guard(free_mib: u64) -> GpuGuard {
    GpuGuard::new(
        Arc::new(LeaseManager::new()),
        Arc::new(FixedProbe(AtomicU64::new(free_mib))),
    )
}

#[tokio::test]
async fn a_short_card_unloads_idle_workers_of_other_owners_only() {
    let guard = guard(SHORT_MIB);
    let idle = spawn_worker(false).await;
    let busy = spawn_worker(true).await;
    let own = spawn_worker(false).await;
    guard.offer("speech", idle.clone()).await;
    guard.offer("speech", busy.clone()).await;
    guard.offer("video", own.clone()).await;

    let room = guard.make_room("video", NEEDED_MIB).await.unwrap();

    assert_eq!(room.workers_unloaded, 1);
    assert!(
        room.is_low,
        "the reading did not change, so it is still short"
    );
    for lease in [idle, busy, own] {
        lease.release().await.unwrap();
    }
}

#[tokio::test]
async fn a_free_card_leaves_idle_workers_loaded() {
    let guard = guard(NEEDED_MIB);
    let idle = spawn_worker(false).await;
    guard.offer("speech", idle.clone()).await;

    let room = guard.make_room("video", NEEDED_MIB).await.unwrap();

    assert_eq!(room.workers_unloaded, 0);
    assert!(!room.is_low);
    idle.release().await.unwrap();
}

#[tokio::test]
async fn withdrawn_and_dead_workers_are_not_asked() {
    let guard = guard(SHORT_MIB);
    let withdrawn = spawn_worker(false).await;
    let dead = spawn_worker(false).await;
    guard.offer("speech", withdrawn.clone()).await;
    guard.offer("speech", dead.clone()).await;
    guard.withdraw(&withdrawn.id()).await;
    dead.release().await.unwrap();

    let room = guard.make_room("video", NEEDED_MIB).await.unwrap();

    assert_eq!(room.workers_unloaded, 0);
    withdrawn.release().await.unwrap();
}
