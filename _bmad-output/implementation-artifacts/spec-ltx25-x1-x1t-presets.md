---
title: 'LTX-2.5 studio: X1t (default) and X1 Extend presets end to end'
type: 'feature'
created: '2026-09-29'
status: 'done'
baseline_revision: 'd6c8e53224811c2c4ec78e087b5c676aa8a90b4c'
review_loop_iteration: 0
followup_review_recommended: false
context:
  - '{project-root}/checkpoint.md'
  - '{project-root}/.claude/rules/host-extension-boundary.md'
  - '{project-root}/docs/agent-context/review-persona.md'
warnings: ['oversized']
deferred:
  - summary: >-
      X1t (temporal) with extend_context_frames 9..49 encodes the 1536-wide stage-2 context untiled.
    evidence: |-
      Spec- and prototype-mandated (plain encode at or below 49 frames). Unverified whether it spills;
      settle with a GPU run at extend_context_frames 41 at 1536x896 watching Windows shared usage.
    location: >-
      extensions/builtin/nexus-video-ltx23/worker/src/ltx_video_worker/ltx25_native.py _context_tile_config
    severity: medium (unverified)
---

<intent-contract>

## Intent

**Problem:** The user's favourite long-video recipe is X1t (Extend join, 73-frame context, context clip VAE-encoded with *temporal* tiling 48/16). The product only ships X1-like behaviour (Extend with *width* tiling 832/128) and the studio has no way to pick X1t vs X1, so users cannot open the studio and generate the favourite recipe directly.

**Approach:** Add one wire knob `advanced.extend_context_tiling: "temporal" | "width"` (worker default `temporal`), plumb it worker ↔ Rust ↔ web, and replace the studio "Joins" control with three one-click recipes: **X1t** (extend + temporal, default), **X1** (extend + width, lower VRAM), **Last frame** (handoff). A fresh studio is X1t with profile D; image + prompt → Generate.

## Boundaries & Constraints

**Always:**
- All changes inside `extensions/builtin/nexus-video-ltx23/` (C-001). `git diff --stat -- crates apps migrations` stays empty.
- X1t temporal encode = `TileSizeConfig(frames=DimensionSizeConfig(48, 16))`, applied to both the half-res (stage 1) and full-res (stage 2) context encode, only when `context_frames > 49`; otherwise plain `encoder(pixels)`. Width mode keeps today's behaviour byte-for-byte (tile 832/overlap 128 above 832 px wide).
- Latent frame-count check `1 + (C-1)/8` still enforced in both modes.
- LTX-2.3 profiles and `LegacyApp` unchanged (C-002). Handoff behaviour unchanged.
- Stored runs rendered before this change reload truthfully: stored `join_mode: extend` without `extend_context_tiling` reverses to X1 (`width`); no `join_mode` reverses to handoff (existing `LEGACY_JOIN_MODE`).
- Existing tests stay; none weakened or deleted. Every new behaviour gets a test that fails without the change.
- Comments ≤2 lines, docstrings ≤5 lines; files CRLF as found; no AI traces.

**Never:**
- No host (`crates/nexus-*`, `apps/web`) edits. No ESRGAN in GPU runs (C-003). No push/deploy.
- Do not combine width+temporal tiling, change tile sizes, or touch sampler/pin/VRAM code.
- Do not add a free-form tiling slider; the choice is exposed only through the recipe control (Advanced may show it read-only).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Fresh studio | empty localStorage | Recipe = X1t selected; Advanced chip "Recommended recipe"; request carries `join_mode: "extend"`, `extend_context_frames: 73`, `extend_context_tiling: "temporal"` | — |
| Pick X1 | click X1 | request `join_mode: "extend"`, `extend_context_tiling: "width"` | — |
| Pick Last frame | click Last frame | request `join_mode: "handoff"`; tiling omitted or ignored by worker | — |
| API without knob | `advanced` lacks `extend_context_tiling` | worker encodes temporal (X1t) | — |
| Bad wire value | `extend_context_tiling: "diagonal"` | Rust rejects at deserialize/validate with message naming `extend_context_tiling` | 4xx invalid params |
| Old stored extend run | stored request `join_mode: extend`, no tiling | "Load settings" selects X1 | — |
| Old saved studio state | localStorage without `extendContextTiling` | sanitized to `temporal` | — |
| Short context | temporal, `context_frames` ≤ 49 | plain untiled encode | — |

</intent-contract>

## Code Map

(paths under `extensions/builtin/nexus-video-ltx23/`)

