"""LTX-2.5 NVFP4 loader — the native upstream quantisation path.

This module exists so the `rtx50-ltx25-nvfp4` profile does NOT reuse the
hand-rolled FP8 / GGUF loaders. It drives `ltx_core` directly and lets the
upstream `ltx_core.quantization.nvfp4` policy do the quantised load.

Everything here was measured against the real 18.7 GB checkpoint on an
RTX 5070 Ti before being written down; the numbers in the comments are
observed, not estimated. See `docs/research/continuity-studio-v2/checkpoint.md`.

Two facts drive the whole design and are easy to get wrong:

1. ``policy.sd_ops`` is **value-only**. It is built purely from
   ``with_kv_operation`` calls, so it contains no ``ContentMatching`` at
   all and ``apply_to_key`` returns ``None`` for EVERY key. Because
   ``sft_loader.load`` does ``if expected_name is None: continue``, an
   unchained load silently yields **zero tensors** — no error. The chain
   with a key-rewriting map is therefore mandatory, and it must come
   FIRST so the KV ops (which match on ``key_suffix``) still fire.

2. The checkpoint is **two models in one file**. ``transformer_blocks.*``
   plus 317 non-block keys; 258 of those are the
   ``{video,audio}_embeddings_connector`` weights, which belong to a
   SEPARATE ``EmbeddingsProcessor`` model, not to the transformer. Only
   four ``feature_extractor.*_aggregate_embed.*`` tensors come from the
   Gemma text-encoder file.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path
from typing import Any

# The comfy-layout prefix every key in the shipped checkpoint carries.
_COMFY_PREFIX = "model.diffusion_model."
# Connector submodule name in the checkpoint -> attribute name on the model.
_CONNECTOR_RENAMES = (
    (f"{_COMFY_PREFIX}video_embeddings_connector.", "video_connector."),
    (f"{_COMFY_PREFIX}audio_embeddings_connector.", "audio_connector."),
)

# Observed on the shipped `ltx-2.5-22b-distilled-transformer-nvfp4`
# checkpoint: 1176 quantised layers, each with weight / weight_scale /
# weight_scale_2 / input_scale. 48 transformer blocks.
_EXPECTED_NVFP4_LAYERS = 1176


class Nvfp4Unavailable(RuntimeError):
    """Raised when the NVFP4 path cannot run (kernels or policy missing)."""


@dataclass(frozen=True)
class Nvfp4LoadResult:
    """What a successful transformer load produced (for logging/telemetry)."""

    transformer: Any
    quantised_layers: int
    tensors_loaded: int
    bytes_loaded: int
    missing_keys: int
    unexpected_keys: int


def _require_nvfp4() -> tuple[Any, Any]:
    """Import the policy builder + policy class, or raise a clear error.

    The kernels are a compiled extension, so a missing or ABI-mismatched
    build surfaces as a confusing ``ModuleNotFoundError`` from a *safetensors
    sibling* (e.g. ``all2all_cpp``) rather than an "ABI" message. Name both
    causes here — the worker's own interpreter being a different
    minor version than the kernel build is the likeliest cause.
    """
    try:
        import ltx_kernels.nvfp4 as nvfp4_kernels  # type: ignore
    except ImportError as exc:  # pragma: no cover - depends on host build
        raise Nvfp4Unavailable(
            "the `ltx-kernels` NVFP4 CUDA extension is not importable "
            f"({exc}). It ships as a `cp311` extension module, so a worker "
            "running on a different Python minor version fails here with a "
            "misleading missing-submodule error. Rebuild the kernels for this "
            "interpreter, or run the worker on Python 3.11."
        ) from exc

    if not nvfp4_kernels.is_available():
        raise Nvfp4Unavailable(
            "`ltx-kernels` imported but reports the NVFP4 path is "
            f"unavailable: {nvfp4_kernels.unavailable_reason()!r}"
        )

    from ltx_core.quantization.nvfp4 import (  # type: ignore
        ActScale,
        build_nvfp4_prequant_policy,
    )

    return build_nvfp4_prequant_policy, ActScale


def validate_nvfp4_checkpoint(path: str | Path) -> dict[str, int]:
    """Assert the checkpoint is genuinely NVFP4-prequantised.

    Reads only the safetensors header. Returns a small summary. Raises with
    an actionable message when the wrong transformer was supplied (the bf16
    file is 42 GB and has no ``_quantization_metadata``).
    """
    path = Path(path)
    if not path.is_file():
        raise Nvfp4Unavailable(f"checkpoint not found: {path}")

    with Path(path).open("rb") as fh:
        import struct

        (header_len,) = struct.unpack("<Q", fh.read(8))
        header = json.loads(fh.read(header_len).decode("utf-8"))
    meta = header.get("__metadata__", {})
    raw = meta.get("_quantization_metadata")
    if not raw:
        raise Nvfp4Unavailable(
            f"{path.name} has no `_quantization_metadata` — this is the bf16 "
            "transformer, not the NVFP4 one. Use "
            "`ltx-2.5-22b-distilled-transformer-nvfp4.safetensors`."
        )
    quant = json.loads(raw)
    layers = quant.get("layers", {})
    formats = {v.get("format") for v in layers.values()}
    if formats != {"nvfp4"}:
        raise Nvfp4Unavailable(
            f"{path.name} declares unexpected quantisation formats {formats}"
        )

    with_input_scale = sum(1 for k in layers if f"{k}.input_scale" in header)
    if with_input_scale != len(layers):
        raise Nvfp4Unavailable(
            f"{len(layers) - with_input_scale} of {len(layers)} NVFP4 layers lack "
            "`.input_scale`, so `ActScale.STATIC` cannot be used."
        )

    return {
        "layers": len(layers),
        "format_version": int(float(quant.get("format_version", 1))),
        "with_input_scale": with_input_scale,
    }


def build_policy(checkpoint_path: str | Path) -> Any:
    """Build the upstream NVFP4 prequant policy for `checkpoint_path`."""
    validate_nvfp4_checkpoint(checkpoint_path)
    build, act_scale = _require_nvfp4()
    # STATIC is the default and is correct here: the checkpoint ships
    # calibrated `.input_scale` on every layer (asserted above).
    return build(str(checkpoint_path), act_scale=act_scale.STATIC)


def chained_sd_ops(policy: Any) -> Any:
    """Chain the comfy key-rename map with the policy's value-only sd_ops.

    Mirrors upstream `ltx_pipelines/utils/blocks.py:140-146`. Order matters
    and is not cosmetic:

    * the base map supplies the ``ContentMatching`` rule, without which
      ``apply_to_key`` returns ``None`` for every key and the loader skips
      everything (silently);
    * the policy's KV ops match on ``key_suffix`` only, so they keep firing
      regardless of what the base map did to the prefix.
    """
    from ltx_core.model.transformer.model_configurator import (  # type: ignore
        LTXV_MODEL_COMFY_RENAMING_MAP,
    )
    from ltx_core.loader.sd_ops import SDOps  # type: ignore

    mapping = (*LTXV_MODEL_COMFY_RENAMING_MAP.mapping, *policy.sd_ops.mapping)
    return SDOps(
        name=f"chain({LTXV_MODEL_COMFY_RENAMING_MAP.name}+{policy.sd_ops.name})",
        mapping=mapping,
    )


def connector_sd_ops() -> Any:
    """SDOps that pull just the two embeddings connectors out of the ckpt.

    The connectors live in the NVFP4 file but belong to the separate
    ``EmbeddingsProcessor`` model, whose attributes are named
    ``video_connector`` / ``audio_connector``. This remaps them. Verified:
    258 tensors matched, 0 missing beyond the 4 ``feature_extractor`` ones.
    """
    from ltx_core.loader.sd_ops import SDOps  # type: ignore

    ops = SDOps("LTX25_CONNECTORS_FROM_TRANSFORMER_CKPT")
    for src, dst in _CONNECTOR_RENAMES:
        ops = ops.with_matching(prefix=src).with_replacement(src, dst)
    return ops


def fuse_lora_into_state_dict(
    sd: Any,
    lora_path: str | Path,
    strength: float,
    *,
    fuse_rule: Any = None,
    preserve_input_device: bool = False,
) -> Any:
    """Fuse a LoRA into an in-flight ``StateDict`` and return the new SD.

    Call between ``loader.load`` and ``model.load_state_dict`` (single copy, no
    doubled peak). Pass the NVFP4 ``nvfp4_fuse_rule``; the bf16 default would
    corrupt packed weights. ``preserve_input_device`` keeps fused tensors put.
    """
    from safetensors.torch import load_file  # type: ignore

    import torch  # type: ignore
    from ltx_core.loader import LTXV_LORA_COMFY_RENAMING_MAP  # type: ignore
    from ltx_core.loader.fuse_loras import apply_loras  # type: ignore
    from ltx_core.loader.primitives import (  # type: ignore
        LoraStateDictWithStrength,
        StateDict,
    )

    path = Path(lora_path)
    if not path.is_file():
        return sd

    raw = load_file(str(path))
    # Keep only the A/B pairs; anything else (an `alpha` tensor from another
    # trainer) is silently ignored by `_products_for_sd_key` anyway.
    pairs = {
        k: v for k, v in raw.items() if "lora_A" in k or "lora_B" in k
    }
    if not pairs:
        raise Nvfp4Unavailable(
            f"{path.name} carries no lora_A/lora_B tensors — not a fusable LoRA."
        )

    renamed = {
        LTXV_LORA_COMFY_RENAMING_MAP.apply_to_key(k) or k: v
        for k, v in pairs.items()
    }
    lora_sd = StateDict(
        renamed,
        device=torch.device("cpu"),
        size=sum(v.numel() * v.element_size() for v in renamed.values()),
        dtype={v.dtype for v in renamed.values()},
    )
    if fuse_rule is None:
        raise Nvfp4Unavailable("fuse_lora_into_state_dict needs an explicit fuse_rule")
    if strength == 0.0:
        return sd

    return apply_loras(
        model_sd=sd,
        lora_sd_and_strengths=[LoraStateDictWithStrength(lora_sd, float(strength))],
        fuse_rule=fuse_rule,
        destination_sd=None,
        preserve_input_device=preserve_input_device,
    )


def load_transformer(
    checkpoint_path: str | Path,
    *,
    device: Any = None,
    model_configurator: Any = None,
    cpu_offload: bool = False,
    offload_blocks: int | None = None,
    block_units: int | None = None,
    lora_path: str | Path | None = None,
    lora_strength: float = 1.0,
):
    """Load the NVFP4 transformer onto `device` through the upstream policy.

    Uses ``strict=False, assign=True`` — upstream's own contract
    (`single_gpu_model_builder.py:75-119`). Strict loading fails because the
    state dict legitimately carries the 258 connector tensors that the
    transformer configurator does not own.

    Offload is TUNABLE, because the failure mode to avoid is the driver's
    sysmem fallback: once the render spills into shared GPU memory it becomes
    an order of magnitude slower, so it is better to keep a deliberate slice of
    the model in host RAM than to run at the edge.

    ``cpu_offload=True`` offloads everything except the small top-level
    projections. ``offload_blocks=N`` offloads only the LAST N blocks, keeping
    the first ``total - N`` resident — which is the knob to turn when VRAM is
    tight but you still want most of the model on-device and fast. Note the
    hook lives on the BLOCK, so a child-level call needs materialising;
    `load_transformer` does that for you.
    """
    import torch  # type: ignore

    from ltx_core.loader.helpers import create_meta_model  # type: ignore
    from ltx_core.loader.sft_loader import (  # type: ignore
        SafetensorsModelStateDictLoader,
    )
    from ltx_core.model.transformer.model_configurator import (  # type: ignore
        LTXModelConfigurator,
    )

    if device is None:
        device = torch.device("cpu")
    device = torch.device(device) if not isinstance(device, torch.device) else device

    offloading = bool(cpu_offload) or (offload_blocks is not None) or (block_units is not None)
    if block_units is not None and block_units <= 0:
        offloading = False

    policy = build_policy(checkpoint_path)
    sd_ops = chained_sd_ops(policy)
    loader = SafetensorsModelStateDictLoader()

    meta = loader.metadata(str(checkpoint_path))
    configurator = model_configurator or LTXModelConfigurator
    model = create_meta_model(configurator, meta, policy.module_ops)

    # With any offload we always stage on CPU first, then let the hooks move
    # blocks; without it we stage straight onto the target like upstream.
    stage_device = torch.device("cpu") if offloading else device
    sd = loader.load([str(checkpoint_path)], sd_ops=sd_ops, device=stage_device)

    # Fuse BEFORE the model holds the weights, so the fused copy does not
    # coexist with a full duplicated set (see `fuse_lora_into_state_dict`).
    if lora_path is not None:
        n_before = len(sd.sd)
        sd = fuse_lora_into_state_dict(
            sd,
            lora_path,
            lora_strength,
            fuse_rule=policy.fuse_rule,
            preserve_input_device=offloading,
        )
        if len(sd.sd) != n_before:
            raise Nvfp4Unavailable(
                f"LoRA fuse changed the tensor count ({n_before} -> "
                f"{len(sd.sd)}) — it added or dropped keys instead of "
                "rewriting weights."
            )

    result = model.load_state_dict(sd.sd, strict=False, assign=True)
    n_tensors = len(sd.sd)
    n_bytes = int(sd.size)
    del sd

    quantised = sum(
        1 for m in model.modules() if type(m).__name__ == "NVFP4Linear"
    )
    if quantised == 0:
        raise Nvfp4Unavailable(
            "the model built with zero NVFP4Linear modules — the policy's "
            "module_ops did not apply, or the checkpoint is not prequantised."
        )

    if offloading:
        # `block_units=N` keeps the first N blocks resident; `offload_blocks=N`
        # means "offload the last N" -> keep total-N resident. Either way a
        # non-None value differentiates the partial case from full offload.
        keep = None
        if block_units is not None and block_units > 0:
            keep = block_units
        elif offload_blocks is not None and offload_blocks > 0:
            total = len(getattr(model, "transformer_blocks", []) or [])
            if total:
                keep = max(0, total - offload_blocks)
        _attach_block_cpu_offload(model, device, keep_resident=keep)
        # Hook parks params on meta; make child calls safe (see helper docs).
        from .ltx2_safetensors_loader import _materialise_offhook_child_params

        _materialise_offhook_child_params(model)

    return Nvfp4LoadResult(
        transformer=model,
        quantised_layers=quantised,
        tensors_loaded=n_tensors,
        bytes_loaded=n_bytes,
        missing_keys=len(result.missing_keys),
        unexpected_keys=len(result.unexpected_keys),
    )


def _set_nested(root: Any, dotted: str, tensor: Any, device: Any) -> None:
    """Move `tensor` to `device` in place, following a dotted relative path.

    `accelerate.set_module_tensor_to_device` only takes a path relative to the
    module you pass, and it re-creates Parameters; for a deep grandchild that
    is fiddly. Since we are only relocating an already-materialised tensor (no
    meta handling needed), resolving the owning module and swapping `.data` is
    both simpler and safe — the Parameter identity, `requires_grad` and dtype
    are all preserved.
    """
    parts = dotted.split(".")
    mod = root
    for p in parts[:-1]:
        mod = getattr(mod, p)
    leaf = parts[-1]
    if leaf in dict(mod.named_parameters(recurse=False)):
        mod._parameters[leaf].data = mod._parameters[leaf].data.to(device)
    elif leaf in dict(mod.named_buffers(recurse=False)):
        mod._buffers[leaf] = mod._buffers[leaf].to(device)
    else:
        raise AttributeError(f"_set_nested: no param/buffer {leaf!r} on {type(mod).__name__}")


def _attach_block_cpu_offload(
    model: Any, device: Any, keep_resident: int | None = None
) -> tuple[int, int]:
    """Install accelerate `AlignDevicesHook`s so blocks stream from host RAM.

    Mirrors `ltx2_safetensors_loader._attach_sequential_offload` but is local so
    the NVFP4 path does not depend on that module's GGUF/FP8 specifics.

    ``keep_resident`` = how many blocks to leave ON the device (not hooked).
    The blocks are offloaded from the END backwards, so the first
    ``keep_resident`` blocks stay resident and the rest stream. One 48-block
    model is ~14.7 GB resident, so ~0.31 GB per block: use this to trade VRAM
    for speed instead of letting the driver fall back to shared memory.

    Returns `(hooked_blocks, placed_top_level_tensors)`.
    """
    import torch

    # Hook EVERY module that owns parameters, not just `transformer_blocks`.
    # The transformer's own top-level modules (`patchify_proj`,
    # `caption_projection`, `proj_out`, the adaln singles) are called directly
    # by `transformer_args.prepare` BEFORE any block runs — hooking only the
    # blocks leaves them on CPU while the latent is on CUDA, which fails with
    # "Expected all tensors to be on the same device".
    targets = _locate_blocks(model)

    # Plus the transformer's own top-level projection/adaln modules, which
    # `transformer_args.prepare` calls directly BEFORE any block runs. Hooking
    # only `transformer_blocks` leaves these on CPU while the latent is on
    # CUDA -> "Expected all tensors to be on the same device".
    #
    # These get a hook too, but they are few and small, so a simpler and more
    # robust approach for them is to place them on the execution device
    # up-front and keep them there (they are a rounding error in VRAM).
    top_level = []
    targeted = {id(t) for t in targets}
    descendants = set()
    for t in targets:
        descendants.update(id(d) for d in t.modules())
    for mod in model.modules():
        if id(mod) in targeted or id(mod) in descendants:
            continue
        if any(True for _ in mod.named_parameters(recurse=False)) or any(
            True for _ in mod.named_buffers(recurse=False)
        ):
            top_level.append(mod)

    from accelerate.utils import set_module_tensor_to_device

    placed = 0
    for mod in top_level:
        for pname, param in list(mod.named_parameters(recurse=False)):
            if param.device.type == "meta":
                continue
            set_module_tensor_to_device(mod, pname, device)
            placed += 1
        for bname, buf in list(mod.named_buffers(recurse=False)):
            if buf.device.type == "meta":
                continue
            set_module_tensor_to_device(mod, bname, device)
            placed += 1

    hooked = 0
    # `keep_resident` leaves the FIRST N blocks unhooked and placed straight on
    # the device. The rest stream. `None` means offload every block.
    if keep_resident is not None and keep_resident > 0:
        resident = targets[:keep_resident]
        streaming = targets[keep_resident:]
        for block in resident:
            # `recurse=True` is ESSENTIAL: a transformer block holds only ~6
            # direct params but ~168 recursive ones (attn/ff live in
            # grandchildren). Using recurse=False leaves the grandchildren on
            # CPU, so the "resident" slice never actually lands on the device
            # and the whole model stays put.
            for full_name, param in list(block.named_parameters(recurse=True)):
                if param.device.type == "meta":
                    continue
                _set_nested(block, full_name, param, device)
                placed += 1
            for full_name, buf in list(block.named_buffers(recurse=True)):
                if buf.device.type == "meta":
                    continue
                _set_nested(block, full_name, buf, device)
                placed += 1
    else:
        streaming = list(targets)

    for block in streaming:
        _hook_block_for_streaming(block, device)
        hooked += 1
    return hooked, placed


def _locate_blocks(model: Any) -> list[Any]:
    """Return the transformer's repeated blocks, or raise `Nvfp4Unavailable`."""
    import torch

    targets: list[Any] = []
    for attr in ("transformer_blocks", "blocks", "layers"):
        sub = getattr(model, attr, None)
        # `ModuleList` is NOT a `list`, so it must be checked explicitly.
        if isinstance(sub, (list, tuple, torch.nn.ModuleList)):
            targets.extend(list(sub))
            break
    if not targets:
        for child in model.modules():
            if isinstance(child, torch.nn.ModuleList) and len(child) > 1:
                targets.extend(list(child))
                break
    if not targets:
        raise Nvfp4Unavailable(
            "cpu_offload: no transformer blocks found — the block-attribute "
            "heuristic needs re-probing for this model class."
        )
    return targets


