"""LTX-2.5 native render stack — denoise loop, VAE decode, MP4 out.

This is the *render* half of the LTX-2.5 line. `pipeline_ltx25.py` owns the
RPC surface; this module owns the model work.

Design: **reuse, don't re-derive.** `pipeline_ltx2` already contains a
complete, GPU-proven `ltx_core` render stack for the LTX-2.3 native path.
Only four things genuinely differ for 2.5:

1. TRANSFORMER — the NVFP4 prequant policy (`ltx25_nvfp4_loader.load_transformer`)
   instead of the GGUF / FP8 safetensors loaders.
2. TEXT ENCODER + CONNECTORS — Gemma 4 12B (`gemma4_unified`) fused from the
   single TE safetensors, not a Gemma 3 GGUF.
3. IC-LoRA — fused into the stage-1 weights via the policy's own fuse rule.
4. SIGMAS — the LTX-2.5 distilled fixed schedule.

Everything else (patchify/unpatchify, the Euler step, the per-token
``denoise_mask`` soft-pin, VAE tiling, MP4 write) is the ltx2 code, imported.

VRAM staging (14.69 GiB resident of 16.3 GiB — no room for the VAE beside it):
    gemma encode -> teardown -> load NVFP4 transformer -> denoise
    -> EVICT transformer -> load VAE decoder -> tiled decode
The codec is also kept off-GPU until the transformer is gone.

Boundary: extension-local. Importing ``ltx_core`` internals is intentional.
"""

from __future__ import annotations

import gc
from pathlib import Path
from types import SimpleNamespace
from typing import Any

from . import ltx25_attention
from . import ltx25_nvfp4_loader as nvfp4
from .ltx25_dfr import DETAIL_LORA_STRENGTH
from .ltx25_media import read_tail_frames

# --------------------------------------------------------------------------
# Constants

# LTX-2.5 distilled ship schedule. Identical values to the LTX-2.3 distilled
# list (``ltx_pipelines.utils.constants.DISTILLED_SIGMA_VALUES``) — the 2.5
# distilled checkpoint is trained on the same 8-step denoise ladder. The long
# run of near-1.0 sigmas at the head is the "coordinate motion" phase; the
# real denoising happens across the last four.
DISTILLED_SIGMA_VALUES = (
    1.0, 0.99375, 0.9875, 0.98125, 0.975, 0.909375, 0.725, 0.421875, 0.0,
)
# Stage-2 refine is a strict subset of the same ladder (3 steps + terminal).
STAGE_2_DISTILLED_SIGMA_VALUES = (0.909375, 0.725, 0.421875, 0.0)

REFERENCE_LORA_MISSING = "reference_lora:missing"

_LATENT_CHANNELS = 128
_VAE_TIME_SCALE = 8
_VAE_SPATIAL_SCALE = 32
_DIM_SNAP = 64

# Default render geometry — the SINGLE source of truth, consumed by both
# `resolve_geometry` (below) and `pipeline_ltx25`'s ack/`models.list`.
#
# Width/height are DOUBLE the IC-LoRA trained bucket on purpose: the pipeline
# halves the request for stage 1, so 1536x896 puts stage 1 at exactly the
# trained 768x448. Requesting the trained bucket literally runs stage 1 at
# 384x224 — a QUARTER of the trained pixel count, silently.
_DEF_WIDTH = 1536
_DEF_HEIGHT = 896
# num_frames % 8 == 1; 121 = 8*15+1 (~5.04 s at 24 fps) is also the IC-LoRA cap.
_DEF_FRAMES = 121
_DEF_FPS = 24

_DEF_VAE_TEMPORAL_TILE_FRAMES = 48
_DEF_VAE_TEMPORAL_TILE_OVERLAP = 16
_DEF_VAE_SPATIAL_TILE_PIXELS = 0
_DEF_VAE_SPATIAL_TILE_OVERLAP = 64

# Gemma tokenizer pad length. The upstream tokenizer pads every prompt to
# this, so a batch stacks with no extra padding work.
_GEMMA_MAX_LENGTH = 1024


