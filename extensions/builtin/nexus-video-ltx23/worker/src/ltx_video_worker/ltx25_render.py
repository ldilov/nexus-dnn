"""LTX-2.5 single-segment render — profile D recipe, two-stage denoise, decode.

Built on `pipeline_ltx2` with the 2.5 transformer/Gemma from `ltx25_native`.
Strict VRAM staging: gemma -> teardown -> transformer -> denoise -> EVICT -> decode.
Chaining segments into one video lives in `ltx25_chain`.
"""

from __future__ import annotations

import asyncio
import gc
import time
from dataclasses import dataclass, replace
from pathlib import Path
from typing import Any, Awaitable, Callable, Sequence

from . import ltx25_audio, ltx25_dfr, ltx25_media
from . import ltx25_native as native
from .ltx25_attention import (
    BACKEND_NATIVE,
    REFINE_BACKENDS,
    apply_refine_attention,
    normalize_backend,
)
from .ltx25_joint import AudioTrack, StageExtras, audio_latent_count
from .rpc import ErrorCodes, Notifications
from .vram import memory_stats, release_cuda_cache

# Profile D (docs/superpowers/specs/2026-09-28-ltx25-long-i2v-studio-design.md).
_DEFAULT_KEYFRAME_STRENGTH = 1.0
_DEFAULT_REFERENCE_STRENGTH = 0.0
_DEFAULT_SPAN_FRAMES = 0
_DEFAULT_SPAN_STRENGTH = 1.0
_DEFAULT_STAGE1_SAMPLER = "euler_ancestral"
_DEFAULT_STAGE2_SAMPLER = "euler"
_DEFAULT_ETA = 1.0
_DEFAULT_S_NOISE = 1.0
_DEFAULT_SEED = 42

# Measured on the 17.07 GB RTX 5070 Ti: 32 blocks fit the 121-frame stage-2
# forward; past ~300 frames the activations need the card, so offload hard.
_DEFAULT_KEEP_RESIDENT = 32
_LONG_CLIP_FRAMES = 300
_DEFAULT_KEEP_RESIDENT_LONG = 8

_DEFAULT_JOIN_MODE = "extend"
_DEFAULT_EXTEND_CONTEXT_FRAMES = 73
_DEFAULT_CONTEXT_TILING = "temporal"
_EXTEND_KEEP_STAGE2 = 16
_LEAN_STAGE2_FRAMES = 121
# DFR refines about 1.5x the tokens, so fewer blocks can stay on the card.
_DFR_KEEP_STAGE2 = 4

_SHIPPED_STAGE2_SIGMAS = (0.909375, 0.725, 0.421875, 0.0)

_VIDEO_GEOMETRY_KEYS = (
    ("width", "width"),
    ("height", "height"),
    ("base_fps", "frame_rate"),
    ("frames_per_segment", "num_frames"),
)

ProgressFn = Callable[[str, float], Awaitable[None]]


class RenderStageError(Exception):
    """A render stage failed; `code` is the wire error code for the host."""

    def __init__(self, code: int | str, message: str) -> None:
        super().__init__(message)
        self.code = code
        self.message = message


_STAGE_CODES: dict[str, int] = {
    "segment_missing": ErrorCodes.SEGMENT_MISSING,
    "denoise_failed": ErrorCodes.DENOISE_FAILED,
    "text_encode_failed": ErrorCodes.TEXT_ENCODE_FAILED,
    "keyframe_encode_failed": ErrorCodes.KEYFRAME_ENCODE_FAILED,
    "nvfp4_load_failed": ErrorCodes.NVFP4_LOAD_FAILED,
    "decode_failed": ErrorCodes.DECODE_FAILED,
    "encode_failed": ErrorCodes.ENCODE_FAILED,
    "tail_extract_failed": ErrorCodes.TAIL_EXTRACT_FAILED,
    "stitch_failed": ErrorCodes.STITCH_FAILED,
    "post_failed": ErrorCodes.POST_FAILED,
}


def wire_error(code: int | str) -> tuple[int, str | None]:
    """Numeric JSON-RPC code plus the string reason (None when `code` is numeric)."""
    if isinstance(code, int):
        return code, None
    return _STAGE_CODES.get(code, ErrorCodes.INTERNAL_ERROR), code


class SegmentCancelled(Exception):
    """The run's cancel event was set between render stages."""


