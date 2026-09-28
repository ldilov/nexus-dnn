# ltx_core 1.1.3 → 1.3.0 upgrade breakage report

Baseline: installed `ltx_core` 1.1.3 (`worker/.venv/.../ltx_core`)
Target: LTX-2 @ `a95ab856bf29407b6b066ede0abe1846050db56c` (`packages/ltx-core`, version 1.3.0)
Method: tree diff + symbol existence/signature probes executed against the target source with the worker's own interpreter (torch 2.11.0+cu128).

All "status" entries below were verified by import/signature probe, not by reading alone.

## Breaks, grouped by worker file

### `pipeline_ltx2.py`

| worker symbol | old ltx_core location | 1.3.0 status | minimal fix |
|---|---|---|---|
| `SpatialTilingConfig`, `TemporalTilingConfig` (import, L813-817) | `ltx_core.model.video_vae` | **REMOVED** — probe: `hasattr(vv,'SpatialTilingConfig') == False` | Delete the two names from the import; build one `TileSizeConfig` from `DimensionSizeConfig(frames=..., height=..., width=...)` and pass `tiling_config=` directly. |
| `TilingConfig(spatial_config=…, temporal_config=…)` (L855) | `ltx_core.model.video_vae` | **signature-changed** — `TilingConfig` is now the alias `TileSizeConfig \| TileCountConfig` (`tiling.py:915`); no `spatial_config`/`temporal_config` kwargs | `TileSizeConfig(frames=DimensionSizeConfig(tile_size=tf, overlap=ov), height=DimensionSizeConfig(...), width=DimensionSizeConfig(...))`. Sizes are now **pixel/frame** units and are converted to the latent grid internally via `to_splitters(scale_factors)` (`tiling.py:855`), so the worker's own `/32`,`/8` snapping can stay but is no longer required. |
| `BatchedPerturbationConfig.empty(batch_size=1)` (L1591) | `ltx_core.guidance.perturbations` | **signature-changed** — probe: `TypeError: empty() missing 1 required positional argument: 'num_blocks'`; new sig `(batch_size, num_blocks, device=None, dtype=None)` (`perturbations.py:135`) | `BatchedPerturbationConfig.empty(1, transformer.num_blocks, device, torch.bfloat16)`. `PerturbationType` also became an `IntEnum` with reordered values (`perturbations.py:8`) — the worker only uses `.empty()`, so no other change. |
| `LatentState(...)` hand-built (L1558, L1679) | `ltx_core.types` | **signature-changed (additive)** — 4 new fields: `keyframes_mask`, `generated_keyframe_layout`, `generated_keyframes`, `frozen` (`types.py:263-271`). Probe: the worker's 5-kwarg call still constructs. | No code change needed to *construct*, but `keyframes_mask` stays `None`, so the model's keyframe absolute-pos embedding is never applied. To match reference behaviour set `keyframes_mask = tools.create_initial_state(...).keyframes_mask` (or call `tools._first_frame_keyframes_mask`) and thread it into both `LatentState` and `Modality`. |
| `Modality(...)` (L1613-1622) | `ltx_core.model.transformer.modality` | **signature-changed (additive)** — new `keyframes_mask: Tensor\|None = None` field (`modality.py:63`) | Add `keyframes_mask=` to the `Modality` construction; `None` is tolerated (`transformer_args.py:37` short-circuits). |
| `tools.clear_conditioning(final_state)` (L1687) | `ltx_core.tools` | **semantics-changed** — now calls `extract_generated_keyframes` and carries `keyframes_mask`/`frozen`/`generated_keyframes` through (`tools.py:92-118`) | No change; behaviour-compatible for the worker's non-slot states. |
| `VideoLatentTools(patchifier=…, target_shape=…, fps=…)` (L1528) | `ltx_core.tools` | same signature (`tools.py:128-137`) | none |
| `VideoDecoderConfigurator` via `create_meta_model(VideoDecoderConfigurator, vae_config)` (L1975) | `ltx_core.model.video_vae` | **semantics-changed** — `create_meta_model` now calls `configurator.from_metadata(metadata)` (`helpers.py:91`) and the configurator reads `metadata["config"]["vae"]` (`model_configurator.py:247`). `from_config` is **gone** from every configurator. | Wrap the arg: `create_meta_model(VideoDecoderConfigurator, {"config": vae_config})`. Passing the bare dict silently succeeds but falls through to `{}` → **default-shaped model**, which then fails the worker's own `real_missing` check. |
| `decoder.decode_video(latent, tiling_config=…)` (L2019) | `ltx_core.model.video_vae.video_vae` | **signature-changed (additive)** — added `generator=None`, kw-only `keyframes=None` (`video_vae.py:527-534`); `VideoDecoder` is now a `Protocol` implemented by `ConvVideoDecoder`/`DiffusionVideoDecoder` | none for the existing call. |
| `enable_memory_efficient_decode(decoder)` (L2012) | `memory_efficient_decode` | **semantics-changed** — docstring now requires weights loaded with `CHANNELS_LAST_3D_WEIGHTS` chained into sd_ops or the op is a no-op/incorrect (`memory_efficient_decode.py:19-33`) | Chain `VAE_DECODER_COMFY_KEYS_FILTER` + `CHANNELS_LAST_3D_WEIGHTS` into one `SDOps` and load through the loader instead of the worker's manual `k[len("decoder."):]` slicing. |
| `EulerDiffusionStep`, `VideoLatentPatchifier`, `LTX2Scheduler`, `to_denoised`, `VideoLatentShape` | — | **same** (patchifiers.py byte-identical; `LTX2Scheduler.execute` unchanged) | none |