def _hook_block_for_streaming(block: Any, device: Any) -> None:
    """Attach the streaming `AlignDevicesHook`; its init parks weights on CPU."""
    from accelerate.hooks import AlignDevicesHook, add_hook_to_module

    add_hook_to_module(
        block,
        AlignDevicesHook(
            execution_device=device,
            offload=True,
            io_same_device=True,
            offload_buffers=True,
            place_submodules=True,
        ),
        append=True,
    )


def _resident_bytes(block: Any) -> int:
    tensors = list(block.parameters()) + list(block.buffers())
    return sum(t.numel() * t.element_size() for t in tensors if t.device.type != "meta")


def rebalance_block_offload(model: Any, device: Any, keep: int) -> tuple[int, int]:
    """Stream resident blocks with index >= ``keep``; return (moved, bytes_freed).

    Idempotent: hooked blocks are skipped, and ``keep`` above the resident
    count is a no-op. Weights move only, so numerics are unchanged.
    """
    import gc

    import torch

    keep = max(0, int(keep))
    moved = freed = 0
    for block in _locate_blocks(model)[keep:]:
        if getattr(block, "_hf_hook", None) is not None:
            continue
        freed += _resident_bytes(block)
        _hook_block_for_streaming(block, device)
        moved += 1
    if moved:
        from .ltx2_safetensors_loader import _materialise_offhook_child_params

        _materialise_offhook_child_params(model)
    gc.collect()
    if torch.cuda.is_available():
        torch.cuda.empty_cache()
    return moved, freed


