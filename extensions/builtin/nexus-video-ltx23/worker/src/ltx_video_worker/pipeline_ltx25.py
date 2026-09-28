"""LTX-2.5 render pipeline for the `rtx50-ltx25-nvfp4` profile.

Fourth model line. Drives `ltx_core` directly (no diffusers) and loads the
pre-quantised NVFP4 transformer through the upstream quantisation policy —
see `ltx25_nvfp4_loader` for the measured seam and its two traps.

Scope note: this module wires the render path end to end at the RPC surface
(`MODELS_LIST` / `PLAN_VALIDATE` / `RENDER_START` / `RENDER_CANCEL`) and does
the real weight load. The denoise loop reuses `ltx_core`'s scheduler and the
worker's existing helpers rather than re-deriving a sampler.
"""

from __future__ import annotations

import asyncio
import os
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

from . import ltx25_native as native
from . import ltx25_nvfp4_loader as nvfp4
from .planning_validate import validate_plan
from .rpc import ErrorCodes, Methods, Notifications

# On-disk layout relative to <NEXUS_HOST_DATA_DIR>/models/. Mirrors
# `backends/rtx50-ltx25-nvfp4/models.yaml` and the installer's
# PROFILE_MULTI_REPO entry — keep the three in step.
_PACK_REL = "Lightricks/LTX-2.5"
_LORA_REL = (
    "Lightricks/LTX-2.5-22b-IC-LoRA-Ingredients/"
    "ltx-2.5-22b-ic-lora-ingredients-0.9.safetensors"
)

_TRANSFORMER_REL = (
    f"{_PACK_REL}/diffusion_models/ltx-2.5-22b-distilled-transformer-nvfp4.safetensors"
)
_TEXT_ENCODER_REL = (
    f"{_PACK_REL}/text_encoders/gemma4-12b-with-proj-ltx-2.5-bf16.safetensors"
)
_VIDEO_VAE_REL = f"{_PACK_REL}/vae/ltx-2.5-video-vae-conv-bf16.safetensors"
_AUDIO_VAE_REL = f"{_PACK_REL}/vae/ltx-2.5-audio-vae-bf16.safetensors"
_SPATIAL_UPSAMPLER_REL = (
    f"{_PACK_REL}/latent_upscale_models/"
    "ltx-2.5-latent-spatial-upscaler-x2-bf16-1.0.safetensors"
)
_DURATION_HEAD_REL = f"{_PACK_REL}/model_patches/ltx-2.5-duration-head-bf16.safetensors"

# LTX-2.5 trains at 768x448 / 121 frames / 24 fps, and the IC-LoRA pipeline
# HALVES whatever you pass for stage 1. So passing the trained bucket
# literally would put stage 1 at a quarter of the trained pixel count.
# Pass the DOUBLED size and stage 1 lands on-bucket.
#
# These are RE-EXPORTED from `ltx25_native` (the single source of truth) so the
# ack, `models.list` and the render cannot drift apart.
_DEF_WIDTH = native._DEF_WIDTH
_DEF_HEIGHT = native._DEF_HEIGHT
_DEF_FRAMES = native._DEF_FRAMES
_DEF_FPS = native._DEF_FPS
_DEF_KEYFRAME_STRENGTH = 1.0
_DEF_LORA_STRENGTH = 1.0


def _models_root() -> Path:
    """<NEXUS_HOST_DATA_DIR>/models, matching the installer's `_dest_dir`."""
    raw = os.environ.get("NEXUS_HOST_DATA_DIR", "").strip()
    if not raw:
        raise RuntimeError("NEXUS_HOST_DATA_DIR is not set")
    return Path(raw) / "models"


@dataclass(frozen=True)
class Ltx25Paths:
    transformer: Path
    lora: Path
    text_encoder: Path
    video_vae: Path
    audio_vae: Path
    spatial_upsampler: Path
    duration_head: Path


