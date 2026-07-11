"""Unit tests for `page_cache` — targeted OS page-cache eviction.

On the GB10's unified memory, page cache filled by multi-GB model reads
competes with CUDA allocations and the driver cannot force reclaim; the
worker evicts its own files via posix_fadvise(DONTNEED) instead of the
privileged global drop_caches. These tests exercise the walk + fadvise
plumbing with the syscall stubbed, plus graceful degradation when the
platform lacks posix_fadvise (Windows).
"""

from __future__ import annotations

from pathlib import Path

from emotion_tts_worker import page_cache


def _make_tree(root: Path) -> list[Path]:
    (root / "sub").mkdir(parents=True)
    files = [root / "gpt.pth", root / "sub" / "model.safetensors"]
    for i, f in enumerate(files):
        f.write_bytes(b"x" * (10 + i))
    return files


def test_drop_page_cache_fadvises_every_file(tmp_path: Path, monkeypatch) -> None:
    files = _make_tree(tmp_path)
    calls: list[tuple[int, int, int, int]] = []
    monkeypatch.setattr(page_cache, "_FADVISE", lambda *a: calls.append(a))
    monkeypatch.setattr(page_cache, "_DONTNEED", 4)

    stats = page_cache.drop_page_cache([tmp_path])

    assert stats["files"] == len(files)
    assert stats["bytes"] == sum(f.stat().st_size for f in files)
    assert len(calls) == len(files)
    assert all(c[1] == 0 and c[2] == 0 and c[3] == 4 for c in calls)


def test_drop_page_cache_accepts_single_file(tmp_path: Path, monkeypatch) -> None:
    f = tmp_path / "weights.bin"
    f.write_bytes(b"y" * 32)
    calls: list[tuple[int, ...]] = []
    monkeypatch.setattr(page_cache, "_FADVISE", lambda *a: calls.append(a))
    monkeypatch.setattr(page_cache, "_DONTNEED", 4)

    stats = page_cache.drop_page_cache([f])

    assert stats == {"files": 1, "bytes": 32}


def test_drop_page_cache_tolerates_missing_paths(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setattr(page_cache, "_FADVISE", lambda *a: None)
    monkeypatch.setattr(page_cache, "_DONTNEED", 4)

    stats = page_cache.drop_page_cache([tmp_path / "nope"])

    assert stats == {"files": 0, "bytes": 0}


def test_drop_page_cache_noop_without_posix_fadvise(tmp_path: Path, monkeypatch) -> None:
    _make_tree(tmp_path)
    monkeypatch.setattr(page_cache, "_FADVISE", None)

    stats = page_cache.drop_page_cache([tmp_path])

    assert stats == {"files": 0, "bytes": 0}


def test_drop_page_cache_survives_fadvise_errors(tmp_path: Path, monkeypatch) -> None:
    files = _make_tree(tmp_path)

    def _boom(*_: object) -> None:
        raise OSError("fadvise failed")

    monkeypatch.setattr(page_cache, "_FADVISE", _boom)
    monkeypatch.setattr(page_cache, "_DONTNEED", 4)

    stats = page_cache.drop_page_cache([tmp_path])

    assert stats["files"] == 0
    assert len(files) == 2


def test_drop_page_cache_dedupes_hardlinked_and_symlinked_files(tmp_path: Path, monkeypatch) -> None:
    blobs = tmp_path / "blobs"
    snaps = tmp_path / "snapshots" / "rev"
    blobs.mkdir()
    snaps.mkdir(parents=True)
    blob = blobs / "abc123"
    blob.write_bytes(b"z" * 64)
    try:
        (snaps / "model.safetensors").symlink_to(blob)
    except OSError:
        import pytest

        pytest.skip("symlinks unavailable (Windows without privilege)")
    calls: list[tuple[int, ...]] = []
    monkeypatch.setattr(page_cache, "_FADVISE", lambda *a: calls.append(a))
    monkeypatch.setattr(page_cache, "_DONTNEED", 4)

    stats = page_cache.drop_page_cache([tmp_path])

    assert stats == {"files": 1, "bytes": 64}, "same inode must be advised exactly once"
    assert len(calls) == 1


def test_drop_page_cache_does_not_follow_directory_symlink_cycles(
    tmp_path: Path, monkeypatch
) -> None:
    real = tmp_path / "real"
    real.mkdir()
    (real / "w.bin").write_bytes(b"q" * 8)
    try:
        (real / "loop").symlink_to(tmp_path, target_is_directory=True)
    except OSError:
        import pytest

        pytest.skip("symlinks unavailable (Windows without privilege)")
    monkeypatch.setattr(page_cache, "_FADVISE", lambda *a: None)
    monkeypatch.setattr(page_cache, "_DONTNEED", 4)

    stats = page_cache.drop_page_cache([tmp_path])

    assert stats == {"files": 1, "bytes": 8}, "walk must terminate and count w.bin once"


def test_default_cache_paths_includes_model_dir_and_hf_cache(monkeypatch, tmp_path) -> None:
    model_dir = tmp_path / "model"
    model_dir.mkdir()
    hf_home = tmp_path / "hf"
    (hf_home / "hub").mkdir(parents=True)
    monkeypatch.setenv("EMOTIONTTS_MODEL_DIR_ABS", str(model_dir))
    monkeypatch.setenv("HF_HOME", str(hf_home))

    paths = page_cache.default_cache_paths()

    assert model_dir in paths
    assert (hf_home / "hub") in paths


def test_default_cache_paths_skips_unset_and_missing(monkeypatch, tmp_path) -> None:
    monkeypatch.delenv("EMOTIONTTS_MODEL_DIR_ABS", raising=False)
    monkeypatch.setenv("HF_HOME", str(tmp_path / "absent"))

    paths = page_cache.default_cache_paths()

    assert all(p.exists() for p in paths)
