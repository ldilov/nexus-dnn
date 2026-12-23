"""Opt-in compilation of refinement block bodies with eager recovery."""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

from .ltx25_acceleration import (
    RestorationHandle,
    is_fatal_cuda_error,
    outside_compilation,
    own_restoration,
    record_fallback,
    sync_first_cuda_call,
)

FALLBACK_TAG = "compile:eager"


def apply_refine_compile(
    transformer: Any, logger: Any, fallbacks: list[str] | None = None
) -> RestorationHandle | None:
    """Wrap block bodies in place; Accelerate retains its outer forward and hook."""
    from .ltx25_nvfp4_loader import _locate_blocks

    patches: list[tuple[Any, str, Callable[..., Any]]] = []
    verified = False

    def restore() -> None:
        for block, attr, original in patches:
            setattr(block, attr, original)

    handle = RestorationHandle(restore)

    def fallback(exc: Exception) -> None:
        handle.restore()
        record_fallback(fallbacks, FALLBACK_TAG)
        logger.info(
            "ltx25.refine_compile", requested=True, installed=False, effective="eager",
            stage=2, reason=f"{type(exc).__name__}: {exc}",
        )

    def guard(compiled: Callable[..., Any], original: Callable[..., Any]) -> Callable[..., Any]:
        def execute(*args: Any, **kwargs: Any) -> Any:
            nonlocal verified
            if not handle.active:
                return original(*args, **kwargs)
            try:
                result = compiled(*args, **kwargs)
                if not verified:
                    sync_first_cuda_call()
                    verified = True
                    logger.info(
                        "ltx25.refine_compile", requested=True, installed=True,
                        effective="inductor", stage=2, reason=None,
                    )
                return result
            except Exception as exc:  # noqa: BLE001
                if is_fatal_cuda_error(exc):
                    raise
                fallback(exc)
                return original(*args, **kwargs)

        return outside_compilation(execute, recursive=False)

    try:
        import torch

        for block in _locate_blocks(transformer):
            attr = "_old_forward" if getattr(block, "_hf_hook", None) is not None else "forward"
            original = getattr(block, attr)
            compiled = torch.compile(
                original, backend="inductor", fullgraph=False,
                dynamic=None, options={"triton.cudagraphs": False},
            )
            patches.append((block, attr, original))
            setattr(block, attr, guard(compiled, original))
    except Exception as exc:  # noqa: BLE001
        if is_fatal_cuda_error(exc):
            handle.restore()
            raise
        fallback(exc)
        return None
    own_restoration(transformer, handle)
    logger.info(
        "ltx25.refine_compile", requested=True, installed=True, effective="pending",
        stage=2, reason=None, blocks=len(patches),
    )
    return handle