class Ltx25Stack:
    """The loaded LTX-2.5 native stack for one warm worker."""

    def __init__(
        self,
        transformer: Any,
        embeddings_processor: Any,
        device: Any,
        *,
        quantised_layers: int = 0,
    ) -> None:
        self.transformer = transformer
        self.embeddings_processor = embeddings_processor
        self.device = device
        self.quantised_layers = quantised_layers


def _resolve_device() -> Any:
    import torch

    return torch.device("cuda" if torch.cuda.is_available() else "cpu")


# --------------------------------------------------------------------------
# Gemma 4 prompt encode (stage 1 of the VRAM dance)


def load_text_encoder(
    te_path: Path, device: Any, logger: Any, *, resident_layers: int | None = None
) -> Any:
    """Load the Gemma 4 12B text encoder (encode-only) with its tokenizer bound.

    Built on meta, then loaded via ``get_gemma_ops`` (its module ops populate
    the rotary/embed-scale buffers). ``resident_layers``: decoder layers kept
    on the GPU (None = VRAM-budget default, -1 = all, 0 = stream all).
    """
    import torch

    from .gemma_offload import ALL_RESIDENT, place_encoder

    from ltx_core.loader.helpers import create_meta_model
    from ltx_core.loader.sft_loader import SafetensorsModelStateDictLoader
    from ltx_core.text_encoders.gemma import build_gemma_tokenizer
    from ltx_core.text_encoders.gemma.encoders.encoder_configurator import (
        GemmaTextEncoderConfigurator,
        get_gemma_ops,
    )
    from ltx_core.text_encoders.gemma.gemma_assets import GemmaAssets
    from ltx_core.text_encoders.gemma.tokenizer import LTXGemmaTokenizer

    if not te_path.is_file():
        raise RuntimeError(f"LTX-2.5 Gemma 4 text encoder not found at {te_path}")

    assets = GemmaAssets.load(te_path)
    tokenizer = build_gemma_tokenizer(assets)

    sd_ops, module_ops = get_gemma_ops(str(te_path))
    loader = SafetensorsModelStateDictLoader()
    meta = loader.metadata(str(te_path))
    configurator = GemmaTextEncoderConfigurator.with_gemma_model_path(str(te_path))
    encoder = create_meta_model(configurator, meta, module_ops)

    cpu = torch.device("cpu")
    on_gpu = getattr(device, "type", str(device)) != "cpu"
    load_device = device if (resident_layers == ALL_RESIDENT or not on_gpu) else cpu
    sd = loader.load([str(te_path)], sd_ops=sd_ops, device=load_device)
    result = encoder.load_state_dict(sd.sd, strict=False, assign=True)

    left_on_meta = [
        n for n, p in encoder.named_parameters() if str(p.device) == "meta"
    ]
    if left_on_meta:
        raise RuntimeError(
            f"LTX-2.5 text encoder has {len(left_on_meta)} params still on meta "
            f"after load — sample {left_on_meta[:5]}."
        )

    encoder = encoder.to(device=load_device, dtype=torch.bfloat16)
    resident = place_encoder(encoder, device, resident_layers) if on_gpu else None
    encoder.eval()
    encoder.tokenizer = tokenizer
    if not isinstance(encoder.tokenizer, LTXGemmaTokenizer):  # pragma: no cover
        encoder.tokenizer = LTXGemmaTokenizer(tokenizer, _GEMMA_MAX_LENGTH)

    logger.info(
        "ltx25.text_encoder_loaded",
        tensors=len(sd.sd),
        missing=len(result.missing_keys),
        unexpected=len(result.unexpected_keys),
        resident_layers=resident,
    )
    return encoder


def _release_offload(encoder: Any, logger: Any) -> None:
    from .gemma_offload import release_encoder

    try:
        release_encoder(encoder)
    except (RuntimeError, AttributeError) as exc:
        logger.warning("ltx25.offload_release_failed", error=str(exc))


