# Generation Pipeline — CORRECTED

Replaces spec `docs/05-generation-pipeline.md`.

## What changes and why

Three structural corrections:

1. **The unit is a scene window, not a shot.** LTX-2.5 does native multishot (2–4 cuts inside one generation, shared identity/lighting/audio). Generating independent 5 s shots manufactures seams and then spends compute repairing them.
2. **"Final quality" is a re-run of stage 2 on the saved latent — not `DFRPipeline`.** DFR takes no input video and carries no Ingredients reference, so it re-rolls the shot with a possibly different character.
3. **Generation runs in a resident worker, not per-shot CLI calls.** Models do not persist between calls (`ltx-pipelines/CLAUDE.md:63`); each CLI call costs ~1.5–3 min of loading (ESTIMATE).

## Revised flow

```text
image + prompt
  -> asset analysis
  -> cast/world memory (identity pack, sheet, 121f 768x448 conditioning video)
  -> story planner  -> SCENE WINDOWS (10-20s) with 2-4 internal cuts
  -> anchor authoring (identity-correct frames extracted from Ingredients shots)
  -> window generation queue  [resident worker: warm weights, cached embeddings]
  -> identity + motion validation (rank, don't gate)
  -> boundary resolution (latent-prefix continuation | seam retake | motivated cut)
  -> approved timeline
  -> FINAL PASS: re-run stage 2 on the approved latent at 1536x896, then decode
  -> audio bed + optional stems, encode, export
```

## Step 1 — Ingest

Unchanged: normalize media, detect entities, record project constraints. Content-address sources.

## Step 2 — Cast and world memory

Per corrected `docs/04`. Build the reference sheet at **768×448**, allocate the largest panels to recurring people, then loop to a **121-frame / 24 fps** static video. This asset is the identity conditioning for every Ingredients call.

## Step 3 — Plan scene windows, not a shot list

A 90 s target is ~6–9 windows of 10–20 s, each containing 2–4 cuts written into the prompt. Each window spec:

```yaml
id: W003
target_seconds: 14
internal_cuts: 2
mode: multishot
cast: [mara:raincoat-wet-v1]
location: neon_station:night-rain-v1
action: >
  Mara pushes through the turnstile and stops. CUT to a low angle on her boots
  in the puddle. CUT back to a medium shot as she turns toward the tunnel.
audio_intent: continuous rain and a held low string bed
transition_in: hard_cut
transition_out: continuation
```

**Duration reality check.** `--num-frames` must be `8k+1`. A 121-frame Ingredients shot is 5.04 s and is the LoRA's only trained bucket; a 10–20 s window is **off-bucket for Ingredients** and is driven by the plain distilled model with an anchor frame. Decide per window which path is used; do not pretend a 20 s Ingredients shot is in distribution.

## Step 4 — Generation groups

Group windows that must share temporal context. Reset at deliberate cuts. Cap a continuation chain at ~3 windows, then re-anchor from Ingredients — chain drift is real.

## Step 5 — Anchor frames

- Window 1 anchors on the user's image.
- Later windows anchor on a **frame extracted from an approved Ingredients shot** (identity-correct by construction) rather than a generated image model.
- The spec's assumption that anchors come from a separate image model is a dependency the spec never names. Prefer extraction; add an image model only if extraction fails.
- Note the risk: `first_frame_conditioning_p 0.0` on the Ingredients LoRA means it trained with no first-frame image, so `--image` + `--video-conditioning` together is untested. Verify in Phase 0.

## Step 6 — Generate

### Ingredients shot (identity-critical, ≤121 frames, landscape)
`ICLoraPipeline` + `--video-conditioning sheet.mp4 1.0`, `--width 1536 --height 896 --num-frames 121`.

### Characterless shot (establishing, inserts)
Plain `DistilledPipeline` — skip the reference tokens and their ×2 stage-1 cost.

### Continuation
Previous approved tail as a **multi-frame latent prefix** (`VideoConditionByLatentIndex`, 3 latent frames ≈ 17 pixel frames), hard handover at the prefix end. No blend.

### Final pass
Keep the approved take's `video_latent`; re-run stage 2 at full size and decode. **This requires the Python API** — the CLI writes only the MP4 and discards the latent.

## Step 7 — Validate (rank, don't gate)

Evaluate media integrity + face identity (ArcFace cosine vs the canonical source, median over a track, plus max−min jump). Everything else is a human eyeball in the MVP. See corrected `docs/10`.

## Step 8 — Resolve boundaries

Per corrected `docs/06`: continuation → seam retake → motivated cut. Keep the edge taxonomy as assertions.

## Step 9 — Final pass and assembly

- Re-run stage 2 on approved latents.
- Optional light detail pass; **not** DFR.
- Decode with the chosen VAE, accepting that swapping the VAE also changes conditioning (same file supplies encoder + decoder).
- Audio: since every pipeline emits audio per generation, either retake audio across boundaries or strip it and lay one bed. Do not claim a continuous mix you are not computing.
- Encode H.264/H.265 + AAC.

## Preview-first (keep — the spec's best instinct)

```text
low-res anchors -> preview shots (--skip-stage-2) -> rank -> user approval
  -> final stage-2 re-render of approved takes only -> assembly
```
`--skip-stage-2` gives a 768×448 preview at ~half cost, and the same seed + same stage-1 latent means the final re-render matches the preview. Verify that determinism on day 2.