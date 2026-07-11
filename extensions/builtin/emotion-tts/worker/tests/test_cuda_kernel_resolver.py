"""Unit tests for `_resolve_use_cuda_kernel` and its arch-compat helpers.

The resolver decides whether IndexTTS2 should attempt to JIT-build
BigVGAN's `anti_alias_activation_cuda` kernel. Auto-detect mode
(`requested=None`) requires the build toolchain (`nvcc`, plus `cl` on
Windows) AND arch compatibility: the kernel hardcodes
`-gencode compute_70/sm_70 + compute_80/sm_80`, so nvcc must still
accept `compute_70` (CUDA 13 dropped it) and the GPU must be compute
capability major 7/8 (the only archs the emitted SASS runs on). On the
GB10 Spark (sm_121, CUDA 13) both checks fail — attempting the build
spams `nvcc fatal: Unsupported gpu architecture 'compute_70'` on every
worker boot and always falls back to torch. Explicit True/False is
passed through untouched.
"""

from __future__ import annotations

import subprocess
from unittest.mock import MagicMock, patch

from emotion_tts_worker.indextts_adapter import (
    _gpu_matches_kernel_arch,
    _nvcc_supports_kernel_arch,
    _resolve_use_cuda_kernel,
)


def _arch_ok():
    """Patch both arch-compat helpers to True so toolchain tests stay isolated."""
    return (
        patch("emotion_tts_worker.indextts_adapter._nvcc_supports_kernel_arch", return_value=True),
        patch("emotion_tts_worker.indextts_adapter._gpu_matches_kernel_arch", return_value=True),
    )


def test_explicit_true_is_respected() -> None:
    with patch("shutil.which", return_value=None):
        assert _resolve_use_cuda_kernel(True) is True


def test_explicit_false_is_respected() -> None:
    with patch("shutil.which", return_value="/usr/local/cuda/bin/nvcc"):
        assert _resolve_use_cuda_kernel(False) is False


def test_auto_returns_true_when_nvcc_available() -> None:
    nvcc_ok, gpu_ok = _arch_ok()
    with patch("shutil.which", return_value="/usr/local/cuda/bin/nvcc"), nvcc_ok, gpu_ok:
        assert _resolve_use_cuda_kernel(None) is True


def test_auto_returns_false_when_nvcc_missing() -> None:
    with patch("shutil.which", return_value=None):
        assert _resolve_use_cuda_kernel(None) is False


def _which(available: set[str]):
    def _inner(name: str) -> str | None:
        return f"/fake/{name}" if name in available else None

    return _inner


def test_auto_returns_false_on_windows_when_cl_missing() -> None:
    with patch("os.name", "nt"), patch("shutil.which", side_effect=_which({"nvcc"})):
        assert _resolve_use_cuda_kernel(None) is False


def test_auto_returns_true_on_windows_when_nvcc_and_cl_present() -> None:
    nvcc_ok, gpu_ok = _arch_ok()
    with (
        patch("os.name", "nt"),
        patch("shutil.which", side_effect=_which({"nvcc", "cl"})),
        nvcc_ok,
        gpu_ok,
    ):
        assert _resolve_use_cuda_kernel(None) is True


def test_auto_ignores_cl_on_posix() -> None:
    nvcc_ok, gpu_ok = _arch_ok()
    with (
        patch("os.name", "posix"),
        patch("shutil.which", side_effect=_which({"nvcc"})),
        nvcc_ok,
        gpu_ok,
    ):
        assert _resolve_use_cuda_kernel(None) is True


# --- arch-compat gates (GB10 sm_121 / CUDA 13 regression, 2026-07-11) ------


def test_auto_returns_false_when_nvcc_dropped_compute_70() -> None:
    with (
        patch("shutil.which", return_value="/usr/local/cuda/bin/nvcc"),
        patch(
            "emotion_tts_worker.indextts_adapter._nvcc_supports_kernel_arch",
            return_value=False,
        ),
    ):
        assert _resolve_use_cuda_kernel(None) is False


def test_auto_returns_false_when_gpu_arch_incompatible() -> None:
    with (
        patch("shutil.which", return_value="/usr/local/cuda/bin/nvcc"),
        patch(
            "emotion_tts_worker.indextts_adapter._nvcc_supports_kernel_arch",
            return_value=True,
        ),
        patch(
            "emotion_tts_worker.indextts_adapter._gpu_matches_kernel_arch",
            return_value=False,
        ),
    ):
        assert _resolve_use_cuda_kernel(None) is False


def _completed(stdout: str) -> subprocess.CompletedProcess[str]:
    return subprocess.CompletedProcess(args=["nvcc"], returncode=0, stdout=stdout, stderr="")


def test_nvcc_supports_kernel_arch_true_when_compute_70_listed() -> None:
    out = "compute_70\ncompute_75\ncompute_80\ncompute_90\n"
    with patch("subprocess.run", return_value=_completed(out)):
        assert _nvcc_supports_kernel_arch() is True


def test_nvcc_supports_kernel_arch_false_on_cuda_13_arch_list() -> None:
    out = "compute_75\ncompute_80\ncompute_90\ncompute_100\ncompute_121\n"
    with patch("subprocess.run", return_value=_completed(out)):
        assert _nvcc_supports_kernel_arch() is False


def test_nvcc_supports_kernel_arch_false_when_nvcc_errors() -> None:
    with patch("subprocess.run", side_effect=OSError("boom")):
        assert _nvcc_supports_kernel_arch() is False


def _fake_torch(available: bool, capability: tuple[int, int]) -> MagicMock:
    torch = MagicMock()
    torch.cuda.is_available.return_value = available
    torch.cuda.get_device_capability.return_value = capability
    return torch


def test_gpu_matches_kernel_arch_true_for_sm80() -> None:
    with patch.dict("sys.modules", {"torch": _fake_torch(True, (8, 0))}):
        assert _gpu_matches_kernel_arch() is True


def test_gpu_matches_kernel_arch_false_for_gb10_sm121() -> None:
    with patch.dict("sys.modules", {"torch": _fake_torch(True, (12, 1))}):
        assert _gpu_matches_kernel_arch() is False


def test_gpu_matches_kernel_arch_false_when_cuda_unavailable() -> None:
    with patch.dict("sys.modules", {"torch": _fake_torch(False, (8, 0))}):
        assert _gpu_matches_kernel_arch() is False
