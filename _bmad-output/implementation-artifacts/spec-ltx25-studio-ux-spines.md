---
title: 'LTX-2.5 studio: Frame & size, exact seconds, recipe cards, phone rules (UX spines)'
type: 'feature'
created: '2026-09-29'
status: 'done'
baseline_commit: '29d428a675720b9655d02ae7a6afd19beec55948'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-nexus-dnn-2026-09-29/EXPERIENCE.md'
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-nexus-dnn-2026-09-29/DESIGN.md'
  - '{project-root}/.claude/rules/host-extension-boundary.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The studio hides size controls inside the Source card, offers only two render tiers, rounds length up (12 s → 15 s, 10 s → 10.08 s), leaks frames/segments into the UI, and uses codename recipe labels — the finalized UX spines (DESIGN.md + EXPERIENCE.md, 2026-09-29) replace all of this.

**Approach:** Implement the spines end to end in `nexus-video-ltx23`: planner plans parts ≤5 s with a short final part and sends `total_frames`; worker trims the stitched timeline to it and adds a delivered-size step (scale + Trim edges / Pad); studio gets 03 Frame & size, seconds-only 04 Length & recipe with time ranges + timeline bar, recipe radio cards, and ≤640 px touch rules. Spines win over mocks.

## Boundaries & Constraints

**Always:**
- Only `extensions/builtin/nexus-video-ltx23/**`; `git diff --stat -- crates apps migrations` empty.
- LTX-2.5 profiles only for the new length plan; other profiles unchanged.
- Parts: every part 5 s except a shorter final remainder (whole seconds, 1–4 s); part frame_count = next 8n+1 ≥ s×24 (5 s → 121, 2 s → 49); `total_frames = round(seconds×24)`.
- Worker trims only the stitched timeline, from the end, before RIFE; never trims stored `raw.mp4` (Extend context reads them). Missing `total_frames` = no trim (old runs).
- Delivered size: `advanced.output_width/output_height` (even, each 256..=2560, short side ≤1440) + `advanced.fit_mode` trim|pad (default trim). Absent = Native (render size, no fit step). ESRGAN only when delivered short side > render short side; otherwise Lanczos. Trim = cover-scale + centre crop; Pad = contain + black bars. Output dims even.
- Keep Rust `UpscaleTarget::P2160` for stored-run deserialization; UI never offers 4K; worker clamps short side to 1440.
- New Rust fields `Option` + `#[serde(default)]`; old stored plans/requests still resume/retry.
- UI copy per EXPERIENCE.md Voice and Tone: seconds only, time ranges ("0:05–0:10"), no "segment/clip/part", no frame counts in main UI/monitor (Advanced keeps frame knobs); recipe labels Best (default) / Balanced (less VRAM) / Fast (may drift); codenames never shown.
- Section order: 01 Source (pick + thumbnail) · 02 Direction · 03 Frame & size (viewfinder + all size controls) · 04 Length & recipe · 05 Output (RIFE/fps only) · Advanced.
- ≤640 px: targets ≥44 px, chip gap ≥4 px, input text ≥16 px, numeric `inputmode`, `enterkeyhint="done"`, commit on blur; sticky Generate bar height measured into a CSS var, un-sticks while an input is focused, safe-area inset, one summary line ≤480 px.
- Tests added for every new behaviour; none weakened or deleted; comments ≤2 lines; no AI traces.

