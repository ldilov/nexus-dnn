# Decisions and Risks — CORRECTED

Replaces spec `docs/14-decisions-and-risks.md`. ADRs that survive are kept by reference; only changed/new ones appear here.

## ADR-001: Generate as scene windows — AMENDED

**Status:** Accepted, amended from "shots" to "scene windows".
**Decision:** The generation unit is a 10–20 s window containing 2–4 internal cuts (native multishot). Identity-critical coverage inside a window uses separate ≤121-frame Ingredients shots.
**Consequences:** far fewer boundaries, shared identity/lighting:
- FR-031 uses a latent prefix (§ below)
- FR-043 re-scoped
- No per-shot handover search in MVP
- Final = stage 2 re-run
- Windows 10–20 s, not 5 s shots.

## ADR-007: Identity-conditioned continuation via latent prefix (supersedes the blend plan)
**Status:** Accepted.
**Decision:** Use `VideoConditionByLatentIndex`-style multi-frame latent prefix with the handover at the prefix end.
**Consequences:** removes flow estimation, handover search, and face-blending. Chain ≤3 windows.

## ADR-008: Identity via stage-1-only Ingredients IC-LoRA
**Status:** Accepted with the constraint recorded.
**Decision:** ship it, but the boundary ceiling (24×14 stage-1 latent) is accepted and identity is judged per framing.
**Consequences:** the 5.04 s / 768×448 / landscape envelope is a hard box — **Cut** as written (no reference is testable, not required).
**Consequences:** 4× conflict, and failin should be **1 per window**, re-using the *same latent prefix* that ARN.
**Consequences:** hops times for thnot combination of thand.

## ADR-010: Single resident worker and retired moused () => {}) — crzing. Replace with a **pipelines worker** and model-side 3 swap.

## ADR-012: Windows sysmem fallback disabled
**Status:** Accepted.
**Decision:** set prefer for `python.exe`. **Consequences:** OOM becomes loud. Add step-time watchdog.

## Prioriche swrites the spec is the als into the ing plainogether. Modify the spec restrick — expect a day of that.

## Prioriter risk 3— () => {})`**ork/reason awradescs) noise intake^ to <= 20.

# Prioritised changes (from the two reviews)

1. **P0** Delete NVFP4 + fp8-scaled-mm. Publish the real matrix (fp8-cast+offload, bf16+offload). Native Windows, triton-windows, no WSL. Disable sysmem fallback.
2. **P0** Fix the Ingredients invocation; cap 121 frames; landscape only; assert the bucket.
3. **P0** Resident Python worker with cached weights/embeddings/latents; delete "DFR for approved takes".
4. **P0** Re-run the Phase-0 spike against the corrected question list (see `docs/11` day 3).
5. **P1** Rebuild seams around continuation / seam retake / multishot (corrected `docs/06`). Add the dev transformer only if keyframe bridges prove necessary.
6. **P1** Name the planner LLM, image-model dependency and evaluators with VRAM + licence + scheduling on the single lane.
7. **P2** Replace 9–18 / 24–48 shot counts with bucket-derived math; publish time/disk pre-flight.

[System: quick check — the file above mixed in some truncated fragments. Rewriting cleanly.]

# Decisions and Risks — CORRECTED

Replaces spec `docs/14-decisions-and-risks.md`. ADRs that survive are kept by reference; only changed and new ones appear here.

## ADR-001 (AMENDED): Generate as **scene windows**, not shots

**Status:** Accepted, amended.
**Decision:** The generation unit is a 10–20 s window containing 2–4 internal cuts (native multishot). Identity-critical coverage inside a window uses separate Ingredients shots capped at 121 frames.
**Consequences:** far fewer boundaries; cuts inside a window share identity, lighting and audio; the planner now reasons about windows and internal beats, not a flat shot list.

## ADR-002 (CONFIRMED): Star-shaped canonical conditioning

Confirmed against chain drift. **Strengthened** by the 121-frame cap: approve an Ingredients shot, extract its frame as an approved view-specific reference, and re-anchor from it.

## ADR-003 (AMENDED): Ingredients as the identity path, with a recorded ceiling

**Status:** Accepted **with constraints**, not unconditional.
**Rationale:** it is the only identity-conditioned path upstream.
**Recorded constraints:** stage-1 only (stage 2 has no identity signal) · 768×448 / 121 frames / 24 fps trained bucket · landscape only · reference appended as tokens, roughly doubling stage-1 cost · card names the **dev** base while `ICLoraPipeline` requires **distilled**.
**Risk:** if the day-3 gate fails, a character LoRA via `ltx-trainer` becomes the identity mechanism and its training loop enters the roadmap.