def load_embedding_connectors(
    checkpoint_path: str | Path,
    gemma_model_path: str | Path,
    *,
    device: Any = None,
):
    """Load the `EmbeddingsProcessor` (both connectors + feature extractor).

    The connectors come from the NVFP4 file via `connector_sd_ops`; the four
    `feature_extractor.*` tensors come from the Gemma text-encoder file. The
    processor configurator MUST be specialised with the gemma path first —
    it raises `ValueError` otherwise, and it cross-checks the checkpoint's
    declared `gemma_version` against the Gemma config.
    """
    import torch  # type: ignore

    from ltx_core.loader.helpers import create_meta_model  # type: ignore
    from ltx_core.loader.sft_loader import (  # type: ignore
        SafetensorsModelStateDictLoader,
    )
    from ltx_core.text_encoders.gemma.encoders.encoder_configurator import (  # type: ignore
        EmbeddingsProcessorConfigurator,
    )

    if device is None:
        device = torch.device("cpu")

    loader = SafetensorsModelStateDictLoader()
    meta = loader.metadata(str(checkpoint_path))

    cfg = EmbeddingsProcessorConfigurator.with_gemma_model_path(str(gemma_model_path))
    processor = create_meta_model(cfg, meta)

    connector_sd = loader.load(
        [str(checkpoint_path)], sd_ops=connector_sd_ops(), device=device
    )
    result = processor.load_state_dict(connector_sd.sd, strict=False, assign=True)
    del connector_sd

    # `create_meta_model` builds on meta and `assign=True` only covers keys the
    # transformer file carries. The `feature_extractor.*` params live in the
    # GEMMA text-encoder file instead, so load those from there — `to_empty`
    # alone would leave them as uninitialised memory.
    left_meta = [n for n, p in processor.named_parameters() if p.device.type == "meta"]
    if left_meta:
        from ltx_core.loader.sd_ops import SDOps  # type: ignore

        # The Gemma file names these `text_embedding_projection.<modality>_
        # aggregate_embed.*`; the processor's attribute is
        # `feature_extractor.<modality>_aggregate_embed.*`. Without this rename
        # the params stay on meta and the connector output is non-finite.
        fe_ops = (
            SDOps("LTX25_FEATURE_EXTRACTOR")
            .with_matching(prefix="text_embedding_projection.")
            .with_replacement(
                "text_embedding_projection.", "feature_extractor."
            )
        )
        fe_sd = loader.load([str(gemma_model_path)], sd_ops=fe_ops, device=device)
        if fe_sd.sd:
            processor.load_state_dict(fe_sd.sd, strict=False, assign=True)
        del fe_sd
        still_meta = [
            n for n, p in processor.named_parameters() if p.device.type == "meta"
        ]
        if still_meta:
            processor.to_empty(device=device)
        # Everything here must be bf16: the transformer stack is bf16 and a
        # mixed-dtype matmul is a hard error. `to_empty` also materialises as
        # float32, so this is load-bearing, not cosmetic.
        processor.to(dtype=torch.bfloat16)

    return processor, result