### `ltx2_conditioning.py`

| worker symbol | old location | 1.3.0 status | minimal fix |
|---|---|---|---|
| `create_meta_model(VideoEncoderConfigurator, vae_config)` (L98) | `ltx_core.loader.helpers` | **semantics-changed** (same as decoder, above) | `create_meta_model(VideoEncoderConfigurator, {"config": vae_config})` |
| `VideoConditionByLatentIndex(latent, strength, latent_idx)` (L201, L224) | `conditioning.types.latent_cond` | **semantics-changed** — no longer writes `latent_state.latent`; only `clean_latent` + `denoise_mask` (`latent_cond.py:37-40`) | The worker's own `_renoise_soft_conditioned_tokens` already re-seeds `latent` from `clean_latent`, so behaviour is preserved for `strength<1`. For `strength==1.0` the mask is 0 and the pin is exact. **Verify** the i2v frame-0 anchor still holds, since the old in-place `latent` write is gone. |
| `VideoConditionByReferenceLatent(latent, downscale_factor, strength)` (L242) | `conditioning.types.reference_video_cond` | **signature-changed** — new `temporal_scale_factor: int = 1` param inserted before `strength` (`reference_video_cond.py:37`); appends zeros to `latent` (`:47-52`) | Keyword-only call is already safe; the worker's `downscale_factor=1, strength=…` still binds correctly. Optional: pass `temporal_scale_factor` for lower-fps refs. |

### `ltx2_native_loader.py`

| worker symbol | old location | 1.3.0 status | minimal fix |
|---|---|---|---|
| `create_meta_model(configurator, config)` (L339) | `ltx_core.loader.helpers` | **semantics-changed** | `create_meta_model(configurator, {"config": config})` |
| `EmbeddingsProcessorConfigurator.from_config(config)` (L565) | `text_encoders.gemma` | **REMOVED** — probe: `hasattr(...,'from_config') == False` | Two changes: (a) specialize first — `EmbeddingsProcessorConfigurator.with_gemma_model_path(<gemma dir>)` (`encoder_configurator.py:79`), which now raises `ValueError` if unset; (b) call `.from_metadata({"config": config})`. |
| `SafetensorsStateDictLoader` (L552, L569) | `loader.sft_loader` | **same** | none |
| `LTXModelConfigurator` / `LTXVideoOnlyModelConfigurator` | `model.transformer.model_configurator` | **signature-changed** — `from_metadata(metadata, ops=DEFAULT_TRANSFORMER_OPS)`; `attention_type=` replaced by `ops=` (`model_configurator.py:19`) | none if called through `create_meta_model` with the wrapped dict. |

### `ltx2_safetensors_loader.py`