@dataclass(frozen=True)
class RenderRecipe:
    """Everything a segment render derives from `advanced` + the prompt block."""

    keyframe_strength: float
    reference_strength: float
    ref_on_stage1: bool
    ref_on_stage2: bool
    span_frames: int
    span_strength: float
    stage1_samp: dict[str, Any]
    stage2_samp: dict[str, Any]
    stage2_sigmas: tuple[float, ...] | None
    negative: str
    guided: bool
    seed: int
    gemma_resident_layers: int | None = None
    join_mode: str = _DEFAULT_JOIN_MODE
    extend_context_frames: int = _DEFAULT_EXTEND_CONTEXT_FRAMES
    extend_context_tiling: str = _DEFAULT_CONTEXT_TILING
    attention_backend: str = BACKEND_NATIVE
    generate_audio: bool = False
    classic_look: bool = False
    refine_mode: str = ltx25_dfr.REFINE_STANDARD


@dataclass(frozen=True)
class SegmentAudio:
    """Where a segment's soundtrack starts, what it must continue, and where it is saved."""

    path: Path
    start: int
    pinned: Any = None


def _opt_float(advanced: dict[str, Any], key: str, default: float) -> float:
    raw = advanced.get(key)
    return default if raw is None else float(raw)


def _opt_int(advanced: dict[str, Any], key: str) -> int | None:
    raw = advanced.get(key)
    return None if raw is None else int(raw)


def _stage2_sigmas(advanced: dict[str, Any]) -> tuple[float, ...] | None:
    """Explicit `stage2_sigmas`, else the shipped ladder cut at `stage2_start_sigma`."""
    raw = advanced.get("stage2_sigmas")
    if isinstance(raw, (list, tuple)) and raw:
        try:
            return tuple(float(x) for x in raw)
        except (TypeError, ValueError):
            pass
    start_raw = advanced.get("stage2_start_sigma")
    if start_raw is None:
        return None
    start = float(start_raw)
    rungs = [s for s in _SHIPPED_STAGE2_SIGMAS if s < start] or [0.0]
    if rungs[0] != start:
        rungs = [start, *rungs]
    return tuple(rungs)


def _negative_prompt(raw_params: dict[str, Any], advanced: dict[str, Any]) -> str:
    prompt = raw_params.get("prompt")
    block_negative = prompt.get("negative") if isinstance(prompt, dict) else None
    return str(
        raw_params.get("negative_prompt")
        or block_negative
        or advanced.get("negative_prompt")
        or ""
    )


def _first_int(candidates: Sequence[Any], default: int) -> int:
    for raw in candidates:
        if raw is not None and not isinstance(raw, bool):
            return int(raw)
    return default


def _join_mode(advanced: dict[str, Any]) -> str:
    raw = str(advanced.get("join_mode") or _DEFAULT_JOIN_MODE).strip().lower()
    return "handoff" if raw == "handoff" else _DEFAULT_JOIN_MODE


def _context_tiling(advanced: dict[str, Any]) -> str:
    raw = str(advanced.get("extend_context_tiling") or _DEFAULT_CONTEXT_TILING).strip().lower()
    return "width" if raw == "width" else _DEFAULT_CONTEXT_TILING


def resolve_recipe(raw_params: dict[str, Any], advanced: dict[str, Any]) -> RenderRecipe:
    """Profile D, overridden key-by-key by explicit `advanced` values (0 included)."""
    from . import pipeline_ltx2 as p2

    samp = p2._resolve_sampling(advanced)
    stage1 = {
        **samp,
        "sampler": str(advanced.get("sampler") or _DEFAULT_STAGE1_SAMPLER).strip().lower(),
        "eta": _opt_float(advanced, "eta", _DEFAULT_ETA),
        "s_noise": _opt_float(advanced, "s_noise", _DEFAULT_S_NOISE),
    }
    stage2 = {
        **stage1,
        "sampler": str(
            advanced.get("stage2_sampler") or _DEFAULT_STAGE2_SAMPLER
        ).strip().lower(),
    }
    reference = _opt_float(advanced, "reference_strength", _DEFAULT_REFERENCE_STRENGTH)
    ref_stages = str(advanced.get("reference_stages") or "both").strip().lower()
    span_raw = advanced.get("still_span_frames")
    negative = _negative_prompt(raw_params, advanced)
    guidance = float(samp.get("guidance_scale") or 1.0)
    return RenderRecipe(
        keyframe_strength=_opt_float(advanced, "keyframe_strength", _DEFAULT_KEYFRAME_STRENGTH),
        reference_strength=reference,
        ref_on_stage1=reference > 0.0 and ref_stages in ("both", "stage1", "s1"),
        ref_on_stage2=reference > 0.0 and ref_stages in ("both", "stage2", "s2"),
        span_frames=_DEFAULT_SPAN_FRAMES if span_raw is None else int(span_raw),
        span_strength=_opt_float(advanced, "still_span_strength", _DEFAULT_SPAN_STRENGTH),
        stage1_samp=stage1,
        stage2_samp=stage2,
        stage2_sigmas=_stage2_sigmas(advanced),
        negative=negative,
        guided=guidance > 1.0 + 1e-6 and bool(negative),
        seed=_first_int((advanced.get("seed"), raw_params.get("seed")), _DEFAULT_SEED),
        gemma_resident_layers=_opt_int(advanced, "gemma_resident_layers"),
        join_mode=_join_mode(advanced),
        extend_context_frames=_opt_int(advanced, "extend_context_frames")
        or _DEFAULT_EXTEND_CONTEXT_FRAMES,
        extend_context_tiling=_context_tiling(advanced),
        attention_backend=normalize_backend(advanced.get("attention_backend")),
        generate_audio=bool(advanced.get("generate_audio")),
        classic_look=bool(advanced.get("classic_look")),
        refine_mode=ltx25_dfr.normalize_refine_mode(advanced.get("refine_mode")),
    )


