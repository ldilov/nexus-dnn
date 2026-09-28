# Continuity Studio — Review Findings and Corrected Specs

Review date: 2026-09-22
Spec reviewed: `continuity-video-studio-spec.zip` (README.md, AGENTS.md, docs/01–15), "prepared on 2026-09-20"
Verified against: `Lightricks/LTX-2` @ `a95ab85` (v1.3.0), the LTX-2.5 and IC-LoRA Ingredients HF model cards, and **this machine**.

**Target machine (measured, not assumed):**
- Windows 11, RTX 5070 Ti **16,303 MiB**, compute capability **12.0 (sm_120)**, driver 616.92
- **96 GB RAM**, ~516 GB free on C: (3.3 TB volume)
- CUDA 13.0 toolkit, native Windows Python 3.11.9, `uv` present
- **No WSL distro is installed** (`wsl -l -v` → "no installed distributions")

---

## 1. Bottom line

**The product layer is good. The inference layer is built on sand.**

The spec is a genuinely well-written design document: the UX contract, transition taxonomy, identity-vs-motion separation, manifests, and "hard cuts over morphs" instincts are all correct, and its model **file names** check out. If you build it as written, though, it will not produce a video, because it is aimed at a runtime that cannot start on this machine, invokes the identity LoRA at a quarter of its trained resolution, and puts the "final quality" pass on a pipeline that throws the identity conditioning away.

Then the strategic finding, which matters more than any of the above:

> **You already own most of this application.** `D:\Workspace\repos\nexus-dnn` is a host-authoritative local AI platform with the exact architecture this spec proposes — Rust host, HTTP API + SSE, run/workflow/artifact/provenance/scheduler/storage/events crates, a Tauri desktop shell, a model store, and a 75-table SQLite schema. It already ships `extensions/builtin/nexus-video-ltx23` with an `image_to_long_video` recipe, a resident Python RPC worker, `external_segments` resumable rendering, latent-prefix continuation, AdaIN drift control, seam treatment, RIFE/FILM bridging, and a VRAM eviction guarantee.

The spec's Phase 1 (Tauri + FastAPI + SQLite queue + SSE + asset store) largely **rebuilds what already exists and works**. This is the single biggest change to make, and it turns a multi-month product build into an extension plus a continuity layer.

---

## 2. Blocking defects (P0) — fix before writing app code

### P0-1. The headline runtime cannot run. NVFP4 + `--offload cpu` is impossible.

The spec's Profile A (`docs/07:12-33`, README:33, ADR-004 at `docs/14:57`) is NVFP4 + CPU offload. In the real source, enabling any offload switches to a streaming builder, which **rejects every quantization policy except fp8-cast**:

```python
# ltx-pipelines/src/ltx_pipelines/utils/blocks.py:384-388
if quantization is not None and quantization.fuse_rule is not fp8_cast_fuse_rule:
    raise ValueError("Block streaming is not supported with this quantization policy "
                     "(only bf16 and fp8_cast are currently supported).")
```

Every other policy carries its own fuse rule, so every other policy trips this guard:

| `--quantization` | fuse_rule | with `--offload cpu/disk` | with `--offload none` |
|---|---|---|---|
| *(none — bf16)* | `bf16_fuse_rule` | **RUNS** (42 GB pinned) | Fails: 26.26 GB text encoder |
| `fp8-cast` | `fp8_cast_fuse_rule` (`fp8_cast.py:263,360`) | **RUNS — the only one** | Fails |
| `nvfp4-prequant` | `nvfp4_fuse_rule` (`nvfp4/__init__.py:63`, `nvfp4/fuse.py:50`) | **FAILS** | Fails (weights 18.72 GB > 16 GB) |
| `nvfp4-cast` | `nvfp4_fuse_rule` (`nvfp4/__init__.py:46`) | **FAILS** | Fails |
| `fp8-scaled-mm` | `fp8_scaled_mm_fuse_rule` (`fp8_scaled_mm.py:189`) | **FAILS** | no fp8 LTX-2.5 checkpoint published |

On native Windows it fails even harder: NVFP4 imports `ltx_kernels.nvfp4` during argument parsing, and `ltx-kernels` is a **Linux-only** compiled extension.

