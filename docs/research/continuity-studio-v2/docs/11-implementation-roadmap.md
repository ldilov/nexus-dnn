# Implementation Roadmap — CORRECTED

Replaces spec `docs/11-implementation-roadmap.md`.

## What was wrong with the original ordering

- **Phase 0 spends effort on dead ends** — the NVFP4 experiment cannot succeed on this box, and the diffusion-VAE comparison is a finishing concern.
- **Phase 1 builds the whole product shell before multi-shot identity is proven**, and its exit criterion is *one shot*. If Ingredients fails at Phase 2, the shell work is wasted.
- **Phase 4 (bridges, interpolation, seam search) lands before anyone has watched an assembled multi-shot video.** You do not yet know which seams bother you.
- **Phase 6 depends on DFR**, which cannot refine an approved take.
- Net effect: the user first watches a 2–3 minute video at the end of Phase 6.

## Corrected principle

**Prove identity across shots with a script, assemble with hard cuts, watch it, then build only what the watched failures demand.**

## Day 0 (evening)

Start the ~72.4 GB download in the background: distilled bf16 transformer, Gemma 4 12B text encoder, conv VAE, audio VAE, spatial upsampler, Ingredients IC-LoRA. `uv sync` natively on Windows. `hf auth login` first (gated repos). Install `triton-windows`.

## Week 1 — falsify the risk, then watch a video

| Day | Milestone | Exit test (pass = move on) |
|---|---|---|
| **1** | Environment + plain distilled I2V from the user's image, `--quantization fp8-cast --offload cpu`, 121 frames @1536×896. Log wall-clock, peak VRAM, peak RAM. Disable sysmem fallback for `python.exe`. | Two consecutive runs produce a playable MP4. `torch.cuda.is_available()` true. Wall-clock ≤ 10 min/clip, no OOM, ≥1 GB VRAM headroom. |
| **2** | Reference sheet (768×448, black bg, big face panel) → loop to 121 frames @24 fps. Run `ic_lora` at **two** candidate sizes to resolve bucket ambiguity: `--width 1536 --height 896` and `--width 768 --height 448`. Test determinism: same seed twice. | Pick the size whose face is recognisable and sharp. Same seed → mean abs pixel diff < 2/255 (this is what makes preview→final re-render valid). Preview ≤ 5 min/take. |
| **3** | **Identity falsification experiment** (below). Script only, zero app code. | Thresholds pass. **If it fails, stop and rethink the identity mechanism.** |
| **4** | Hand-write a 12-scene storyboard for ~60 s. Render loop that skips existing outputs. Assemble with hard cuts, strip audio, add one music bed + loudnorm. | A 60 s MP4 watched end to end. Write every failure to `failures.md` with a category. |
| **5** | `plan.py`: prompt → storyboard via the local LLM. Rank 2 seeds/shot. Kick off a 2–3 min render overnight. | Next morning: a 2–3 min video exists and ≥80% of shots are acceptable without manual re-roll. |
| **6** | `reroll S07 --seed N`. Final pass: re-run stage 2 on approved latents at 1536×896. | Final shots visually match previews; re-assembled at full res. |
| **7** | Buffer. Tally `failures.md` by category. | Written go/no-go: does the tally demand a review UI, continuation, a character LoRA, or a second character? |

## The identity falsification experiment (day 3) — the highest-risk assumption

> **Assumption under test:** a sheet built from one image, through the Ingredients IC-LoRA at the 16 GB-feasible bucket, keeps that character recognisable across ~20 independently generated shots with varied framing, at ≤8 min/take.

Nothing in the LTX repo proves this. The LoRA lives in a separate model card, was trained on a different base (dev), with `first_frame_conditioning_p 0.0`, at one small resolution.

**Method**
1. Sheet: 768×448, black bg, face crop ≥40% of area, full-body crop, no text. Loop to 121 frames.
2. 10 prompts: close-up front · close-up ¾ · medium walk-in · profile turn · full-body wide · back-facing walk · seated low light · rain/night lighting change · over-the-shoulder · fast action.
3. 20 treatment takes (each prompt × 2 seeds, with the sheet).
4. 5 control takes (same prompts, no LoRA) — the controls expose a lax judge.
5. Measure: blind human line-up, ArcFace cosine vs the source face, wall-clock per take.

**Pass/fail**

| Metric | Pass |
|---|---|
| Human blind | ≥16/20 treatment judged "same person" **and** ≤2/5 controls judged "same person" |
| Per framing | ≥9 of 10 framings have ≥1 passing seed |
| ArcFace | treatment median − control median ≥ 0.15 **and** treatment median ≥ 0.40 (ESTIMATE) |
| Speed | ≤8 min/take at preview size |

Also measure on the same set: **fp8-cast vs bf16** (P0-4), and **Ingredients + `--image` together** vs sheet-only (the untested `first_frame_conditioning_p 0.0` combination).

**If it fails:** try a 3-panel sheet (face, ¾, body — cropped and flipped from the source). If it still fails, a **character LoRA via `ltx-trainer`** becomes the identity mechanism — a different project, so decide before writing app code. A LoRA would also lift the 5.04 s cap.

## Weeks 2–4 — only if day 3 passed

- **Week 2:** upgrade `nexus-dnn`'s `nexus-video-ltx23` extension to an LTX-2.5 + Ingredients runtime profile; review page (shot grid, play, re-roll, pick, re-assemble).
- **Week 3:** latent-prefix continuation per edge, opt-in; seam retake; audio bed vs stems.
- **Week 4:** multishot scene windows (10–20 s with internal cuts) replacing flat shot lists; cast detection if the tally asks; second character only if needed.

## Weeks 5+ — deferred

4-minute hardening · Wan adapter · user-trained LoRA training loop · NLE export · S3/MinIO · multi-GPU · the spec's Phase 7 items.

## Per-feature order (keep)

Domain model + test → adapter → durable workflow → API → UI → observability → docs. But drop the spec's 8-gate Definition of Done for a side project; it multiplies every feature by 8 and is a year of evenings.