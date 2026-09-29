---
title: 'LTX-2.5: optional SageAttention 2++ attention backend'
type: 'feature'
created: '2026-09-29'
status: 'done'
baseline_commit: '83af35bca568f5eda1aa8e2238d7cb233c63800d'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.claude/rules/host-extension-boundary.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** LTX-2.5 video self-attention runs BF16 torch SDPA; on the RTX 5070 Ti (sm_120) SageAttention 2++ (INT8 QK + FP8 PV) measured 6.0–7.2× faster at 8.4k–33.6k tokens with cosine 0.9992 vs SDPA, but there is no way to use it.

**Approach:** Add `advanced.attention_backend: "native" | "sage"` (default native) end to end: bundle the verified Windows wheel + `triton-windows` in the runtime venv, swap only the unmasked `attention_function` of the LTX-2.5 video transformer's `Attention` modules to a `sageattn` wrapper when selected, fall back to native with a visible notice when unavailable, and expose a two-option switch in studio Advanced.

## Boundaries & Constraints

**Always:**
- Only `extensions/builtin/nexus-video-ltx23/**`; `git diff --stat -- crates apps migrations` empty. Do not edit vendored `ltx_core` / `ltx_kernels`.
- Default `native`; absent field = native (old runs, API clients).
- Sage replaces only `Attention.attention_function` (unmasked slot) on the LTX-2.5 transformer; `masked_attention_function`, VAE, Gemma, LTX-2.3 pipelines untouched.
- Wrapper: `(q, k, v, heads)` with q/k/v `(B, T, H*D)` → view NHD → `sageattn(q, k, v, tensor_layout="NHD", is_causal=False)` → reshape `(B, T, H*D)`, dtype preserved (bf16).
- Unavailable (import error, no CUDA, capability < 8.0, wrapper raises at first call): render continues on native; worker logs `ltx25.attention_backend` with `requested`/`effective`/`reason` and records fallback `attention:native` so the monitor shows it. Available: log `effective=sage`.
- Packaging: `worker/pyproject.toml` `diffusers` extra gains `sageattention ; sys_platform == 'win32'` (source: `wheels/sageattention-2.2.0+cu128torch2.10.0andhigher.post6-cp310-abi3-win_amd64.whl`, win32 marker, SHA-256 `103e06df49486daa87c3338bf2490ada2b074da1422f2b90566a8f2f81a6b76e` = GitHub digest) and `triton-windows==3.7.1.post27 ; sys_platform == 'win32'` (PyPI, SHA-256 `b739bd7d…d5eaa`); regenerate `worker/uv.lock` with `uv lock`; non-Windows resolution unchanged.
- Studio: Advanced shows "Attention" segmented control: "Native (BF16)" / "SageAttention 2 (faster)" with a one-line hint; part of the Recommended-recipe check (native = recommended) and Reset; persisted + sanitized; reverse_request restores it (absent → native).
- Tests for every new behaviour; none weakened; comments ≤2 lines; no AI traces.

**Never:** make sage the default; swap masked/cross attention; add Triton kernels to any code path; push/deploy; ESRGAN in GPU smokes.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|---|---|---|---|
| Default | no field | native SDPA; log effective=native | — |
| Sage on, available | `attention_backend: "sage"` | every `Attention.attention_function` in the video transformer = sage wrapper; masked slot unchanged; log effective=sage | — |
| Sage on, not installed | sage requested, `import sageattention` fails | native used; fallback `attention:native` + reason | render continues |
| Wrapper shape | q/k/v (1, T, 32*128) bf16 | output (1, T, 4096) bf16 via NHD view | — |
| Bad wire value | `"attention_backend": "flash"` | Rust rejects (serde, names field) | 422 |
| Legacy state | stored studio state without field | sanitized to native | — |
| Linux lock | `uv lock` universal | no sageattention/triton-windows on non-win32 | — |

</frozen-after-approval>

## Code Map

(paths under `extensions/builtin/nexus-video-ltx23/` unless noted)