Consequence: the NVFP4 story in README:33, `docs/07:12-33`, `docs/08:154`, `docs/11:13`, `docs/14:57,94`, `docs/15:24` is void.
**Fix:** delete NVFP4 and `fp8-scaled-mm` from the spec. Only `fp8-cast + --offload cpu` and `bf16 + --offload cpu` are real.

> Note on that second profile: plain bf16 with CPU offload works (the streaming builder defaults to `bf16_fuse_rule`, `blocks.py:395`), needs ~42 GB pinned in your 96 GB, and fuses the LoRA in bf16 with **no fp8 rounding**. Compute speed is the same, because fp8-cast upcasts to bf16 before the matmul. See P0-4.

### P0-2. The Ingredients call as written runs the LoRA off-bucket — and the bucket is ambiguous

`docs/07:99-111` passes no `--width/--height`. Defaults are `stage_1_height=512, stage_1_width=768` (`utils/constants.py:43-44`) and `ICLoraPipeline` **halves** whatever you pass for stage 1. So:

- as written → stage 1 at 512×768, final 1024×1536. Off-bucket.
- if you literally add the spec's own 768×448 → stage 1 at **384×224**, a quarter of the trained pixel count. This is the worst case and the most likely thing a developer would type.

The IC-LoRA reference video is resized to the stage-1 size (`iclora_utils.py:116-117`), so the identity panels get resampled to 384×224 too.
**Fix:** author the sheet at 768×448, loop it to exactly 121 frames at 24 fps, and call
`--width 1536 --height 896 --num-frames 121 --frame-rate 24` (so stage 1 = 768×448).
Use `--skip-stage-2` for a 768×448 preview for free. And note 768×448 is **1.71:1, not 16:9** — 16:9 delivery needs a crop.

### P0-3. "DFR for approved final shots" is incoherent

`DFRPipeline` takes **no input video**. It is a fresh text/image-to-video pipeline whose only IC slot is its own internal stage-1 detail reference. So a "DFR final pass" **regenerates the shot from scratch, without the Ingredients reference** (`dfr_pipeline.py:1039-1070`), and can produce a different character than the take you approved. Same trap with the KeyframeInterpolation and Retake paths (see the corrected `docs/06`).
**Fix:** define "final" as *re-running stage 2 on the approved stage-1 latent*, not as a different pipeline. That also means using the **Python API**, not the CLI, because the CLI never persists the latent (`PipelineOutput.video_latent` is only available in-process).

### P0-4. `fp8-cast` may silently weaken the identity LoRA on Windows

Without Triton, fp8 CAST fuses LoRA deltas into e4m3 weights using **deterministic nearest rounding** (`fp8_cast.py:91,226-241`). e4m3 has three mantissa bits — the quantization step near 1.0 is 0.0625 — so a small LoRA delta can round straight back to the base weight. Upstream uses stochastic rounding when Triton is present, i.e. the authors knew rounding matters here.
**Fix:** install `triton-windows`, and A/B `fp8-cast` against bf16 streaming on a character shot before committing. Treat "fp8 weakens identity" as **Likely**, not proven.

### P0-5. Weight reload is the dominant cost, and the spec assumes it away

`docs/07:117-126,154` assumes a warm model can be kept. In reality "**No model persists between calls**" (`ltx-pipelines/CLAUDE.md:63`): `DiffusionStage` builds on call and frees to the `meta` device on exit, and `ic_lora` builds the transformer **twice** per call (stage 1 with the LoRA, stage 2 without). Per CLI call that is a 26 GB text-encoder read plus two 42 GB transformer builds — roughly 1.5–3 minutes of pure loading (ESTIMATE).
**Fix:** a resident Python worker that caches weights, prompt embeddings and latents. `nexus-dnn`'s worker is already a long-lived RPC process — another reason to build there.

### P0-6. Windows specifics the spec gets wrong or omits