def resolve_render_geometry(
    raw_params: dict[str, Any],
    advanced: dict[str, Any],
    num_frames: int | None = None,
) -> dict[str, int]:
    """Geometry by precedence advanced > `video` > `plan`/top-level > native bucket.

    `num_frames` (a per-segment `frame_count`) beats `video.frames_per_segment`.
    Snapping (64-px, 8n+1 frames) is `native.resolve_geometry`'s.
    """
    plan = raw_params.get("plan")
    merged = dict(plan if isinstance(plan, dict) and plan else raw_params)
    video = raw_params.get("video")
    if isinstance(video, dict):
        for src, dst in _VIDEO_GEOMETRY_KEYS:
            if video.get(src) is not None:
                merged[dst] = video[src]
    if num_frames is not None:
        merged["num_frames"] = num_frames
    return native.resolve_geometry(merged, advanced)


def _resolve_keep_resident(
    advanced: dict[str, Any], num_frames: int | None = None
) -> int:
    """Explicit `keep_resident_blocks` (-1 = all 48), else a frame-aware default.

    Stage-2 activations scale with tokens, so long clips need a SMALLER slice:
    at 361 frames keep=8 ran 67 s vs 664 s at keep=32.
    """
    raw = advanced.get("keep_resident_blocks")
    if raw is None:
        raw = advanced.get("vae_keep_resident_blocks")
    if raw is None:
        if num_frames is not None and int(num_frames) > _LONG_CLIP_FRAMES:
            return _DEFAULT_KEEP_RESIDENT_LONG
        return _DEFAULT_KEEP_RESIDENT
    try:
        n = int(raw)
    except (TypeError, ValueError):
        return _DEFAULT_KEEP_RESIDENT
    if n < 0:
        return 48
    return min(48, n)


def _resolve_keep_resident_stage2(
    advanced: dict[str, Any], keep_stage1: int, num_frames: int | None = None
) -> int:
    """Refine-pass slice: `-1` = stage-1 value, else 0..keep_stage1.

    Unset above 121 frames defaults to `min(keep_stage1, 16)`; an explicit value wins.
    """
    raw = advanced.get("keep_resident_blocks_stage2")
    if raw is None and num_frames is not None and int(num_frames) > _LEAN_STAGE2_FRAMES:
        return min(keep_stage1, _EXTEND_KEEP_STAGE2)
    try:
        n = -1 if raw is None else int(raw)
    except (TypeError, ValueError):
        n = -1
    if n < 0:
        return keep_stage1
    return max(0, min(n, keep_stage1))


def _stage2_rebalancer(
    stack: Any, device: Any, logger: Any, keep_stage1: int, keep_stage2: int
) -> Callable[[], None]:
    """Callback for `between_stages`: shrink the resident slice before the refine pass."""

    def rebalance() -> None:
        from .ltx25_nvfp4_loader import rebalance_block_offload

        moved, freed = rebalance_block_offload(stack.transformer, device, keep_stage2)
        logger.info(
            "ltx25.stage2_rebalance",
            keep_stage1=keep_stage1,
            keep_stage2=keep_stage2,
            moved=moved,
            freed_gb=round(freed / 1e9, 2),
        )

    return rebalance


def _calls_per_step(recipe: Any) -> int:
    """Guided runs call the transformer twice per step (prompt, then negative)."""
    if getattr(recipe, "guided", False):
        return 2
    return 1


