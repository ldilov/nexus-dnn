//! Best-effort OS page-cache eviction for freshly downloaded model blobs.
//!
//! On unified-memory hosts (DGX Spark GB10) the page cache dirtied by writing
//! multi-GB model downloads competes with CUDA allocations for the same
//! physical pool, and the CUDA allocator cannot force the kernel to reclaim
//! it — the symptom is "leaked VRAM" that only a privileged `drop_caches`
//! clears. The host process is unprivileged, so instead of a global drop we
//! `posix_fadvise(DONTNEED)` each blob right after its download completes:
//! the host never reads the bytes again (workers re-open them at load time),
//! so keeping them cached buys nothing.

use tokio::fs::File;

/// Flush `file`'s dirty pages and advise the kernel to evict them.
///
/// Purely best-effort: every failure is logged at debug and swallowed —
/// eviction is an optimization, never a correctness requirement. Sync-only
/// on non-linux platforms (fadvise semantics are linux-scoped here).
pub async fn evict_written_file(file: &File) {
    if let Err(err) = file.sync_data().await {
        tracing::debug!(target: "model_store", error = %err, "page-cache evict: sync_data failed");
        return;
    }
    #[cfg(target_os = "linux")]
    {
        use std::os::fd::AsFd;

        // Duplicate so the blocking task owns a fd independent of `file`.
        let owned = match file.as_fd().try_clone_to_owned() {
            Ok(fd) => fd,
            Err(err) => {
                tracing::debug!(target: "model_store", error = %err, "page-cache evict: fd clone failed");
                return;
            }
        };
        let joined = tokio::task::spawn_blocking(move || {
            rustix::fs::fadvise(&owned, 0, None, rustix::fs::Advice::DontNeed)
        })
        .await;
        match joined {
            Ok(Ok(())) => {}
            Ok(Err(err)) => {
                tracing::debug!(target: "model_store", error = %err, "page-cache evict: fadvise failed");
            }
            Err(err) => {
                tracing::debug!(target: "model_store", error = %err, "page-cache evict: join failed");
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use tokio::io::AsyncWriteExt;

    use super::*;

    #[tokio::test]
    async fn evict_written_file_is_best_effort_and_never_panics() {
        let dir = tempfile::tempdir().expect("tempdir");
        let path = dir.path().join("blob.bin");
        let mut file = File::create(&path).await.expect("create");
        file.write_all(&vec![7u8; 128 * 1024]).await.expect("write");
        file.flush().await.expect("flush");

        evict_written_file(&file).await;

        // File contents must be untouched — eviction only drops cache pages.
        let bytes = tokio::fs::read(&path).await.expect("read back");
        assert_eq!(bytes.len(), 128 * 1024);
        assert!(bytes.iter().all(|b| *b == 7));
    }
}