| worker symbol | old location | 1.3.0 status | minimal fix |
|---|---|---|---|
| `create_meta_model(configurator, config)` (L673) | `ltx_core.loader.helpers` | **semantics-changed** | `create_meta_model(configurator, {"config": config})` |

### `ltx2_upsampler.py`

| worker symbol | old location | 1.3.0 status | minimal fix |
|---|---|---|---|
| `create_meta_model(LatentUpsamplerConfigurator, config)` (L59) | `ltx_core.loader.helpers` | **semantics-changed** | `create_meta_model(LatentUpsamplerConfigurator, {"config": config})` |
| `upsample_video(x, video_encoder, upsampler)` (L112) | `model.upsampler.model` | **same** (byte-identical) | none |

### `ltx2_multiscene.py`, `ltx2_metadata.py`

No direct `ltx_core` imports — they inherit the `pipeline_ltx2` / `ltx2_conditioning` breaks. `ltx2_metadata.py` is pure stdlib and unaffected.

## Packaging / dependency breaks

| item | status | minimal fix |
|---|---|---|
| `av` | **new hard dep** — `ltx_core.color.hlg` imports `av` at module load, and `model/video_vae/__init__` → `diffusion_video_decoder` → `diffusion_tiling` → `color → hlg` pulls it in. Verified: importing `ltx_core.model.video_vae` on the current venv fails `ModuleNotFoundError: No module named 'av'` until installed. | Add `"av"` to the worker's `diffusers` extra (it is `--no-deps`, so nothing pulls it). |
| `transformers` 4.x → 5.x | **forced by ltx_core's own pyproject**: `transformers>=5.8.0,<5.15` (was `>=4.52`). Not forced by any import the worker uses — verified: `Gemma3TextModel`, `GemmaTokenizerFast`, `Gemma3Processor`, `AutoModelForImageTextToText` all still exist on 5.14.1. | **Confirmed the worker's stated blocker is real**: bnb 0.49.2 `Params4bit.__new__` has no `_is_hf_initialized` kwarg and transformers 5 `core_model_loading.set_param_for_module` sets that attribute — probe: `TypeError: Params4bit.__new__() got an unexpected keyword argument '_is_hf_initialized'`. Options: (a) keep `--no-deps` and let the worker's `transformers>=4.52,<5.0` pin win (ltx_core's own gemma path is only used for `EmbeddingsProcessor`, which the worker builds from metadata — it does not need 5.x); (b) bump transformers to `>=5.8,<5.15` and bump bitsandbytes past the fix. **Not verified which bnb release fixes it.** |
| `torchvision` | new dep in ltx_core pyproject (Gemma-4 processor). | already in the worker's extra. |
| `mps-sdpa` | macOS-arm64 marker only. | no action on Windows. |
| `torch~=2.7` | unchanged; keep `--no-deps`. | none |
| `scipy` | still imported by `components/schedulers.py:5` — the explicit pin is still required. | none |
| `requires-python` | `>=3.10` (was `>=3.10`). | none |

## New capabilities worth using

