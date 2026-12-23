"""Per-transformer accelerator ownership and CUDA failure classification."""

from __future__ import annotations

from collections.abc import Callable
from typing import Any


class RestorationHandle:
    """Idempotent restoration of one transformer's patched callables and hooks."""

    def __init__(self, restore: Callable[[], None]) -> None:
        self._restore = restore
        self.active = True

    def restore(self) -> None:
        if self.active:
            self.active = False
            self._restore()


def own_restoration(transformer: Any, handle: RestorationHandle) -> None:
    handles = getattr(transformer, "_ltx25_accelerator_handles", None)
    if handles is None:
        handles = []
        transformer._ltx25_accelerator_handles = handles
    handles.append(handle)


def restore_accelerators(transformer: Any) -> None:
    """Undo compilation before attention, then remove the model-owned handles."""
    if transformer is None:
        return
    handles = getattr(transformer, "_ltx25_accelerator_handles", [])
    for handle in reversed(handles):
        handle.restore()
    if hasattr(transformer, "_ltx25_accelerator_handles"):
        del transformer._ltx25_accelerator_handles


def is_fatal_cuda_error(exc: Exception) -> bool:
    """OOM or a poisoned CUDA context must abort rather than retry eager."""
    oom_types: tuple[type[BaseException], ...] = ()
    try:
        import torch

        oom_types = (torch.cuda.OutOfMemoryError,)
    except ImportError:
        pass
    pending: list[BaseException] = [exc]
    seen: set[int] = set()
    while pending:
        current = pending.pop()
        if id(current) in seen:
            continue
        seen.add(id(current))
        if isinstance(current, oom_types):
            return True
        message = str(current).lower()
        if any(fragment in message for fragment in (
            "cuda out of memory", "cuda error: out of memory", "device-side assert",
            "illegal memory access", "misaligned address", "unspecified launch failure",
            "launch timed out", "context is destroyed", "cuda_error_launch_failed",
        )):
            return True
        pending.extend(cause for cause in (
            current.__cause__, current.__context__, getattr(current, "inner_exception", None),
        ) if isinstance(cause, BaseException))
    return False


def outside_compilation(
    fn: Callable[..., Any], *, recursive: bool = True
) -> Callable[..., Any]:
    """Keep mutable routing and recovery decisions outside compiled graphs."""
    import torch

    return torch.compiler.disable(fn, recursive=recursive)


def sync_first_cuda_call() -> None:
    import torch

    if torch.cuda.is_available():
        torch.cuda.synchronize()


def record_fallback(fallbacks: list[str] | None, tag: str) -> None:
    if fallbacks is not None and tag not in fallbacks:
        fallbacks.append(tag)
