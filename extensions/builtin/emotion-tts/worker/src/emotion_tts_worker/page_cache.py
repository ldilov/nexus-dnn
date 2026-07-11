"""Best-effort OS page-cache eviction for model artifacts.

On unified-memory systems (DGX Spark GB10) the page cache filled by reading
multi-GB model weights competes with CUDA allocations for the same physical
pool, and the CUDA allocator cannot force the kernel to reclaim it — the
symptom is "leaked VRAM" that only a privileged `drop_caches` clears. The
worker runs unprivileged, so instead of dropping the global cache it
`posix_fadvise(DONTNEED)`s the specific files it read: the IndexTTS-2 model
dir and the HF hub cache. Clean read-only pages are evicted immediately;
mmap-pinned or dirty pages are skipped by the kernel; other tenants' caches
stay untouched. Called from `runtime.release_memory` and `shutdown`.
"""

from __future__ import annotations

import os
from pathlib import Path
from typing import Iterable

_FADVISE = getattr(os, "posix_fadvise", None)
_DONTNEED = getattr(os, "POSIX_FADV_DONTNEED", None)


def default_cache_paths() -> list[Path]:
    """Existing roots worth evicting: model dir + HF hub cache."""
    candidates: list[Path] = []
    model_dir = os.environ.get("EMOTIONTTS_MODEL_DIR_ABS")
    if model_dir:
        candidates.append(Path(model_dir))
    hf_home = os.environ.get("HF_HOME")
    hub = Path(hf_home) / "hub" if hf_home else Path.home() / ".cache" / "huggingface" / "hub"
    candidates.append(hub)
    return [p for p in candidates if p.exists()]


def _evict_file(path: Path) -> int | None:
    """fadvise(DONTNEED) one file; returns its size, or None when skipped."""
    if _FADVISE is None or _DONTNEED is None:
        return None
    try:
        size = path.stat().st_size
        fd = os.open(path, os.O_RDONLY)
        try:
            _FADVISE(fd, 0, 0, _DONTNEED)
        finally:
            os.close(fd)
        return size
    except OSError:
        return None


def _walk_files(root: Path) -> Iterable[Path]:
    """Regular files under `root` WITHOUT following directory symlinks.

    The HF hub cache layout symlinks `snapshots/…` entries into `blobs/…`;
    following directory symlinks would loop or double-visit. File symlinks
    are yielded (they resolve to the blob whose cache we want evicted) and
    de-duplicated by inode in `drop_page_cache`.
    """
    if root.is_file():
        yield root
        return
    for dirpath, _dirnames, filenames in os.walk(root, followlinks=False):
        for name in filenames:
            p = Path(dirpath) / name
            if p.is_file():
                yield p


def drop_page_cache(paths: Iterable[Path]) -> dict[str, int]:
    """Evict the page cache of every regular file under `paths`.

    Accepts files or directories (walked recursively, symlink-safe, each
    inode advised once). Purely best-effort: unsupported platforms, missing
    paths, and per-file errors all degrade to "nothing evicted" — never
    raises. Returns `{"files": n, "bytes": n}` counting advised files.
    """
    files = 0
    total = 0
    if _FADVISE is None or _DONTNEED is None:
        return {"files": 0, "bytes": 0}
    seen: set[tuple[int, int]] = set()
    for root in paths:
        root = Path(root)
        if not root.exists():
            continue
        for f in _walk_files(root):
            try:
                st = f.stat()
            except OSError:
                continue
            key = (st.st_dev, st.st_ino)
            if key in seen:
                continue
            seen.add(key)
            size = _evict_file(f)
            if size is not None:
                files += 1
                total += size
    return {"files": files, "bytes": total}