- It says "Linux is the preferred inference host; Windows UI connects to a local Linux/WSL worker" (README:25). Native Windows works upstream ("the same command works everywhere", `ltx2/README.md:24`) and **no WSL is installed here**. The only Linux-only piece is `ltx-kernels` — which is dead anyway (P0-1).
- `natten` is skipped on Windows (linux-only markers, `ltx-core/pyproject.toml:38`), so the diffusion-VAE decode falls back to Triton or eager tiled SDPA. Add `triton-windows`.
- **NVIDIA sysmem fallback** can turn an OOM into silent spilling and a large slowdown, so the spec's OOM ladder never fires. Set "Prefer No Sysmem Fallback" for `python.exe` (driver default UNVERIFIED) and watch step time.
- The local CUDA 13.0 toolkit is irrelevant unless something compiles (Triton JIT / kernels).

---

## 3. The seam strategy is the spec's biggest missed opportunity

The spec's own sources file notices "native multishot capability" (`docs/15:27`) and then **deliberately does not use it** (`docs/15:27-28`). Its seam plan is: independent 5 s generations + 12–48-frame handles + flow-aware blends + keyframe-interpolation bridges (`docs/06`). That is the expensive, artefact-prone path, and it needs the full dev model.

What the model actually gives you, per the corrected `docs/06`:

| Primitive | Where | Why it beats stitching |
|---|---|---|
| **Native multishot** | prompt prose, 2–4 cuts per generation | cuts *inside* one generation share identity, lighting, voice and a continuous audio track |
| **Multi-frame latent prefix** | `VideoConditionByLatentIndex(latent_idx=0)` | a true continuation — the new window's first latent frames *are* the previous tail, so there is nothing to blend |
| **Keyframes at any index** | `--image PATH IDX STRENGTH`, repeatable | first+last-keyframe interpolation on the fast distilled model, no dev model |
| **Seam retake** | `RetakePipeline` + `TemporalRegionMask` | regenerate ~1 s across a boundary with real context both sides, **video and audio** |

`nexus-dnn` already implements the first two: `ltx2_conditioning.build_continuation_condition`, `build_reference_latent_condition`, and `ltx2_multiscene` with `_DEF_CONTINUATION_STRENGTH = 0.5` (soft overlap via `denoise_mask = 1 - strength`) and `_ADAIN_FACTOR = 0.2` drift control.

**Fix:** change the unit from *shot* to *scene window*. Generate 10–20 s windows with 2–4 internal cuts and a continuous soundscape in the prompt; use Ingredients where it is strongest (close-ups, dialogue, identity anchor frames); continue between windows with a latent prefix; seam-retake the rest. Keep the spec's transition taxonomy — it becomes validation rather than mechanism.

**Also: audio.** Every pipeline generates audio jointly with the video, so **every cut is an audio seam**. The spec's FR-053 wants continuous audio across boundaries, which per-shot generation cannot give. Either retake audio only (Python API) or strip model audio and lay one continuous bed, treating generated audio as stems.

---

## 4. Strategic finding: build on `nexus-dnn`, do not rebuild it

| Spec component | Already in `nexus-dnn` |
|---|---|
| Tauri desktop shell | `crates/nexus-desktop-shell`, `apps/web/src-tauri` |
| Local API + SSE/WS | `crates/nexus-api`, `crates/nexus-events`, `docs/backend-events.md` |
| SQLite job state | `db/nexus.db`, 75 tables incl. `runs`, `node_executions`, `artifacts`, `lineage_edges` |
| Job queue / scheduling | `crates/nexus-scheduler`, `crates/nexus-run` |
| Content-addressed store | `crates/nexus-artifact` (`blobs/`, manifest, lineage) |
| Durable, resumable, idempotent | `external_segments` mode + artifact existence |
| Model downloads pinned | `crates/nexus-huggingface`, `nexus-models-store`, `download_jobs` |
| Adapters / capability negotiation | extension registry, `operators`, `runtime_family`, backend-runtime **leases** |
| Schema migrations | `extension_storage_migrations` |
| Provenance / reproducibility | `crates/nexus-provenance`, `deployments`, `deployment_manifests` |
| Long-video product surface | `nexus.video.ltx23` recipe `image_to_long_video` (image, prompt, duration, runtime, quality) |

Its `specs/046-ltx23-video-generation/followups.md` lists, still open: **F4** LTX audio-track generation, **F5** IC-LoRA / Phase-B continuity, **F2** native looping sampler. Those three *are* Continuity Studio. The right framing is a **spec 047** that upgrades the existing extension to LTX-2.5 + Ingredients + continuity, not a greenfield app.

