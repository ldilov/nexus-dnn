# Review B — Continuity Studio spec vs. a solo builder's budget

**Labels.** **FACT** means checked in the spec or in the `ltx2/` source, with a file reference. **ESTIMATE** means my own arithmetic or judgement; replace it with measurements from the week-1 plan. **INFERENCE** means reasoning from facts that has not been tested.

---

## 0. What the LTX-2.5 repo actually gives you (this changes the plan)

| # | Fact (source) | Consequence for the spec |
|---|---|---|
| F1 | `ICLoraPipeline` runs in two stages. `--width/--height` set the **final** size, and stage 1 runs at half of it (`ic_lora.py:257-263`). The default output is 1536×1024 (`constants.py:43-44`, `args.py:1201`). The IC reference is encoded at the stage-1 size ÷ `reference_downscale_factor` (`iclora_utils.py:115-117`). | The "768×448 bucket" is ambiguous. If 768×448 is the stage-1 bucket, the call needs `--width 1536 --height 896`. The spec's example call (doc 07) leaves width and height out, so it would render at 1536×1024, which is off-bucket. **Resolve this on day 2.** |
| F2 | `--skip-stage-2` writes the stage-1 result at half size (`ic_lora.py:440-446`). | You get a **preview mode at the trained bucket for free**, at roughly half the cost. |
| F3 | `ICLoraPipeline` also accepts `--image PATH FRAME_IDX STRENGTH`, more than once. Index 0 replaces the latent; any other index becomes keyframe tokens (`args.py:814-834`, `helpers.py:308-319`). Stage 2 re-applies the images but **not** the IC reference (`ic_lora.py:311-320`). | Start frame, end frame and last-frame continuation all work **inside the identity-conditioned distilled pipeline**. Identity is fixed in stage 1. |
| F4 | `KeyframeInterpolationPipeline` uses the **full dev transformer** with CFG/STG guidance, adds the distilled LoRA only in stage 2, and takes no video conditioning (`keyframe_interpolation.py:55-62, 296-340`). | Bridges would need a second 22B checkpoint (≈44 GB bf16, ESTIMATE from parameter count) and a guided many-step schedule. They also **cannot carry the Ingredients sheet**, so they break FR-013. |
| F5 | `RetakePipeline` is distilled, single-stage at the source resolution, and has no reference-video input (`retake.py:84-93, 337-373`). | A region retake drops identity conditioning, exactly where you would use it to fix identity. |
| F6 | `DFRPipeline` generates from a prompt plus images. It takes no input video, and its IC slot is internal (`dfr_pipeline.py:1039-1070`, `docs/pipelines.md:169`). | "DFR final pass on approved takes" (docs 05/07, Phase 6) is incoherent: DFR **re-rolls** the shot without Ingredients. It cannot refine the take you approved. |
| F7 | NVFP4 combined with offload raises an error (`utils/blocks.py:381-388`). The `ltx-kernels` toolchain and `nvidia-cutlass-dsl` are marked Linux-only (root `pyproject.toml` dev group; `ltx-kernels/pyproject.toml:14`). | Profile A (NVFP4 + `--offload cpu`, doc 07) **cannot run** on this Windows box. Profile B (fp8-cast + CPU offload) is the only real profile. |
| F8 | Windows runs natively: `natten` is skipped and decoding falls back to Triton or eager (README; `docs/optimization.md:189-192`). | The "Linux/WSL worker, Windows UI" split in the README is unnecessary. Stay on native Windows. |
| F9 | The repo never mentions "Ingredients" (grep). The `ICLoraPipeline` docstring describes depth, pose and edge control. | The whole identity strategy rests on one external LoRA and its model card. Nothing in the repo shows the reference-sheet use case. |
| F10 | `num_frames = 8k+1` (`args.py:780-783`). IC-LoRA has no `--auto-duration`. The distilled schedule is 8 steps in stage 1 and 3 in stage 2 (`constants.py:17-20`). | A shot at the trained bucket is 121 frames ≈ 5.04 s. The spec's "5–10 s shots" are off-distribution above 121 frames. |
| F11 | Every pipeline generates audio jointly with the video (`ic_lora.py`, audio `ModalitySpec` in stage 1). | Each shot gets its own ambience, and it will jump at every cut. That breaks FR-053 unless the audio is thrown away. |
| F12 | torch is pinned to the `cu132` index (`ltx-core/pyproject.toml:44-52`). The machine reports CUDA 13.0. | Check on day 1 that the driver runs cu132 wheels. INFERENCE: minor-version compatibility usually makes this work. |