**Never:** host edits; ESRGAN in GPU smokes; crop reposition (centre only); 4K in UI; push/deploy.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|---|---|---|---|
| Exact 12 s | duration 12, LTX-2.5 | plan parts 5/5/2 s, frames 121/121/49, total_frames 288; final.mp4 288 frames @24 (12.00 s) | — |
| Exact 10 s | duration 10 | 2×121 frames, total 240 → 10.00 s | — |
| 5 s | duration 5 | 1 part 121 frames, total 120 | — |
| RIFE 48 | 12 s, output_fps 48 | trim to 288 before RIFE; delivered 12.00 s | — |
| Old run resume | stored plan without total_frames | stitched untrimmed as before | — |
| YouTube 1080p | render 1536×896, out 1920×1080, trim | ESRGAN ×4 → cover 1920×1120 → crop 1920×1080 | ESRGAN missing → Lanczos, recorded fallback |
| Shorts pad | render 896×1536, out 1080×1920, pad | contain 1080×1851 + black bars → 1080×1920 | — |
| Exact smaller | render 1536×896, out 1280×720 | Lanczos downscale + crop, no ESRGAN | — |
| Bad size | out 3840×2160 or odd width | Rust 400 (same as other advanced bounds; decided by user 2026-09-29) naming `advanced.output_width/height` | reject |
| Custom ratio | Custom 4:5, Native | render = W,H multiples of 64, sides 256..=2048, W×H ≤1,376,256, minimising \|ln(W/H ÷ 4/5)\|, tie → larger area (1024×1280); readout render = delivered | — |
| Legacy UI state | localStorage upscale 2160p | sanitized to 1440p | — |

</frozen-after-approval>

## Code Map

(paths under `extensions/builtin/nexus-video-ltx23/`)

- `rust/src/planning.rs:18-51,242,284-326,382` -- `ltx_frame_count` (f32 → use f64/round), `segment_count`, last-part `.max(segment_seconds)` at :307 (LTX-2.5: drop), `RenderPlan` durations; tests :784 (`ltx25_twelve_seconds…` must change), extend-window tests.
- `rust/src/schemas.rs:470-541,772-800,1219-1353` -- `AdvancedSettings` (add output_width/height, fit_mode `FitMode{Trim,Pad}`), `validate_field_bounds`, `RenderPlan` (add `total_frames: Option<u32>` serde default), upscale enum test keeps P2160.
- `rust/src/runner.rs:1596-1633,1716-1910,2577-2690` -- `params.video` build (add `total_frames`), `build_advanced_block` put(...) + key tests.
- `openapi/extension.openapi.yaml` -- document new fields.
- `worker/src/ltx_video_worker/ltx25_post.py:24,98,187-240,271-329` -- `UPSCALE_TARGETS`, `fit_dims`, `stitch_segments` (add `keep_frames`, slice `timeline[:n]` before `_encode_frames`), `apply_post` (new exact fit step after upscale, before copy; gate ESRGAN; clamp 1440).
- `worker/src/ltx_video_worker/ltx25_chain.py:387-416,442` -- `_stitch_and_post` passes `video.total_frames` + advanced size/fit; `_emit_final` already re-probes dims.
- `worker/src/ltx_video_worker/esrgan_upscale.py:34` -- fixed ×4 then lanczos to target.
- `worker/tests/test_ltx25_{chain,post}.py` -- stitch/post kwargs assertions (:225/:248/:283), cut-count, fit_dims, cancel-per-stage.
- `web/src/api.ts` -- wire types.
- `web/src/studio/domain/{types,frame,output,sanitize,profile_d,build_request,reverse_request,length,join,index}.ts` -- state, dims tables (`frame.ts:3-62`), `upscaleDims`/`computeOutputSpec` (`output.ts:13-45`), `deriveSegments`/ETA (`length.ts:4-55,116`).
- `web/src/studio/{StudioApp.tsx,compose_model.ts}` + components `SourceImageCard, FrameSection, source_model, OutputSection, LengthSection, JoinControl, SegmentOverrides, RunStatusStrip, ActiveRun, RunReel, RunActions, GenerateBar, primitives` + `*.css.ts` (`studio.css.ts`, `generate.css.ts`, `primitives.css.ts`, `frame.css.ts`, `length.css.ts`, `output.css.ts`, `source.css.ts`).
- Current web behaviour map: `_bmad-output/planning-artifacts/ux-designs/ux-nexus-dnn-2026-09-29/.working/studio-current-state-map.md`; mocks in `mockups/`.

## Tasks & Acceptance

Wire contract (all lanes): request `advanced.output_width`, `advanced.output_height` (u32, omit = Native), `advanced.fit_mode` ("trim"|"pad"); worker `params.video.total_frames` (u32, optional). Web still sends whole-second `duration_seconds`.