def encode_prompts_with_gemma(
    te_path: Path,
    prompts: list[str],
    logger: Any,
    *,
    device: Any = None,
    resident_layers: int | None = None,
) -> list[tuple[tuple[Any, ...], Any]]:
    """Encode prompts to raw Gemma hidden states, then free the encoder.

    The 26 GiB encoder and the 18 GiB transformer must not be resident
    together, so this loads, encodes everything it was given, and tears the
    encoder down before returning — one load per render, batching all prompts
    (positive + negative) into it.

    Returns one ``(hidden_states_tuple, attention_mask)`` per prompt, the
    exact shape ``EmbeddingsProcessor.process_hidden_states`` consumes. The
    hidden states are stacked to **CPU** so they hold no VRAM while the
    transformer loads.
    """
    import torch

    if device is None:
        device = _resolve_device()

    encoder = load_text_encoder(te_path, device, logger, resident_layers=resident_layers)
    try:
        with torch.no_grad():
            raw = encoder.encode([p.strip() for p in prompts])
    finally:
        _release_offload(encoder, logger)
        del encoder
        gc.collect()
        if torch.cuda.is_available():
            torch.cuda.empty_cache()

    # Move the per-layer hidden stacks to CPU — they must not pin VRAM while
    # the transformer loads.
    out = [
        (tuple(h.to(torch.bfloat16).cpu() for h in hidden), mask.cpu())
        for hidden, mask in raw
    ]
    logger.info("ltx25.gemma_encode.done", prompts=len(out))
    return out


def build_video_contexts(
    paths: Any, embeds: dict[str, dict[str, Any]], device: Any, with_audio: bool = False
) -> dict[str, dict[str, Any]]:
    """Run the embeddings connectors once, park the contexts on CPU, free them.

    Returns a copy of ``embeds`` whose entries also carry ``video_context`` and
    ``neg_video_context`` as ``(encoding, mask)`` CPU tuples, plus
    ``audio_context`` when ``with_audio``. The connector
    processor is deleted before return so it holds no VRAM during denoise.
    """
    import torch

    from .pipeline_ltx2 import _build_audio_context, _build_video_context

    processor, _missing = nvfp4.load_embedding_connectors(
        paths.transformer, paths.text_encoder, device=device
    )
    shim = SimpleNamespace(embeddings_processor=processor, device=device)
    shared_neg: dict[int, Any] = {}

    def run(hidden: Any, mask: Any) -> tuple[Any, Any]:
        enc, enc_mask = _build_video_context(shim, hidden, mask, torch)
        return enc.cpu(), enc_mask.cpu()

    out: dict[str, dict[str, Any]] = {}
    try:
        for prompt, entry in embeds.items():
            neg = None
            if entry.get("neg_hidden") is not None:
                key = id(entry["neg_hidden"])
                if key not in shared_neg:
                    shared_neg[key] = run(entry["neg_hidden"], entry["neg_mask"])
                neg = shared_neg[key]
            out[prompt] = {
                **entry,
                "video_context": run(entry["pos_hidden"], entry["pos_mask"]),
                "neg_video_context": neg,
            }
            if with_audio:
                audio = _build_audio_context(shim, entry["pos_hidden"], entry["pos_mask"])
                out[prompt]["audio_context"] = audio.cpu()
    finally:
        del processor, shim
        gc.collect()
        if torch.cuda.is_available():
            torch.cuda.empty_cache()
    return out


def _reference_lora(paths: Any, logger: Any, fallbacks: list[str] | None) -> Path | None:
    """The Ingredients IC-LoRA, or None with a visible fallback when it is not installed."""
    lora = getattr(paths, "lora", None)
    if lora and Path(lora).is_file():
        return Path(lora)
    logger.warning("ltx25.reference_lora_missing", path=str(lora))
    if fallbacks is not None and REFERENCE_LORA_MISSING not in fallbacks:
        fallbacks.append(REFERENCE_LORA_MISSING)
    return None