---

## 1. Verdict: proportionate or resume-driven?

**It is resume-driven over-engineering: about 5–10× the plumbing this problem needs for one person (ESTIMATE).** The spec is a well-written design for a funded team shipping a product to strangers. The user is a single technical creator with one machine and one GPU. Three reasons:

1. **The risk sits in model behaviour, and the architecture doesn't touch it.** Whether the character survives 20 shots, whether a seam is visible, whether 16 GB can hold the job: Tauri, FastAPI, SQLite, SSE and 7 bounded contexts help with none of these. They are all built (Phase 1) before the only thing that matters is proven (Phases 2 and 4).
2. **The Definition of Done multiplies every feature by 8.** AGENTS.md requires domain behaviour, API contract, UI state, persistence, events, recovery, tests and an operator note for each feature. With ~40 FRs, that is a year of evenings.
3. **Several components repeat what the filesystem already does.** If `shots/S07/take-02.mp4` exists, the job is done. That is a durable, idempotent, resumable queue with zero code. SSE pushes progress for a job that changes state every 3–6 minutes.

**Recommendation: a script-first pipeline in one long-lived Python process, the filesystem as the database, and a thin local web review page only after week 1.**

```text
cs/
  sheet.py     image -> reference-sheet.png -> static 121-frame mp4 (PIL + ffmpeg)
  plan.py      prompt -> storyboard.yaml via an LLM; the user edits the YAML
  render.py    storyboard.yaml -> shots/Sxx/take-NN.mp4 + take-NN.json, skipping files that exist
  score.py     ArcFace ranking of takes -> picks.yaml
  assemble.py  picks.yaml -> ffmpeg hard-cut concat + music bed + loudnorm -> out.mp4
  review/      (week 2+) one HTML page served by a ~150-line FastAPI app: shot grid, re-roll, pick, re-assemble
```

- **Keep exactly one seam**: `render_shot(shot, sheet, seed, preview: bool) -> Path`. It imports `ltx_pipelines` in-process. It does **not** shell out to the CLI for every shot. Each CLI call reloads ~70 GB of weights (ESTIMATE: 1–3 minutes lost per shot, depending on the page cache).
- For crash isolation, run one subprocess per storyboard batch. After a crash, rerun it; finished files are skipped.
- **Size: roughly 1.5–2.5k LOC, against 15–25k for the spec as written (ESTIMATE).** Swapping models later only touches `render_shot`. That is the one adapter worth having.

---

## 2. Scope surgery

