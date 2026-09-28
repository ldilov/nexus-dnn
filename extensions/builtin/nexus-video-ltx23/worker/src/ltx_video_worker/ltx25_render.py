"""LTX-2.5 render loop — Gemma encode, two-stage denoise, decode, emit.

Deliberately BUILT ON `pipeline_ltx2` rather than a fresh sampler: that module
already has a correct, ltx_core-based denoise loop, VAE tiling, mp4 writer and
notification contract, all exercised by the ltx2 profile. Re-deriving them for
2.5 would be duplicated risk. What differs for 2.5 is narrow and lives here /
in `ltx25_native`:

  * the transformer comes from `ltx25_native.load_bundle` — native NVFP4 via
    the upstream policy, IC-LoRA fused into the state dict BEFORE the weights
    land, with a `keep_resident` slice so we do NOT fall into shared memory;
  * the text encoder is Gemma 4 through the same module's encode helper;
  * geometry centres on the 1536x896 / 121-frame bucket. The IC-LoRA pipeline
    HALVES whatever you pass for stage 1, so the stage-1 pass lands exactly on
    the trained 768x448 bucket.

Stage 2 is the standard distilled refine: 2x latent upsample then the short
`STAGE_2_DISTILLED_SIGMA_VALUES` schedule. VRAM staging is strict because
14.7 GB resident leaves no room beside the decoder:

    gemma encode -> teardown -> load transformer -> denoise -> EVICT
    -> load VAE decoder -> tiled decode

Everything else is delegated.
"""

from __future__ import annotations

import asyncio
import gc
import time
from pathlib import Path
from typing import Any, Callable

from . import ltx25_native as native
from .rpc import ErrorCodes, Notifications
from .vram import memory_stats

# Blocks left RESIDENT on the GPU. Measured on the RTX 5070 Ti (17.07 GB):
#   per transformer block  = 0.29 GB  (48 blocks, 13.83 GB total)
#   stage-1 forward needs  ~2.2 GB of activation headroom (5376 tokens)
#   stage-2 forward needs  ~7.6 GB (21504 tokens)  <- the binding constraint
#     free-after-stage-2: keep24 1.92 GB / keep28 1.34 GB / keep32 0.64 GB
# The denoise is the only phase that must fit; `evict_transformer()` drops the
# whole transformer before VAE decode, so the 10.9 GiB decode peak never
# coexists with these blocks. 32 keeps 0.6 GB of wire margin and made the
# stage-2 forward FASTER than 24 (8.3s vs 9.1s), so 32 is the new default.
# Above ~34 the margin vanishes and WDDM starts spilling INTO SHARED GPU
# MEMORY, which is an order of magnitude slower than a deliberate host-RAM
# slice. Do not raise this without re-reading free-after-stage-2.
_DEFAULT_KEEP_RESIDENT = 32

# Long-clip ceiling. Past ~300 pixel frames the stage-2 activations alone need
# ~13 GB of the 17.07 GB card, so a big resident slice starves them and WDDM
# thrashes. Below this the slice is nearly free; above it, offload hard.
#   121px (16 lat frames, 21504 tok): stage-2 forward needs ~7.6 GB  -> keep 32
#   361px (46 lat frames, 61824 tok): stage-2 forward needs ~13  GB  -> keep  8
_LONG_CLIP_FRAMES = 300
_DEFAULT_KEEP_RESIDENT_LONG = 8

# Opening-span ramp. Re-enabled: full-strength reference without a span RUNS
# AWAY (J: brightness 36 -> 89, drift 4 -> 64 by frame 8), so the span is what
# makes full reference usable. With it, subject motion is 10 vs the 0.7-1.3 an
# un-spanned partial reference gives — i.e. partial reference is the worst of
# both worlds.
#
# Span is in LATENT frames (~5.4 px each). 6 = ~41 px = 1.7 s of held opening.
# The ramp shape is `ease_out` so the release is gradual (see
# build_ramped_span_condition); a linear ramp snaps at the end.
_DEFAULT_SPAN_FRAMES = 6
_DEFAULT_SPAN_STRENGTH = 1.0