- `worker/src/ltx_video_worker/ltx25_native.py:485-549` -- `_CONTEXT_TILE_WIDTH/_OVERLAP`, `encode_context_clip(vae_path, mp4, geometry, context_frames, logger)`; add tiling arg + temporal branch (prototype: `scratch/ltx25/extend/chain_x.py:138-142`).
- `worker/src/ltx_video_worker/ltx25_render.py:95-107,156-200` -- `RenderRecipe` (add `extend_context_tiling`), `_join_mode` pattern to mirror, `resolve_recipe`; `:443-473` `_encode_extend_conditioning` calls `encode_context_clip` twice (half + full) — pass `recipe.extend_context_tiling`.
- `worker/src/ltx_video_worker/ltx25_chain.py` -- consumes `recipe` only; resume re-resolves recipe from stored request, so no change expected.
- `worker/tests/test_ltx25_context_clip.py` -- fake encoder records `tiled` configs; extend for temporal. `worker/tests/test_ltx25_render.py` -- recipe resolution tests.
- `rust/src/schemas.rs:470-541` -- `AdvancedSettings` (add `extend_context_tiling: Option<ContextTiling>`, `#[serde(default)]`), `JoinMode` enum pattern to copy; tests near `:1308`.
- `rust/src/runner.rs:1880-1910` -- `build_advanced_block` `put(...)`; test `:2630-2690` lists keys (add key + assertion).
- `openapi/extension.openapi.yaml:521-530` -- document the enum next to `join_mode`.
- `web/src/api.ts:128-130` -- advanced wire type.
- `web/src/studio/domain/{types,join,profile_d,sanitize,build_request,reverse_request,index}.ts` -- `StudioState.extendContextTiling`, recipe presets (id ↔ `{joinMode, extendContextTiling}`), default temporal, sanitize, emit, legacy reverse.
- `web/src/studio/components/JoinControl.tsx` -- three-option recipe control with per-option hint; `LengthSection.tsx` hosts it.
- `web/src/studio/components/AdvancedSection.tsx:40-62` -- `RECIPE_RESET` + `isRecommendedRecipe` must include tiling=temporal and joinMode extend.
- `web/tests/unit/{join,build_request,reverse_request}.test.ts` -- extend.

## Tasks & Acceptance

**Execution (lane W — worker):**
- `worker/src/ltx_video_worker/ltx25_native.py` -- add `tiling: str = "temporal"` to `encode_context_clip`; constants `_CONTEXT_TILE_FRAMES = 48`, `_CONTEXT_TILE_FRAMES_OVERLAP = 16`, threshold 49; log `tiling` in `ltx25.context_encoded` -- X1t encode.
- `worker/src/ltx_video_worker/ltx25_render.py` -- `RenderRecipe.extend_context_tiling` resolved from `advanced` (`temporal` default, unknown → default), passed into both context encodes -- plumbing.
- `worker/tests/test_ltx25_context_clip.py`, `worker/tests/test_ltx25_render.py` -- temporal chosen by default above 49 frames (cfg.frames 48/16, cfg.width unset), width mode keeps 832/128, ≤49 frames plain, recipe default/explicit/unknown -- coverage.

**Execution (lane R — Rust):**
- `rust/src/schemas.rs` -- `ContextTiling { Temporal, Width }` snake_case enum + field; round-trip + reject-unknown tests -- wire contract.
- `rust/src/runner.rs` -- forward `extend_context_tiling` in `build_advanced_block`; extend key test -- plumbing.
- `openapi/extension.openapi.yaml` -- document field -- API docs.

**Execution (lane U — web):**
- `web/src/api.ts`, `web/src/studio/domain/*` -- state field, `RECIPES` table + `recipeOf(state)` / patch helper, defaults, sanitize, build, reverse (legacy extend → width) -- domain.
- `web/src/studio/components/JoinControl.tsx`, `AdvancedSection.tsx` -- three recipes (labels: "X1t · Extend (default)", "X1 · Extend, lower VRAM", "Last frame (faster)"), hint per recipe, recommended check includes recipe -- UI.
- `web/tests/unit/*` -- matrix rows for fresh state, pick X1, legacy reverse, sanitize -- coverage.

**Acceptance Criteria:**
- Given a fresh studio in the real host, when the user adds an image and a prompt and clicks Generate, then the POSTed request contains `extend_context_tiling: "temporal"`, `join_mode: "extend"`, `extend_context_frames: 73`, and the worker log shows `ltx25.context_encoded … tiling=temporal` for segment 2+.
- Given a 2-segment X1t render at 1536x896 on the 16 GB GPU (no ESRGAN), when it runs, then it completes with no WDDM shared-memory growth beyond the X1t prototype (+0.19 G) and seam ratio ≤ ~1.5× median.
- Given the X1 recipe, when rendered, then the worker log shows `tiling=width` and behaviour matches the pre-change product.