**Execution — lane R (Rust):**
- [x] `rust/src/planning.rs` -- LTX-2.5 short final part + `total_frames`; tests for matrix rows 1–3.
- [x] `rust/src/schemas.rs`, `rust/src/runner.rs`, `openapi/extension.openapi.yaml` -- fields, bounds, forwarding, `params.video.total_frames`; tests.

**Execution — lane W (worker):**
- [x] `worker/src/ltx_video_worker/ltx25_post.py`, `ltx25_chain.py` -- stitch trim + delivered fit step + ESRGAN gating + 1440 clamp; tests for matrix rows 1–7 (CPU/ffmpeg, fake ESRGAN).

- [x] **Execution — lane U-a (web frame & size, owns):** `api.ts`, `domain/{types,frame,output,sanitize,profile_d,build_request,reverse_request,index}.ts`, `StudioApp.tsx`, `SourceImageCard.tsx`, `source_model.ts`, `FrameSection.tsx`, `OutputSection.tsx`, their css, tests -- 03 Frame & size per EXPERIENCE "Frame & size model" (named targets, aspect + Custom linked ratio/W×H, render tiers, delivered Native/1080p/1440p/Exact, Fit, viewfinder with trim strips/pad bars, Result summary "Renders at … · delivered at …"), 05 Output RIFE only, new section order.

- [x] **Execution — lane U-b (web length, recipe, monitor, touch, owns):** `domain/{length,join}.ts`, `compose_model.ts`, `LengthSection.tsx`, `JoinControl.tsx`, `SegmentOverrides.tsx`, `RunStatusStrip.tsx`, `ActiveRun.tsx`, `RunReel.tsx`, `RunActions.tsx`, `GenerateBar.tsx`, `primitives.tsx`, `studio.css.ts`, `generate.css.ts`, `primitives.css.ts`, `length.css.ts`, `run.css.ts`, `strip.css.ts`, tests -- exact seconds (5–300 whole), time ranges + timeline bar (≤4 ranges bar labels only; else first…last + "N more"), frame-weighted ETA, recipe radio cards, monitor/resume labels in ranges ("Resume from 0:05"), ≤640 px touch + sticky-bar rules. Consumes U-a's `computeOutputSpec` (signature unchanged; may add fields).

**Acceptance Criteria:**
- Given a fresh studio in the real host, when the user sets 16:9, Exact 1280×720, 12 s and clicks Generate, then the request carries output 1280×720 + fit trim, the plan has 3 parts (121/121/49) and the final MP4 is 1280×720 with 288 frames (no ESRGAN on GPU per C-003; YouTube 1080p upscale path covered by worker tests).
- Given a 375 px viewport, when the user selects Shorts, then every control in 03/04 is ≥44 px, no horizontal scroll, and the readout shows "Renders at 896×1536 · delivered at 1080×1920".
- Given any main-UI or monitor text, when rendered, then no frame counts, "segment", "clip" or codenames appear.

## Implementation Notes

- Four parallel Sonnet lanes (R, W, U-a, U-b) plus one web integration pass (custom ratio into compose_model, ranges into PromptSection, weighted ETA in Output, copy sweep of unowned files, short final scene in `timeline.ts`).
- Bad delivered size returns 400 like other advanced bounds (user decision); new `domain/delivered.ts`, `Viewfinder.tsx`, `SizeField.tsx`, `frame_model.ts`.
- Live e2e: 16:9 Exact 1280×720, 12 s → windows 121/193/121, final.mp4 1280×720, 288 frames @24.
- Review pass 1: 12 patched and re-verified live (1440 px + 375 px), 12 rejected, 0 deferred.

## Spec Change Log

## Review Triage Log