# Frame-0 keyframe strength. 0.85, NOT the official 1.0 — see the note at the
# read site. At 1.0 frame 0 is untouched while frames 1+ are generated, so the
# seam pops and the clip is soft; 0.85 halves the pop and recovers detail.
_DEFAULT_KEYFRAME_STRENGTH = 0.85

# Reference strength. 1.0 is what produces real motion (face motion measured
# 10.4 vs 1.2 at 0.5); it REQUIRES the span above to not run away.
_DEFAULT_REFERENCE_STRENGTH = 1.0
#
# The measured frontier (ancestral stage-1, same seed/prompt). detail = mean
# |gradient| vs the input's 3.74; flicker = |2nd diff of brightness| (jitter);
# maxjump = largest one-frame drift step (the visible "pop"):
#
#   variant          detail   drift   flicker   maxjump
#   no ref, no span    0.68    30.3     2.27      30.3   <- soft + pops at frame 2
#   ref 1.0 + span6    2.79    30.5     0.92       7.0   <- alive but brightens
#   ref 1.0 + span16   3.18     6.0     0.46       2.0   <- holds, gentle
#   ref 0.5, no span   3.12     7.9     0.70       4.6   <- BEST: no pop, keeps detail
#   ref 0.25, no span  3.32     9.1     0.32       5.9
#
# A partial reference with NO span holds the look but goes STATIC (face motion
# 1.2 vs 10.4), and the release cliff is why the span was dropped before — but
# dropping it also drops the motion. Keep the span, shape the release.

# The shipped stage-2 melt ladder (mirrors `pipeline_ltx2._STAGE2_DISTILLED_SIGMAS`).
# Used only to derive a gentler ladder from a `stage2_start_sigma` override.
_SHIPPED_STAGE2_SIGMAS = (0.909375, 0.725, 0.421875, 0.0)

# Opening-span ramp — ON.
#
# Why it exists AND why it is back on: the single-frame keyframe only protects
# pixel frame 0 (the causal VAE's first latent frame spans 1 pixel frame, then
# jumps to 8), so frames 1..N free-run and the clip visibly "becomes another
# video" by frame 2 (drift 4 -> 34/255). But a FULL-strength reference with NO
# span RUNS AWAY instead (brightness 36 -> 89; drift 4 -> 64 by frame 8). The
# span is what makes full reference usable.
#
# Do NOT drop it in favour of a partial reference: partial strength without a
# span holds the look but goes STATIC (face motion 1.2 vs 10.4 at full strength).
#
# Span is in LATENT frames (~5.4 px each); 6 = ~41 px = 1.7 s of held opening.
# The release is SHAPED (see `build_ramped_span_condition`): `ease_out` lands the
# penultimate frame at ~0.96 so the final step to free is 4%, where a linear
# ramp snaps 20%.
_DEFAULT_SPAN_FRAMES = 6
_DEFAULT_SPAN_STRENGTH = 1.0

# Stage-2 sampler. The official two-stage workflow uses `euler` for the refine
# pass and `euler_ancestral` only for stage 1.
_DEFAULT_STAGE1_SAMPLER = "euler_ancestral"
_DEFAULT_STAGE2_SAMPLER = "euler"


