# Acceptance Criteria — CORRECTED

Replaces spec `docs/12-acceptance-criteria.md`. Every criterion is testable on the target machine.

## Environment

- `uv sync` completes on native Windows with no WSL, and `torch.cuda.is_available()` is true.
- The model set downloads to **72.4 GB**, without the nvfp4 transformer or the dev transformer.
- `triton-windows` is installed and the diffusion-VAE decoder does not fall back to eager SDPA.
- Sysmem fallback is disabled for `python.exe`; an oversized job raises rather than silently spilling.
- `--quantization nvfp4-prequant --offload cpu` raises the documented streaming-guard error at construction, with a clear message rather than a stack trace.

## Runtime profiles

- `fp8-cast --offload cpu` completes a 1536×896 / 121-frame Ingredients shot **twice consecutively** with no OOM and ≥1 GB VRAM headroom.
- `bf16 --offload cpu` completes the same shot and is selectable per project.
- The active profile, quantisation and offload mode are recorded in every take manifest.

## Bucket conformance (FR-064)

For every Ingredients call, the code asserts and the manifest records:

- stage-1 size == 768×448, frames == 121, frame_rate == 24, landscape;
- the conditioning video is ≥121 frames and matches the target resolution and frame rate;
- a non-conformant call fails loudly rather than silently rendering off-bucket.

## Character continuity

For a benchmark project with one principal character, over ≥20 shots:

- every Ingredients call references the same identity version sha;
- the first-letter the *trained bucket* resolution and frame count;
- the conditioning video hash is identical across calls (no per-shot regeneration);
- identity evaluation runs on every take;
- no generated frame is auto-promoted to canonical;
- a take with a low rank score is still selectable with an explicit override.

## Continuity

- Every window edge carries an explicit transition class.
- A hard-cut edge never invokes interpolation.
- A continuation edge carries a latent prefix or tail handover with a recorded handover frame.
- A failed boundary is repaired by continuation, seam retake, re-anchor, or conversion to a motivated cut.
- Audio is either continuous (single bed, or audio retakes) or **explicitly declared non-continuous** in the render manifest — never silently jumping while claiming continuity.

## Identity falsification gate (go/no-go)

- The day-3 experiment emits a machine-readable report plus a blind shuffle set.
- ArcFace: treatment median ≥ 0.40 **and** treatment − control ≥ 0.15.
- Human blind: ≥16/20 treatments and ≤2/5 controls judged "same person".
- Speed: ≤8 min per preview take.
- If the gate fails, a character LoRA is the declared fallback and no app code is written before that decision.

## Long-form behaviour

- 15 s–240 s targets accepted; final duration within 5 % of target unless the plan changed.
- A 90 s plan contains multiple independently repairable windows.
- A 240 s project survives an application and worker restart.

## Reproducibility

- Every take records prompt, model revision, adapter version, seed, dimensions, fps, quantisation, offload mode, **pipeline**, reference hashes, and output hash.
- Same seed twice → mean abs pixel diff < 2/255, which is what makes preview→final re-render valid.
- Bit-exactness across driver or torch upgrades is not claimed; the criterion is "re-runnable".

## Repair isolation

- Regenerating a hard-cut window invalidates no other group.
- Regenerating inside a continuation chain invalidates only downstream consumers of that tail.

## Cost budget

- 90 s video ≤ 4 h GPU; 240 s ≤ 10 h.
- Measured seconds-per-take and weight-load fraction are reported per run.

## UI simplicity (softened for a solo project)

- At most five primary controls before generation on the main screen.
- No diffusion parameter exposed on the primary screen; the advanced drawer is optional.
- A first-time user can start generation without reading setup docs once models are installed.