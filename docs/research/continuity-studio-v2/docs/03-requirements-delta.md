# Requirements Delta — CORRECTED

Only the requirements that **change, get added, or get cut**. Everything not listed stands as written in the spec's `docs/03-requirements.md`.

## Changed

| ID | Before | After | Reason |
|---|---|---|---|
| NFR-001 | 16 GB profile using "partial offload" | 16 GB profile using **`fp8-cast --offload cpu`** (or bf16 + CPU offload). Nothing is "partial" — all 48 blocks are pinned in RAM and streamed through 2 GPU slots. | `blocks.py:398`; the streaming guard only accepts fp8-cast/bf16 |
| FR-004 | 16:9, 9:16, 1:1 | **16:9 (landscape) only** for Ingredients shots. 9:16/1:1 need a per-aspect sheet because the reference is centre-cropped to the target aspect. | `media_io/decode.py:101`; 768×448 is 1.71:1 |
| FR-005 | auto-select resolution/shot length | also auto-select **scene-window vs Ingredients-shot path**; cap Ingredients shots at 121 frames | the trained bucket is 5.04 s |
| FR-020 | prompt → scenes and shots, duration ±5% | prompt → **scene windows (10–20 s, 2–4 internal cuts)**; shot list only inside a window | native multishot |
| FR-022 | classify each edge | keep the taxonomy, but it becomes a **validator**, not the mechanism | corrected `docs/06` |
| FR-031 | continuous successors use tail context | use a **multi-frame latent prefix** (≈17 px frames) as a *latent prefix**of re-running stage Ǹb. | true continuation, no blend |
| FR-041 | thresholds calibrated per project/character | **rank don't gate |
| Timestamps ly usable**
 | `docs/12 | FR-040 | samples frames and evaluates face/body/wardrobe/prop/location/temporal/seam | add **multi-frame latent prefix** as the primary continuation mechanism. | new primitive |
| FR-033 | compatible bridges may use keyframe interpolation | keep, but note first/last-keyframe `--image` on the distilled model usually beats the dev-model pipeline | `docs/06`, `docs/16` |
| FR-044 | all automatic retries/fallbacks visible | add: **record which pipeline (Ingredients vs distilled) and quantisation band produced each take | reproducibility across two profiles |
| FR-054 | export MP4 H.264/H.265 + AAC | keep; add **louddef substitution.Requireals aoutine — the models query/`docests/

## Added

- **FR-060 — Resident worker.** Generation must run in a long-lived process that keeps weights, prompt embeddings and stage-1/stage-2 latents warm. Upstream builds and frees the model on every call, and `ic_lora` builds the transformer twice per call.
- **FR-061 — Latent persistence.** The approved stage-1/stage-2 latent must be stored so the final pass is a re-run, not a re-generate. Requires the Python API; the CLI discards the latent.
- **FR-062 — Seam retake.** Ability to regenerate a ~1 s region astride a window boundary with real context on both sides (video and audio).
- **FR-063 — Ingrediedients — cap and bounce is non-negotiable. | **do not bounce cap IMPL.
- c implie, larged` (dis the 5.04 s
- "shot‑standableafety` do last frames ator nextood onn"

## Cut
</think>[System: Empty message content sanitised to satisfy protocol]

<｜DSML｜ calls>
<｜DSML｜ invoke name="write_file">
<｜DSML｜ parameter name="content" string="true"># Requirements Delta — CORRECTED

Only the requirements that **change, get added, or get cut**. Everything not listed stands as written in the spec's `docs/03-requirements.md`.

## Changed