def _resolve_keep_resident(
    advanced: dict[str, Any], num_frames: int | None = None
) -> int:
    """Honour an explicit `keep_resident_blocks`, else a frame-aware default.

    `0` means "offload everything" (slowest, lowest VRAM); `None`/48 means
    "all resident" (fastest, but spills on this card).

    The best value is NOT fixed: stage-2 activations scale with the token
    count, so as the clip gets longer the block slice must shrink to leave
    the activations room. Measured stage-2 forward at 361 pixel frames
    (61824 tokens) on the 17.07 GB 5070 Ti, all of which spill:

        keep=8  67 s | keep=16 123 s | keep=24 376 s | keep=32 664 s

    i.e. at long lengths the LOWEST keep is ~10x faster, the exact reverse of
    the 121-frame case where 32 beats 24. Past ~300 frames the activations
    need ~13 GB and there is no room for a resident slice at all.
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
    # -1 is a convenient "as many as fit" sentinel from the UI.
    if n < 0:
        return 48
    return min(48, n)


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


async def run_render(
    worker: Any,
    rs: Any,
    raw_params: dict[str, Any],
    cache: dict[str, Any],
    *,
    paths: Any,
    logger: Any,
    emit_error: Callable[..., Any],
) -> None:
    """Render one clip for the LTX-2.5 profile and emit the standard events.

    ``cache`` is the worker's per-process slot dict. The transformer is NOT
    kept warm across runs yet (each render loads it and evicts it before the
    VAE decode, because 14.7 GB resident + the decoder transient does not fit
    on this card), so it is accepted for interface parity with the ltx2
    pipeline and for a future warm-bundle path.
    """
    import torch

    from . import pipeline_ltx2 as p2

    run_id = rs.run_id
    advanced = (
        (raw_params.get("advanced") or {}) if isinstance(raw_params, dict) else {}
    )

    # Geometry from the request, snapped to the VAE grid (8n+1 frames; 64-px
    # dimensions so the two-stage half-res grid stays an exact integer).
    geometry = native.resolve_geometry(
        raw_params.get("plan") or raw_params, advanced
    )

    samp = p2._resolve_sampling(advanced)
    seed = int(samp.get("seed") or raw_params.get("seed") or 42)

    # Sampler per stage, matching the official LTX-2.5 workflow: ancestral for
    # stage 1 (the SDE noise injection is what makes things MOVE), plain euler
    # for the stage-2 refine (so the refine does not re-randomise detail).
    stage1_samp = dict(samp)
    stage1_samp["sampler"] = str(
        advanced.get("sampler") or _DEFAULT_STAGE1_SAMPLER
    ).strip().lower()
    stage1_samp["eta"] = float(advanced.get("eta", 1.0))
    stage1_samp["s_noise"] = float(advanced.get("s_noise", 1.0))
    stage2_samp = dict(stage1_samp)
    stage2_samp["sampler"] = str(
        advanced.get("stage2_sampler") or _DEFAULT_STAGE2_SAMPLER
    ).strip().lower()

    prompt_obj = raw_params.get("prompt") or {}
    if isinstance(prompt_obj, str):
        prompt = prompt_obj
    else:
        prompt = (
            prompt_obj.get("action")
            or prompt_obj.get("prompt")
            or prompt_obj.get("text")
            or ""
        ).strip()
    if not prompt:
        await emit_error(worker, run_id, ErrorCodes.INVALID_PARAMS, "empty prompt")
        return

    negative = str(
        raw_params.get("negative_prompt") or advanced.get("negative_prompt") or ""
    )
    guidance = float(samp.get("guidance_scale") or 1.0)
    # The distilled checkpoint runs guidance 1.0, so the uncond branch is
    # dead unless the caller asks for CFG (and supplies words for it).
    guided = guidance > 1.0 + 1e-6 and bool(negative)

    # Stage-2 renoise ladder. Defaults to the shipped distilled ladder; a
    # gentler start (e.g. 0.72 instead of 0.909) keeps more stage-1 detail
    # when the input is a still whose fine texture must survive.
    s2_raw = advanced.get("stage2_sigmas")
    stage2_sigmas: list[float] | None = None
    if isinstance(s2_raw, (list, tuple)) and s2_raw:
        try:
            stage2_sigmas = [float(x) for x in s2_raw]
        except (TypeError, ValueError):
            stage2_sigmas = None
    s2_start = advanced.get("stage2_start_sigma")
    if stage2_sigmas is None and s2_start is not None:
        # Start the refine at this sigma and keep the shipped ladder's
        # remaining rungs below it, so the step count stays governed by the
        # ladder and only the renoise depth changes. The shipped ladder's
        # terminal 0.0 is carried through, never re-appended.
        start = float(s2_start)
        stage2_sigmas = [s for s in _SHIPPED_STAGE2_SIGMAS if s < start] or [0.0]
        if stage2_sigmas[0] != start:
            stage2_sigmas = [start, *stage2_sigmas]

    # Opening-span pin. Measured problem: frame 0 matches the input to ~4/255
    # and frame 5 has already jumped to ~42/255, because the single-frame
    # keyframe protects exactly one pixel frame. A soft pin over the first
    # `span_frames` latent frames holds the opening near the still while still
    # letting flames inside the span move. 0 disables, restoring the plain
    # frame-0 keyframe.
    span_raw = advanced.get("still_span_frames")
    span_frames = _DEFAULT_SPAN_FRAMES if span_raw is None else int(span_raw)
    span_strength_raw = advanced.get("still_span_strength")
    span_strength = (
        _DEFAULT_SPAN_STRENGTH
        if span_strength_raw is None
        else float(span_strength_raw)
    )

    image_path = _input_image_path(raw_params)
    # Explicit is-not-None so a deliberate 0.0 (fully denoised frame 0) is not
    # swallowed by `or 1.0`.
    raw_strength = advanced.get("keyframe_strength")
    # 0.85, not 1.0: at 1.0 frame 0 is left completely untouched while frames
    # 1+ are generated, so the seam between them is a visible pop (measured max
    # one-frame jump 30.3/255) and the clip comes out soft (detail 0.68 vs the
    # input's 3.74). Letting frame 0 re-denoise a little lets it blend with its
    # neighbours: at 0.85 the jump halves to 16.9 and detail rises to 0.97.
    # Swept 0.55 / 0.70 / 0.85 / 1.00 — 0.85 keeps the most subject motion.
    keyframe_strength = (
        _DEFAULT_KEYFRAME_STRENGTH if raw_strength is None else float(raw_strength)
    )

    # IC-LoRA reference conditioning. ON by default for i2v: the frame-0
    # keyframe pins only the first pixel frame, so without this the clip
    # free-runs and the scene drifts off the input's look. Costs ~2x stage-1
    # tokens (attention x4) but is the difference between "animates my picture"
    # and "re-renders my picture".
    #
    # An explicit `reference_strength: 0` disables it; absent means the default.
    ref_raw = advanced.get("reference_strength")
    reference_strength = (
        _DEFAULT_REFERENCE_STRENGTH if ref_raw is None else float(ref_raw)
    )
    reference_enabled = reference_strength > 0.0
    # Which stages carry the reference. Stage 2 re-anchors ALREADY-refined
    # frames, so a stage-2 reference measurably damps motion; stage 1 is where
    # the look is actually established. `both` (default) is the most faithful,
    # `stage1` the most alive.
    ref_stages = str(advanced.get("reference_stages") or "both").strip().lower()
    ref_on_stage1 = reference_enabled and ref_stages in ("both", "stage1", "s1")
    ref_on_stage2 = reference_enabled and ref_stages in ("both", "stage2", "s2")

    # Segment lifecycle. The host drives a segment CHAIN and its VRAM
    # supervisor keys its restart decision on `segment.completed` — without
    # these the supervisor stays blind and a breach can never restart cleanly.
    # This profile renders one segment per `render.start`, as the ltx2 path does.
    seg_index = int(raw_params.get("segment_index") or 0)
    seg_count = int(
        raw_params.get("segment_count")
        or (raw_params.get("video") or {}).get("segment_count")
        or 1
    )
    await worker.emit_notification(
        Notifications.SEGMENT_STARTED,
        {
            "run_id": run_id,
            "segment_index": seg_index,
            "segment_count": seg_count,
            "effective_prompt": prompt,
        },
    )

    def _step_cb(step_idx: int) -> None:
        """Per-denoise-step heartbeat, emitted from a sampler (worker) thread.

        Deliberately FIRE-AND-FORGET: this runs inside the denoise loop, so it
        must never stall a step. Waiting on the future would let a slow stdout
        write add its latency to every step; dropping the wait costs only a
        possibly-late step counter, which is telemetry.
        """
        try:
            asyncio.run_coroutine_threadsafe(
                worker.emit_notification(
                    Notifications.SEGMENT_STEP,
                    {
                        "run_id": run_id,
                        "segment_index": seg_index,
                        "segment_count": seg_count,
                        "step": step_idx + 1,
                        "total_steps": int(samp.get("num_inference_steps") or 0),
                    },
                ),
                loop,
            )
        except Exception:  # noqa: BLE001 — never abort a render for a heartbeat
            pass

    loop = asyncio.get_running_loop()

    keep = _resolve_keep_resident(advanced, geometry.get("num_frames"))
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    # ------------------------------------------------------------ 1. keyframe
    # Encoded BEFORE the transformer loads: the VAE encoder is ~0.7 GB and
    # would otherwise contend with the resident slice.
    geo_half = {
        **geometry,
        "width": geometry["width"] // 2,
        "height": geometry["height"] // 2,
    }
    await worker.emit_notification(
        Notifications.PROGRESS, {"run_id": run_id, "phase": "keyframe", "pct": 2.0}
    )

    kf_half = kf_full = ref_half = ref_full = still_half = still_full = None
    if image_path:
        try:
            kf_half = await _to_thread(
                native.encode_keyframe,
                paths.video_vae,
                image_path,
                geo_half,
                logger,
                keyframe_strength,
            )
            kf_full = await _to_thread(
                native.encode_keyframe,
                paths.video_vae,
                image_path,
                geometry,
                logger,
                keyframe_strength,
            )
            # The opening-span pin: the still VAE-encoded ACROSS the span the
            # keyframe can't protect. Encoded at the same resolution as the
            # pass it conditions (the keyframe's own geometry).
            #
            # `span_frames` is in LATENT frames; the causal VAE needs a 1+8k
            # PIXEL count or it silently crops to a single latent frame (which
            # is why a naive 3 produced no span at all).
            if span_strength > 0.0 and span_frames > 1:
                span_pixels = native.pixel_frames_for_latent_frames(span_frames)
                still_half = await _to_thread(
                    native.encode_reference_video,
                    paths.video_vae,
                    image_path,
                    geo_half,
                    span_pixels,
                    logger,
                )
                still_full = await _to_thread(
                    native.encode_reference_video,
                    paths.video_vae,
                    image_path,
                    geometry,
                    span_pixels,
                    logger,
                )
            if reference_enabled:
                # Stage 1 ref at stage-1 geometry. NOTE: unlike upstream's
                # ic_lora.py (which builds stage 2 with loras=()), our stage 2
                # uses the SAME LoRA-fused model, so the reference belongs on
                # BOTH passes — stage 2 is where the reinterpretation of fine
                # detail (clothing, floor texture) otherwise happens unanchored.
                ref_half = await _to_thread(
                    native.encode_reference_video,
                    paths.video_vae,
                    image_path,
                    geo_half,
                    geo_half["num_frames"],
                    logger,
                )
                ref_full = await _to_thread(
                    native.encode_reference_video,
                    paths.video_vae,
                    image_path,
                    geometry,
                    geometry["num_frames"],
                    logger,
                )
        except Exception as exc:  # noqa: BLE001
            await emit_error(worker, run_id, "keyframe_encode_failed", str(exc))
            return
        logger.info(
            "ltx25.keyframe_ready",
            mode="i2v",
            half=[geo_half["width"], geo_half["height"]],
            full=[geometry["width"], geometry["height"]],
            reference=reference_enabled and ref_half is not None,
        )
    else:
        logger.info("ltx25.keyframe_ready", mode="t2v")

    # -------------------------------------------------------- 2. text encode
    await worker.emit_notification(
        Notifications.PROGRESS, {"run_id": run_id, "phase": "encoding", "pct": 8.0}
    )
    try:
        embeds = await _to_thread(
            _encode_text,
            paths=paths,
            prompt=prompt,
            negative=negative if guided else "",
            device=device,
            logger=logger,
        )
    except Exception as exc:  # noqa: BLE001
        await emit_error(worker, run_id, "text_encode_failed", str(exc))
        return

    # ------------------------------------------------------------ 3. weights
    await worker.emit_notification(
        Notifications.PROGRESS, {"run_id": run_id, "phase": "loading", "pct": 14.0}
    )
    t0 = time.time()
    try:
        stack = await _to_thread(
            native.load_bundle, paths, logger, device=device, keep_resident=keep
        )
    except Exception as exc:  # noqa: BLE001
        await emit_error(worker, run_id, "nvfp4_load_failed", str(exc))
        return
    logger.info(
        "ltx25.loaded",
        sec=round(time.time() - t0, 1),
        keep_resident=keep,
        quantised_layers=stack.quantised_layers,
    )
    # Read the DRIVER's number, not the caching allocator's: with host-RAM
    # staging and offloaded blocks the allocator's counter only describes
    # reserved blocks, so it reads as the whole checkpoint even when most of
    # it is parked in host RAM. The host watchdog wants the true card figure.
    vram_gb = 0.0
    if torch.cuda.is_available():
        try:
            free_b, total_b = torch.cuda.mem_get_info()
            vram_gb = round((total_b - free_b) / 1e9, 2)
        except Exception:  # noqa: BLE001 — telemetry must never abort a render
            vram_gb = 0.0
    await worker.emit_notification(
        Notifications.WEIGHTS_RESIDENT,
        {
            "run_id": run_id,
            "quantised_layers": stack.quantised_layers,
            "device": str(device),
            "keep_resident_blocks": keep,
            "vram_gb": vram_gb,
        },
    )

    # -------------------------------------------------------------- 4. denoise
    await worker.emit_notification(
        Notifications.PROGRESS, {"run_id": run_id, "phase": "denoising", "pct": 20.0}
    )
    t0 = time.time()
    try:
        grid_latent = await _to_thread(
            _denoise,
            stack=stack,
            embeds=embeds,
            geometry=geometry,
            samp=stage1_samp,
            stage2_samp=stage2_samp,
            seed=seed,
            step_cb=_step_cb,
            # Stage 1: opening-span pin (soft, most of the span) FIRST, then the
# full-clip IC-LoRA reference LAST — `clear_conditioning` strips extra tokens
# off the END, so the reference must be last.
            conditioning_stage1=(
                _span_conditions(
                    native, kf_half, still_half, span_frames, span_strength,
                    target_latent_frames=_latent_frames(geo_half["num_frames"]),
                )
                + ([native.build_reference_condition(ref_half, reference_strength)]
                   if ref_on_stage1 and ref_half is not None else [])
            ),
            conditioning_stage2=(
                _span_conditions(
                    native, kf_full, still_full, span_frames, span_strength,
                    target_latent_frames=_latent_frames(geometry["num_frames"]),
                )
                + ([native.build_reference_condition(ref_full, reference_strength)]
                   if ref_on_stage2 and ref_full is not None else [])
            ),
            stage2_sigmas=stage2_sigmas,
            paths=paths,
            logger=logger,
        )
    except Exception as exc:  # noqa: BLE001
        await emit_error(worker, run_id, "denoise_failed", str(exc))
        return
    logger.info("ltx25.denoised", sec=round(time.time() - t0, 1))

    # Feed the host's VRAM supervisor. Nothing else emits this on the 2.5 path,
    # so without it a supervisor breach can never be detected and the run never
    # gets the clean mid-chain restart the other profiles rely on.
    try:
        await worker.emit_notification(
            Notifications.MEMORY_STATS,
            {"run_id": run_id, **memory_stats(int(getattr(rs, "generation_count", 0) or 0))},
        )
    except Exception:  # noqa: BLE001 — telemetry must never abort a render
        pass

    # --------------------------------------------------------------- 5. decode
    await worker.emit_notification(
        Notifications.PROGRESS, {"run_id": run_id, "phase": "decoding", "pct": 85.0}
    )
    try:
        p2.evict_transformer(stack)
        frames = await _to_thread(
            p2.decode_grid_to_frames,
            grid_latent,
            paths,
            device,
            logger,
            geometry["num_frames"],
            p2._resolve_vae_tiling(advanced),
        )
    except Exception as exc:  # noqa: BLE001
        await emit_error(worker, run_id, "decode_failed", str(exc))
        return

    # ---------------------------------------------------------------- 6. write
    out_dir = Path(str(raw_params.get("output_dir") or "") or ".")
    if str(raw_params.get("output_dir") or "") == "":
        out_dir = Path(str(getattr(rs, "workdir", "") or "."))
    out_dir.mkdir(parents=True, exist_ok=True)
    mp4 = out_dir / f"{run_id}.mp4"
    try:
        await _to_thread(
            p2._write_frames_as_mp4, frames, mp4, geometry["frame_rate"]
        )
    except Exception as exc:  # noqa: BLE001
        await emit_error(worker, run_id, "encode_failed", str(exc))
        return

    sha = _sha256(mp4)

    # ---- optional RIFE frame interpolation (ADDITIVE post-step) ----
    # Runs on the finished mp4, after decode, so it cannot affect the denoise,
    # the conditioning or the sampling — the working render is untouched. The
    # model generates 24 fps; RIFE can take the output to 48/60 for smoother
    # playback. Silently degrades: `try_interpolate` falls back to ffmpeg's own
    # interpolation, and a total failure keeps the original file.
    output_fps = int(advanced.get("output_fps") or 0)
    if output_fps > geometry["frame_rate"]:
        interpolated = out_dir / f"{run_id}.rife.mp4"
        try:
            applied = await _to_thread(
                try_interpolate,
                mp4,
                interpolated,
                geometry["frame_rate"],
                output_fps,
                logger,
            )
            if applied and interpolated.is_file():
                interpolated.replace(mp4)
                sha = _sha256(mp4)
                logger.info(
                    "ltx25.rife_interpolate.applied",
                    base_fps=geometry["frame_rate"],
                    output_fps=output_fps,
                )
                geometry = {**geometry, "frame_rate": output_fps}
        except Exception as exc:  # noqa: BLE001 — never lose a good render
            logger.info("ltx25.rife_interpolate.failed", err=str(exc))

    await worker.emit_notification(
        Notifications.SEGMENT_COMPLETED,
        {
            "run_id": run_id,
            "segment_index": seg_index,
            "segment_count": seg_count,
            "path": str(mp4),
            **memory_stats(int(getattr(rs, "generation_count", 0) or 0)),
        },
    )
    await worker.emit_notification(
        Notifications.ARTIFACT_CREATED,
        {
            "run_id": run_id,
            "artifact_id": f"{run_id}-video",
            "kind": "video",
            "path": str(mp4),
            "sha256": sha,
            "num_frames": geometry["num_frames"],
            "frame_rate": geometry["frame_rate"],
            "width": geometry["width"],
            "height": geometry["height"],
        },
    )
    await worker.emit_notification(
        Notifications.DONE,
        {
            "run_id": run_id,
            # `final_path` is the key the host's done-handler REQUIRES
            # (runner.rs: a missing final_path is a RenderFailed error). The
            # sibling pipelines all send it too; `path` alone is not enough.
            "final_path": str(mp4),
            "path": str(mp4),
            "sha256": sha,
            "quantization": "nvfp4",
            "keep_resident_blocks": keep,
            "mode": "i2v" if image_path else "t2v",
            "profile": "rtx50-ltx25-nvfp4",
            "num_frames": geometry["num_frames"],
            "frame_rate": geometry["frame_rate"],
            "width": geometry["width"],
            "height": geometry["height"],
        },
    )
    rs.active = False
    gc.collect()
    if torch.cuda.is_available():
        torch.cuda.empty_cache()


# --------------------------------------------------------------------- workers
#
# These run via `asyncio.to_thread` so the RPC loop stays responsive and the
# blocking CUDA work does not stall the notification stream.


async def _to_thread(fn: Callable[..., Any], *args: Any, **kwargs: Any) -> Any:
    import asyncio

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
) -> Any:
    """Distilled two-stage denoise, or the single-stage fallback.

    Two-stage is the distilled model's own regime: stage 1 coordinates motion
    at half resolution (its trained regime), the 2x latent upsample doubles the
    grid, and the stage-2 refine restores detail. `samp['two_stage']` off runs
    one full-res pass instead.

    `stage2_sigmas` overrides the stage-2 renoise ladder. The shipped ladder
    starts at 0.9094, i.e. it re-noises a perfectly good stage-1 latent almost
    completely and re-derives it — which is where fine detail (clothing
    textures, a chalk sigil's lines) gets reinterpreted. Starting gentler
    keeps more of what stage 1 already got right, at the cost of less
    "restoration" of genuinely blurry areas.

    `step_cb` fires per denoise step from these (worker) threads; it must be
    cheap and must not raise, since it is called inside the sampler loop.
    """
    from . import ltx2_conditioning as cond
    from . import ltx2_upsampler as ups
    from . import pipeline_ltx2 as p2

    import torch

    if not bool(samp.get("two_stage", True)):
        return p2.run_native_denoise(
            stack, embeds, geometry, samp, seed, step_cb, logger, conditioning_stage2
        )

    upsampler = ups.load_latent_upsampler(paths.spatial_upsampler, "cpu", logger)
    vae_encoder = cond.load_video_encoder(
        paths.video_vae, torch.device("cpu"), logger
    )
    try:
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
        )
    finally:
        del upsampler, vae_encoder
        gc.collect()
    return grid_refined


def _encode_text(
    *,
    paths: Any,
    prompt: str,
    negative: str,
    device: Any,
    logger: Any,
) -> dict[str, Any]:
    """Gemma 4 encode for the positive (and optionally negative) prompt.

    Returns the `embeds` dict `pipeline_ltx2.run_native_denoise` consumes. The
    hidden states are STACKED to a `[1, T, D, L]` tensor on CPU: the feature
    extractor wants that layout, and `_build_video_context` calls `.to(device)`
    on the whole thing — which a tuple of per-layer tensors cannot do.
    """
    prompts = [prompt] + ([negative] if negative else [])
    encoded = native.encode_prompts_with_gemma(
        paths.text_encoder, prompts, logger, device=device
    )

    def _pack(idx: int) -> tuple[Any, Any]:
        import torch

        hidden, mask = encoded[idx]
        stacked = torch.stack([h.to(torch.bfloat16).cpu() for h in hidden], dim=-1)
        return stacked, mask

    pos_hidden, pos_mask = _pack(0)
    neg_hidden = neg_mask = None
    if len(encoded) > 1:
        neg_hidden, neg_mask = _pack(1)
    logger.info("ltx25.text_encoded", guided=neg_hidden is not None)
    return {
        "pos_hidden": pos_hidden,
        "pos_mask": pos_mask,
        "neg_hidden": neg_hidden,
        "neg_mask": neg_mask,
    }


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

    `ramp=True` (default) decays the anchor smoothly to zero across the span.
    A FLAT span instead drops from `strength` to zero in one step, which just
    MOVES the visible pop to the frame where the span ends (measured: flat-3
    held frames 1-17 at ~8/255 then jumped to 29 at frame 18).

    Falls back to the plain frame-0 keyframe when the span latent is missing, so
    a failed encode degrades instead of dropping the anchor.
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