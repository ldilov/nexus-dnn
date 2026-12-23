"""Optional SageAttention 2 backend for the LTX-2.5 transformer's unmasked attention.

Only ``Attention.attention_function`` is swapped; the masked slot is untouched.
Any unavailability or first-call failure falls back to native SDPA.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

from .ltx25_acceleration import (
    RestorationHandle,
    is_fatal_cuda_error,
    outside_compilation,
    own_restoration,
)

BACKEND_NATIVE = "native"
BACKEND_SAGE = "sage"
BACKEND_SAGE_REFINE = "sage_refine"
BACKEND_SOL_REFINE = "sol_refine"
_BACKENDS = (BACKEND_NATIVE, BACKEND_SAGE, BACKEND_SAGE_REFINE, BACKEND_SOL_REFINE)
FALLBACK_TAG = "attention:native"
_MIN_CAPABILITY = (8, 0)
_SELF_ATTN_NAME = "attn1"


def normalize_backend(raw: Any) -> str:
    value = str(raw or "").strip().lower()
    return value if value in _BACKENDS else BACKEND_NATIVE


def _load_sageattn() -> tuple[Callable[..., Any] | None, str | None]:
    try:
        import torch

        if not torch.cuda.is_available():
            return None, "cuda unavailable"
        capability = tuple(torch.cuda.get_device_capability())
        if capability < _MIN_CAPABILITY:
            return None, f"compute capability {capability[0]}.{capability[1]} < 8.0"
        from sageattention import sageattn
    except Exception as exc:  # noqa: BLE001 — any import/driver failure means unavailable
        return None, f"{type(exc).__name__}: {exc}"
    return sageattn, None


def _attention_modules(transformer: Any) -> list[Any]:
    return [
        m
        for name, m in transformer.named_modules()
        if name.rsplit(".", 1)[-1] == _SELF_ATTN_NAME
        and hasattr(m, "attention_function")
        and hasattr(m, "masked_attention_function")
    ]


def _record_fallback(fallbacks: list[str] | None) -> None:
    if fallbacks is not None and FALLBACK_TAG not in fallbacks:
        fallbacks.append(FALLBACK_TAG)


def make_sage_attention(sageattn: Callable[..., Any]) -> Callable[..., Any]:
    """`(q, k, v, heads)` on `(B, T, H*D)` tensors through sageattn in NHD layout."""

    def attention(q: Any, k: Any, v: Any, heads: int) -> Any:
        batch, _, inner = q.shape
        head_dim = inner // heads
        out = sageattn(
            q.reshape(batch, -1, heads, head_dim),
            k.reshape(batch, -1, heads, head_dim),
            v.reshape(batch, -1, heads, head_dim),
            tensor_layout="NHD",
            is_causal=False,
        )
        return out.reshape(batch, -1, inner).to(q.dtype)

    return attention


def _swap_in_sage(
    transformer: Any, logger: Any, fallbacks: list[str] | None, requested: str, stage: int
) -> tuple[str, str | None]:
    effective = BACKEND_NATIVE
    sageattn, reason = _load_sageattn()
    if sageattn is not None and not _attention_modules(transformer):
        sageattn, reason = None, "no attention modules found"
    if sageattn is None:
        _record_fallback(fallbacks)
    else:
        _install(transformer, sageattn, logger, fallbacks, requested)
        effective = BACKEND_SAGE
    logger.info(
        "ltx25.attention_backend",
        requested=requested, effective=effective, reason=reason, stage=stage,
    )
    return effective, reason


def apply_attention_backend(
    transformer: Any,
    backend: str,
    logger: Any,
    fallbacks: list[str] | None = None,
) -> tuple[str, str | None]:
    """Load-time swap: sage for "sage"; "sage_refine" stays native for stage 1."""
    requested = normalize_backend(backend)
    if requested == BACKEND_SAGE:
        return _swap_in_sage(transformer, logger, fallbacks, requested, stage=1)
    logger.info(
        "ltx25.attention_backend",
        requested=requested, effective=BACKEND_NATIVE, reason=None, stage=1,
    )
    return BACKEND_NATIVE, None


def apply_refine_attention(
    transformer: Any, logger: Any, fallbacks: list[str] | None = None
) -> tuple[str, str | None]:
    """Stage-2 swap for "sage_refine"; same probe, guard and fallback as "sage"."""
    return _swap_in_sage(transformer, logger, fallbacks, BACKEND_SAGE_REFINE, stage=2)


def _sync_cuda() -> None:
    import torch

    if torch.cuda.is_available():
        torch.cuda.synchronize()


def _install(
    transformer: Any,
    sageattn: Callable[..., Any],
    logger: Any,
    fallbacks: list[str] | None,
    requested: str = BACKEND_SAGE,
) -> None:
    modules = _attention_modules(transformer)
    originals = [m.attention_function for m in modules]
    sage = make_sage_attention(sageattn)
    state = {"verified": False}

    def restore() -> None:
        for module, original in zip(modules, originals):
            module.attention_function = original

    handle = RestorationHandle(restore)

    def guard(original: Callable[..., Any]) -> Callable[..., Any]:
        def guarded(q: Any, k: Any, v: Any, heads: int) -> Any:
            try:
                out = sage(q, k, v, heads)
                if not state["verified"]:
                    _sync_cuda()
                    state["verified"] = True
                return out
            except Exception as exc:  # noqa: BLE001 — revert to native unless OOM
                if is_fatal_cuda_error(exc):
                    raise
                handle.restore()
                _record_fallback(fallbacks)
                logger.info(
                    "ltx25.attention_backend",
                    requested=requested,
                    effective=BACKEND_NATIVE,
                    reason=f"call failed: {type(exc).__name__}: {exc}",
                )
                return original(q, k, v, heads)

        return outside_compilation(guarded)

    for module, original in zip(modules, originals):
        module.attention_function = guard(original)
    own_restoration(transformer, handle)
