# Optional LTX-2.5 Refinement Accelerators Implementation Plan

> **For agentic workers:** Use subagent-driven development with disjoint ownership and root integration. Preserve other workers' changes; do not commit or run GPU generation without explicit permission. The subsequent permission allows only very short 3–5-second clips, no output upscaling, RIFE only.

**Goal:** Expose optional refinement compilation and Sol-Attn in Advanced without changing default generation.

**Architecture:** Freeze wire contracts, then run independent Rust, web and Python lanes. Each transformer owns its optimization state and restoration handle; fallback behavior is observable and CUDA memory failures propagate.

**Tech Stack:** Rust/serde, React/TypeScript/vanilla-extract, Python 3.11, Torch 2.11/CUDA 12.8, optional Triton and pinned Sol-Attn.

## Dependency and ownership DAG

Contract `refine_compile` boolean plus `sol_refine` enum precedes three disjoint lanes. Root owns Rust/OpenAPI, dependency reconciliation, docs and final web dist. Web worker owns API/state/Advanced/monitor and web tests. Python worker owns compile/Sol helpers, render integration, dependency declaration and Python tests. Lockfile resolution follows dependency declaration. Reviews follow implementation; integration gates/build follow all lane outputs.

## Task 1 — Rust contract (root)

- [x] Add `#[serde(default)] pub refine_compile: Option<bool>` beside attention settings; add `AttentionBackend::SolRefine`.
- [x] Forward `put("refine_compile", a.refine_compile.map(Value::Bool))` only when present. Explicit false is preserved.
- [x] Extend OpenAPI enum and document opt-in compile/fallback behavior.
- [x] Test missing boolean, true/false, invalid type, Sol enum roundtrip and omission/forwarding.
- [x] Run `cargo test -p nexus-video-ltx23-extension --lib`, scoped fmt and clippy. Preserve pre-existing `planning.rs` changes.

## Task 2 — Python execution (Python worker)

- [x] Add focused `ltx25_compile.py` and `ltx25_sol_attention.py` with explicit restoration handles; test fake block/attention outputs before integrating.
- [x] Compile block bodies using `torch.compile(body, backend="inductor", fullgraph=False, dynamic=None, options={"triton.cudagraphs": False})`; preserve `_hf_hook` and block identity. Leave `mode` omitted because Torch rejects combining it with `options`.
- [x] Install per-transformer Sol routing only at stage 2. Validate the shipped three-evaluation Euler/CFG1 schedule; preserve block 0/native cross/masked attention. Public kernel input is contiguous BF16 `(B,T,H,128)`.
- [x] Add strict recipe boolean parsing, normalize `sol_refine`, order rebalance/attention/compile, and restore before eviction, cancellation or failure.
- [x] Add immutable Sol source dependency to the GPU extra without changing Torch/CUDA pins. Root owns `uv.lock` reconciliation.
- [x] Test defaults, single-stage no-op, phase order, compile lazy failure, Sol package/kernel/shape/schedule failure, first block native, thresholds/reset, deduplicated fallbacks, OOM and cleanup. Use CPU-only fixtures.
- [x] Run worker pytest; keep docstrings <=5 lines and new comments <=2 lines.

## Task 3 — Web state and controls (web worker)

- [x] Add optional API `refine_compile`, Studio `refineCompile=false`, and `sol_refine` accepted attention value.
- [x] Wire sanitize/build_request/reverse_request/persistence/recommended/reset. Old stored requests must reset compile false even if the current form is enabled.
- [x] Add Advanced toggle and experimental Sol attention choice; keep settings only in Advanced and use responsive existing components.
- [x] Map `compile:eager`/`attention:native` to readable notices. Add focused optimization unit tests; preserve current dirty tests and Studio/RunPanel/length work.
- [x] Run direct local tsc, biome lint and vitest commands. Root owns generated dist.

## Task 4 — Integrate and review (root)

- [x] Resolve the pinned dependency and inspect lockfile changes for unintended Torch/CUDA upgrades.
- [x] Run worker suite, Rust lib tests/clippy/fmt, web tsc/lint/vitest; build the extension UI and check dist consistency.
- [x] Obtain Python, Rust and TypeScript reviews; address actionable findings and rerun affected checks.
- [x] Reconcile checkpoint with exact changes, verification and unverified GPU/quality claims. Leave branch uncommitted and preserve pre-existing edits.

No speedup or visual-quality claim follows from unit tests/builds. GPU A/B must hold source, seed, motion-stage output, sampler, resolution, context and post effects fixed and report fallback/effective backend.

### Authorized smoke follow-up

- [x] Generate one exact 3-second native 1536x896 / RIFE 48 FPS clip with both controls requested; record actual effective backends, synchronized timings and no output spatial processing.
- [x] Correct Sol's compiler boundary after first-call FP64 promotion: recursive disabling by default, explicit nonrecursive compile execution guard. Verify tracing regression RED-to-GREEN and 40 scoped mock tests.
- [x] Verify actual Sol plus compiled block execution with a bounded attention-only GPU probe; do not load model weights or automatically render another clip.
- [x] Complete final review and reconcile smoke/probe evidence in checkpoint; speed gains and visual equivalence remain unproven without a matched comparison.

### Explicitly authorized full-model Sol follow-up

- [x] Render another exact 3-second clip with corrected Sol plus compilation, native output and RIFE only; preserve the previous reference and require actual three-threshold Sol calls with no fallback.
- [x] Verify finite stage latents, 141 successful Sol calls, effective Inductor, exact duration/dimensions/frame count and full-frame decode.
- [x] Inspect paired frames/details and temporal diagnostics; record one-scene quality similarity and observational timing without claiming a controlled speedup or general equivalence.

Full-model verification passed: refinement 31.269 seconds, total 302.302 seconds. Evidence and limits are recorded in `checkpoint.md` and `scratch/ltx25/refine-check-20261012/comparison/comparison.md`.

### Seven-second/default/restart follow-up

- [x] Install pinned Sol in the active runtime without changing dependencies; verify provenance and ABI versions.
- [x] Verify exact 7-second 5+2 continuation, 73-frame context, 282 actual Sol calls, both segments finite with zero fallback and RIFE only; decode and inspect the join.
- [x] Set fresh/recommended Studio to Sol while preserving explicit and legacy history choices; retain optional compilation off; pass 319 web tests, tsc, lint, review and dist build.
- [x] Build an unlocked host replacement and provide a validated, reviewed backup/apply helper for the user to run after stopping the old host.

Prepared state is READY_TO_APPLY, not live-restarted. Exact handoff and artifact hashes are in `checkpoint.md`.
