# TRELLIS2 Face/Geometry Refine — Implementation Plan

**Date:** 2026-06-26
**Branch:** feature/trellis2-extension
**Goal:** Add a "Refine" pass to the trellis2 extension that re-synthesizes mesh **geometry** at high resolution (1024) conditioned on the source image (+ optional face crop), recovering the melted/mushy face that the single base pass starves of voxel budget.

All work lives under `extensions/builtin/trellis2/` -> host-extension boundary clean by construction.

## Why geometry, not texture

The melted face is a **geometry** problem: base pass runs sparse structure at 64/512 res; a face on a full-body image gets a handful of voxels -> mush. `refine_mesh` re-encodes the finished mesh to SLAT, then re-samples **shape** SLAT at 1024 (up to 1536) conditioned on the image -> ~16x voxel budget on the face. Feeding a high-res face crop as a 2nd conditioning view (`max_views`) biases the new detail toward the face. The already-vendored `Trellis2TexturingPipeline` only refines **texture** (color projected on the same melted geometry) - insufficient for this.

Expectation to set with user: refine improves face structure markedly, not guaranteed perfect; face-crop view helps most; heavier VRAM + slower than base.

## Key research facts (verified)

- Native deps `o_voxel`, `cumesh`, `flex_gemm`, `nvdiffrast`, `utils3d` ARE vendored as sm_121 aarch64 wheels (`binaries/linux-aarch64/`), declared in worker `pyproject.toml` `[trellis]` extra, installed in the GB10 worker venv. (Agent-1's "absent" was a source-tree-only search miss.)
- The vendored `Trellis2TexturingPipeline` (`worker/src/trellis2/pipelines/trellis2_texturing.py`) already: `import o_voxel`/`cumesh` (L11-12), registers `shape_slat_encoder` (L33), has `preprocess_mesh` (L106) + `encode_shape_slat` (L183, o_voxel `mesh_to_flexible_dual_grid` L201 + `shape_slat_encoder` L218-219). Proven live.
- Vendored `Trellis2ImageTo3DPipeline` (`.../trellis2_image_to_3d.py`) registers `shape_slat_flow_model_512/1024` + `tex_slat_flow_model_512/1024` (L34-38), has `shape_slat_sampler`, `decode_shape_slat`, `decode_tex_slat`, `get_cond`, `sample_tex_slat`. Full `microsoft/TRELLIS.2-4B` repo is downloaded (manifest `model_trellis`, full snapshot) so high-res shape flow weights are on disk; `default_pipeline_type='1024_cascade'` already uses them.
- Vendored pipelines are **EAGER**: models live in `self.models` dict, moved per-call with `.to(device)`/`.cpu()` gated on `self.low_vram`. NO `load_*`/`unload_*`/`keep_models_loaded`/`self.path`. Upstream `refine_mesh`/`sample_mesh_slat` use the lazy idiom -> must be rewritten to eager.
- `refine_mesh` upstream: `docs/research/comfyui-trellis2-upstream/ComfyUI-Trellis2-main/trellis2/pipelines/trellis2_image_to_3d.py:3499`. `sample_mesh_slat`: `:3403`. ComfyUI node params: `nodes.py:2669` (`Trellis2MeshRefiner`).

## Wiring map (mirror generate_3d)

Existing generate path: UI button -> `POST /generate/start` -> `render.rs:start_impl` -> `dispatcher.rs:spawn_generation` -> `client.call_long_running(methods::GENERATE_START)` -> worker `_generate_start`->`generate_real` -> notifications `trellis2.generate.{progress,done,error}`.

**Decision: reuse `trellis2.generate.*` NOTIFICATION names** (so dispatcher/SSE/`reduceFrame`/`node_events` need no changes). Add only a new **request** method `trellis2.refine.start`.

Jobs table `ext_trellis2__generation_jobs` already stores `input_image_ref` + `output_glb_ref` (`storage/migrations/001_generation_jobs.sql`) -> no migration needed for minimal path.

## Tasks (dependency order)

### T1 - Worker pipeline port (keystone)
File: `worker/src/trellis2/pipelines/trellis2_image_to_3d.py`
1. Add `'shape_slat_encoder'` to this pipeline's `model_names_to_load` (already downloaded; texturing proves it loads). Wire `shape_slat_encoder` in `from_pretrained` if it's constructed there (mirror how texturing builds it; if base from_pretrained auto-loads from config model list, just adding the name suffices).
2. Port `preprocess_mesh` + `encode_shape_slat` (copy from `trellis2_texturing.py:106,183` verbatim - same base class, same eager idiom).
3. Port `sample_mesh_slat` from upstream `:3403`, **eager-adapted**:
   - Replace `self.load_shape_slat_decoder()` / `unload_*` with the existing eager `.to()/.cpu()` pattern used in `decode_shape_slat`/`sample_sparse_structure`.
   - Drop `keep_models_loaded` branches.
   - `_cleanup_cuda` / `_cond_cpu`: add tiny helpers (torch.cuda.empty_cache + gc.collect; move cond dict tensors to cpu) or inline.
4. Port `refine_mesh` from upstream `:3499`, eager-adapted, single-image OR list cond. Keep resolution arg {512,1024,1536}, default 1024. Replace all `load_*/unload_*` with eager moves; drop `keep_models_loaded`. For `get_cond` drift: vendored `get_cond(image, resolution, include_neg_cond=True)` lacks `max_views` - port the upstream `max_views` handling into vendored `get_cond` OR pre-cap the image list before calling (simpler: cap list to max_views in refine_mesh, call get_cond without max_views).
5. Imports to add: `trimesh`, `gc`, `random` (if seed_all needed; or reuse existing seed helper), `from .. import models` only if needed (eager likely doesn't).
6. Add a thin public entry used by the worker, e.g. keep `refine_mesh` returning the same mesh object shape `run()` returns (so `_to_glb` works unchanged).

### T2 - Worker RPC/handler/params/fake
- `rpc.py` (Methods): add `REFINE_START = "trellis2.refine.start"`, `REFINE_CANCEL`.
- `params.py`: `validate_refine_params` mirroring `validate_generate_params`; require `mesh`/`mesh_path` (new) + `image`/`image_path` + `output_path`; reuse guidance/int helpers; expose shape+texture sampler params + `resolution` (512/1024/1536) + `max_views` + `generate_texture_slat` + `dino_*`.
- `pipeline_trellis2.py`: `refine_real(...)` mirroring `generate_real:154` - load image-to-3d pipeline (reuse `_load_pipeline`), `trimesh.load(mesh_path)`, call `pipeline.refine_mesh(mesh, image, ...)`, then existing `mesh.simplify(NVDIFFRAST_FACE_LIMIT)` -> `_to_glb` -> export -> metadata -> ARTIFACT_CREATED/MEMORY_STATS. Register `_refine_start` in `register_trellis2_handlers`. Same DONE emission.
- `pipeline_fake.py`: register `trellis2.refine.start` + a fake refine mirroring `generate_fake_e2e` (copy an input GLB to output_path so fake E2E passes).

### T3 - Rust route + dispatcher
- `backend_client.rs:methods`: add `REFINE_START`/`REFINE_CANCEL`.
- `render.rs`: add `POST /refine/start` (+ cancel) mirroring `start`/`start_impl`. Request struct adds `mesh: String` (GLB ref). In `prepare_params`-equivalent, resolve the mesh ref via `media::resolve_under_root` (rejects `..`/absolute - security-load-bearing) and inject absolute `mesh` path host-side; same output_path injection + client-path stripping as generate (CRIT-1 guard).
- `dispatcher.rs`: parameterize `spawn_generation` with the RPC method name (currently hardcodes `methods::GENERATE_START` at `:267`) OR add `spawn_refine` twin. Reuse shared jobs storage + terminal-frame/DONE filter (notification names shared).
- `router/mod.rs`: merge refine routes into `build_router` + advertise in `http_routes()`.

### T4 - Operator + manifest
- `operators/refine_3d.yaml`: id `trellis2.refine_3d`, `execution.mode: job`, inputs `image` (req) + `mesh` (req, string) + tunables (resolution, max_views, guidance, generate_texture_slat), outputs `mesh_glb` + `metadata_json`, gpu resources.
- `manifest.yaml`: add `operators/refine_3d.yaml` to `operators:`. (Optional: `mesh.refine` role; optional refine recipe/workflow - skip for minimal.)

### T5 - UI
- `web/src/services/refine_client.ts`: `startRefine({mesh, image, params})` -> `POST /refine/start`; reuse `subscribeSse`.
- `generate_request_store.tsx`: `startRefine(meshRef, imageRef, params)` action mirroring `startJob:171`; reuse SSE/state machinery (`reduceFrame` method-keyed, same frames).
- Thread `inputImageRef` into `GenerateState` (`generate_state.ts:14`) + `jobToState`/`showJobResult` so refine works from current result and re-opened history.
- `preview_stage.tsx:54` actions row: add "Refine detail" button (uses `state.glbRef` + source image ref) + optional face-crop file slot (drop image -> passed as 2nd view). Keep simple: button first, crop slot as enhancement.

### T6 - Verify
- Worker: from `worker/`, `pytest` (fake E2E `test_fake_e2e.py`, `test_manifest_valid.py`). Confirm refine fake path passes; params tests.
- Rust: `cargo test -p <trellis2 rust crate>` (+ manifest_schema_test, boundary if any).
- Web: from `web/`, `node node_modules/typescript/bin/tsc --noEmit`, `node node_modules/.bin/biome lint src`, `node node_modules/vitest/vitest.mjs run`.
- `just ext-build trellis2` to refresh committed dist; `just dist-check`.
- Boundary: grep host paths for new trellis2 coupling, expect zero (all edits in extension tree).

## Risks / notes
- Drift: `get_cond` (no max_views), `decode_*` (no use_tiled), `sample_tex_slat` (no dino_* in vendored sig). Handle by either adding the kwarg to vendored method or not passing it - pick per call site; keep texture refine optional so dino_* path can be skipped first cut.
- `shape_slat_encoder` must actually be in the downloaded TRELLIS.2-4B repo + referenced by pipeline.json model list. Verify on first worker run (texturing already uses it -> present).
- VRAM/time on GB10: 1024 shape SLAT is heavy but GB10 128GB unified handles it; surface progress via existing PROGRESS stages.
- Geometry refine returns a denser mesh - keep the existing `simplify(NVDIFFRAST_FACE_LIMIT)` so GLB stays manageable.