def load_bundle(
    paths: Any,
    logger: Any,
    *,
    device: Any = None,
    keep_resident: int | None = None,
    attention_backend: str | None = None,
    fallbacks: list[str] | None = None,
    use_reference: bool = False,
    detail_lora: Path | None = None,
) -> Ltx25Stack:
    """Load the NVFP4 transformer with at most one LoRA fused into its weights.

    `detail_lora` is the DFR detailing LoRA; `use_reference` fuses Ingredients.

    Connectors are loaded elsewhere (`build_video_contexts`). ``keep_resident``
    keeps that many blocks on the GPU and streams the rest; a partial slice
    beats an all-resident load that spills into shared memory.
    """
    import torch

    if device is None:
        device = _resolve_device()

    lora, strength = None, 1.0
    if detail_lora is not None:
        lora, strength = detail_lora, DETAIL_LORA_STRENGTH
    elif use_reference:
        lora = _reference_lora(paths, logger, fallbacks)
        strength = float(getattr(paths, "lora_strength", 1.0) or 1.0)
    result = nvfp4.load_transformer(
        paths.transformer,
        device=device,
        lora_path=lora,
        lora_strength=strength,
        block_units=keep_resident,
    )
    ltx25_attention.apply_attention_backend(
        result.transformer, attention_backend or ltx25_attention.BACKEND_NATIVE, logger, fallbacks
    )

    logger.info(
        "ltx25.native_stack_assembled",
        quantised_layers=result.quantised_layers,
        transformer_tensors=result.tensors_loaded,
        lora_fused=lora is not None,
    )
    return Ltx25Stack(
        transformer=result.transformer,
        embeddings_processor=None,
        device=torch.device(str(device)),
        quantised_layers=result.quantised_layers,
    )


def evict_transformer(stack: Ltx25Stack) -> None:
    """Drop the 19 GiB transformer and collapse the allocator cache.

    The peak counter is reset so a later VAE-decode peak readout isolates the
    decoder footprint from the (now-evicted) denoise peak — the two never
    coexist on the 16 GiB card.
    """
    import torch

    if stack.transformer is None:
        return
    stack.transformer = None
    gc.collect()
    if torch.cuda.is_available():
        torch.cuda.empty_cache()
        torch.cuda.reset_peak_memory_stats()


# --------------------------------------------------------------------------
# Geometry


def _snap_to_multiple(value: int, multiple: int, minimum: int) -> int:
    """Round ``value`` to the nearest ``multiple``, never below ``minimum``."""
    return max(minimum, round(value / multiple) * multiple)


def resolve_geometry(
    plan: dict[str, Any], advanced: dict[str, Any]
) -> dict[str, int]:
    """Render geometry from the request, snapped to the VAE's own grid.

    Width/height snap to 64: 32 is the VAE spatial scale and the extra factor
    of two keeps the two-stage half-resolution grid an exact integer. Frame
    count snaps to ``8n+1`` — a non-conforming count is **silently cropped** by
    the causal VAE (`video_vae.py:278-288`) rather than raising, so this is
    load-bearing rather than cosmetic.
    """
    def pick(key: str, fallback: int) -> int:
        raw = advanced.get(key)
        if raw is None:
            raw = plan.get(key)
        if raw is None and key == "num_frames":
            raw = plan.get("frame_count")
        try:
            return int(raw)
        except (TypeError, ValueError):
            return fallback

    width = _snap_to_multiple(pick("width", _DEF_WIDTH), _DIM_SNAP, _DIM_SNAP)
    height = _snap_to_multiple(pick("height", _DEF_HEIGHT), _DIM_SNAP, _DIM_SNAP)
    frames = _snap_to_multiple(pick("num_frames", _DEF_FRAMES) - 1, _VAE_TIME_SCALE, 0) + 1
    return {
        "width": width,
        "height": height,
        "num_frames": max(_VAE_TIME_SCALE + 1, frames),
        "frame_rate": max(1, pick("frame_rate", _DEF_FPS)),
    }


# --------------------------------------------------------------------------
# i2v keyframe


def load_input_image(path: str | None, width: int, height: int) -> Any | None:
    """Cover-crop an input image to size; ``None`` when absent.

    An unreadable path means t2v rather than a synthesised grey i2v.
    """
    if not path:
        return None
    from PIL import Image

    src = Path(path)
    if not src.is_file():
        return None
    return _cover_crop(Image.open(src).convert("RGB"), width, height)


def _cover_crop(img: Any, width: int, height: int) -> Any:
    """Scale to cover `width`x`height`, then centre-crop."""
    from PIL import Image

    if img.size == (width, height):
        return img
    src_w, src_h = img.size
    scale = max(width / src_w, height / src_h)
    new_w = max(width, round(src_w * scale))
    new_h = max(height, round(src_h * scale))
    img = img.resize((new_w, new_h), Image.LANCZOS)
    left = (new_w - width) // 2
    top = (new_h - height) // 2
    return img.crop((left, top, left + width, top + height))


