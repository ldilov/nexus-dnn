---
title: 'LTX-2.5 NVFP4 runtime for nexus-video-ltx23'
type: 'feature'
created: '2026-09-23'
status: 'ready-for-dev'
review_loop_iteration: 0
followup_review_recommended: false
context:
  - '{project-root}/AGENTS.md'
  - '{project-root}/.claude/rules/host-extension-boundary.md'
  - '{project-root}/docs/research/continuity-studio-v2/checkpoint.md'
  - '{project-root}/docs/research/continuity-studio-v2/verification/ltx_core-1.3.0-migration-patch-list.md'
  - '{project-root}/docs/research/continuity-studio-v2/verification/iclora-integration-recipe.md'
warnings: []
deferred: []
---

<intent-contract>

## Intent

**Problem:** `extensions/builtin/nexus-video-ltx23` renders LTX-2.3 through a hand-rolled
safetensors/GGUF loader and its own FP8 code. The user wants the extension reworked onto
**LTX-2.5 as a first-class runtime profile**, using the upstream **native NVFP4** quantisation
policy (the user does not trust our bespoke loader), running on the local RTX 5070 Ti
(16 GB VRAM / 96 GB RAM). Today the extension cannot reach LTX-2.5 at all, and its pinned
`ltx-core` is 1.1.3 while the target tree is 1.3.0.

**Approach:** bump the worker's `ltx-core` pin to the v1.3.0 commit, apply the inventoried
1.1.3→1.3.0 API migrations, add a new `rtx50-ltx25-nvfp4` backend profile that installs the
already-verified LTX-2.5 split pack, and route the transformer construction through
`ltx_core.quantization".replace("zation","zation".replace("zation","zation"))

## Boundaries & Constraints

**Always:**
- The host (`crates/nexus-*`, `apps/web` outside the generic renderer) gains **zero**
  LTX-2.5-specific code; all change stays inside `extensions/builtin/nexus-video-ltx23`.
- `ltx-core` stays installed `--no-deps` (its `torch~=2.7` pin would otherwise downgrade the
  worker's cu128 torch, which sm_120 requires).
- NVFP4 goes through `ltx_core.quantization.nvfp4`, never a re-implementation.
- Every existing profile (`rtx50-fp8`, `rtx50-ltx2-gguf`, `rtx50-ltxv097-gguf`, …) keeps working.
- A new profile is declared in **all 8** coordinated places (see Code Map) or conformance fails.
- Load weights with `strict=False, assign=True` — upstream's own contract
  (`single_gpu_model_builder.py:75-119`); the state dict legitimately carries 258 extra
  connector tensors that the transformer configurator does not own.

**Never:**
- Never treat the `ltx_pipelines` streaming guard (`blocks.py:384-388`) as authoritative — it
  only rejects non-fp8-cast under CPU offload, and the worker uses the non-streaming builder.
- Never pass a bare config dict to `create_meta_model` (builds a default-shaped model).
- Never download the dev transformer or the DiffVAE for the 16 GB path.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|---|---|---|---|
| HAPPY_PATH | profile `rtx50-ltx25-nvfp4`, weights present, 5070 Ti | NVFP4 transformer loads, one i2v clip renders | No error expected |
| CKPT_MISSING | profile selected, weights absent | `model_missing` failure category + installer hint | structured error, no crash |
| KERNELS_MISSING | `ltx_kernels` falls to import (cp311 vs py3.12) | error names `ltx-kernels` + the ABI mismatch | structured error, not bare ImportError |
| OLD_PROFILE | render on `rtx50-fp8` after the pin bump | unchanged behaviour | No error expected |
| ICLORA_FUSE | IC-LoRA present | fuses via `policy.fuse_rule` (`_nvfp4_fuse`) | structured error |

</intent-contract>

## Code Map

Anchors read directly; `file:line` current as of `6a3fd07b`.

**Pin + deps**
- `worker/pyproject.toml:87` — `ltx-core @ git+...@1799988` → `@a95ab856`;
  `uv.lock:379,381,488` must be regenerated. `requires-python = ">=3.11,<3.13"` (`:5`).
- **PYTHON ABI BLOCKER:** built kernels are `*.cp311-win_amd64.pyd` while `worker/.venv` is
  **3.12.11**, so `import ltx_kernels` fails there. Resolve by moving the worker to 3.11
  (`scratch/ltx25/kvenv` is a proven working 3.11 env) or rebuilding the `.pyd` for 3.12.

**API migrations — follow `verification/ltx_core-1.3.0-migration-patch-list.md` (F1–F10) verbatim.**
- `ltx2_conditioning.py:98`, `ltx2_native_loader.py:339`, `ltx2_safetensors_loader.py:673`,
  `ltx2_upsampler.py:59`, `pipeline_ltx2.py:1975` — wrap config as `{"config": cfg}`.
- `ltx2_native_loader.py:516,520-523,540,565` — `EmbeddingsProcessorConfigurator` needs
  `.with_gemma_model_path(...)` then `.from_metadata({"config": cfg})`; thread `gemma_dir`
  from `pipeline_ltx2.py:377`.
- `pipeline_ltx2.py:813-817,832-835,847-850,852-855` — tiling → `TileSizeConfig` with per-axis
  `DimensionSizeConfig` (wrong shape ⇒ `AttributeError: ... 'is_tiled'` *after* eviction).
- `pipeline_ltx2.py:1591` — `BatchedPerturbationConfig.empty(1, transformer.num_blocks, dev, dtype)`.

**NVFP4 seam — MEASURED WORKING (checkpoint 07:20 / 07:55), do not re-derive**
```python
from ltx_core.quantization.nvfp4 import build_nvfp4_prequant_policy
pol = build_nvfp4_prequant_policy(ckpt)                     # ActScale.STATIC default
sd_ops = SDOps(name="chain", mapping=(*LTXV_MODEL_COMFY_RENAMING_MAP.mapping,
                                      *pol.sd_ops.mapping))  # chain MANDATORY