- **`conditioning/types/keyframe_slots.py` — `VideoGeneratedKeyframeSlots`**: appends *generated* single-pixel-frame slots (not given content) so the model synthesises extra keyframes mid-clip and conditions the rest on them. Directly relevant to character continuity — the strongest new i2v lever. Requires a checkpoint with `use_keyframes_abs_pos_embedding`; the Kijai 19B distilled likely lacks it (unverified).
- **`conditioning/types/mask_cond.py` — `VideoConditionByMask`**: per-region inpainting/conditioning over a latent-space mask — lets you pin a character's region across a scene instead of the whole frame.
- **`model/video_vae/keyframes.py` — `DecodeKeyframes`**: `decode_video(..., keyframes=…)` anchors decode on already-encoded planes, killing the decode-side identity drift the worker currently fights with pin masks.
- **`decode_single_frames(latents)`** (`video_vae.py:542`): decodes each latent as its own one-frame clip — the correct way to decode generated keyframe slots without causal bleed.
- **`model/disposable.py` — `Disposable.dispose()`**: release params to meta without wiping module-ops state. Cleaner than the worker's `evict_models`/`gc.collect` dance; `LTXModel`, `LatentUpsampler`, `VideoEncoder` all mix it in.
- **`allocator_trim_strategy.py` — `AllocatorTrimStrategy.TRIM|DEFER`**: controls whether a block returns memory to the OS or keeps the allocator warm — directly useful for the worker's multi-scene VRAM staging.
- **`model/video_vae/transformer/` (`DiffVAEMode`, `apply_diffvae_mode`)**: neighbourhood-attention diffusion VAE decoder, lower VRAM than conv decode at high res.
- **`block_streaming/` — `StreamingModelBuilder`**: streams transformer blocks from safetensors one at a time (RAM or disk source). A real alternative to the worker's GGUF-in-VRAM approach for the 19B.
- **`quantization/nvfp4/` and `quantization/blockwise/`**: NVFP4 and blockwise FP8/FP6 policies via `QuantizationPolicy` — native quantisation that does not need the diffusers GGUF reader. Requires the separate `ltx-kernels` package built on a CUDA host.
- **`multigpu/`**: sequence-parallel transformer, tiled data-parallel, distributed VAE decoder, sharded state dict — only relevant if the DGX Spark path goes multi-device.
- **`devices.py`**: centralized CUDA/MPS/CPU detection + `highest_precision_float` — replaces ad-hoc `torch.cuda.is_available()` probes.
- **`color/` + `hdr.py`**: GPU RGB→YUV420 packing and LogC3/ACEScct HDR transfers — bypasses the worker's PNG-sequence → ffmpeg path.
- **`duration_head/`**: predicts shot duration from connector outputs without running diffusion — useful for multi-scene planning.
- **`EulerAncestralDiffusionStep`** (`diffusion_steps.py:43`): SDE/ancestral Euler step with `eta` — a sampling option the worker's fixed distilled schedule does not currently offer.
- **`tiling.AUTO_TILING` / `PipelineTiling`**: sentinel letting ltx_core pick a DiffVAE-aware tiling default instead of the worker's hand-tuned 16 GiB constants.

## Renamed / moved / removed modules (worker-relevant)

- **Removed**: `model/video_vae/tiling.py` (→ `ltx_core/tiling.py`), `text_encoders/gemma/config.py`, `quantization/trtllm_scaled_usable.py`.
- **Renamed**: `ModelConfigurator.from_config` → `from_metadata` on every configurator; `read_model_config` semantics split into `read_model_config` (returns `metadata["config"]`) + `read_model_metadata`; `GemmaTextEncoder` → `LTXGemmaTextEncoder`; `VideoDecoder` class → `Protocol` with `ConvVideoDecoder`/`DiffusionVideoDecoder` impls; `EmbeddingsProcessorConfigurator` now needs `with_gemma_model_path`.
- **New modules**: `allocator_trim_strategy`, `color/`, `devices`, `duration_head/`, `multigpu/`, `block_streaming/`, `quantization/nvfp4/`, `quantization/blockwise/`, `model/disposable`, `model/video_vae/transformer/`, `conditioning/types/{mask_cond,keyframe_slots}.py`, `loader/attention_ops.py`, `model/video_vae/{keyframes,diffusion_tiling,diffusion_video_decoder}.py`.

## The one change that will bite hardest

`create_meta_model` + every configurator switched from `from_config(config)` to `from_metadata(metadata)` where the configurator reads `metadata["config"]`. The worker passes a **bare** config dict at 5 call sites. Because the configurators use `.get("config", {})` with defaults, a bare dict **does not raise** — it silently builds a default-shaped model and only fails later at the worker's own missing-key check. Fix all 5 by wrapping: `{"config": cfg}`.

## Not verified / flagged as speculation

- Whether the Kijai `ltx-2-19b-distilled_Q4_K_M` GGUF config sets `use_keyframes_abs_pos_embedding` (decides if `VideoGeneratedKeyframeSlots` is usable).
- Which bitsandbytes release (if any) is transformers-5 compatible.
- Whether the worker's `real_missing` check actually catches the bare-dict default-model case for the VAE (default `latent_channels=128` matches the real VAE, so it may pass silently and produce subtly wrong decode).