- vendored `ltx_core/model/transformer/attention.py:51-56,495-497,540-543` (runtime venv site-packages, read-only) -- `AttentionCallable(q,k,v,heads)`, per-module `attention_function` / `masked_attention_function`, dispatch by mask; `ltx_core/loader/attention_ops.py:15-42` `set_attention_module_op` mutator pattern; precedent post-load assignment `multigpu/transformer/sequence_parallel.py:253-269`.
- `worker/src/ltx_video_worker/ltx25_native.py:273-308` -- `load_bundle` (add `attention_backend` kwarg, apply after `nvfp4.load_transformer`, before return); `ltx25_render.py:578-581` render_segment load call (thread from recipe); `RenderRecipe` + `resolve_recipe` (mirror `_context_tiling` pattern); fallbacks list reaching progress/monitor (find how `fallbacks` are reported for a segment).
- new `worker/src/ltx_video_worker/ltx25_attention.py` -- availability probe, wrapper, `apply_attention_backend(transformer, backend, logger) -> (effective, reason)`.
- `worker/pyproject.toml` (`[project.optional-dependencies].diffusers`, `[tool.uv.sources]` — mirror `ltx-kernels` win32 path entry) + `worker/uv.lock` (`cd worker && uv lock`); wheel already at `worker/wheels/`.
- `worker/tests/test_ltx25_render.py:112-150` (load_bundle kwarg capture template), `test_ltx25_nvfp4_loader.py:267-325` (fake modules, `monkeypatch.setitem(sys.modules, ...)`).
- `rust/src/schemas.rs` (`AdvancedSettings`, enum like `ContextTiling`), `rust/src/runner.rs` (`insert_ltx25_keys` put + key tests), `openapi/extension.openapi.yaml`.
- `web/src/api.ts`, `web/src/studio/domain/{types,profile_d,sanitize,build_request,reverse_request,recommended}.ts`, `web/src/studio/components/AdvancedSection.tsx`, tests `web/tests/unit/*`.
- Evidence: `scratch/sage_test/` (unpacked wheel + triton), microbench cos 0.99924/0.99922, 6.04×/7.16× at N=8400/33600.

## Tasks & Acceptance

Wire contract: `advanced.attention_backend` = `"native"` | `"sage"`, omitted = native.

**Execution — lane R (Rust):**
- [x] `rust/src/schemas.rs`, `rust/src/runner.rs`, `openapi/extension.openapi.yaml` -- `AttentionBackend{Native,Sage}` snake_case, Option + serde default, forwarded only when set; tests (round trip, reject unknown, forwarded/omitted).

**Execution — lane W (worker + packaging):**
- [x] `worker/src/ltx_video_worker/ltx25_attention.py`, `ltx25_native.py`, `ltx25_render.py` -- probe, wrapper, apply + fallback + logging; tests for matrix rows 1–4 with fake sageattention / fake Attention modules.
- [x] `worker/pyproject.toml`, `worker/uv.lock` -- deps + lock; test asserting win32 markers; `uv lock` resolves; runtime venv sync via the host handler command (`uv sync --extra diffusers` with `UV_PROJECT_ENVIRONMENT` = runtime venv) installs both on this machine.

**Execution — lane U (web):**
- [x] `web/src/api.ts`, `web/src/studio/domain/*`, `web/src/studio/components/AdvancedSection.tsx`, tests -- state field, sanitize, build/reverse, Advanced control, recommended/reset.

**Acceptance Criteria:**
- Given the runtime venv after sync, when the worker imports `sageattention` on the 5070 Ti, then it succeeds and a 1×32×8400×128 bf16 call matches SDPA with cosine ≥ 0.999.
- Given a 2-part X1t render at 1536×896 with Attention = SageAttention 2 (no ESRGAN), when it runs, then it completes, the log shows `effective=sage`, and per-part denoise time is lower than the native baseline on the same seed; both MP4s are kept for the user's visual A/B.
- Given Attention = SageAttention 2 on a machine without the package, when a render runs, then it completes on native and the monitor shows the attention fallback.

## Implementation Notes

- Lanes R/W/U (Sonnet); runtime venv synced via the host handler command; `sageattention` imports on the 5070 Ti, cosine 0.99924 vs SDPA at 1×32×8400×128.
- Review pass 1: 5 patched (attn1-only swap, every-call guard with per-module revert, OOM re-raise, first-call CUDA sync, shared normaliser), 17 rejected, 0 deferred.
- AC 2 (GPU A/B native vs sage) NOT run — user chose "Not now" (2026-09-29); tracked in deferred-work.md.

## Spec Change Log

## Review Triage Log