def _load_video_encoder(vae_path: Path, device: Any) -> Any:
    """Load the VAE encoder half onto `device` in bf16 (caller frees it)."""
    import json

    import torch
    from safetensors import safe_open
    from safetensors.torch import load_file

    from ltx_core.loader.helpers import create_meta_model
    from ltx_core.model.video_vae import VideoEncoderConfigurator

    with safe_open(str(vae_path), framework="pt") as f:
        meta = f.metadata() or {}
    encoder = create_meta_model(VideoEncoderConfigurator, {"config": json.loads(meta["config"])})
    raw = load_file(str(vae_path))
    sd = {k[len("encoder.") :]: v for k, v in raw.items() if k.startswith("encoder.")}
    sd.update({k: v for k, v in raw.items() if k.startswith("per_channel_statistics.")})
    missing, _u = encoder.load_state_dict(sd, strict=False, assign=True)
    if missing:
        raise RuntimeError(f"LTX-2.5 video VAE encoder missing keys: {missing[:6]}")
    return encoder.to(device=device, dtype=torch.bfloat16).eval()


def encode_keyframe(
    vae_path: Path,
    image_path: str | None,
    geometry: dict[str, int],
    logger: Any,
    strength: float = 1.0,
) -> Any | None:
    """VAE-encode an input image into an i2v frame-0 conditioning item.

    Uses the LTX-2.5 conv VAE's **encoder** half, loaded, run and freed
    immediately so it never coexists with the resident transformer.

    ``VideoConditionByLatentIndex`` (not ``...KeyframeIndex``) is deliberate: it
    *replaces* the grid's frame-0 latent tokens in place, so the keyframe IS
    rendered frame 0. The Keyframe variant only appends guiding tokens that
    ``clear_conditioning`` strips before decode, so frame 0 was never anchored.

    ``strength`` sets ``denoise_mask = 1 - strength`` on those tokens: 1.0 pins
    a clean, literally-reproduced frame 0 (measured 2.9/255 against the input),
    lower values trade anchor fidelity for motion freedom at the start.
    """
    import numpy as np
    import torch

    from ltx_core.conditioning import VideoConditionByLatentIndex

    image = load_input_image(image_path, geometry["width"], geometry["height"])
    if image is None:
        return None

    device = _resolve_device()
    encoder = _load_video_encoder(vae_path, device)

    arr = np.asarray(image.convert("RGB"), dtype=np.float32) / 127.5 - 1.0
    pixels = (
        torch.from_numpy(arr)
        .permute(2, 0, 1)
        .unsqueeze(0)
        .unsqueeze(2)
        .to(device=device, dtype=torch.bfloat16)
    )
    try:
        with torch.no_grad():
            latent = encoder(pixels)
    finally:
        del encoder
        gc.collect()
        if torch.cuda.is_available():
            torch.cuda.empty_cache()

    logger.info("ltx25.keyframe_encoded", latent_shape=list(latent.shape))
    return VideoConditionByLatentIndex(
        latent=latent.to(torch.bfloat16), strength=float(strength), latent_idx=0
    )


_CONTEXT_TILE_WIDTH = 832
_CONTEXT_TILE_OVERLAP = 128
_CONTEXT_TILE_FRAMES = 48
_CONTEXT_TILE_FRAMES_OVERLAP = 16
_CONTEXT_TEMPORAL_TILE_THRESHOLD = _CONTEXT_TILE_FRAMES + 1


def _context_tile_config(tiling: str, width: int, context_frames: int) -> Any:
    """Tile config for the context encode, or None for a plain encode."""
    from ltx_core.tiling import DimensionSizeConfig, TileSizeConfig

    if tiling == "width":
        if width <= _CONTEXT_TILE_WIDTH:
            return None
        return TileSizeConfig(width=DimensionSizeConfig(_CONTEXT_TILE_WIDTH, _CONTEXT_TILE_OVERLAP))
    if context_frames <= _CONTEXT_TEMPORAL_TILE_THRESHOLD:
        return None
    return TileSizeConfig(
        frames=DimensionSizeConfig(_CONTEXT_TILE_FRAMES, _CONTEXT_TILE_FRAMES_OVERLAP)
    )