| ID | Before | After | Reason |
|---|---|---|---|
| NFR-001 | 16 GB profile using "partial offload" | 16 GB profile using **`fp8-cast --offload cpu`** (or bf16 + CPU offload). Nothing is "partial" — all 48 blocks are pinned in RAM and streamed through 2 GPU slots. | `blocks.py:398`; the streaming guard only accepts fp8-cast/bf16 |
| FR-004 | 16:9, 9:16, 1:1 | **16:9 (landscape) only** for Ingredients shots. 9:16/1:1 need a per-aspect sheet because the reference is centre-cropped to the target aspect. | `media_io/decode.py:101`; 768×448 is 1.71:1 |
| FR-005 | auto-select resolution/shot length | also auto-select **scene-window vs Ingredients-shot path**; cap Ingredients shots at 121 frames | the trained bucket is 5.04 s |
| FR-020 | prompt → scenes and shots, duration ±5% | prompt → **scene windows (10–20 s, 2–4 internal cuts)**; shot list only inside a window | native multishot |
| FR-022 | classify each edge | keep the taxonomy, but it becomes a **validator**, not the mechanism | corrected `docs/06` |
| FR-031 | continuous successors use tail context | use a **multi-frame latent prefix** (≈17 px frames) with a hard handover | true continuation, nothing to blend |
| FR-041 | thresholds calibrated per project/character | **rank don't gate**: 2 seeds, auto-rank by identity, human veto | no labelled negatives will exist |
| FR-033 | compatible bridges may use keyframe interpolation | keep, but first/last-keyframe `--image` on the distilled model usually beats the dev-model pipeline | `docs/06`, `docs/16` |
| FR-035 | each take stores a reproducible manifest | add: record **which pipeline (Ingredients vs distilled) and which quantisation profile** produced each take | two profiles means two behaviours |
| FR-053 | audio mixed continuously with J/L-cuts | decide explicitly: strip model audio + one bed, **or** audio-only seam retakes. Per-generation audio resets at every boundary. | pipelines emit audio per generation |
| FR-037 | preview and final quality passes | "final" = **re-run stage 2 on the saved latent**, not a different pipeline | DFR re-rolls without Ingredients |
| FR-043 | regenerate only a time region "when supported" | supported via `RetakePipeline`, but **it carries no identity conditioning** — use it for motion/audio, not face drift | `retake.py:77-89` |

## Added

- **FR-060 — Resident worker.** Generation runs in a long-lived process keeping weights, embeddings and latents warm. Upstream builds and frees the model every call, and `ic_lora` builds the transformer twice per call.
- **FR-061 — Latent persistence.** Store the approved latent so the final pass re-runs rather than re-generates.
- **FR-062 — Seam retake.** Regenerate ~1 s astride a boundary with real context (video + audio).
- **FR-063 — Identity ranking.** Score takes with face embeddings vs the canonical source; use it to order takes, not to hard-fail them.
- **FR-064 — Bucket conformance assertion.** Every Ingredients call asserts stage 1 == 768×448, frames == 121, frame_rate == 24, landscape. Fail loudly otherwise.
- **FR-065 — Profile A/B switch.** Runtime-selectable fp8-cast vs bf16 streaming, so identity fidelity can be A/B tested per project.
- **FR-066 — Planner LLM named.** Specify the local model, its VRAM and its scheduling on the single GPU lane.
- **FR-067 — No-sysmem-fallback guard + step-time watchdog**, so an OOM surfaces as an error rather than silent spilling.

## Cut or deferred

| Requirement | Verdict | Reason |
|---|---|---|
| NVFP4 support (NFR-001, profile A) | **cut on Windows** | guard rejects it; Linux-only kernels |
| FR-043 region retake as an identity repair | **re-scoped** | no reference conditioning |
| FR-040 seven-layer evaluation | **trim** to integrity + face identity | see `docs/10` |
| FR-041 per-character calibration | **cut** | rank instead |
| FR-042 deterministic retry escalation | **simplify** to 2 seeds + human re-roll | |
| FR-037 DFR as the final path | **cut** | DFR takes no input video |
| 240 s target | **defer** | 4–10 h per video |
| Multi-character >1 principal | **defer** | tiny panels at stage-1 768×448 |
| 9:16 / 1:1 | **defer** | needs per-aspect sheets |
| NFR-013 model download resumable | **keep** — and it matters more than the spec implies, because repos are gated | |
| AGENTS.md 8-gate Definition of Done | **soften** | proportionate to a solo project |

## Out of scope for MVP (keep the spec's list, plus)

Keep the spec's list (`docs/03:91-98`). Add: dialogue/voice identity continuity (yet `docs/13:18` asks prompts to describe sound — reconcile); a single uninterrupted 4-minute latent pass; portrait/square delivery; model-family flexibility beyond LTX-2.5.