## Spec Change Log

## Review Triage Log

### 2026-09-29 — Review pass
- verdicts: 21 findings — high 0, medium 0, low 8, false 5, maybe-false 8
- findings:
  - `[maybe-false]` `[defer]` Blind: temporal mode at ≤49 context frames drops width tiling at 1536 px → possible spill — spec-mandated (prototype `chain_x.py:138` also plain ≤49); a 41-frame plain encode is bounded by the 48-frame tile X1t already fits; settle with a GPU run at `extend_context_frames` 41 @1536x896.
  - `[maybe-false]` `[reject]` Blind: no VRAM evidence for the new default — settled by product GPU gate: context-encode dedicated peak 15.36 G, shared +0.06 G during encode (plateau is pinned offload staging present from transformer load), final.mp4 OK.
  - `[low]` `[reject]` Blind: tests never run the real ltx_core temporal tiler — runtime guard fails loudly on a wrong latent count; GPU gate produced `[1,128,10,…]` both stages; a CPU VAE test would add heavy setup.
  - `[low]` `[patch]` Blind: threshold edges 49/57 unpinned; threshold hand-set — fixed: `_CONTEXT_TEMPORAL_TILE_THRESHOLD = _CONTEXT_TILE_FRAMES + 1`, edge test at 49 (plain) / 57 (tiled), plant +9 reddened 2 tests.
  - `[low]` `[patch]` Blind: log reports requested not effective tiling — fixed: logs `none` for plain encodes; test covers plain and tiled.
  - `[maybe-false]` `[reject]` Blind: absent field reverses to X1 while worker renders X1t for field-less API clients — studio always emits the field; only non-studio API clients or a stale bundle hit it (build-id cache-bust); fix needs a Rust-side normalisation (new surface), not worth it at `low`.
  - `[low]` `[patch]` Blind: Advanced "Reset restores every setting in this panel" now also resets the Length-section recipe — fixed copy to mention the X1t join recipe.
  - `[false]` `[reject]` Blind: header claims "recommended recipe" regardless of pick — header text describes profile D knobs, which join recipes do not change.
  - `[low]` `[patch]` Blind: recipe table duplicated (`DEFAULT_RECIPE` literals, unreachable `??`, hardcoded "width") — fixed: `RECIPES: Record<RecipeId, Recipe>` built from DEFAULT_*/LEGACY_* constants; fallback removed.
  - `[low]` `[patch]` Blind: hints contradict ("near-identical" vs "smoothest"); handoff round-trip loses X1 tiling — copy reworded; round-trip part false (returning to Extend requires an explicit X1t/X1 pick).
  - `[maybe-false]` `[defer]` Edge: same as Blind #1 (≤49 frames untiled at width >832).
  - `[low]` `[patch]` Edge: log reports requested mode — same fix as Blind #5.
  - `[maybe-false]` `[reject]` Edge: legacy-reverse guess wrong for post-change field-less requests — same as Blind #6.
  - `[low]` `[patch]` Verification-gap: `isRecommendedRecipe`/`RECIPE_RESET` untested — moved to `domain/recommended.ts`, new `advanced_recipe.test.ts` (4 cases), plant on tiling check reddened.
  - `[maybe-false]` `[defer]` Verification-gap other: same as Blind #1.
  - `[false]` `[reject]` Intent A: "X1" should be untiled prototype — checkpoint T-001/T-004 define product X1 as the width-tiled 832/128 encode (untiled full-res spilled 14.98 G, violates C-004).
  - `[maybe-false]` `[reject]` Intent B: served UI not tested — settled by e2e in real host: fresh state shows X1t checked + "Recommended recipe"; UI-started run stored `extend_context_tiling: temporal`.
  - `[maybe-false]` `[reject]` Intent C: no GPU evidence — settled by the product GPU gate (see Blind #2).
  - `[false]` `[reject]` Intent D: worker default reaches API clients/resumes — intended: X1t is the default; resume trade-off recorded in Design Notes.
  - `[false]` `[reject]` Intent E: recipes are a join control, not a named preset — descriptive; `presetId` stays profile D, recipe control is the one-click preset surface.
  - `[false]` `[reject]` Intent F: R2/R3 readings — user follow-up "x1 and x1t" plus checkpoint "X1t supersedes X1" select X1t default + X1 selectable.

## Design Notes

X1 in product = the shipped width-tiled encode (untiled full-res spilled 14.98 G; width-tiled latent near-identical, GPU-gated T-004). X1t reserves ~13.9 G during encode vs ~8.4 G — hence X1 labelled "lower VRAM". The recipe control is a view over two state fields (`joinMode`, `extendContextTiling`); handoff ignores tiling. Worker default is temporal so API clients get X1t too; resuming a pre-change extend run without the field re-encodes temporal (accepted: tail continuity, not a correctness break).

## Verification

**Commands (from `extensions/builtin/nexus-video-ltx23`):**
- worker venv `python -m pytest worker/tests -q` -- expected: all pass (≥668 + new).
- `cargo test -p nexus-video-ltx23-extension`; `cargo clippy -p nexus-video-ltx23-extension --all-targets -- -D warnings`; `cargo fmt --check` -- clean.
- `cd web && node node_modules/typescript/bin/tsc --noEmit && node node_modules/.bin/biome lint src tests && node node_modules/vitest/vitest.mjs run` -- clean.
- repo root: `just ext-build nexus-video-ltx23 && just dist-check` -- all dists match.

**Manual checks:**
- Host on :3000 studio: fresh localStorage shows X1t selected; network request body as in AC 1.

## Auto Run Result

Status: done

**Summary:** New wire knob `advanced.extend_context_tiling` (`temporal` = X1t, default; `width` = X1). Worker encodes the Extend context with temporal tiling 48/16 above 49 frames (both stages) or the shipped width tiling 832/128. Rust validates and forwards it; openapi documents it. The studio's Joins control is now a three-way Recipe control (X1t default / X1 lower VRAM / Last frame); a fresh studio is X1t + profile D.

**Files (under `extensions/builtin/nexus-video-ltx23/`):**
- `worker/src/ltx_video_worker/ltx25_native.py` — `_context_tile_config`, temporal branch, effective-tiling log.
- `worker/src/ltx_video_worker/ltx25_render.py` — `RenderRecipe.extend_context_tiling`, forwarded to both context encodes.
- `rust/src/schemas.rs`, `rust/src/runner.rs`, `openapi/extension.openapi.yaml` — `ContextTiling` enum, field, forwarding, docs.
- `web/src/api.ts`, `web/src/studio/domain/{types,join,profile_d,sanitize,build_request,reverse_request,recommended,index}.ts` — state, recipes, defaults, legacy reverse (old extend → X1), recommended-recipe check.
- `web/src/studio/{StudioApp.tsx,components/JoinControl.tsx,components/AdvancedSection.tsx}` — Recipe control, reset copy.
- Tests: `worker/tests/test_ltx25_{context_clip,render}.py`, `rust` unit tests, `web/tests/unit/{build_request,join,reverse_request,advanced_recipe}.test.ts`.
- `web/dist/ltx23-video.js` — rebuilt.

**Review:** 21 findings; 8 patched (all `low`: threshold edges + derived constant, effective-tiling log, reset copy, recipe table single source, hint copy, recommended-recipe tests); 1 deferred (≤49-frame temporal context untiled at 1536, medium unverified); 12 rejected with reasons in the triage log. Follow-up review: `false` (0 high, 0 medium patched).

**Verification:**
- worker pytest 675 passed; cargo test 259 unit + integration, clippy `-D warnings` and fmt clean; web tsc + biome lint clean, vitest 206 passed; `just dist-check` OK; `git diff -- crates apps migrations` empty.
- Product GPU gate (2 seg, 1536x896, keep 32, no ESRGAN): 381 s, both context encodes `tiling=temporal`, seam 0.97x, per-segment drift [31.4, 36.4] identical to the X1t prototype; context-encode dedicated peak 15.36 G with shared +0.06 G (the +3.3 G shared plateau appears at transformer load = pinned offload staging, flat afterwards).
- Live host e2e: fresh localStorage → X1t checked + "Recommended recipe"; Load settings of a pre-change extend run → X1; pick X1t → Generate → stored request `join_mode extend / 73 / temporal`; worker log `tiling=temporal` on segment 2; run completed 2/2, 1344x1024 10 s, 7 min. Bad value → HTTP 422 naming `advanced.extend_context_tiling`.

**Residual risks:** context encode sits at ~15.4 G of 16.3 G on the 5070 Ti (tight with other GPU apps open); temporal encode with a short context (≤49) at 1536 unmeasured (deferred); resuming a pre-change extend run re-encodes temporal.