def encode_context_clip(
    vae_path: Path,
    mp4: Path,
    geometry: dict[str, int],
    context_frames: int,
    logger: Any,
    tiling: str = "temporal",
) -> Any:
    """VAE-encode the last `context_frames` of `mp4` at `geometry` -> `[1,128,1+(C-1)/8,h,w]`.

    `temporal` (X1t) tiles frames 48/16 above 49 frames; `width` (X1) tiles 832/128
    above 832 px wide. Untiled full-res spilled to shared memory (14.98 G).
    """
    import numpy as np
    import torch

    width, height = geometry["width"], geometry["height"]
    frames = read_tail_frames(Path(mp4), int(context_frames))
    arr = np.stack(
        [np.asarray(_cover_crop(f.convert("RGB"), width, height), dtype=np.float32) for f in frames]
    )
    del frames
    device = _resolve_device()
    encoder = _load_video_encoder(vae_path, device)
    try:
        pixels = (
            torch.from_numpy(arr / 127.5 - 1.0)
            .permute(3, 0, 1, 2)
            .unsqueeze(0)
            .to(device=device, dtype=torch.bfloat16)
        )
        with torch.no_grad():
            tile_config = _context_tile_config(tiling, width, int(context_frames))
            latent = encoder(pixels) if tile_config is None else encoder.tiled_encode(pixels, tile_config)
            effective_tiling = "none" if tile_config is None else tiling
    finally:
        del encoder
        gc.collect()
        if torch.cuda.is_available():
            torch.cuda.empty_cache()
    expected = 1 + (int(context_frames) - 1) // _VAE_TIME_SCALE
    if int(latent.shape[2]) != expected:
        raise RuntimeError(f"context clip encoded to {latent.shape[2]} latent frames, expected {expected}")
    logger.info(
        "ltx25.context_encoded", latent_shape=list(latent.shape), width=width, height=height, tiling=effective_tiling
    )
    return latent.to(torch.bfloat16)


def build_context_condition(latent: Any) -> Any:
    """Pin the context clip's latent over grid frames `[0, n)` at full strength."""
    from ltx_core.conditioning import VideoConditionByLatentIndex

    return VideoConditionByLatentIndex(latent=latent, strength=1.0, latent_idx=0)


def build_reference_condition(latent: Any, strength: float = 1.0) -> Any:
    """Build the IC-LoRA reference conditioning that anchors APPEARANCE.

    Deliberately paired with, not a replacement for, the frame-0 keyframe: they
    fix different things.

    * the keyframe REPLACES the grid's frame-0 pixels, so frame 0 matches the
      input exactly — but the causal VAE's first latent frame spans exactly ONE
      pixel frame, so every later frame free-runs and the model re-renders the
      scene in its own lighting;
    * this reference APPENDS the still as clean attended tokens spanning the
      whole clip, which is the mode the Ingredients IC-LoRA was trained on.

    MUST be appended LAST — `VideoLatentTools.clear_conditioning` strips the
    extra tokens off the END of the sequence.
    """
    from ltx_core.conditioning.types.reference_video_cond import (
        VideoConditionByReferenceLatent,
    )

    return VideoConditionByReferenceLatent(
        latent=latent,
        downscale_factor=1,
        temporal_scale_factor=1,
        strength=float(strength),
    )


