# ltx_core 1.1.3 → 1.3.0 — reconciled break inventory

Two independent subagent passes produced conflicting reports. This file reconciles them
against the actual source at `a95ab856bf29407b6b066ede0abe1846050db56c`. **Where they
disagree, the verified finding is recorded here and the loser is marked.** The raw
single-pass version is kept as `ltx_core-1.3.0-break-inventory-raw.md`.

## Discrepancies resolved

### D1. `VideoConditionByLatentIndex` — CONFLICT, resolved as BEHAVIOUR-CHANGED-BUT-SAFE

- Report A claimed: "no longer writes `latent_state.latent`; only `clean_latent` +
  `denoise_mask`" and flagged it as needing verification.
- Report B claimed: "sig unchanged" and filed it under *compatible, no change needed*.

**Verified truth:** Report A is factually right about the code; Report B is wrong to file it
as "no change needed". 1.1.3 (`latent_cond.py`) writes three fields — `latent`,
`clean_latent`, `denoise_mask`. 1.3.0 writes only `clean_latent` and `denoise_mask`. That is
a real behavioural delta.

**But it is safe for this worker**, verified by reading the denoise loop:
- `pipeline_ltx2.py:1582` calls `_renoise_soft_conditioned_tokens`, which rewrites soft
  tokens (`0 < mask < 1`) from `clean_latent` — soft overlaps are re-seeded correctly.
- For hard pins (`strength == 1.0` → mask 0), `_soft_pin_mask` yields pin fraction 1.0, and
  the per-step x0 blend (`pipeline_ltx2.py:1657-1664`) sets `denoised = pin` outright.
- The sigma schedule terminates at 0.0, so the final Euler step fully replaces `latent` with
  the pinned clean value.
- Net effect: the dropped `latent` write is **compensated**; frame-0 i2v anchoring holds.
  No code change required, but re-verify on a real render.

### D2. `transformers` 4→5 — CONFLICT, resolved as RECOMMENDED

- Report A said: keep the 4.x pin; ltx_core's gemma path "does not need 5.x".
- Report B said: ltx_core 1.3.0 is *written for* transformers 5; move to `>=5.8,<5.15`.

**Verified truth:** Report B is right. `encoder_configurator.py:362-380` contains
`_populate_rotary_v5`, whose docstring reads "transformers >=5 layout: single rotary_emb with
per-layer-type buffers". The v5 layout is the primary path, not a fallback. Report A's claim
that the worker "builds `EmbeddingsProcessor` from metadata, so it does not need transformers
5" conflates the configurator with the runtime rotary init.

**Recommendation:** move to `transformers>=5.8,<5.15`. The 4.57 pin exists because
bitsandbytes 0.49 rejects transformers-5's `_is_hf_initialized` kwarg — that is the
diffusers/NF4 path, not the native `pipeline_ltx2` path. Re-verify `Gemma3TextModel` + GGUF
load after the bump.

### D3. `create_meta_model` — AGREED, and it is the dangerous one

Both reports agree; Report A's framing is the one to carry forward: this is a **silent**
break, not a loud one.

`create_meta_model` now calls `configurator.from_metadata(metadata)`; the configurators read
`metadata["config"][...]`. Passing a bare config dict does **not** raise, because the
configurators use `.get("config", {})` with defaults — it silently builds a default-shaped
model and only fails later at the worker's own missing-key check (and for the VAE it may not
fail at all: default `latent_channels=128` matches the real VAE).

**Fix at all 5 call sites** — wrap as `{"config": cfg}`:
`ltx2_conditioning.py:98`, `ltx2_native_loader.py:339`, `ltx2_safetensors_loader.py:673`,
`ltx2_upsampler.py:59`, `pipeline_ltx2.py:1975`.

### D4. `EmbeddingsProcessorConfigurator` — AGREED

`from_config` removed. Needs `.with_gemma_model_path(<gemma_dir>)` first (raises
`ValueError` if unset, `encoder_configurator.py:85-89`), then `.from_metadata({"config": cfg})`.

## Confirmed hard breaks