def _resolve_paths() -> Ltx25Paths:
    """Resolve the LTX-2.5 pack, honouring per-file env overrides.

    Overrides exist so a smoke test can point at a different pack without an
    install round-trip. Each is `NEXUS_VIDEO_LTX23_LTX25_<NAME>`.
    """
    root = _models_root()

    def pick(env: str, rel: str) -> Path:
        val = os.environ.get(env, "").strip()
        return Path(val) if val else root / rel

    return Ltx25Paths(
        transformer=pick("NEXUS_VIDEO_LTX23_LTX25_TRANSFORMER", _TRANSFORMER_REL),
        lora=pick("NEXUS_VIDEO_LTX23_LTX25_LORA", _LORA_REL),
        text_encoder=pick("NEXUS_VIDEO_LTX23_LTX25_TEXT_ENCODER", _TEXT_ENCODER_REL),
        video_vae=pick("NEXUS_VIDEO_LTX23_LTX25_VIDEO_VAE", _VIDEO_VAE_REL),
        audio_vae=pick("NEXUS_VIDEO_LTX23_LTX25_AUDIO_VAE", _AUDIO_VAE_REL),
        spatial_upsampler=pick(
            "NEXUS_VIDEO_LTX23_LTX25_UPSCALER", _SPATIAL_UPSAMPLER_REL
        ),
        duration_head=pick("NEXUS_VIDEO_LTX23_LTX25_DURATION_HEAD", _DURATION_HEAD_REL),
    )


@dataclass
class Ltx25Bundle:
    """A warm, loaded model set — one per worker process."""

    paths: Ltx25Paths
    transformer: Any
    quantised_layers: int
    tensors_loaded: int
    loaded_device: str


@dataclass
class Ltx25RunState:
    cancel: asyncio.Event = field(default_factory=asyncio.Event)
    active: bool = False
    run_id: str = ""


def _device() -> Any:
    import torch  # type: ignore

    return torch.device("cuda" if torch.cuda.is_available() else "cpu")


def load_bundle(paths: Ltx25Paths, *, device: Any = None) -> Ltx25Bundle:
    """Load the NVFP4 transformer (this is the slow, real step).

    Validates the checkpoint first, so a bf16 transformer or an absent pack
    fails with a named reason instead of a shape blow-up deep in a load.
    """
    if device is None:
        device = _device()

    result = nvfp4.load_transformer(paths.transformer, device=device)
    return Ltx25Bundle(
        paths=paths,
        transformer=result.transformer,
        quantised_layers=result.quantised_layers,
        tensors_loaded=result.tensors_loaded,
        loaded_device=str(device),
    )