def _between_stages_hook(
    recipe: Any,
    stack: Any,
    device: Any,
    logger: Any,
    keep_stage1: int,
    keep_stage2: int,
    fallbacks: list[str] | None,
) -> Callable[[], None]:
    """Rebalance, then for a refine backend (two-stage only) swap the stage-2 attention."""
    rebalance = _stage2_rebalancer(stack, device, logger, keep_stage1, keep_stage2)
    two_stage = bool(recipe.stage1_samp.get("two_stage", True))
    if recipe.attention_backend not in REFINE_BACKENDS or not two_stage:
        return rebalance

    def rebalance_then_swap() -> None:
        rebalance()
        apply_refine_attention(
            stack.transformer, logger, fallbacks, recipe.attention_backend,
            calls_per_step=_calls_per_step(recipe),
        )

    return rebalance_then_swap


def _input_image_path(raw_params: dict[str, Any]) -> str | None:
    """Read the i2v source image path from either accepted request shape."""
    block = raw_params.get("input_image") or {}
    if isinstance(block, dict):
        path = block.get("path") or block.get("input_path")
    elif isinstance(block, str):
        path = block
    else:
        path = None
    if not path:
        path = raw_params.get("input_image_path") or raw_params.get("image_path")
    return str(path) if path else None


def encode_prompts(
    *,
    paths: Any,
    prompts: Sequence[str],
    negative: str,
    device: Any,
    logger: Any,
    resident_layers: int | None = None,
    with_audio: bool = False,
) -> dict[str, dict[str, Any]]:
    """Embeds per unique prompt, from ONE Gemma load (torn down on return).

    Hidden states are STACKED to `[1, T, D, L]` on CPU: `_build_video_context`
    calls `.to(device)` on the whole value, which a per-layer tuple cannot do.
    The connectors then run once and are freed; entries carry `video_context`.
    """
    import torch

    unique = list(dict.fromkeys(prompts))
    offload = {} if resident_layers is None else {"resident_layers": resident_layers}
    encoded = native.encode_prompts_with_gemma(
        paths.text_encoder,
        unique + ([negative] if negative else []),
        logger,
        device=device,
        **offload,
    )

    def pack(idx: int) -> tuple[Any, Any]:
        hidden, mask = encoded[idx]
        return torch.stack([h.to(torch.bfloat16).cpu() for h in hidden], dim=-1), mask

    neg_hidden = neg_mask = None
    if negative:
        neg_hidden, neg_mask = pack(len(unique))
    out: dict[str, dict[str, Any]] = {}
    for idx, prompt in enumerate(unique):
        pos_hidden, pos_mask = pack(idx)
        out[prompt] = {
            "pos_hidden": pos_hidden,
            "pos_mask": pos_mask,
            "neg_hidden": neg_hidden,
            "neg_mask": neg_mask,
        }
    logger.info("ltx25.text_encoded", prompts=len(unique), guided=neg_hidden is not None)
    if with_audio:
        return native.build_video_contexts(paths, out, device, with_audio=True)
    return native.build_video_contexts(paths, out, device)


@dataclass(frozen=True)
class _Conditioning:
    stage1: list[Any]
    stage2: list[Any]


def _raise_if_cancelled(rs: Any) -> None:
    cancel = getattr(rs, "cancel", None)
    if cancel is not None and cancel.is_set():
        raise SegmentCancelled()


async def run_stage(code: int | str, fn: Callable[..., Any], *args: Any, **kwargs: Any) -> Any:
    """Run a blocking stage off-loop; any failure becomes `RenderStageError(code)`."""
    try:
        return await _to_thread(fn, *args, **kwargs)
    except (RenderStageError, SegmentCancelled):
        raise
    except Exception as exc:  # noqa: BLE001
        raise RenderStageError(code, str(exc)) from exc