### 2026-09-29 — Review pass 1 (Sonnet layers + facilitator live UX check)
- `[low]` `[patch]` Blind/VG/Edge: `schemas.rs` validate_output_size messages contain ~20 literal spaces (broken continuation) — fix string.
- `[low]` `[patch]` Blind: stale "stretch last part" comment in `planning.rs` plan loop — correct comment.
- `[false]` `[reject]` Blind/Edge: `rangesOfSegments(run.segments)` unguarded — `RenderRun.segments` is a required array and Rust always serialises the Vec.
- `[low]` `[reject]` Blind/Edge: `ltx_frame_count` f64 + epsilon changes other profiles at boundaries — only removes f32 noise above exact integers (more correct); rare.
- `[low]` `[patch]` Blind/Edge: ESRGAN gate compares short sides, so pad/flip cases run 4x then shrink — gate on fitted scaled dims exceeding source dims.
- `[low]` `[reject]` Blind: fit step re-encodes after ESRGAN (double lossy) — CRF 14; removing needs a filter-graph merge.
- `[false]` `[reject]` Blind: RIFE yields 2N-1 so 48 fps length inexact — `fps_interp.py:198` sets n_out = round(n_in*target/base) = 576 for 288.
- `[low]` `[reject]` Blind: size fields validated for all profiles but forwarded for LTX-2.5 only — harmless, no LTX-2.3 UI sends them.
- `[low]` `[reject]` Blind: worker `_delivered_size` trusts caller beyond short-side clamp — Rust validates; direct worker callers not a product path.
- `[low]` `[reject]` Blind: `upscale_target` class for Exact sizes misleading; clampLegacyTarget duplicates sanitize — worker ignores it when size present; reverse uses size fields.
- `[low]` `[reject]` Blind: `customRenderDims` brute force (~900 iters) and no tie-break test — negligible cost; tie rule covered by 4:5 vector.
- `[low]` `[reject]` Blind: missing tests for fractional durations / scene consistency / rollout notes — UI sends whole seconds; scenes test added.
- `[low]` `[patch]` Edge: GenerateBar `isTextEntry` treats range/checkbox inputs as text, un-sticking the bar on slider drag — exclude non-text input types.
- `[medium]` `[patch]` Edge: clicking Generate right after typing: focusout re-sticks the bar between mousedown and mouseup, click can miss — ignore focusout whose relatedTarget is inside the bar.
- `[low]` `[patch]` Edge: SizeField Revert `minHeight 32px` wins over the <=640 44 px rule — add the narrow media rule.
- `[low]` `[reject]` Edge: keep_frames > timeline silently shorter — worker always renders >= planned frames.
- `[low]` `[reject]` Edge: exactPatch with a valid size whose reduced ratio fails validateRatio leaves aspect — needs extreme sizes (2558x1438).
- `[low]` `[patch]` Edge: LengthSection clamp note stays visible while editing — clear note on edit.
- `[medium]` `[patch]` Live UX 375 px: sticky Generate bar is 4 rows (summary, ETA, status, button) — spec: one summary line at <=480 px.
- `[low]` `[patch]` Live UX: Result shows both "Renders at … · delivered at …" and "Renders → Delivered" row — keep the sentence only.
- `[medium]` `[patch]` Live UX: viewfinder does not show the aspect-cropped region (e.g. crops 61% landscape→9:16) — EXPERIENCE: show kept region with dimmed cropped region.
- `[medium]` `[patch]` Live UX: two chips look selected at once (Native+Exact, 16:9+Custom) — exactly one selected style per group; linked fields must not highlight a second chip.
- `[low]` `[patch]` Live UX: whole-second lengths render "10.0 s" / "12.0 s" — show "10 s".
- `[low]` `[patch]` Live UX 375 px: Per-range prompts toggle 26 px, mini range prompt cells 14 px, monitor "Load settings" 17 px — spec Always: <=640 px targets >=44 px.

## Verification

**Commands (from `extensions/builtin/nexus-video-ltx23`):**
- `cargo test -p nexus-video-ltx23-extension`; `cargo clippy -p nexus-video-ltx23-extension --all-targets -- -D warnings`; `cargo fmt --check` -- clean.
- `worker/.venv/Scripts/python.exe -m pytest worker/tests -q` -- all pass.
- `cd web && node node_modules/typescript/bin/tsc --noEmit && sh node_modules/.bin/biome lint src/studio tests && node node_modules/vitest/vitest.mjs run` -- clean.
- repo root: `just ext-build nexus-video-ltx23 && just dist-check` -- OK.

**Manual checks:** live host studio at 1440 px and 375 px vs `mockups/`; one GPU render per AC 1 (downscale, no ESRGAN).