model  = create_meta_model(LTXModelConfigurator, md, pol.module_ops)
model.load_state_dict(sd.sd, strict=False, assign=True)
```
`pol.sd_ops` is **value-only** (0 `ContentMatching`) ⇒ `apply_to_key` returns `None` for every
key and `sft_loader.load` silently skips every tensor unless chained.

**Two-model split (critical):** the NVFP4 file holds the transformer **and** both
`{video,audio}_embeddings_connector.*`; only 4 `feature_extractor.*.{weight,bias}` come from
the Gemma file. Remap `model.diffusion_model.{video,audio}_embeddings_connector.` →
`{video,audio}_connector.` (258 tensors, verified).

**Profile declaration sites — all 8 must agree**
1. `manifest.yaml:182`-style block · 2. `backends/<slug>/{backend-runtime,models,versions}.yaml`
· 3. `rust/src/runtime_selection.rs:12` `PROFILES` · 4. `:67` `resolve_runtime_id`
· 5. `:109` `default_offload_mode_for_profile` · 6. `:149` `default_quant_for_profile`
· 7. `rust/src/profile_install.rs` `profile_repo` · 8. `worker/src/ltx_video_worker/installer.py:50,64`
`PROFILE_REPO`/`PROFILE_MULTI_REPO`. UI: `web/src/App.tsx:362-382` runtime `<select>`;
`api.rs` `profile_id` cap 32 chars (`rtx50-ltx25-nvfp4` = 17 ✓).

## Tasks & Acceptance

**Execution:**
- `worker/pyproject.toml` — pin `1799988` → `a95ab856`, add `av`/`scipy`, regenerate `uv.lock`.
- `worker/src/ltx_video_worker/*.py` — apply F1–F10 — restores a runnable surface.
- `worker/src/ltx_video_worker/ltx25_nvfp4_loader.py` (new) — NVFP4 policy, chained sd_ops,
  connector split — the native quant path.
- `backends/rtx50-ltx25-nvfp4/**` + the 8 declaration sites — exposes the profile.
- `worker/tests/test_ltx25_nvfp4_loader.py` (new) — pins the chain + split behaviour.

**Acceptance Criteria:**
- Given the new profile and the downloaded weights, when a render runs, then a playable MP4 exists.
- Given `rtx50-fp8` selected, when a render runs, then prior behaviour is unchanged.
- Given an unchained `policy.sd_ops`, when loading, then 0 tensors load — asserted by a test.

## Verification

**Commands:**
- `extensions/builtin/nexus-video-ltx23/worker/.venv/Scripts/python.exe -q -m pytest worker/tests` — all pass.
- `cargo test -p <ltx23 ext crate> --test backend_runtime_conformance_test` — passes.
- `scratch/ltx25/gpu_smoke.py` — expected `FORWARD OK`, finite output.
- `just dist-check` — no stale committed dist.

**Manual checks:**
- A real 1-clip i2v render on the 5070 Ti produces a playable MP4.

## Design Notes

The NVFP4 seam was proven end-to-end before this spec was written: policy build, 1176
`NVFP4Linear` swaps, 7877-tensor load, `missing=0`, IC-LoRA fused via `_nvfp4_fuse`, and a real
GPU forward pass with finite output. This spec is *integration*, not research — do not
re-derive the seam and do not "simplify" the sd_ops chain away.

VRAM: peak 18.72 GB occurs during load (stage via host RAM); resident is 14.69 GB against a
16.3 GB card, so rendering must lean on the worker's existing segment/eviction machinery.