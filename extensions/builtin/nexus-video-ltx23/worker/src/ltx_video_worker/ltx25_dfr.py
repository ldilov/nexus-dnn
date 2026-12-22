"""Diffusion Fidelity Rendering: LTX-2.5's production-quality two-stage path.

Stage 1 also generates keyframe slots; stage 2 re-renders at full size with the
detailing IC-LoRA, guided by the half-size video and the upscaled keyframes.
"""

from __future__ import annotations

import gc
from collections.abc import Callable
from typing import Any

from .ltx25_joint import StageExtras

REFINE_STANDARD = "standard"
REFINE_DFR = "dfr"
DETAIL_LORA_MISSING = "dfr:lora_missing"
REFERENCE_IGNORED = "reference:ignored_by_dfr"
DETAIL_LORA_STRENGTH = 0.5
_REFERENCE_DOWNSCALE = 2
_SLOT_SPACINGS = (24, 32)
_STAGE2_SIGMAS = (0.909375, 0.725, 0.421875, 0.0)
# Upstream samples both DFR stages with full ancestral noise on LTX-2.5 checkpoints.
_SAMPLER = {"sampler": "euler_ancestral", "eta": 1.0, "s_noise": 1.0}


def normalize_refine_mode(raw: Any) -> str:
    value = str(raw or "").strip().lower()
    if value == REFINE_DFR:
        return REFINE_DFR
    return REFINE_STANDARD


def _padding(content: int, spacing: int) -> int:
    return -content % spacing


def _slot_spacing(content: int) -> int:
    """The spacing that pads least; ties keep the larger one."""
    return min(_SLOT_SPACINGS, key=lambda spacing: (_padding(content, spacing), -spacing))


def canvas_frames(num_frames: int) -> int:
    """`num_frames` padded so keyframe slots divide the clip evenly."""
    content = num_frames - 1
    return num_frames + _padding(content, _slot_spacing(content))


def slot_positions(canvas: int, context_frames: int) -> list[int]:
    """Keyframe pixel frames, skipping the part already fixed by the previous clip."""
    spacing = _slot_spacing(canvas - 1)
    return [p for p in range(spacing, canvas, spacing) if p >= context_frames]


def run_dfr(
    *,
    stack: Any,
    reload_for_detail: Callable[[], Any],
    embeds: dict[str, Any],
    geometry: dict[str, int],
    samp: dict[str, Any],
    seed: int,
    step_cb: Callable[[int], None] | None,
    conditioning_stage1: list[Any],
    conditioning_stage2: list[Any],
    context_frames: int,
    upsampler: Any,
    vae_encoder: Any,
    extras: StageExtras,
    logger: Any,
) -> Any:
    """Both DFR stages; `reload_for_detail` swaps in the transformer with the detail LoRA."""
    import torch
    from ltx_core.conditioning import (
        VideoConditionByReferenceLatent,
        VideoGeneratedKeyframeSlots,
    )

    from . import ltx2_upsampler as ups
    from . import pipeline_ltx2 as p2

    half_size = {
        **geometry, "width": geometry["width"] // 2, "height": geometry["height"] // 2,
    }
    positions = slot_positions(geometry["num_frames"], context_frames)
    logger.info("ltx25.dfr.start", slots=positions, num_frames=geometry["num_frames"])
    half = p2.run_native_denoise(
        stack, embeds, half_size, {**samp, **_SAMPLER}, seed, step_cb, logger,
        [*conditioning_stage1, VideoGeneratedKeyframeSlots(positions)], extras=extras,
    ).to("cpu")
    keyframes = extras.generated_keyframes.to("cpu")
    stage1_audio = None if extras.audio is None else extras.audio.latent
    p2.evict_transformer(stack)
    video_up = ups.upsample_on_device(half, vae_encoder, upsampler, stack.device, logger)
    keyframes_up = ups.upsample_on_device(
        keyframes, vae_encoder, upsampler, stack.device, logger
    )
    gc.collect()

    detail = reload_for_detail()
    device = detail.device
    try:
        grid = p2.run_native_denoise(
            detail, embeds, geometry, {**samp, **_SAMPLER}, seed, step_cb, logger,
            [
                *conditioning_stage2,
                VideoGeneratedKeyframeSlots(positions, initial_keyframes=keyframes_up),
                VideoConditionByReferenceLatent(
                    half.to(device=device, dtype=torch.bfloat16),
                    downscale_factor=_REFERENCE_DOWNSCALE,
                ),
            ],
            initial_latent=video_up.to(device=device, dtype=torch.bfloat16),
            sigmas_override=list(_STAGE2_SIGMAS),
            extras=extras,
        )
        if extras.audio is not None:
            # Stage 2 hears audio only for cross-attention; the detail LoRA degrades it.
            extras.audio.latent = stage1_audio
        return grid
    finally:
        p2.evict_transformer(detail)