Its own host/extension boundary rule (`CLAUDE.md:18`, AC6) also means the host needs **zero** LTX-specific code — which is exactly the spec's `AGENTS.md:16` "no UI component may import model-runtime code".

---

## 5. Cost reality (all ESTIMATE — replace with day-1/2 measurements)

Assumptions: ~50–60 effective BF16 TFLOPS on this card; weights streamed over PCIe; no fp8 compute win; 5.04 s shots; ~2.2 attempts per shot.

| Item | Estimate |
|---|---|
| Ingredients preview take (768×448 out, `--skip-stage-2`, warm worker) | ~1.2 min |
| Ingredients full take (1536×896) | ~2.2 min warm / 3.3–4.8 min through the CLI |
| 60 s video (12 shots, 2 takes, retries) | ~1.5–3 h GPU |
| 90 s video | ~2–4 h |
| 240 s video | ~4–10 h |
| Spec as written (4 attempts, flow blends, interpolated bridges, DFR finals) | ~8–15 h per 90 s |
| Energy for a 4 h run @ ~0.45 kW | ~1.8 kWh |
| Model set: 42.02 transformer + 26.26 text encoder + 1.45 conv VAE + 0.36 audio VAE + 1.00 upsampler + 1.31 Ingredients | **72.4 GB** |
| Project media | <1 GB per delivered minute |

There is **no sub-hour path** to a finished 4-minute video. The spec's own KPI "generation minutes per delivered minute" (`docs/10:143`) works out to **60–140**.

---

## 6. What the spec gets right (keep it)

Model file names (`docs/07:73-83` match the HF tree exactly) · fp8-cast + CPU offload as the low-VRAM path · sheet practice (black bg, large panels, ≥121 frames, strength 1.0, no text) · star-shaped canonical conditioning against chain drift · "never cross-fade a face" · RIFE only for fps · single GPU lane · pin revisions and probe capabilities · **Phase 0 spike before any UI** · separating identity (long-term) from motion (short-term). The instinct to generate shots and assemble is right; only the mechanism needs replacing.

---

## 7. Corrections index

| File | Replaces | What changed |
|---|---|---|
| `docs/07-runtime-and-offload.md` | spec docs/07 | NVFP4 deleted; real quant×offload matrix; bf16 streaming; native Windows; triton-windows; sysmem fallback; resident worker |
| `docs/16-ltx-2.5-invocation-reference.md` | spec docs/15 + the CLI in docs/07 | verified flags, sizes, correct bucket invocation, prompt-format caveat (new file) |
| `docs/06-seamless-transitions.md` | spec docs/06 | native multishot, latent-prefix continuation, keyframe conditioning, seam retake; audio reality |
| `docs/05-generation-pipeline.md` | spec docs/05 | scene-window unit, resident worker, latent-based preview/final, no DFR |
| `docs/04-character-memory.md` | spec docs/04 | stage-1-only IC-LoRA identity ceiling, 121-frame cap, landscape-only |
| `docs/08-system-architecture.md` | spec docs/08 | de-scoped onto nexus-dnn; what to keep vs drop |
| `docs/10-quality-validation.md` | spec docs/10 | rank don't gate; ArcFace is the core; the rest is theatre |
| `docs/11-implementation-roadmap.md` | spec docs/11 | day 1–7 plan with the falsification experiment first |
| `docs/03-requirements-delta.md` | spec docs/03 | changed/added/cut requirements only |
| `docs/12-acceptance-criteria.md` | spec docs/12 | testable, corrected |
| `docs/14-decisions-and-risks.md` | spec docs/14 | ADRs corrected; the risks the spec missed |
| `appendices/review-A.md` | — | full inference-level review with per-line evidence |
| `appendices/review-B.md` | — | full scope/roadmap/quality review |

**The one thing to do first:** run the day-3 identity falsification experiment in `docs/11` — 10 framings × 2 seeds through the Ingredients LoRA at the corrected bucket. If the character does not hold, the identity mechanism changes (character LoRA via `ltx-trainer`), and everything else is premature.