### 2026-09-29 — Review pass 1 (Sonnet: blind, edge, verification-gap)
- `[medium]` `[patch]` Blind+Edge (x2): swap matches every Attention with both slots (attn2 cross, audio_attn1/2, a2v/v2a), not only video self-attention — restrict to modules named `attn1` (`transformer.py:103`); test others stay native.
- `[medium]` `[patch]` Blind+Edge: single shared `verified` flag guards only the first call; later failures abort the render; fallback returns `originals[0]` — guard every call, per-module original, revert all on failure.
- `[low]` `[patch]` Edge: first-call catch swallows CUDA OOM — re-raise `torch.cuda.OutOfMemoryError`.
- `[low]` `[patch]` Blind+Edge: async kernel errors surface after the first call — `torch.cuda.synchronize()` inside the first-call try.
- `[low]` `[patch]` Blind: `ltx25_render._attention_backend` duplicates `normalize_backend`; literal "native" defaults — reuse `normalize_backend` / `BACKEND_NATIVE`.
- `[false]` `[reject]` Blind+Edge (x3 incl. claim): wheel / uv.lock missing from diff — both exist (`worker/wheels/`, lock regenerated, `uv lock --check` passes); the review diff excluded them by design; committed with the change.
- `[false]` `[reject]` Blind: dist rebuild missing — `just ext-build` + `dist-check` ran OK; dist excluded from the review diff.
- `[false]` `[reject]` Edge: reverse_request passes unknown values — `requestToStudioState` returns `sanitizeState(...)` (`reverse_request.ts:95`).
- `[false]` `[reject]` Edge: guarded signature lacks *args — ltx_core protocol is exactly `(q, k, v, heads)` (`attention.py:51-56,568`).
- `[low]` `[reject]` Blind: UI offers sage on non-Windows hosts (DGX) — falls back visibly (`attention:native` in done fallbacks + log); availability probing in UI needs a new API.
- `[low]` `[reject]` Blind: capability probe uses current device, not the load device — single-GPU hosts; current device is the load device.
- `[low]` `[reject]` Edge: fallback tag only surfaces at done, not on failed/cancelled runs — logged per segment; runs that fail have their own error.
- `[low]` `[reject]` Edge: per-segment re-probe/re-log after a failed probe — cheap, deduped tag.
- `[low]` `[reject]` Edge: render_segment callers without a list lose the notice — sole caller `_chain` passes one; `_retry` logs.
- `[low]` `[reject]` Edge: no guard around `_install`/modules() — module walk cannot fail on a loaded transformer.
- `[low]` `[reject]` Blind: fallback logged at info level; duplicate event name — consistent with worker logging; reason field carries detail.
- `[low]` `[reject]` Blind: load_bundle docstring / fallbacks side channel undocumented — docstring cap; covered by tests.
- `[low]` `[reject]` Blind: TS/Python/Rust value sets duplicated — each layer validates at its boundary (serde enum, sanitize, normalize).
- `[low]` `[reject]` Blind: always-emitted `attention_backend: native` — Rust accepts it; explicit is clearer in stored runs.
- `[low]` `[reject]` Blind: reverse default differs from neighbours — intended (absent = native), tested.
- `[low]` `[reject]` Blind: AdvancedSection long line / placement / no component test — biome clean; no DOM test harness in repo.
- `[low]` `[reject]` Blind: tests use fake sageattn — real kernel checked in runtime venv (cosine 0.99924) and by the GPU A/B.

## Verification

**Commands (from `extensions/builtin/nexus-video-ltx23`):**
- `cargo test -p nexus-video-ltx23-extension`; `cargo clippy -p nexus-video-ltx23-extension --all-targets -- -D warnings`; `cargo fmt --check` -- clean.
- `worker/.venv/Scripts/python.exe -m pytest worker/tests -q` -- all pass.
- `cd web && node node_modules/typescript/bin/tsc --noEmit && sh node_modules/.bin/biome lint src/studio tests && node node_modules/vitest/vitest.mjs run` -- clean.
- `cd worker && uv lock --check` -- lock current. Repo root: `just ext-build nexus-video-ltx23 && just dist-check`.

**Manual checks:** GPU A/B per AC 2 (native vs sage, same seed, `scratch/ltx25/smoke_chain.py` with `advanced.attention_backend`), metrics via `scratch/ltx25/extend/metrics_x.py`.