| worker symbol | file:line | status | fix |
|---|---|---|---|
| `SpatialTilingConfig`, `TemporalTilingConfig` | `pipeline_ltx2.py:813-817` | REMOVED | `TileSizeConfig` + `DimensionSizeConfig` from `ltx_core.tiling` |
| `TilingConfig(spatial_config=, temporal_config=)` | `pipeline_ltx2.py:855` | kwargs gone; now alias `TileSizeConfig \| TileCountConfig` | build `TileSizeConfig(frames=DimensionSizeConfig(...), height=..., width=...)` |
| `BatchedPerturbationConfig.empty(batch_size=1)` | `pipeline_ltx2.py:1591` | needs `num_blocks` | `empty(1, transformer.num_blocks, device, dtype)` |
| `EmbeddingsProcessorConfigurator.from_config` | `ltx2_native_loader.py:565` | REMOVED | see D4 |
| `create_meta_model(..., bare_dict)` | 5 sites | SILENT | see D3 |
| `av` | — | new hard import-time dep (`color.hlg`) | add to extra |

## Confirmed compatible (no change)

`LTXModel`, `LTXModelConfigurator`, `LTXVideoOnlyModelConfigurator`, `Modality`,
`EMBEDDINGS_PROCESSOR_KEY_OPS`, `SafetensorsStateDictLoader.load`, all of `loader/sd_ops.py`
(incl. `LTXV_LORA_COMFY_RENAMING_MAP`), `VideoEncoderConfigurator`,
`VideoDecoderConfigurator`, `VideoEncoder`, `VideoDecoder.decode_video`,
`get_video_chunks_number`, `enable_memory_efficient_decode`,
`VideoConditionByReferenceLatent`, `VideoConditionByKeyframeIndex`, `LatentState` (new
optional fields appended, positional order unchanged), `VideoLatentShape`, `VideoPixelShape`,
`VideoLatentPatchifier`, `EulerDiffusionStep`, `LTX2Scheduler.execute`, `to_denoised`,
`VideoLatentTools`, `upsample_video`.

## Dependency floors

- `transformers>=5.8.0,<5.15` — see D2. Forced only if `--no-deps` is dropped; the worker
  installs ltx-core `--no-deps`, so the pin is a deliberate choice.
- `torch~=2.7` means `>=2.7,<3` — torch 2.11.0+cu128 satisfies it. **Not** a downgrade.
- Add to the worker extra: `av`, `torchvision`, `torchaudio`. `scipy` already present.

## New 1.3.0 capabilities worth using

`block_streaming/` (`StreamingModelBuilder` — stream 19B blocks from RAM/disk, the big VRAM
win), `quantization/nvfp4/` + `quantization/blockwise/`, `model/disposable.py`
(`Disposable.dispose()` — cleaner VRAM release than `evict_models`/`gc.collect`),
`allocator_trim_strategy.py` (`DEFER` keeps the allocator warm across scenes),
`model/video_vae/keyframes.py` (`DecodeKeyframes` — decode anchored on encoded keyframe
planes), `conditioning/types/keyframe_slots.py` (`VideoGeneratedKeyframeSlots` — model
generates mid-clip keyframes), `model/video_vae/transformer/` (`DiffVAEMode`, `BLACKWELL_DSL`
for RTX 50), `tiling.AUTO_TILING`, `devices.py`, `duration_head/`, `color/` + `hdr.py`,
`multigpu/`.

## Untouched by the upgrade

`ltx2_multiscene.py`, `ltx2_metadata.py`, `gguf_loader.py`, `pipeline_diffusers.py`,
`pipeline_ltxv097.py` — zero `ltx_core` imports.

## Open verification items

1. D1 — confirm frame-0 i2v anchoring still holds on a real render (reasoning says it does;
   only a render proves it).
2. D2 — confirm `Gemma3TextModel` + GGUF still loads under transformers 5.14.1.
3. Whether the Kijai 19B GGUF config sets `use_keyframes_abs_pos_embedding` (decides if
   `VideoGeneratedKeyframeSlots` is usable).
4. Whether the worker's `real_missing` check actually catches the D3 bare-dict case.