# Seamless Transitions — CORRECTED

Replaces spec `docs/06-seamless-transitions.md`.

## Principle (unchanged, and the spec was right)

A transition is selected from narrative intent, not because two files need concatenating. "Seamless" means the viewer experiences no *accidental* discontinuity. Never cross-fade a face to hide a bad seam.

**What changes:** the spec's *mechanism* is post-hoc stitching of independent clips — handles, flow estimation, handover search, flow-aware blending, plus a full dev-model `KeyframeInterpolationPipeline` for bridges. That works, but it is the expensive and artefact-prone path. **Minimal seams on this model come from generating fewer boundaries and conditioning across the ones that remain.**

The decisive fact the spec buried: `docs/15:27` notes LTX-2.5 has "native multishot", then `docs/15:28` says the plan "still uses independently repairable short shots". Independence is what creates the seams you then spend hours repairing.

## What the model actually provides

| Primitive | Surface | Seam value | Evidence |
|---|---|---|---|
| **Native multishot** | prompt prose ("a hard cut to…"), 2–4 cuts per generation | cuts *inside* one generation share identity, lighting, voice and a **continuous audio track**; seams exist only *between* generations | LTX-2.5 card; prompting guides |
| **Multi-frame latent prefix** | `VideoConditionByLatentIndex` at `latent_idx=0` | true continuation — the new window's first N latent frames **are** the previous tail; nothing to blend | `ltx-core/.../conditioning/types/latent_cond.py:21-37` |
| **Keyframes at any index** | `--image PATH IDX STRENGTH` (repeatable), on distilled pipelines incl. `ic_lora` | first+last-keyframe interpolation on the **fast** model — no dev model needed | `utils/args.py:814-831`, `helpers.py:285-321` |
| **Multi-frame keyframe clips** | `VideoConditionByKeyframeIndex(num_pixel_frames=…)` | a tail clip placed at any offset | `keyframe_cond.py:10-34` |
| **Seam retake** | `RetakePipeline` + `TemporalRegionMask` | regenerate ~1 s across a boundary with genuine context on both sides — **video and audio** | `retake.py:150-330` |
| Generated keyframe slots | distilled `--num-generated-keyframes` | fast-motion fidelity, not a seam tool | `docs/conditioning.md:29-61` |

`nexus-dnn` already implements the first two: `ltx2_conditioning.build_continuation_condition`, `build_reference_latent_condition`, `ltx2_multiscene` (`_DEF_CONTINUATION_STRENGTH = 0.5`, soft overlap via `denoise_mask = 1 - strength`, `_ADAIN_FACTOR = 0.2` drift control), plus `seam.py` (overlap drop → Reinhard colour match → linear/FILM/RIFE bridge).

## Revised transition policy

### 1. Unit = scene window, not shot

Generate 10–20 s windows containing 2–4 *internal* cuts. A 90 s video becomes ~6–9 generations instead of ~18–22. Write the cuts in the prompt, and state that the soundscape is continuous. Cuts inside a window cost nothing to seam.

### 2. Identity within and across windows

- Ingredients is locked to 121 frames / 768×448, so it **cannot** drive a 10–20 s window.
- Use Ingredients for close-ups and dialogue coverage, and — importantly — to **author identity-correct anchor frames** by extracting a clean frame from an Ingredients shot.
- Seed the multishot windows from those anchors, then continue with a latent prefix.
- Phase 0 must measure identity score per GPU-minute: Ingredients shots vs anchor-seeded multishot. Do not assume which wins.

### 3. Continuous links: latent-prefix continuation, hard handover

Continue the next window from the previous 17 frames (3 latent frames) as a prefix, then hand over at the prefix end. **No flow blend, no face cross-fade.** Cap a chain at ~3 windows, then re-anchor from Ingredients (the spec's anti-drift instinct was right). CLI fallback when you need it: retake-extension.

### 4. Continuous seams that remain: seam retake

Cut a 97-frame excerpt spanning the boundary and regenerate ~1–1.5 s with context both sides. This replaces most flow blends *and* most interpolation bridges, needs no dev model, and repairs **audio** at the same time.

### 5. Deliberate cuts between windows: keep them, and make them audio-led

J-cuts and L-cuts are worth more than any pixel-level seam treatment. **But note the audio trap below.**

### 6. Keep the spec's taxonomy and metrics as *validation*

continuous / hard cut / match cut / bridge / dissolve / audio-led, plus seam metrics, remain useful for asserting that a boundary is acceptable. They stop being the primary mechanism.

## AUDIO — the trap the spec walks into

LTX-2.5 generates **audio jointly with video** in every pipeline. Therefore **every cut is also an audio seam**: room tone, ambience and music reset at every boundary. This directly contradicts FR-053 ("audio mixed continuously across video boundaries with optional J-cuts and L-cuts").

Worse, `docs/13:18` asks each shot prompt to describe "sound" while dialogue/voice identity continuity is deferred out of MVP (`docs/01:90`).

Pick one, explicitly:
1. **Strip model audio** and lay one continuous score/ambience bed across the whole timeline; treat generated audio as optional stems. Simplest, and the safest for MVP.
2. **Audio-only seam retake** (Python API) across boundaries. Keeps model audio, costs more.
3. **Multishot windows** (already recommended) give intra-window audio continuity for free; combine with (1) for the between-window cuts.

## Boundary cost function (keep, but de-emphasise)

The spec's weighted cost over motion/pose/identity/colour/camera/audio is a reasonable *validator*. Identity stays a hard constraint for principals. Colour/exposure matching over non-face background regions with bounded correction is worth keeping only if you end up doing real overlaps; with latent-prefix continuation and seam retake it mostly disappears.

## Retake is not an identity tool

`RetakePipeline` takes **no reference-video conditioning**, so a face retake has no identity sheet (`retake.py:77-89`). And its CLI always regenerates video **and** audio; audio-only retake exists only in the Python API. So use retake for motion/detail/audio repair, not for "the face drifted".

## Keyframe interpolation bridges: mostly avoidable

`KeyframeInterpolationPipeline` needs the **full dev transformer (42.02 GB)** plus the **distilled LoRA (8.90 GB)** — neither is in the spec's model list — and runs a guided schedule (~30 steps, up to 4 passes/step) at ~30–60 min per bridge (ESTIMATE). It also gets **no Ingredients conditioning**, so a bridge can break FR-013. Prefer first+last-keyframe `--image` on the distilled model, or a seam retake, and only add the pipeline if those lose.

## RIFE / FILM policy (unchanged)

RIFE only for 24→48/60 fps conversion and tiny timing gaps. Never to repair a changed face, invent missing action, or connect unrelated angles. `nexus-dnn`'s `seam.py` already treats FILM/RIFE bridges as optional, off the default path, with a linear fallback and clean licensing (FILM Apache-2.0; RIFE code MIT with operator-supplied weights).

## Seam validation (condensed)

Loop 1 s either side of the boundary; compute optical-flow jerk, camera-motion jerk, face-embedding jump, pose jump, luminance jump, colour-histogram jump, audio energy/phase jump. On failure: pick a different handover pair → regenerate the right window with a stronger prefix → seam-retake → convert to a motivated cut. Only then consider a bridge.