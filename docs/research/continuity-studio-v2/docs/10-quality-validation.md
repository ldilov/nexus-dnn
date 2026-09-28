# Quality Validation — CORRECTED

Replaces spec `docs/10-quality-validation.md`.

## Principle change: rank, don't gate

The spec builds a seven-layer evaluator with per-character calibrated thresholds, hard failures, and an automatic repair ladder. For a solo builder that is months of work, and the calibration data it needs (labelled positives *and negatives*) will never actually exist.

**Replace with: render 2 seeds per shot, auto-rank them, let the human veto.** No calibrated gates.

## What earns its place

| Evaluator | Verdict | Why |
|---|---|---|
| **Media integrity** — expected frame count, decodable, no all-black/all-identical spans, audio/video duration match | **keep** | ~30 LOC with ffprobe + numpy; catches silent pipeline failures |
| **Face identity: ArcFace cosine vs canonical, median over a track** | **keep — the core** | the cheapest reliable "character changed" signal; use it to *rank*, not gate |
| **Within-shot identity jump** (max − min cosine over the track) | **keep** | free once embeddings exist; catches mid-shot morphs, which people hate most |
| Wardrobe: HSV histogram of the person box vs the reference crop | **maybe** | add only if your failure log shows wardrobe drift |
| Body/silhouette identity for wides and back-facing | **theatre** | needs a trained ReID model; the human is faster |
| Prop presence and handedness | **theatre** | needs open-vocab detection + relation logic |
| Location embeddings | **theatre** | the prompt and sheet already carry the location; failures are obvious on sight |
| Optical-flow jerk, geometry popping, flicker, repeated loops | **theatre for MVP** | flow models + tuned thresholds cost weeks; the distilled model's failures are visible at a glance |
| Pose / camera-motion / audio-phase seam metrics | **defer** | only matter for continuous handovers; a seam retake shows you directly |
| Prompt adherence via a VLM | **defer** | a second large model competing for VRAM |
| Per-character calibrated thresholds | **cut** | see above |
| Automatic repair ladder | **cut** | replace with 2 seeds + auto-pick + human re-roll |

## The cheapest thing that actually catches "the character changed"

```text
for each take:
  sample every 12th frame -> detect face -> keep faces >= 64 px
  -> ArcFace embed -> cosine vs the canonical source embedding
  score = median(cos)
  jump  = max(cos) - min(cos)          # mid-shot morph detector
pick  = argmax(score) among takes with jump < 0.25      # ESTIMATE threshold
flag  = score < (project_median - 0.10)                 # amber badge in review
```

Runs on CPU/ONNX in seconds per take, so it never competes with the render for VRAM. InsightFace `buffalo_l` is a reasonable default; note its models are non-commercial-research licensed (fine for personal use).

## Two failure modes the spec's evaluators would have missed

1. **Stage 2 can drift a face that stage 1 got right.** The IC-LoRA conditions stage 1 only. So evaluate the **final** frames, not the stage-1 preview, when judging identity.
2. **Per-shot audio resets at every boundary.** A "continuous mix" assertion will fail unless you actually compute one. Evaluate audio energy/phase across boundaries, or decide up front to overlay a bed.

## Repair policy — narrowed

Pick the narrowest intervention:

1. Different boundary frame selection (only for real overlaps).
2. Bounded colour/crop alignment.
3. **Seam retake** — regenerate ~1 s across the boundary with context (video + audio). This is the workhorse.
4. Another seed.
5. Re-anchor from an Ingredients shot, then regenerate the window.
6. Split into two windows with a motivated cut.
7. Convert the edge to a motivated cut.

## Retry budget

Default: **2 seeds per shot**, auto-rank, escalate to human review. Skip the spec's "1 stronger-reference retry + 1 shorter-shot/split attempt" as automatic steps — do them on human request. Never loop unbounded.

## Benchmark set (keep, it's good)

Close-up dialogue · full-body walk · profile turn · back-facing walk · two-character exchange · recurring prop handoff · indoor-to-outdoor cut · three-window continuous action · rain/changing illumination. Track by model revision and runtime profile. **Also calibrate the fp8-cast vs bf16 question here** (`docs/07` P0-4).

## Product metrics (keep, plus two)

Keep: auto-accept rate, attempts per accepted shot, identity failure rate per framing, boundary failure rate, user re-roll rate. Add:

- **seconds per take** (guards the sysmem-fallback cliff),
- **weight-load fraction of wall-clock** (justifies the resident worker).