| Item | Verdict | Reason |
|---|---|---|
| Tauri desktop shell | **CUT** | Adds a Rust toolchain, IPC and packaging for a single user on their own machine. A browser tab does the same job. |
| React + TS frontend | **DEFER** (week 2, plain HTML/htmx or a tiny React page) | A shot grid with re-roll and pick is one page, not an app. |
| FastAPI orchestrator + domain API (doc 09) | **DEFER / shrink** to ~5 endpoints serving the review page | The CLI scripts are the orchestrator. The HTTP layer only exists for the review page. |
| Separate inference worker process | **KEEP (simplified)** | Worth having for CUDA crash isolation and keeping weights warm, but as one subprocess per batch, not a daemon with a protocol. |
| SQLite durable queue, priorities, idempotency keys | **CUT** | Output-file existence plus per-take JSON manifests are already durable and idempotent. |
| SSE/WebSocket event bus | **CUT** | Poll a `progress.json` every 5 s, or tail a log. |
| Content-addressed asset store | **CUT** | Disk use is ~1 GB per delivered minute (§7). A dedupe store is theatre. Use `project/shots/Sxx/take-NN.*`. |
| Per-take reproducibility manifest | **KEEP** | Cheap (one JSON dump) and essential for re-rolls and for preview→final re-renders. |
| 7 bounded contexts / 15-module layout | **CUT** | Five scripts. Refactor when a file passes ~400 lines. |
| Adapter protocols (4 interfaces) | **CUT to 1** | Only `render_shot` protects anything. `TransitionProcessor` and `IdentityConditioner` are plain functions. |
| LLM shot planner → editable YAML | **KEEP** | This is the real product value. The user edits YAML, not a storyboard UI. |
| Automatic cast/prop/location detection | **DEFER** | One principal character, described once in the YAML. Detection is a nice-to-have. |
| Reference-sheet composer (crop face + body from one image) | **KEEP** | Required input for Ingredients; ~80 LOC of PIL. |
| Generating complementary views (turnaround) | **DEFER** | The stack has no image model. Test first whether a single-view sheet is enough (§5). |
| Anchor keyframe authoring for every hard cut | **CUT** | The stack has no image model, and Ingredients plus the prompt *is* the identity mechanism. Anchor only shot 1 (the user's image). |
| Custom quality stack: face, pose, optical flow, seams (doc 10) | **CUT to ArcFace ranking + integrity check** | See §6. |
| Calibrated thresholds, gating, retry/repair ladder | **CUT** | Rank takes and let the human veto. No calibration data exists for a gate. |
| Automatic OOM fallback ladder | **CUT** | One fixed, measured profile. An OOM is a bug you fix once, not a runtime branch. |
| Continuous handover with flow-based seam search and blending | **CUT** | Hard cuts only in the MVP (§7). |
| Last-frame continuation (`--image last.png 0 1.0`) | **DEFER** (week 3, opt-in per edge) | Cheap to add via F3. Use it only where a cut feels wrong. |
| Keyframe-interpolation bridges | **CUT** | Needs the dev model, a guided schedule and +44 GB, and gets no Ingredients conditioning (F4). |
| Region retake | **CUT** | Loses identity conditioning (F5). Re-roll the whole 5 s shot instead. |
| Multi-character (two locked principals) | **DEFER** | At 768×448, two characters in one sheet means tiny faces. Prove one first. |
| 4-minute target | **DEFER** | 48 shots and a 10–12 h render (§7). The stated goal is 2–3 minutes. |
| Phase 6 finishing: DFR, diffusion VAE, temporal upscale, color normalisation | **CUT DFR, DEFER the rest** | DFR re-rolls rather than refines (F6). "Final" is stage 2 re-run with the same seed, plus loudnorm. |
| Audio: J/L-cuts, continuous mix | **CUT to "strip generated audio, lay one music/ambience bed"** | Per-shot generated audio jumps at cuts (F11). |
| Phase 7 hardening: archive, disk prediction, checkpointing | **CUT** | Not needed for one user with 516 GB free. |
| NVFP4 profile | **CUT** (on Windows) | Raises with offload, and the kernels are Linux-only (F7). Re-test only if you ever install Linux. |
| Wan2.2/WanGP adapter | **DEFER indefinitely** | A second model family doubles the risk surface. |
| Five-control UX, advanced drawer, accessibility spec | **DEFER** | The user of a side project is the builder. Optimise for them editing YAML. |
| Definition of Done ×8 gates per feature | **CUT** | Replace with: it works on a real video, and one smoke test exists for the script. |

---

## 3. Roadmap resequencing

**Where the spec's order wastes time**

- **Phase 1 builds the product shell before multi-shot identity has been shown.** The shell is Tauri, FastAPI, the queue, cancellation and restart recovery. It is ~2–4 weeks (ESTIMATE) of plumbing, and its exit criterion is *one shot*. If Ingredients fails at Phase 2, all of that shell work is wasted.
- **Phase 0 spends effort on dead ends.** The NVFP4 experiment is dead on Windows (F7). The diffusion-VAE comparison is a finishing concern. Neither blocks the user from watching a video.
- **Phase 4 (bridges, keyframe interpolation, seam search) comes before a single assembled multi-shot video has been watched.** You don't yet know which seams bother you.
- **Phase 5 (automatic repair) comes before a human has catalogued real failures.** The repair ladder is designed blind.
- **Phase 6 relies on DFR, which cannot do the job** (F6).
- **"Watch a 2–3 min video" first happens at the end of Phase 6**, which is months away. It should happen on day 5.

**Shortest path.** Prove identity across shots with a script. Assemble with hard cuts. Watch. Only then build what the watched failures demand.

**Day 0 (evening):** start the ~70 GB download: distilled bf16 transformer, Gemma 4 12B TE, conv VAE, audio VAE, spatial upsampler and the Ingredients LoRA. Run `uv sync` on native Windows.

| Day | Milestone | Exit test (pass = move on) |
|---|---|---|
| **1** | Environment + plain distilled I2V from the user's image: `--quantization fp8-cast --offload cpu`, 121 frames. Record wall-clock, peak VRAM (`nvidia-smi --query-gpu=memory.used -lms 500`) and peak RAM. | `torch.cuda.is_available()` with cu132 (F12). **Two consecutive runs** produce a playable MP4. Wall-clock ≤ 10 min per clip. No OOM with ≥ 1 GB VRAM headroom. |
| **2** | `sheet.py`: black canvas, large face crop, full-body crop → PNG → `ffmpeg -loop 1 -t 5.04 -r 24` → 121-frame MP4. Run `ic_lora` at **both** candidate sizes: `--width 1536 --height 896 --skip-stage-2` (stage 1 = 768×448) and `--width 768 --height 448`. Test determinism: same seed twice, compare frames. | Resolve which size is the trained bucket (F1): pick the one whose face is recognisable and sharp. Preview ≤ 5 min per take. Same seed gives near-identical frames (mean abs pixel diff < 2/255), which enables preview→final re-render. |
| **3** | **Identity falsification experiment (§5).** 10 prompts × 2 seeds with the sheet, plus 5 text-only controls. Script only. | The §5 thresholds pass. **If they fail, stop and rethink**, e.g. a character LoRA via `ltx-trainer`, before building anything else. |
| **4** | Hand-write `storyboard.yaml` with 12 shots (≈60 s) using the doc-13 templates. `render.py` loops and skips existing outputs. `assemble.py` does a hard-cut concat, strips audio and adds a music bed with `loudnorm`. | A 60 s MP4 watched end to end. Every failure written to `failures.md` (shot, what broke, category). |
| **5** | `plan.py` turns the prompt into YAML with an LLM (only text leaves the machine), fixed to 5.04 s shots. `score.py` renders 2 seeds per shot and auto-picks the best ArcFace. Start a 2–3 min (24–36 shot) render **overnight**. | Next morning: a 2–3 min video exists, and ≥ 80% of its shots are acceptable without a manual re-roll. |
| **6** | `reroll S07 [--seed]`. Final pass: re-render picked takes with the same seed **without** `--skip-stage-2` → 1536×896. | The final shots visually match their previews. Re-assembled video at final resolution. |
| **7** | Buffer. Tally `failures.md` by category. | Written go/no-go: which of these does the failure tally demand next — review page, last-frame continuation, character LoRA, second character? |

**Weeks 2–4 (only if day 3 passed):**
- Week 2: the review page (grid, play, re-roll, pick, re-assemble).
- Week 3: opt-in last-frame continuation per edge, plus cast detection if the tally asks for it.
- Week 4: a second character or a user-trained identity LoRA, whichever the failures point to.

---

## 4. Where the spec's principles collide with themselves

| Principle A | Principle B | Collision | Resolution |
|---|---|---|---|
| The user never sees model settings; the planner picks shot lengths (FR-005, FR-020) | Ingredients is trained at 121 frames; `num_frames = 8k+1` (F10) | The planner has **one** safe duration (5.04 s). "5–10 s shots" and "±5% duration" really mean "choose a shot count". The planner cannot trade length for pacing without going off-distribution. | Fix shots at 121 frames. Pace with cut placement (trim in assembly) and shot count, not generation length. |
| Every recurring shot carries canonical references (FR-013, ADR-002) | Bridges, retakes and the DFR final pass (docs 05, 06, 10) | None of those three pipelines accepts the Ingredients reference video (F4–F6). The principle and the tool list cannot both hold. | Only use operations that go through `ICLoraPipeline`. Cut the others. |
| Canonical references on every shot | Per-shot latency | The IC reference adds reference tokens in stage 1: up to ≈2× tokens at `downscale_factor = 1` (ESTIMATE from `iclora_utils.py`). Every shot pays this, including shots where the character is absent. | Condition only shots with the character on screen. Characterless shots (establishing, inserts) use plain distilled I2V/T2V. |
| Previous frames are hints, not identity truth (AGENTS #4) | Continuous successors use tail context (FR-031) | A frame-0 image replaces the latent (F3). That is a hard constraint, and it dominates early frames over the IC reference. Drift in the tail frame propagates regardless of "star" conditioning. | Chain at most 2 windows. Accept the take only if the tail frame's ArcFace score is ≥ that of the canonical source. |
| No silent quality fallback | Automatic OOM fallback ladder + a minimal UI that never shows settings | Either the user is told (the UI stops being minimal) or not (the principle is broken). | Delete the ladder. One measured profile; OOM is a bug. |
| Automatic retry within budget (FR-042) | Thresholds "calibrated per character" (FR-041) + rejected takes unselectable without override | Calibration needs labelled negatives the user never provides, so the thresholds are hard-coded in practice. The gate will throw away good takes and pass bad ones. The retry budget (up to 4 attempts) × 48 shots × ~5 min ≈ 16 h of retries (ESTIMATE). | Rank takes, don't gate them. Fixed 2 takes per shot; the human re-rolls. |
| "Do not crossfade faces to hide seams" (AGENTS #6) | "Short flow-aware blend at the handover" (doc 06) | A blend on a shot with a face in frame *is* a face crossfade. | Hard cuts. No blends. |
| Hard cuts get a newly authored anchor keyframe (FR-032) | The model stack has no image model | Anchor authoring needs another 12–24B image model (VRAM, disk) that has **its own** identity problem. | No anchors after shot 1. Ingredients plus the prompt define the shot. |
| Local-first Windows target | "Linux preferred; UI on Windows talks to a WSL worker" | No WSL distro is installed, and the repo runs natively on Windows (F8). The split adds networking and path translation for nothing. | Native Windows only. |
| Continuous audio across boundaries (FR-053) | Joint per-shot audio generation (F11) | Every shot has its own room tone, so every cut jumps. | Strip it. One bed for the whole piece. |
| Five controls for a "non-technical user" (Phase 1 exit) | A side project whose only user is the builder | The UX spec serves a user who doesn't exist. | YAML plus the review page. |

---

## 5. The single highest-risk assumption

> **The assumption: a reference sheet built from the user's single image, fed to the Ingredients IC-LoRA at the 16 GB-feasible size, keeps that character recognisable across ~20 independently generated shots with varied framing, at ≤ 8 min per take.**

Everything downstream assumes this: star conditioning, the planner, assembly. The repo contains no evidence for it (F9). The spec's own mitigation list (turnarounds, view library, character LoRA) quietly admits it may fail.

**Experiment (day 3, ~60 lines of Python, zero app code)**

1. **Build the sheet.** Black canvas at the trained bucket size. Face crop in the largest panel (≥ 40% of the area) and a full-body crop from the same image. No generated views.
2. **Write 10 prompts** covering these framings:
   - close-up, front
   - close-up, three-quarter
   - medium walk toward camera
   - medium profile turn
   - full-body wide walk
   - back-facing walk away
   - seated, low light
   - rain/night neon lighting change
   - over-the-shoulder
   - fast action (running)
3. **Render 20 treatment takes:** each prompt × 2 seeds, with the sheet.
4. **Render 5 control takes:** the same prompts, text description only, no LoRA.
5. **Measure.**
   - **M1, human blind line-up.** Shuffle all 25 takes; the user labels each "same person / not". The controls expose a lax judge.
   - **M2, ArcFace.** InsightFace `buffalo_l`: cosine similarity between the source face and faces sampled every 12 frames. Take the median per take, using only frames where the face is ≥ 64 px.
   - **M3.** Wall-clock per take.

**Pass/fail**

| Metric | Pass |
|---|---|
| M1 | ≥ 16/20 treatment takes judged "same person", **and** ≤ 2/5 controls judged "same person" (otherwise the LoRA isn't earning its keep, or the judge is lax) |
| M1, per framing | At least 1 of the 2 seeds passes for ≥ 9 of the 10 framings (back-facing may fail: judge it by hair and wardrobe) |
| M2 | Median treatment cosine − median control cosine ≥ 0.15, **and** treatment median ≥ 0.40 (ESTIMATE: typical same-identity range for real photos; generated faces run lower) |
| M3 | ≤ 8 min per take at preview size. Above that, a 3-minute video is no longer an overnight render |

**If it fails:**
1. Retry with a 3-panel sheet (face, three-quarter, body) made by cropping and flipping.
2. If it still fails, a character LoRA via `packages/ltx-trainer` becomes the identity mechanism. That is a different project; decide before writing any app code.

---

## 6. Quality engineering

| Evaluator (doc 10) | Verdict | Why |
|---|---|---|
| Media integrity (frame count, black/frozen frames, decode OK) | **Earns it** | ~30 LOC with ffprobe and numpy. Catches silent pipeline failures. |
| **Face identity: ArcFace cosine vs canonical, median over a track** | **Earns it: the core** | The cheapest reliable "character changed" signal. Use it to **rank** takes, not gate them. |
| Within-shot identity jump (max−min cosine across the track) | **Earns it** | Free once you have the embeddings. Catches mid-shot morphs, which humans hate most. |
| Wardrobe: HSV histogram of the person box vs the reference crop | **Maybe** (week 3+) | Cheap; catches "red coat became blue". Add it only if `failures.md` shows wardrobe drift. |
| Body/silhouette identity for back-facing or wide shots | **Theatre** | Unreliable without a trained ReID model. For those shots the human is the evaluator. |
| Prop presence and handedness | **Theatre** | Needs open-vocabulary detection plus relation logic, a research project. |
| Location embeddings | **Theatre** | The prompt and sheet already hold the location. A failure is obvious on sight. |
| Optical-flow jerk, geometry popping, flicker, repeated loops | **Theatre for MVP** | Flow models and tuned thresholds cost weeks. The distilled model's typical failures are visible at a glance. |
| Pose / camera-motion / audio-phase seam metrics | **Cut** | Only relevant to continuous handovers, which are cut (§7). |
| Prompt adherence via a VLM | **Defer** | A second large model competing for VRAM. The human review is faster. |
| Per-character calibration from positive/negative sets | **Cut** | No labelled negatives will ever exist. Ranking needs no calibration. |
| Automatic repair ladder | **Cut** | Replace with a fixed 2 seeds per shot, auto-pick the best, human re-roll. |

**The cheapest thing that catches "the character changed":**

```text
for each take: sample every 12th frame -> InsightFace detect -> keep faces >= 64 px
  -> ArcFace embed -> cos vs canonical embedding
  score = median(cos); jump = max(cos) - min(cos)
pick   = argmax(score) among takes with jump < 0.25 (ESTIMATE)
flag   = score < (project median - 0.10)  -> shows as an amber badge in review
```

- It runs on CPU/ONNX in seconds per take, so it doesn't compete with the render for VRAM.
- **Caveat:** InsightFace's pretrained models are licensed for non-commercial research. That is fine for a personal project; note it if the project ever becomes a product.

---

## 7. Cost reality

**Per 5.04 s take (ESTIMATE, to be replaced by day 1–2 measurements)**

Derivation:
- **Stage 1 at 768×448, 121 frames:** 16 latent frames × 24×14 = 5,376 tokens, plus up to ~5,376 reference tokens ≈ 10.7k.
- **Stage 2 at 1536×896:** 21.5k tokens.
- **Compute:** ≈ 2 × 22e9 × tokens FLOPs per step. fp8-cast upcasts to bf16 for compute, at an assumed 30–60 effective TFLOPS.
- **Weight streaming:** +~1–2 s per step to stream ~22 GB of fp8 weights over PCIe.

| Mode | Steps | Wall-clock |
|---|---|---|
| Preview (`--skip-stage-2`, 768×448) | 8 | **~2–4 min** |
| Final (stages 1+2, 1536×896) | 8 + 3 | **~4–8 min** |
| Cold process start (TE + transformer load) | — | +1–3 min per process, which is why one process renders a whole batch |
| Keyframe bridge (dev model, guided, ~30–40 steps × 2–3 passes) | — | ~30–60 min, and no identity conditioning. **Don't.** |

**Per delivered minute** (12 shots × 5 s)

| Recipe | Wall-clock (ESTIMATE) |
|---|---|
| **Recommended:** 2 preview seeds per shot + ~20% human re-rolls + 1 final re-render per picked shot | 12×2.4×3 min + 12×6 min ≈ **~2.5 h** (range 1.5–5 h) |
| Spec as written: up to 4 automatic attempts, bridges on continuous edges, DFR finals | **~8–15 h** |
| 3-minute video, recommended recipe | **~7–8 h: one overnight run** |
| 4-minute video, recommended recipe | ~10–12 h |

**Disk**

| Item | Size | Label |
|---|---|---|
| Model set | ≈ 70–75 GB (22B bf16 transformer ≈ 44 GB; Gemma 12B ≈ 24 GB; VAEs, upsampler, LoRA ≈ 3–6 GB). The README states ~66 GiB for its base set. | ESTIMATE + FACT |
| Adding the dev transformer for keyframe interpolation | +~44 GB | ESTIMATE |
| Takes per delivered minute (≈ 30 previews + 12 finals at 5–20 MB each) | **~0.3–1 GB** | ESTIMATE |

On 516 GB free, disk is a non-issue. That is why the content-addressed store and cleanup tooling are theatre.

**RAM.** fp8-cast offload pins ~22 GB of weights. The TE needs ~24 GB during encode, plus the page cache. 96 GB is comfortable. Budget 0.5–1.5 GB of VRAM for the Windows desktop compositor, so the usable VRAM is ≈ 14.5 GB.

**Hard cuts instead of connected runs: yes. It simplifies the build massively, and the visible loss is small.**

| Hard cuts remove | Continuous runs would cost |
|---|---|
| All of doc 06: handles, boundary cost function, flow alignment, colour matching, seam validator, bridges | Sequential dependency: shot N+1 can't start until shot N is approved, which serialises the overnight batch around human review |
| The shot dependency graph (every shot becomes independent and re-rollable in any order) | Drift propagation through frame-0 latent replacement (§4) |
| Invalidation logic (FR-036, "repair isolation") | Motion-velocity jumps at the seam: one conditioning frame carries position, not velocity |
| The keyframe/retake pipelines and their identity gaps (F4, F5) | ~40% of the spec's total complexity (ESTIMATE) |

**Why the loss is small:** LTX shots are ~5 s, and edited film cuts every 2–6 s anyway. Continuity grammar (shot/reverse-shot, insert, cutaway, matching screen direction written into the prompts) hides the missing motion hand-offs. What you actually lose is the long single-take tracking shot. **Add opt-in last-frame continuation (F3) per edge in week 3, only where a cut reads wrong. Never add blending.**