async def _encode_conditioning(
    *,
    paths: Any,
    recipe: RenderRecipe,
    geometry: dict[str, int],
    image_path: str | None,
    logger: Any,
    context_video: Path | None = None,
    context_frames: int = 0,
) -> _Conditioning:
    """VAE-encode keyframe / still span / reference BEFORE the transformer loads.

    With `context_video` the previous clip's tail replaces keyframe and span.
    """
    if not image_path and context_video is None:
        logger.info("ltx25.keyframe_ready", mode="t2v")
        return _Conditioning(stage1=[], stage2=[])
    geo_half = {**geometry, "width": geometry["width"] // 2, "height": geometry["height"] // 2}
    code = "keyframe_encode_failed"
    vae = paths.video_vae
    if context_video is not None:
        return await _encode_extend_conditioning(
            recipe, vae, image_path, geometry, geo_half, context_video, context_frames, logger
        )
    kf_half = await run_stage(
        code, native.encode_keyframe, vae, image_path, geo_half, logger, recipe.keyframe_strength
    )
    kf_full = await run_stage(
        code, native.encode_keyframe, vae, image_path, geometry, logger, recipe.keyframe_strength
    )
    still_half = still_full = ref_half = ref_full = None
    if recipe.span_strength > 0.0 and recipe.span_frames > 1:
        span_pixels = native.pixel_frames_for_latent_frames(recipe.span_frames)
        still_half = await run_stage(
            code, native.encode_reference_video, vae, image_path, geo_half, span_pixels, logger
        )
        still_full = await run_stage(
            code, native.encode_reference_video, vae, image_path, geometry, span_pixels, logger
        )
    if recipe.ref_on_stage1:
        ref_half = await run_stage(
            code, native.encode_reference_video, vae, image_path, geo_half,
            geo_half["num_frames"], logger,
        )
    if recipe.ref_on_stage2:
        ref_full = await run_stage(
            code, native.encode_reference_video, vae, image_path, geometry,
            geometry["num_frames"], logger,
        )
    logger.info(
        "ltx25.keyframe_ready",
        mode="i2v",
        half=[geo_half["width"], geo_half["height"]],
        full=[geometry["width"], geometry["height"]],
        reference=ref_half is not None or ref_full is not None,
    )

    def assemble(kf: Any, still: Any, ref: Any, frames: int) -> list[Any]:
        items = _span_conditions(
            native, kf, still, recipe.span_frames, recipe.span_strength,
            target_latent_frames=_latent_frames(frames),
        )
        if ref is None:
            return items
        return [*items, native.build_reference_condition(ref, recipe.reference_strength)]

    return _Conditioning(
        stage1=assemble(kf_half, still_half, ref_half, geo_half["num_frames"]),
        stage2=assemble(kf_full, still_full, ref_full, geometry["num_frames"]),
    )


async def _encode_extend_conditioning(
    recipe: RenderRecipe,
    vae: Path,
    image_path: str | None,
    geometry: dict[str, int],
    geo_half: dict[str, int],
    context_video: Path,
    context_frames: int,
    logger: Any,
) -> _Conditioning:
    code = "keyframe_encode_failed"
    stage1 = [native.build_context_condition(await run_stage(
        code, native.encode_context_clip, vae, context_video, geo_half, context_frames, logger,
        recipe.extend_context_tiling,
    ))]
    stage2 = [native.build_context_condition(await run_stage(
        code, native.encode_context_clip, vae, context_video, geometry, context_frames, logger,
        recipe.extend_context_tiling,
    ))]
    if image_path and recipe.ref_on_stage1:
        ref = await run_stage(
            code, native.encode_reference_video, vae, image_path, geo_half,
            geo_half["num_frames"], logger,
        )
        stage1.append(native.build_reference_condition(ref, recipe.reference_strength))
    if image_path and recipe.ref_on_stage2:
        ref = await run_stage(
            code, native.encode_reference_video, vae, image_path, geometry,
            geometry["num_frames"], logger,
        )
        stage2.append(native.build_reference_condition(ref, recipe.reference_strength))
    logger.info("ltx25.keyframe_ready", mode="extend", context_frames=context_frames)
    return _Conditioning(stage1=stage1, stage2=stage2)


def _driver_vram_gb(torch: Any) -> float:
    """Card-wide usage from the DRIVER; the allocator misreads host-staged blocks."""
    if not torch.cuda.is_available():
        return 0.0
    try:
        free_b, total_b = torch.cuda.mem_get_info()
        return round((total_b - free_b) / 1e9, 2)
    except Exception:  # noqa: BLE001 — telemetry must never abort a render
        return 0.0


def _step_notifier(
    worker: Any,
    loop: asyncio.AbstractEventLoop,
    *,
    run_id: str,
    segment_index: int,
    segment_count: int,
    total_steps: int,
) -> Callable[[int], None]:
    """Fire-and-forget SEGMENT_STEP from the sampler thread; never stalls a step."""

    def notify(step_idx: int) -> None:
        try:
            asyncio.run_coroutine_threadsafe(
                worker.emit_notification(
                    Notifications.SEGMENT_STEP,
                    {
                        "run_id": run_id,
                        "segment_index": segment_index,
                        "segment_count": segment_count,
                        "step": step_idx + 1,
                        "total_steps": total_steps,
                    },
                ),
                loop,
            )
        except Exception:  # noqa: BLE001 — never abort a render for a heartbeat
            pass

    return notify


async def render_segment(
    worker: Any,
    rs: Any,
    *,
    run_id: str,
    paths: Any,
    recipe: RenderRecipe,
    geometry: dict[str, int],
    advanced: dict[str, Any],
    image_path: str | None,
    embeds: dict[str, Any],
    seed: int,
    out_mp4: Path,
    segment_index: int,
    segment_count: int,
    logger: Any,
    on_progress: ProgressFn,
    context_video: Path | None = None,
    context_frames: int = 0,
    fallbacks: list[str] | None = None,
    audio: SegmentAudio | None = None,
) -> Path:
    """Render one profile-D clip conditioned on `image_path` and write `out_mp4`.

    With `context_video` the window is `context_frames + F - 1` frames and the
    first `context_frames - 1` decoded frames are dropped.

    Raises `RenderStageError` (wire code attached) or `SegmentCancelled`; the
    caller owns error notifications. Cancellation is checked between stages.
    """
    import torch

    from . import pipeline_ltx2 as p2

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    keep = _resolve_keep_resident(advanced, geometry.get("num_frames"))
    keep2 = _resolve_keep_resident_stage2(advanced, keep, geometry.get("num_frames"))
    generation = int(getattr(rs, "generation_count", 0) or 0)
    dfr = _dfr_available(recipe, paths, logger, fallbacks)
    window_frames = geometry["num_frames"]
    if dfr:
        recipe = _without_stage2_reference(recipe, logger, fallbacks)
        geometry = {**geometry, "num_frames": ltx25_dfr.canvas_frames(window_frames)}
    extras = StageExtras(audio=_audio_track(audio, embeds, geometry, seed))

    stack = conditioning = grid_latent = frames = None
    try:
        _raise_if_cancelled(rs)
        await on_progress("keyframe", 0.02)
        conditioning = await _encode_conditioning(
            paths=paths, recipe=recipe, geometry=geometry, image_path=image_path, logger=logger,
            context_video=context_video, context_frames=context_frames,
        )

        _raise_if_cancelled(rs)
        await on_progress("loading", 0.1)
        t0 = time.time()
        stack = await run_stage(
            "nvfp4_load_failed", native.load_bundle, paths, logger, device=device,
            keep_resident=keep, attention_backend=recipe.attention_backend, fallbacks=fallbacks,
            use_reference=recipe.classic_look or recipe.ref_on_stage1 or recipe.ref_on_stage2,
        )
        logger.info(
            "ltx25.loaded",
            sec=round(time.time() - t0, 1),
            keep_resident=keep,
            quantised_layers=stack.quantised_layers,
        )
        await worker.emit_notification(
            Notifications.WEIGHTS_RESIDENT,
            {
                "run_id": run_id,
                "segment_index": segment_index,
                "quantised_layers": stack.quantised_layers,
                "device": str(device),
                "keep_resident_blocks": keep,
                "keep_resident_blocks_stage2": keep2,
                "vram_gb": _driver_vram_gb(torch),
            },
        )

        try:
            _raise_if_cancelled(rs)
            await on_progress("denoising", 0.15)
            t0 = time.time()
            step_cb = _step_notifier(
                worker,
                asyncio.get_running_loop(),
                run_id=run_id,
                segment_index=segment_index,
                segment_count=segment_count,
                total_steps=int(recipe.stage1_samp.get("num_inference_steps") or 0),
            )
            detail_loader = None
            if dfr:
                detail_loader = _detail_loader(paths, recipe, advanced, device, logger, fallbacks)
            grid_latent = await run_stage(
                "denoise_failed",
                _denoise,
                extras=extras,
                detail_loader=detail_loader,
                context_frames=context_frames,
                stack=stack,
                embeds=embeds,
                geometry=geometry,
                samp=recipe.stage1_samp,
                stage2_samp=recipe.stage2_samp,
                seed=seed,
                step_cb=step_cb,
                conditioning_stage1=conditioning.stage1,
                conditioning_stage2=conditioning.stage2,
                stage2_sigmas=list(recipe.stage2_sigmas) if recipe.stage2_sigmas else None,
                paths=paths,
                logger=logger,
                between_stages=_between_stages_hook(
                    recipe, stack, device, logger, keep, keep2, fallbacks
                ),
            )
            logger.info("ltx25.denoised", sec=round(time.time() - t0, 1))
            try:
                await worker.emit_notification(
                    Notifications.MEMORY_STATS,
                    {"run_id": run_id, "segment_index": segment_index, **memory_stats(generation)},
                )
            except Exception:  # noqa: BLE001 — telemetry must never abort a render
                pass
        finally:
            p2.evict_transformer(stack)
        stack = conditioning = None

        _raise_if_cancelled(rs)
        await on_progress("decoding", 0.85)
        frames = await run_stage(
            "decode_failed",
            p2.decode_grid_to_frames,
            grid_latent,
            paths,
            device,
            logger,
            geometry["num_frames"],
            p2._resolve_vae_tiling(advanced),
        )
        grid_latent = None
        if dfr:
            frames = frames[:window_frames]
        if context_video is not None:
            frames = _trim_context(frames, context_frames, window_frames)
        out_mp4.parent.mkdir(parents=True, exist_ok=True)
        await run_stage(
            "encode_failed", ltx25_media.write_segment, frames, out_mp4, geometry["frame_rate"]
        )
        if audio is not None:
            kept = audio_latent_count(window_frames, geometry["frame_rate"])
            latent = extras.audio.latent[:, :, :kept]
            await run_stage(
                "encode_failed", _save_audio_window, audio, latent, logger, fallbacks
            )
        del frames
        gc.collect()
        await on_progress("written", 1.0)
        return out_mp4
    finally:
        stack = conditioning = grid_latent = frames = None
        _release_cache_quietly(logger)


def _dfr_available(
    recipe: RenderRecipe, paths: Any, logger: Any, fallbacks: list[str] | None
) -> bool:
    if recipe.refine_mode != ltx25_dfr.REFINE_DFR:
        return False
    lora = getattr(paths, "detail_lora", None)
    if lora is not None and Path(lora).is_file():
        return True
    logger.warning("ltx25.dfr.lora_missing", path=str(lora))
    if fallbacks is not None and ltx25_dfr.DETAIL_LORA_MISSING not in fallbacks:
        fallbacks.append(ltx25_dfr.DETAIL_LORA_MISSING)
    return False


def _without_stage2_reference(
    recipe: RenderRecipe, logger: Any, fallbacks: list[str] | None
) -> RenderRecipe:
    """DFR's stage 2 runs without the Ingredients LoRA, so it cannot take its reference."""
    if not recipe.ref_on_stage2:
        return recipe
    if not recipe.ref_on_stage1:
        logger.warning("ltx25.dfr.reference_ignored")
        if fallbacks is not None and ltx25_dfr.REFERENCE_IGNORED not in fallbacks:
            fallbacks.append(ltx25_dfr.REFERENCE_IGNORED)
    return replace(recipe, ref_on_stage2=False)


def _save_audio_window(
    audio: SegmentAudio, latent: Any, logger: Any, fallbacks: list[str] | None
) -> None:
    """The clip is already on disk, so losing its sound must not fail the render."""
    try:
        ltx25_audio.save_window(audio.path, latent, audio.start)
    except Exception as exc:  # noqa: BLE001
        ltx25_audio.record_unavailable(logger, fallbacks, exc)
        try:
            audio.path.unlink(missing_ok=True)
        except OSError as locked:
            logger.warning("ltx25.partial_audio_left", error=str(locked))


def _audio_track(
    audio: SegmentAudio | None, embeds: dict[str, Any], geometry: dict[str, int], seed: int
) -> AudioTrack | None:
    if audio is None:
        return None
    return AudioTrack(
        length=audio_latent_count(geometry["num_frames"], geometry["frame_rate"]),
        context=embeds["audio_context"],
        seed=seed,
        pinned=audio.pinned,
    )


def _detail_loader(
    paths: Any,
    recipe: RenderRecipe,
    advanced: dict[str, Any],
    device: Any,
    logger: Any,
    fallbacks: list[str] | None,
) -> Callable[[], Any]:
    """Loads the DFR stage-2 transformer: detail LoRA, few resident blocks, refine attention."""
    explicit = _opt_int(advanced, "keep_resident_blocks_stage2")
    keep = _DFR_KEEP_STAGE2 if explicit is None or explicit < 0 else max(1, explicit)

    def load() -> Any:
        stack = native.load_bundle(
            paths, logger, device=device, keep_resident=keep,
            attention_backend=recipe.attention_backend, fallbacks=fallbacks,
            detail_lora=Path(paths.detail_lora),
        )
        if recipe.attention_backend in REFINE_BACKENDS:
            apply_refine_attention(
                stack.transformer, logger, fallbacks, recipe.attention_backend,
                calls_per_step=_calls_per_step(recipe),
            )
        return stack

    return load


def _trim_context(frames: Any, context_frames: int, window: int) -> Any:
    """Drop the context replay: keep `frames[C-1:]`, i.e. `window - C + 1` frames."""
    kept = frames[context_frames - 1 :]
    expected = window - context_frames + 1
    if len(kept) != expected:
        raise RenderStageError(
            "decode_failed", f"extend trim kept {len(kept)} frames, expected {expected}"
        )
    return kept


def _release_cache_quietly(logger: Any) -> None:
    try:
        release_cuda_cache()
    except Exception as exc:  # noqa: BLE001 — must not mask the render error
        logger.warning("ltx25.cache_release_failed", error=str(exc))


async def _to_thread(fn: Callable[..., Any], *args: Any, **kwargs: Any) -> Any:
    """Blocking CUDA work off the RPC loop, so notifications keep streaming."""
    return await asyncio.to_thread(fn, *args, **kwargs)


def _denoise(
    *,
    stack: Any,
    embeds: dict[str, Any],
    geometry: dict[str, int],
    samp: dict[str, Any],
    seed: int,
    step_cb: Callable[[int], None] | None,
    conditioning_stage1: list[Any],
    conditioning_stage2: list[Any],
    paths: Any,
    logger: Any,
    stage2_sigmas: list[float] | None = None,
    stage2_samp: dict[str, Any] | None = None,
    between_stages: Callable[[], None] | None = None,
    extras: StageExtras | None = None,
    detail_loader: Callable[[], Any] | None = None,
    context_frames: int = 0,
) -> Any:
    """Distilled two-stage denoise (half-res motion, 2x upsample, refine).

    `samp['two_stage']` off runs one full-res pass. `stage2_sigmas` overrides
    the refine ladder. `step_cb` fires per step from worker threads, so it must
    be cheap and must not raise. `between_stages` runs after stage 1.
    `detail_loader` selects DFR.
    """
    from . import ltx2_conditioning as cond
    from . import ltx2_upsampler as ups
    from . import pipeline_ltx2 as p2

    import torch

    if detail_loader is None and not bool(samp.get("two_stage", True)):
        return p2.run_native_denoise(
            stack, embeds, geometry, samp, seed, step_cb, logger, conditioning_stage2,
            extras=extras,
        )

    upsampler = ups.load_latent_upsampler(paths.spatial_upsampler, "cpu", logger)
    vae_encoder = cond.load_video_encoder(
        paths.video_vae, torch.device("cpu"), logger
    )
    try:
        if detail_loader is not None:
            return ltx25_dfr.run_dfr(
                stack=stack, reload_for_detail=detail_loader, embeds=embeds, geometry=geometry,
                samp=samp, seed=seed, step_cb=step_cb,
                conditioning_stage1=conditioning_stage1,
                conditioning_stage2=conditioning_stage2,
                context_frames=context_frames, upsampler=upsampler, vae_encoder=vae_encoder,
                extras=extras or StageExtras(), logger=logger,
            )
        grid_refined, _grid_half = p2.run_two_stage_denoise(
            stack,
            embeds,
            geometry,
            samp,
            seed,
            step_cb,
            logger,
            upsampler,
            vae_encoder,
            conditioning_stage1=conditioning_stage1,
            conditioning_stage2=conditioning_stage2,
            stage2_sigmas=stage2_sigmas,
            stage2_samp=stage2_samp,
            between_stages=between_stages,
            extras=extras,
            upsample_device=getattr(stack, "device", "cpu"),
        )
    finally:
        del upsampler, vae_encoder
        gc.collect()
    return grid_refined


def _latent_frames(num_pixel_frames: int) -> int:
    """Latent frames the causal VAE yields for `num_pixel_frames` (1 + (F-1)/8)."""
    return (max(0, int(num_pixel_frames) - 1)) // 8 + 1


def _span_conditions(
    native: Any,
    keyframe: Any,
    still_span: Any,
    span_frames: int,
    span_strength: float,
    ramp: bool = True,
    target_latent_frames: int | None = None,
) -> list[Any]:
    """Opening-span conditions, or the plain frame-0 keyframe as a fallback.

    `ramp=True` decays the anchor smoothly across the span; a FLAT span just
    moves the pop to the frame where the span ends. A missing span latent
    degrades to the keyframe instead of dropping the anchor.
    """
    if still_span is not None and span_frames > 1 and span_strength > 0.0:
        if ramp:
            return native.build_ramped_span_condition(
                still_span,
                span_frames,
                span_strength,
                target_latent_frames=target_latent_frames,
            )
        return native.build_span_pin_conditions(
            still_span, span_frames, span_strength
        )
    return [keyframe] if keyframe is not None else []


def _sha256(path: Path) -> str:
    import hashlib

    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()