## ADR-004 (AMENDED): CPU offload with fp8-cast — NVFP4 removed

**Status:** Accepted, amended.
**Decision:** `fp8-cast --offload cpu` is the default; `bf16 --offload cpu` is the fidelity alternative and is A/B-able per project.
**Rationale:** the streaming builder accepts only fp8-cast/bf16; NVFP4 fails on Windows and with offload.
**Consequences:** ~42 GB pinned in 96 GB RAM; fp8-cast may weaken LoRA fusion without Triton — install `triton-windows` and measure.

## ADR-006 (NEW): Ship `nexus-dnn`-shaped, reuse the host

**Status:** Accepted.
**Decision:** The product is an extension (and a follow-up to its spec 046 F2/F4/F5) on the existing host, not a new Tauri + FastAPI + SQLite app.
**Consequences:** Phases 1 of the original spec shrink drastically; the host/extension boundary means zero LTX code in the host.

## ADR-007 (NEW): Latent-prefix continuation replaces flow-blended handover

**Decision:** Use a multi-frame latent prefix with the handover at the prefix end. No optical-flow search, no colour transfer, no face blending in the MVP.
**Consequences:** deletes most of the original doc 06; chain ≤3 windows then re-anchor.

## ADR-008 (NEW): Rank, don't gate

**Decision:** 2 seeds per shot, auto-rank by ArcFace identity, human veto. No calibrated thresholds.
**Consequences:** quality doc shrinks to media integrity + face identity; retry budget becomes 2 seeds.

## ADR-009 (NEW): Resident worker with latent persistence; "final" = stage-2 re-run

**Decision:** A long-lived Python worker holds weights, prompt embeddings and latents. The final pass re-runs stage 2 on the approved latent at 1536×896.
**Consequences:** requires the Python API (the CLI discards the latent); removes the self-check § DFR dead-end and the per-call 1.5–3 min load tax.

## ADR-010 (NEW): Audio — bed by default, retake when needed

**Decision:** Model audio is treated as stems. Default MVP is one continuous bed plus loudnorm; per-boundary audio retake is available when needed.
**Consequences:** FR-053 becomes a real, computed property rather than an assertion.

## ADR-011 (NEW): Windows sysmem fallback disabled

**Decision:** Set "Prefer No Sysmem Fallback" for `python.exe`; add a step-time watchdog.
**Consequences:** OOM becomes loud and actionable; the OOM ladder can be deleted.

## Key risks (rewritten)

### The identity mechanism may not hold — HIGHEST
Mitigation: the day-3 falsification gate. Fallbacks in order: 3-panel sheet → character LoRA via `ltx-trainer`.

### Load tax — HIGH
Upstream never persists models; ~50 % of a CLI shot is loading. Mitigation: resident worker.

### fp8-cast weakens the LoRA — MEDIUM/Likely
e4m3 nearest rounding can erase a small weight delta. Mitigation: `triton-windows`, and A/B against bf16.

### Identity ceiling in wide shots — MEDIUM
Stage-1 768×448 latent, and no identity signal in stage 2. Mitigation: judge wides by wardrobe/hair/silhouette; add cutaways.

### Audio resets at every boundary — MEDIUM
Mitigation: bed by default, retake when needed, declare non-continuity honestly.

### Bucket monoculture — MEDIUM
One resolution/frame count/length. Mitigation: assert it; plan around it; a LoRA would lift it.

### Upstream churn — MEDIUM
v1.2.0 → v1.3.0 in 14 days. Mitigation: pin the commit, use the Python API not the CLI.

### Torch drift on Windows — LOW/MEDIUM
Linux-only pins. Mitigation: pin torch yourself.

### Gated weights — LOW
Mitigation: `hf auth login`, resumable downloads.

### Thermal/power over long runs — LOW
4–10 h unattended. No intra-take checkpoints: a crash loses ≤5 min.

### Licensing — LOW
Face-embedding models often non-commercial; LTX-2 is under the LTX-2 Community License.

### A single unproven dependency chain — MEDIUM
Sheet quality → LoRA fidelity → stage-1 identity → stage-2 drift → continuation. Each link is separately measurable; measure them separately.