def build_ramped_span_condition(
    still_latent,
    span_latent_frames,
    peak_strength,
    start_strength: float = 1.0,
    target_latent_frames: int | None = None,
    shape: str = "ease_out",
):
    """Pin the clip's opening to the still with a SMOOTH DECAY, not a cliff.

    Measured need (per-frame mean-abs vs the input still):

        frame:   1     2     3     5     10    17    18
        no pin:  4.0  34.3  36.4  34.9  33.6  30.6  31.5   <- pops on frame 2
        linear:  4.0   6.1   8.5  11.9   9.2   8.3  28.9   <- pop moved to frame 18

    A LINEAR ramp to zero simply relocates the discontinuity to the frame where
    the ramp ENDS: the anchor is still ~0 on the last span frame and 1.0 off it,
    so the model catches up to its accumulated difference in one go (brightness
    measured 36 -> 73). `shape="ease_out"` decays so the LAST span frames are
    already nearly free, spreading the catch-up.

    `shape`:
      "linear"   - straight line to zero (the original, keeps the pop)
      "ease_out" - quadratic falloff, slow release (default)
      "cosine"   - half-cosine, slowest release of the three
    """
    import torch

    from ltx_core.conditioning.types.mask_cond import VideoConditionByMask

    span_have = int(still_latent.shape[2])
    total = int(target_latent_frames or span_have)
    h = int(still_latent.shape[3])
    w = int(still_latent.shape[4])
    n = max(1, min(int(span_latent_frames), total))

    # The mask/latent must cover the WHOLE grid, not just the span.
    if span_have < total:
        reps = (total + span_have - 1) // span_have
        full = still_latent.repeat(1, 1, reps, 1, 1)[:, :, :total, :, :].contiguous()
    else:
        full = still_latent[:, :, :total, :, :]

    t = torch.linspace(0.0, 1.0, n, dtype=torch.float32)
    if shape == "cosine":
        curve = 0.5 * (1.0 + torch.cos(t * torch.pi))
    elif shape == "linear":
        curve = 1.0 - t
    else:  # ease_out (quadratic)
        curve = (1.0 - t) ** 2
    ramp = (float(start_strength) * curve).clamp(0.0, 1.0)

    conds = []
    for f in range(n):
        # Mask MUST be on the latent device or `clean*inv` raises
        # "Expected all tensors to be on the same device, cuda:0 and cpu".
        mask = torch.zeros(
            1, total, h, w, dtype=torch.float32, device=still_latent.device
        )
        mask[0, f] = 1.0
        conds.append(
            VideoConditionByMask(latent=full, mask=mask, strength=float(ramp[f]))
        )
    return conds


def build_span_pin_conditions(
    still_latent: Any,
    span_frames: int,
    span_strength: float,
    anchor_strength: float = 1.0,
) -> list[Any]:
    """Pin the clip's OPENING latent frames to the input still, gently.

    The measured failure without this: frame 0 matches the input almost exactly
    (mean-abs ~4/255) and then frame 5 has already jumped to ~42/255 — the model
    re-renders the scene in its own light within a fraction of a second. The
    single-frame keyframe cannot stop that, because pinning only latent frame 0
    leaves latent frame 1 free, and the causal VAE makes latent frame 1 cover
    pixel frames 1-8.

    So this returns TWO conditions, applied in this order:

    1. a SOFT pin over latent frames ``[0, span_frames)``, all seeded from the
       still, with ``denoise_mask = 1 - span_strength``. Soft tokens are held
       near the still by the per-step x0 pin while still being able to move, so
       candle flames inside the span can still flicker;
    2. a HARD pin back over latent frame 0 alone, so the literal first frame
       still reproduces the input. It must come SECOND because each
       ``apply_to`` overwrites the token range it writes.

    ``span_frames <= 0`` degrades to the plain frame-0 keyframe.
    """
    from ltx_core.conditioning.types.latent_cond import VideoConditionByLatentIndex

    conds: list[Any] = []
    if span_frames > 1 and span_strength > 0.0:
        conds.append(
            VideoConditionByLatentIndex(
                latent=still_latent,
                strength=float(span_strength),
                latent_idx=0,
            )
        )
    conds.append(
        VideoConditionByLatentIndex(
            latent=still_latent[:, :, :1, :, :].contiguous(),
            strength=float(anchor_strength),
            latent_idx=0,
        )
    )
    return conds


