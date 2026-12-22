"""Input checks shared by the Triton kernels (subset of upstream interface.py)."""

from __future__ import annotations

import torch

BLOCK_SIZE = 64


def _validate_inputs(
    q,
    k,
    v,
    thresh_type,
    sink_tokens=0,
    sink_start=None,
    exact_block_mask=None,
):
    if q.ndim != 4 or q.shape != k.shape or q.shape != v.shape:
        raise ValueError("q, k, and v must share shape [B, T, H, 128]")
    if q.shape[1] == 0 or q.shape[3] != 128:
        raise ValueError("Sol-Attn requires T > 0 and head dimension 128")
    if any(x.dtype != torch.bfloat16 for x in (q, k, v)):
        raise TypeError("q, k, and v must use torch.bfloat16")
    if (
        q.device.type not in ("cuda", "mps")
        or k.device != q.device
        or v.device != q.device
    ):
        raise ValueError("q, k, and v must be on the same CUDA or MPS device")
    if not (q.is_contiguous() and k.is_contiguous() and v.is_contiguous()):
        raise ValueError("q, k, and v must be contiguous BTHD tensors")
    if thresh_type not in ("diag", "exact"):
        raise ValueError("thresh_type must be 'diag' or 'exact'")
    if not isinstance(sink_tokens, int):
        raise TypeError("sink_tokens must be an integer")
    if not 0 <= sink_tokens <= q.shape[1]:
        raise ValueError("sink_tokens must be in [0, T]")
    if sink_start is not None:
        if not isinstance(sink_start, int):
            raise TypeError("sink_start must be an integer or None")
        if not 0 <= sink_start <= q.shape[1]:
            raise ValueError("sink_start must be in [0, T]")
        if sink_start + sink_tokens > q.shape[1]:
            raise ValueError("sink_start + sink_tokens must be <= T")

    if exact_block_mask is not None:
        if not isinstance(exact_block_mask, torch.Tensor):
            raise TypeError("exact_block_mask must be a tensor or None")
        if (
            exact_block_mask.dtype != torch.bool
            or exact_block_mask.device != q.device
            or exact_block_mask.shape != ((q.shape[1] + BLOCK_SIZE - 1) // BLOCK_SIZE,)
            or not exact_block_mask.is_contiguous()
        ):
            raise ValueError(
                "exact_block_mask must be a contiguous bool vector of ceil(T/64) blocks on q.device"
            )

    if q.device.type == "mps":
        return None
    return tuple(torch.cuda.get_device_capability(q.device))


def _sink_block_range(tokens, sink_start, sink_tokens):
    blocks = (tokens + BLOCK_SIZE - 1) // BLOCK_SIZE
    if not sink_tokens:
        return blocks, blocks
    start = tokens - sink_tokens if sink_start is None else sink_start
    return (
        start // BLOCK_SIZE,
        (start + sink_tokens + BLOCK_SIZE - 1) // BLOCK_SIZE,
    )
