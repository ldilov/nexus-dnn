"""Local Sol-Attn routing for the shipped three-evaluation refinement schedule."""

from __future__ import annotations

import math
from collections.abc import Callable, Sequence
from typing import Any

from .ltx25_acceleration import (
    RestorationHandle,
    is_fatal_cuda_error,
    outside_compilation,
    own_restoration,
    record_fallback,
    sync_first_cuda_call,
)

BACKEND_SOL_REFINE = "sol_refine"
FALLBACK_TAG = "attention:native"
SHIPPED_SIGMAS = (0.909375, 0.725, 0.421875, 0.0)
_THRESHOLDS = (1.0, 1.25, 1.5)


def _schedule_reason(sigmas: Sequence[float] | None, samp: dict[str, Any]) -> str | None:
    ladder = SHIPPED_SIGMAS if sigmas is None else tuple(sigmas)
    if len(ladder) != 4 or any(
        not math.isclose(a, b, rel_tol=0.0, abs_tol=1e-7)
        for a, b in zip(ladder, SHIPPED_SIGMAS)
    ):
        return "Sol refinement requires the shipped three-step sigma ladder"
    if str(samp.get("sampler", "euler")).strip().lower() != "euler":
        return "Sol refinement requires Euler sampling"
    if not math.isclose(float(samp.get("guidance_scale", 1.0)), 1.0, abs_tol=1e-6):
        return "Sol refinement requires guidance scale 1"
    return None


def _load_sol_attn() -> tuple[Callable[..., Any] | None, str | None]:
    try:
        import torch

        if not torch.cuda.is_available():
            return None, "cuda unavailable"
        from sol_attn import sol_attn

        return sol_attn, None
    except Exception as exc:  # noqa: BLE001
        if is_fatal_cuda_error(exc):
            raise
        return None, f"{type(exc).__name__}: {exc}"


def _shape_reason(q: Any, k: Any, v: Any, heads: int) -> str | None:
    import torch

    if not all(isinstance(x, torch.Tensor) and x.ndim == 3 for x in (q, k, v)):
        return "Sol refinement requires rank-three Q/K/V tensors"
    if not isinstance(heads, int) or heads <= 0 or q.shape[-1] != heads * 128:
        return "Sol refinement requires head dimension 128"
    if q.shape != k.shape or q.shape != v.shape:
        return "Sol refinement requires matching self-attention Q/K/V shapes"
    if not all(x.dtype == torch.bfloat16 for x in (q, k, v)):
        return "Sol refinement requires BF16 Q/K/V"
    if q.device.type != "cuda" or k.device != q.device or v.device != q.device:
        return "Sol refinement requires Q/K/V on one CUDA device"
    return None


def apply_sol_refine_attention(
    transformer: Any,
    logger: Any,
    fallbacks: list[str] | None = None,
    *,
    sigmas: Sequence[float] | None = None,
    samp: dict[str, Any],
) -> RestorationHandle | None:
    """Patch video attn1 except block zero; masked/cross/audio slots stay native."""
    from .ltx25_nvfp4_loader import _locate_blocks

    patches: list[tuple[Any, Callable[..., Any]]] = []
    pre_hook = None
    step = -1
    verified = False

    def restore() -> None:
        for module, original in patches:
            module.attention_function = original
        if pre_hook is not None:
            pre_hook.remove()

    handle = RestorationHandle(restore)

    def log(effective: str, reason: str | None, *, installed: bool) -> None:
        logger.info(
            "ltx25.attention_backend", requested=BACKEND_SOL_REFINE,
            installed=installed, effective=effective, reason=reason, stage=2,
        )

    def fallback(reason: str) -> None:
        handle.restore()
        record_fallback(fallbacks, FALLBACK_TAG)
        log("native", reason, installed=False)

    def before_forward(_module: Any, _args: Any) -> None:
        nonlocal step
        step += 1
        if step >= len(_THRESHOLDS):
            fallback("Sol refinement saw an unsupported extra transformer evaluation")

    def guard(original: Callable[..., Any], kernel: Callable[..., Any]) -> Callable[..., Any]:
        def attention(q: Any, k: Any, v: Any, heads: int) -> Any:
            nonlocal verified
            if not handle.active:
                return original(q, k, v, heads)
            reason = _shape_reason(q, k, v, heads)
            if step < 0:
                reason = "Sol refinement requires the transformer evaluation hook"
            if reason is not None:
                fallback(reason)
                return original(q, k, v, heads)
            try:
                batch, tokens, inner = q.shape
                shape = (batch, tokens, heads, 128)
                out = kernel(
                    q.reshape(shape).contiguous(), k.reshape(shape).contiguous(),
                    v.reshape(shape).contiguous(), tau=_THRESHOLDS[step],
                    thresh_type="diag", kv_splits=1,
                )
                if out.shape != shape or out.dtype != q.dtype or out.device != q.device:
                    raise RuntimeError("Sol kernel returned an incompatible tensor")
                if not verified:
                    sync_first_cuda_call()
                    verified = True
                    log("sol", None, installed=True)
                return out.reshape(batch, tokens, inner)
            except Exception as exc:  # noqa: BLE001
                if is_fatal_cuda_error(exc):
                    raise
                fallback(f"call failed: {type(exc).__name__}: {exc}")
                return original(q, k, v, heads)

        return outside_compilation(attention)

    reason = _schedule_reason(sigmas, samp)
    if reason is not None:
        fallback(reason)
        return None
    kernel, reason = _load_sol_attn()
    if kernel is None:
        fallback(reason or "Sol package unavailable")
        return None
    try:
        blocks = _locate_blocks(transformer)
        for block in blocks[1:]:
            module = getattr(block, "attn1", None)
            if module is not None and hasattr(module, "attention_function") and hasattr(
                module, "masked_attention_function"
            ):
                original = module.attention_function
                patches.append((module, original))
                module.attention_function = guard(original, kernel)
        if not patches:
            raise RuntimeError("no compatible video self-attention modules found")
        pre_hook = transformer.register_forward_pre_hook(outside_compilation(before_forward))
    except Exception as exc:  # noqa: BLE001
        if is_fatal_cuda_error(exc):
            handle.restore()
            raise
        fallback(f"install failed: {type(exc).__name__}: {exc}")
        return None
    own_restoration(transformer, handle)
    log("pending", None, installed=True)
    return handle