def encode_reference_video(
    vae_path: Path,
    image_path: str | None,
    geometry: dict[str, int],
    num_frames: int,
    logger: Any,
) -> Any | None:
    """VAE-encode the input image looped to `num_frames` as a reference latent.

    The reference is encoded at the STAGE-1 geometry (the caller passes it), at
    `downscale_factor=1`, because the IC-LoRA's positional translation maps
    reference coords onto the pass it is attached to.

    Looping is required, not cosmetic: the reference is encoded at its own
    length and its last patch is aligned to the target's last patch, so a
    one-frame reference would compress into the tail and stop anchoring.

    CAUTION on `num_frames`: the causal VAE encodes in blocks of 8 and emits
    `1 + (F-1)/8` latent frames, SILENTLY CROPPING any `F` that is not `1 + 8k`
    ("Invalid number of frames ..., cropping last N"). So passing 3 yields ONE
    latent frame, not three. Use `pixel_frames_for_latent_frames()` when the
    caller means "cover N latent frames".
    """
    import numpy as np
    import torch

    image = load_input_image(image_path, geometry["width"], geometry["height"])
    if image is None:
        return None

    device = _resolve_device()
    encoder = _load_video_encoder(vae_path, device)

    arr = np.asarray(image.convert("RGB"), dtype=np.float32) / 127.5 - 1.0
    frame = torch.from_numpy(arr).permute(2, 0, 1).to(
        device=device, dtype=torch.bfloat16
    )
    # (1, C, F, H, W) — the same still repeated across the clip.
    pixels = frame.unsqueeze(0).unsqueeze(2).repeat(1, 1, int(num_frames), 1, 1)
    try:
        with torch.no_grad():
            latent = encoder(pixels)
    finally:
        del encoder, pixels, frame
        gc.collect()
        if torch.cuda.is_available():
            torch.cuda.empty_cache()

    logger.info(
        "ltx25.reference_encoded",
        latent_shape=list(latent.shape),
        requested_frames=int(num_frames),
    )
    return latent.to(torch.bfloat16)


def pixel_frames_for_latent_frames(latent_frames: int) -> int:
    """Smallest `1 + 8k` PIXEL frame count that encodes to `latent_frames`.

    The causal VAE crops silently, so asking for "3 frames" gives 1 latent
    frame unless the request is snapped onto the VAE's own grid first. Latent
    frames == 1 + (pixel_frames - 1) / 8, so inverting gives this.
    """
    n = max(1, int(latent_frames))
    return 1 + 8 * (n - 1)


def load_video_decoder(vae_path: Path, device: Any, logger: Any) -> Any:
    """Load the LTX-2.5 conv video VAE decoder (decode-only).

    Whitelisted to ``decoder.*`` + ``per_channel_statistics.*``: the file also
    carries a full encoder half that the decode path does not need. Loaded
    onto the GPU only after the transformer has been evicted.
    """
    import json

    import torch
    from safetensors import safe_open
    from safetensors.torch import load_file

    from ltx_core.loader.helpers import create_meta_model
    from ltx_core.model.video_vae import VideoDecoderConfigurator
    from ltx_core.model.video_vae.memory_efficient_decode import (
        enable_memory_efficient_decode,
    )

    if not vae_path.is_file():
        raise RuntimeError(f"LTX-2.5 video VAE not found at {vae_path}")

    with safe_open(str(vae_path), framework="pt") as f:
        meta = f.metadata() or {}
    if "config" not in meta:
        raise RuntimeError(
            f"LTX-2.5 video VAE at {vae_path} has no 'config' metadata — "
            "cannot configure the native VideoDecoder."
        )
    vae_config = json.loads(meta["config"])

    decoder = create_meta_model(VideoDecoderConfigurator, {"config": vae_config})

    raw = load_file(str(vae_path))
    decoder_sd = {
        k[len("decoder.") :]: v for k, v in raw.items() if k.startswith("decoder.")
    }
    decoder_sd.update(
        {k: v for k, v in raw.items() if k.startswith("per_channel_statistics.")}
    )
    missing, _unexpected = decoder.load_state_dict(
        decoder_sd, strict=False, assign=True
    )
    real_missing = [
        m for m in missing if not m.startswith("per_channel_statistics.")
    ]
    if real_missing:
        raise RuntimeError(
            f"LTX-2.5 video VAE weight load mismatch — missing={real_missing[:6]}."
        )

    decoder = decoder.to(device=device, dtype=torch.bfloat16)
    decoder.eval()
    # VRAM win with bit-identical output; must be applied before any decode.
    enable_memory_efficient_decode(decoder)
    logger.info("ltx25.video_decoder_loaded", keys=len(decoder_sd))
    return decoder