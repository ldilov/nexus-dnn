"""Optional SageAttention 2 and Sol-Attn backends for the LTX-2.5 transformer's unmasked attention.

Only ``Attention.attention_function`` is swapped; the masked slot is untouched.
Any unavailability or first-call failure falls back to native SDPA.
"""

from __future__ import annotations

import itertools
from collections.abc import Callable
from typing import Any

BACKEND_NATIVE = "native"
BACKEND_SAGE = "sage"
BACKEND_SAGE_REFINE = "sage_refine"
BACKEND_SOL_REFINE = "sol_refine"
REFINE_BACKENDS = (BACKEND_SAGE_REFINE, BACKEND_SOL_REFINE)
_EFFECTIVE_SOL = "sol"
_BACKENDS = (BACKEND_NATIVE, BACKEND_SAGE, *REFINE_BACKENDS)
FALLBACK_TAG = "attention:native"
_MIN_CAPABILITY = (8, 0)
_SELF_ATTN_NAME = "attn1"
# NVIDIA's LTX-2.5 refine schedule: the first layer stays dense, later steps prune more.
_SOL_TAUS = (1.0, 1.25, 1.5)
_SOL_DENSE_LAYERS = 1
_SOL_HEAD_DIM = 128

AttentionFn = Callable[..., Any]


def normalize_backend(raw: Any) -> str:
    value = str(raw or "").strip().lower()
    return value if value in _BACKENDS else BACKEND_NATIVE


def _gpu_problem() -> str | None:
    import torch

    if not torch.cuda.is_available():
        return "cuda unavailable"
    capability = tuple(torch.cuda.get_device_capability())
    if capability < _MIN_CAPABILITY:
        return f"compute capability {capability[0]}.{capability[1]} < 8.0"
    return None


def _load_sageattn() -> tuple[AttentionFn | None, str | None]:
    try:
        problem = _gpu_problem()
        if problem is not None:
            return None, problem
        from sageattention import sageattn
    except Exception as exc:  # noqa: BLE001 — any import/driver failure means unavailable
        return None, f"{type(exc).__name__}: {exc}"
    return sageattn, None


def _load_sol_attn() -> tuple[AttentionFn | None, str | None]:
    try:
        problem = _gpu_problem()
        if problem is not None:
            return None, problem
        from ._vendor.sol_attn.triton_ref import sol_attn
    except Exception as exc:  # noqa: BLE001 — any import/driver failure means unavailable
        return None, f"{type(exc).__name__}: {exc}"
    return sol_attn, None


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


def make_sol_attention(sol_attn: AttentionFn, calls_per_step: int = 1) -> AttentionFn:
    """Sol-Attn for one layer; counts its calls to pick the tau of the current refine step."""
    calls = itertools.count()

    def attention(q: Any, k: Any, v: Any, heads: int) -> Any:
        step = next(calls) // calls_per_step
        tau = _SOL_TAUS[min(step, len(_SOL_TAUS) - 1)]
        batch, tokens, inner = q.shape
        split = (batch, tokens, heads, _SOL_HEAD_DIM)
        out = sol_attn(
            q.reshape(split).contiguous(),
            k.reshape(split).contiguous(),
            v.reshape(split).contiguous(),
            tau=tau,
            thresh_type="diag",
        )
        return out.reshape(batch, tokens, inner)

    return attention


def _swap_in(
    transformer: Any,
    logger: Any,
    fallbacks: list[str] | None,
    requested: str,
    stage: int,
    calls_per_step: int = 1,
) -> tuple[str, str | None]:
    uses_sol = requested == BACKEND_SOL_REFINE
    kernel, reason = _load_sol_attn() if uses_sol else _load_sageattn()
    modules = _attention_modules(transformer)
    if kernel is not None and not modules:
        kernel, reason = None, "no attention modules found"
    if kernel is None:
        _record_fallback(fallbacks)
        effective = BACKEND_NATIVE
    elif uses_sol:
        sparse = modules[_SOL_DENSE_LAYERS:]
        kernels = [make_sol_attention(kernel, calls_per_step) for _ in sparse]
        _install(sparse, kernels, logger, fallbacks, requested)
        effective = _EFFECTIVE_SOL
    else:
        sage = make_sage_attention(kernel)
        _install(modules, [sage] * len(modules), logger, fallbacks, requested)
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
    """Load-time swap: sage for "sage"; refine backends stay native for stage 1."""
    requested = normalize_backend(backend)
    if requested == BACKEND_SAGE:
        return _swap_in(transformer, logger, fallbacks, requested, stage=1)
    logger.info(
        "ltx25.attention_backend",
        requested=requested, effective=BACKEND_NATIVE, reason=None, stage=1,
    )
    return BACKEND_NATIVE, None


def apply_refine_attention(
    transformer: Any,
    logger: Any,
    fallbacks: list[str] | None = None,
    backend: str = BACKEND_SAGE_REFINE,
    calls_per_step: int = 1,
) -> tuple[str, str | None]:
    """Stage-2 swap for the refine backends; same probe, guard and fallback as "sage"."""
    return _swap_in(transformer, logger, fallbacks, backend, stage=2, calls_per_step=calls_per_step)


def _is_cuda_oom(exc: Exception) -> bool:
    try:
        import torch

        return isinstance(exc, torch.cuda.OutOfMemoryError)
    except Exception:  # noqa: BLE001 — torch absent means no CUDA OOM to detect
        return False


def _sync_cuda() -> None:
    import torch

    if torch.cuda.is_available():
        torch.cuda.synchronize()


def _install(
    modules: list[Any],
    kernels: list[AttentionFn],
    logger: Any,
    fallbacks: list[str] | None,
    requested: str,
) -> None:
    originals = [m.attention_function for m in modules]
    state = {"verified": False}

    def restore() -> None:
        for module, original in zip(modules, originals):
            module.attention_function = original

    def guard(original: AttentionFn, kernel: AttentionFn) -> AttentionFn:
        def guarded(q: Any, k: Any, v: Any, heads: int) -> Any:
            try:
                out = kernel(q, k, v, heads)
                if not state["verified"]:
                    _sync_cuda()
                    state["verified"] = True
                return out
            except Exception as exc:  # noqa: BLE001 — revert to native unless OOM
                if _is_cuda_oom(exc):
                    raise
                restore()
                _record_fallback(fallbacks)
                logger.info(
                    "ltx25.attention_backend",
                    requested=requested,
                    effective=BACKEND_NATIVE,
                    reason=f"call failed: {type(exc).__name__}: {exc}",
                )
                return original(q, k, v, heads)

        return guarded

    for module, original, kernel in zip(modules, originals, kernels):
        module.attention_function = guard(original, kernel)