def register_ltx25_handlers(worker) -> None:
    """Register the RPC surface for the `rtx50-ltx25-nvfp4` profile."""
    state: dict[str, Ltx25RunState] = {}
    # Live render tasks keyed by run_id, so `render_cancel` can reach them and
    # so a second `render.start` for the same id does not stack.
    _background: dict[str, Any] = {}

    async def _emit_error(code_or_worker, run_id_or_code, code_or_msg=None, msg=None):
        """`_emit_error(worker, run_id, code, message)` — thin local wrapper."""
        w, rid, code, message = (
            code_or_worker,
            run_id_or_code,
            code_or_msg,
            msg,
        )
        await w.emit_notification(
            Notifications.ERROR,
            {"run_id": rid, "code": code, "message": message},
        )
        rs = state.get(rid)
        if rs is not None:
            rs.active = False
    cache: dict[str, Any] = {"bundle": None}

    async def models_list(_params: Any) -> dict[str, Any]:
        try:
            paths = _resolve_paths()
        except RuntimeError as exc:
            return {"models": [], "error": str(exc)}

        present = {
            "transformer": paths.transformer.is_file(),
            "lora": paths.lora.is_file(),
            "text_encoder": paths.text_encoder.is_file(),
        }
        models = [
            {
                "id": "ltx-2.5-22b-distilled-transformer-nvfp4",
                "available": present["transformer"],
                "quantization": "nvfp4",
                "size_mb": 17854,
            },
            {
                "id": "ltx-2.5-22b-ic-lora-ingredients",
                "available": present["lora"],
                "quantization": "nvfp4",
                "size_mb": 1248,
            },
            {
                "id": "gemma4-12b-with-proj-ltx-2.5-bf16",
                "available": present["text_encoder"],
                "quantization": "none",
                "size_mb": 25047,
            },
        ]
        return {
            "models": models,
            "pack_complete": all(present.values()),
            "missing": [k for k, ok in present.items() if not ok],
        }

    async def plan_validate(params: Any) -> dict[str, Any]:
        # Reuse the shared planner contract so the host's planner and this
        # profile agree on segment/conformance rules. `validate_plan` wants
        # the SHORT slug, same convention as the host side.
        plan = params.get("plan", params) if isinstance(params, dict) else {}
        return validate_plan(plan, "rtx50-ltx25-nvfp4")

    async def runtime_health(_params: Any) -> dict[str, Any]:
        try:
            import ltx_kernels.nvfp4 as nv  # type: ignore
        except Exception as exc:  # noqa: BLE001
            return {
                "ok": False,
                "code": "nvfp4_kernel_unavailable",
                "message": str(exc),
            }
        if not nv.is_available():
            return {
                "ok": False,
                "code": "nvfp4_kernel_unavailable",
                "message": repr(nv.unavailable_reason()),
            }
        return {
            "ok": True,
            "kernels": "available",
            "bundle_loaded": cache["bundle"] is not None,
        }

    async def render_start(params: Any) -> dict[str, Any]:
        run_id = str(params.get("run_id") or params.get("id") or "unknown")
        run = Ltx25RunState(run_id=run_id)
        state[run_id] = run

        try:
            paths = _resolve_paths()
        except RuntimeError as exc:
            await worker.emit_notification(
                Notifications.ERROR,
                {"run_id": run_id, "code": ErrorCodes.INTERNAL_ERROR, "message": str(exc)},
            )
            return {"run_id": run_id, "accepted": False}

        # Cheap pre-flight (header-read only). The FULL load happens inside
        # `run_render`, which is also where the resident slice, the LoRA fuse
        # and the KV cache live. Loading here as well would load the 18.7 GB
        # checkpoint twice and charge VRAM for both copies.
        try:
            await asyncio.to_thread(
                nvfp4.validate_nvfp4_checkpoint, paths.transformer
            )
        except nvfp4.Nvfp4Unavailable as exc:
            await worker.emit_notification(
                Notifications.ERROR,
                {"run_id": run_id, "code": "nvfp4_load_failed", "message": str(exc)},
            )
            return {"run_id": run_id, "accepted": False}

        run.active = True
        # Report the SNAPPED geometry, via the same resolver `run_render` uses.
        # Otherwise the ack advertises e.g. 1500x900 while the render actually
        # runs at 1536x896, and the host's progress UI disagrees with reality.
        from . import ltx25_native as _native

        advanced = (params.get("advanced") or {}) if isinstance(params, dict) else {}
        geo = _native.resolve_geometry(params.get("plan") or params, advanced)
        geometry = {
            "run_id": run_id,
            "accepted": True,
            "quantization": "nvfp4",
            **geo,
        }

        # Kick the actual render. `render_start` stays responsive (it returns
        # immediately) while the loop streams progress notifications.
        if bool(params.get("render", True)):
            from .ltx25_render import run_render

            async def _runner() -> None:
                try:
                    await run_render(
                        worker,
                        run,
                        params,
                        cache,
                        paths=paths,
                        logger=worker.logger,
                        emit_error=_emit_error,
                    )
                except Exception as exc:  # noqa: BLE001
                    # A background task's exception is otherwise silent until
                    # GC, which makes "nothing happened" impossible to debug.
                    import traceback

                    worker.logger.error(
                        "ltx25.render_task_failed",
                        err=str(exc),
                        trace=traceback.format_exc()[-2000:],
                    )
                    await _emit_error(
                        worker, run_id, ErrorCodes.INTERNAL_ERROR, str(exc)
                    )

            _background[run_id] = asyncio.create_task(_runner())

        return geometry

    async def render_cancel(params: Any) -> dict[str, Any]:
        run_id = str(params.get("run_id") or params.get("id") or "")
        run = state.get(run_id)
        if run is None:
            return {"run_id": run_id, "cancelled": False}
        run.cancel.set()
        run.active = False
        return {"run_id": run_id, "cancelled": True}

    worker.register(Methods.MODELS_LIST, models_list)
    worker.register(Methods.PLAN_VALIDATE, plan_validate)
    worker.register(Methods.RENDER_START, render_start)
    worker.register(Methods.RENDER_CANCEL, render_cancel)
    # NOTE: `Methods.HEALTH` is ALREADY registered by `Worker._register_intrinsic`,
    # so registering it here raises "duplicate handler". Only the extra
    # `ltx.video.runtime.health` alias is ours.
    worker.register("ltx.video.runtime.health", runtime_health)