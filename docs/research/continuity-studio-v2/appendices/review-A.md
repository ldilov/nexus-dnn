# Review A: Continuity Studio spec vs. LTX-2.5 on an RTX 5070 Ti (16 GB, native Windows)

**Verdict.** The product layer (UX, job model, manifests, idempotency) is sound. The inference layer is built on sand, in four ways:

1. The headline runtime (NVFP4 + CPU offload) cannot run.
2. The Ingredients invocation as written runs the identity LoRA at a quarter of its trained pixel count.
3. The "final quality" path (DFR) throws the identity conditioning away.
4. The seam strategy ignores the continuation, retake and native-multishot machinery that makes seams cheap on this model.

Minutes-long video on this card is feasible. The realistic cost is **about 2–4 h of GPU time for 90 s and about 4–10 h for 240 s** (ESTIMATE, §5). It is only feasible after the inference plan is rewritten around what the repo actually does.

**Evidence conventions.**
- Repo: `ltx2/` at commit `a95ab85` (2026-08-26, v1.3.0). Paths are relative to `ltx2/packages/` unless prefixed.
- Spec paths are relative to `spec/`.
- "HF card" means the Hugging Face model cards, fetched 2026-09-22 (rendered page, so no line numbers). File sizes come from the HF tree API.
- **ESTIMATE** marks derived numbers. **UNVERIFIED** marks claims I could not check against source.

---

## 0. Seed finding: verified, and worse than stated

- `ltx-pipelines/src/ltx_pipelines/utils/blocks.py:384-388`: if `quantization.fuse_rule is not fp8_cast_fuse_rule`, it raises `ValueError("Block streaming is not supported with this quantization policy (only bf16 and fp8_cast …)")`. The guard is reached from `DiffusionStage.from_checkpoint` whenever `offload_mode != NONE` (`blocks.py:335-352`). That happens at pipeline construction, before any work is done.
- Both NVFP4 builders set `fuse_rule=fuse.nvfp4_fuse_rule` (`ltx-core/src/ltx_core/quantization/nvfp4/__init__.py:46,63`; the rule is defined at `nvfp4/fuse.py:50`). fp8-scaled-mm has its own rule too (`fp8_scaled_mm.py:189`). So both are rejected by the streaming guard.

**Full consequence set:**

| # | Consequence | Evidence |
|---|---|---|
| a | `--quantization nvfp4-prequant --offload cpu` (spec Profile A) raises at construction. | `blocks.py:384-388` |
| b | On native Windows it fails even earlier, while arguments are parsed. The CLI builds the policy inside `parse_args`, which imports `ltx_kernels.nvfp4`. `ltx-kernels` lists **Linux** as a requirement, and its `setup.py` uses GCC/Linux-only flags and `.so` symlink staging. | `args.py:312-336,463`; `nvfp4/__init__.py:20-35`; `ltx-kernels/README.md:43`; `ltx-kernels/setup.py:58-101,317` |
| c | NVFP4 without offload does not fit either. The published `ltx-2.5-22b-distilled-transformer-nvfp4.safetensors` is **18.72 GB**, which is more than 16 GB of VRAM. | HF tree API |
| d | NVFP4 without offload is also impossible via the CLI. One `--offload` flag governs the text encoder as well, and the text encoder is **26.26 GB** in bf16. `--offload none` therefore OOMs on Gemma before the transformer is built. | `ic_lora.py:87-95,103-113`; `blocks.py:771-776`; HF tree API |
| e | Even on Linux, consumer-Blackwell NVFP4 is not validated upstream. The NVFP4 tests "require a datacenter Blackwell GPU and skip elsewhere", and the error hint defaults to `TORCH_CUDA_ARCH_LIST='10.0'`. | `ltx-kernels/README.md:98-99`; `nvfp4/__init__.py:26` |
| f | Any LoRA (Ingredients included) under NVFP4 would be dequantised, merged and re-quantised to FP4 at every build. That is lossy. | `nvfp4/fuse.py:17-47` |

**Net:** NVFP4 is dead on this machine through `ltx-pipelines`, on any OS. Every spec line that leans on it is void:

- `README.md:33`
- `docs/07-runtime-and-offload.md:12-33`
- `docs/08-system-architecture.md:154`
- `docs/11-implementation-roadmap.md:13`
- `docs/14-decisions-and-risks.md:57,94`
- `docs/15-sources.md:24`

---

## 1. Factual errors

| # | Spec claim | Reality | Evidence | Sev |
|---|---|---|---|---|
| 1 | NVFP4 + `--offload cpu` is the primary Blackwell profile (`07:12-31`; ADR-004 `14:57`) | Cannot run (§0). | `blocks.py:384-388`; HF size 18.72 GB | CRITICAL |
| 2 | NVFP4 is a mitigation for slow offload (`14:94`) | It is not available. The real slowness is per-call weight reloading (§6), which NVFP4 would not fix anyway. | as above | HIGH |
| 3 | The Ingredients command (`07:99-111`) produces the trained bucket | It passes no `--width/--height`, so the output defaults to **1536×1024** (stage 1 at 768×512). If you add the spec's own 768×448 (`07:20,132`), stage 1 runs at **384×224**, because `ICLoraPipeline` halves the size for stage 1. The IC-LoRA reference is resized to the stage-1 size. To hit 768×448 you must pass `--width 1536 --height 896`. | `args.py:1203`; `constants.py:43-44,71-76`; `ic_lora.py:258-279`; `iclora_utils.py:116-117,142` | CRITICAL |
| 4 | "Diffusion VAE or DFR only for approved final shots" (`README.md:36`; `05:164-167`; `07:139-147`) | DFR is text/image-to-video from scratch. It has no `--video-conditioning` and no input-video path, so it cannot refine an approved take. It regenerates the shot **without the Ingredients reference**. Its only IC slot is the detailing LoRA fed by its own stage-1 output. | `dfr_pipeline.py:403-457,526-541,1073-1100` | CRITICAL |
| 5 | Swap to the diffusion VAE for final decode (`07:88`, `07:165`) | `--video-vae-path` supplies encoder **and** decoder. Image/reference conditioning and the upsampler are built from the same file, so swapping it changes the generation, not just the decode. The CLI also never saves the latent (it only writes the MP4), so there is nothing to re-decode. | `docs/optimization.md:181`; `blocks.py:1098-1133`; `ic_lora.py:497-504`; `CLAUDE.md:58` | HIGH |
| 6 | LTX keyframe interpolation works with the minimum model set (`README.md:37`; `07:70-92`) | `KeyframeInterpolationPipeline` needs the **full dev transformer (42.0 GB)** plus the **distilled LoRA (8.9 GB)**; `--distilled-lora` is `required=True`. It is also guided (CFG/STG, 30 steps, up to 4 passes per step). Neither file is in the spec's model lists. | `keyframe_interpolation.py:55-61,99-115`; `args.py:1150-1164`; `ltx2/README.md:101,120`; `constants.py:83-87,124`; `CLAUDE.md:24,77` | HIGH |
| 7 | Shots are 5–10 s; `max_recommended_native_shot_seconds: 10` (`01:80`; `05:52`; `08:155`) | The Ingredients card says 768×448 / **121 frames** / 24 fps "is the only size and length the model was trained on". That is 5.04 s. An Ingredients shot longer than 121 frames is out of distribution. | HF Ingredients card | HIGH |
| 8 | 9:16 and 1:1 formats (`01:82`; FR-004 `03:10`) | Out of distribution for Ingredients. On top of that, the reference is `resize_and_center_crop`'d to the target aspect, which **crops panels off** a landscape sheet. | `media_io/decode.py:101`; HF card | HIGH |
| 9 | First/hard-cut shots = start keyframe + canonical references (FR-030/032 `03:32-34`; `05:104-111`; Phase 0 "I2V" `11:10`) | The Ingredients card lists `first_frame_conditioning_p 0.0`: the LoRA was trained with no first-frame image. The code accepts `--image` together with `--video-conditioning`, but that combination is untested territory. | HF card; `ic_lora.py:375-400` | HIGH |
| 10 | The prompt uses `Reference sheet:` / `Generated video:` sections (`13:15-19`; `15:40`; `07:109`) | Half right. The card's "How it works" uses those labels. Its **example prompts** use `### Reference Sheet Description` / `### Target Description` with positional panel labels (`**Top Row Left (Character):**`). The repo has zero occurrences of any of these strings (grep over py/md/txt/yaml/json). | HF card; repo grep | MEDIUM |
| 11 | "Linux is the preferred inference host; Windows UI + Linux/WSL worker" (`README.md:25`) | Upstream supports native Windows: "the same command works everywhere", with natten skipped. The only Linux-only component is `ltx-kernels` (NVFP4/blockwise), which is dead anyway. No WSL is installed here, and WSL would add a RAM cap plus 9P model I/O for about 70 GB of weights (UNVERIFIED defaults). | `ltx2/README.md:24`; `ltx-core/pyproject.toml:38-39`; `ltx-kernels/README.md:43` | MEDIUM |
| 12 | NFR-001 "partial offload" (`03:62`) | `--offload cpu` pins **all 48 blocks** in RAM and streams them through 2 GPU slots. Nothing is partial. | `blocks.py:398`; `block_streaming/builder.py:247-251`; `CLAUDE.md:64` | LOW |
| 13 | Memory lifecycle: cache embeddings, keep a model family warm (`07:117-126,154`) | The pipelines do the opposite: "No model persists between calls". `DiffusionStage` builds on every call and frees on exit. The registry defaults to `cache_weights=False`. All of this needs custom code on ltx-core blocks; it is not a scheduler setting. | `CLAUDE.md:63`; `blocks.py:259-263,341,350,694` | HIGH |
| 14 | "Run `--help` … validate supported flags" (`07:113`) is enough for capability probing | `--help` builds the parser with **LTX-2.3** defaults, not the checkpoint's. Also, v1.3.0 removed flags two weeks after v1.2.0. Probing is necessary but not sufficient; pin the commit. | `args.py:503-504`; `ltx2/CHANGELOG.md:27-34,46` | LOW |
| 15 | Retake is a repair tool for face deformation (`10:88-93`; `08:151`) | `RetakePipeline` takes no reference-video conditioning, so a face retake has no identity sheet. Its CLI always regenerates video **and** audio; audio-only retake exists only in the Python API. | `retake.py:77-89,267-282,357-384` | MEDIUM |
| 16 | "720p delivery baseline after upscaling" (`01:84`) | When invoked correctly (stage 1 at 768×448), stage 2 already outputs 1536×896. No external upscaler is needed. | `ic_lora.py:307-347` | LOW |

---

## 2. Does it run? (16 GB, sm_120, native Windows, Python 3.11)

| Profile / feature | Verdict | Why | Evidence |
|---|---|---|---|
| **A**: `nvfp4-prequant` + `--offload cpu` | **FAILS** | Windows: `ltx-kernels` is Linux-only and fails at parse. Linux: streaming guard. | `args.py:312-336`; `nvfp4/__init__.py:20-35`; `blocks.py:384-388` |
| NVFP4, `--offload none` | **FAILS** | Weights 18.72 GB > 16 GB; the 26.26 GB text encoder cannot load unstreamed. | HF API; `blocks.py:771-776` |
| `nvfp4-cast` (any offload) | **FAILS** | Same as A. | `nvfp4/__init__.py:38-47` |
| `fp8-scaled-mm` | **FAILS** | No fp8 LTX-2.5 checkpoint is published, so the policy raises. With offload it is also rejected by the guard. | `fp8_scaled_mm.py:148-152,189`; HF API; `blocks.py:384` |
| **B**: `fp8-cast` + `--offload cpu` on the bf16 checkpoint | **RUNS** | The only upstream-sanctioned low-VRAM combination. Caveat 1: without Triton, LoRA fusion into fp8 weights uses **deterministic nearest rounding** (see B′). Caveat 2: about 21 GB pinned (ESTIMATE, half of 42 GB). | `ltx2/README.md:62`; `fp8_cast.py:91,238-241` |
| **B′**: no quantisation + `--offload cpu` (bf16 streaming) | **RUNS** (not in spec) | bf16 is the default fuse rule for streaming. It needs about 42 GB pinned, which fits in 96 GB. The LoRA is fused in bf16, so there is no fp8 rounding. Compute is identical, because fp8-cast upcasts to bf16 before `F.linear`. | `blocks.py:395`; `fp8_cast.py:99-116` (Fp8CastLinear.forward) |
| **C**: `fp8-cast` + `--offload disk` | **RUNS**, slow | Two CPU slots; every pass re-reads the checkpoint. Pointless with 96 GB RAM. | `block_streaming/builder.py:51`; `utils/types.py:168-170` |
| Any profile with `--offload none` | **FAILS** | The text encoder alone is 26.26 GB. | HF API |
| `uv sync --extra natten` on Windows | Runs; **natten is skipped** | natten and the `torch==2.13` pin carry `sys_platform=='linux'` markers, so Windows gets an unpinned `torch~=2.7` from the cu132 index. Torch version drift between machines follows. | `ltx-core/pyproject.toml:8,34-40` |
| Diffusion-VAE decode on Windows | **RUNS, degraded** | natten missing → Triton `na3d` if `triton-windows` is installed, else eager tiled SDPA ("slowest; last resort"). The keyframe-aware decode (DFR) path is fine (about 4% off). | `docs/optimization.md:186-192`; `fallback_na/__init__.py:25-49` |
| `--diffvae-optimization blackwell_dsl` | **FAILS** | Needs tcgen05 + Tensor Memory, which exist only on sm_100/101/103. | `ltx-kernels/README.md:32-37`; `blocks.py:1105-1109` |
| Text encoder (Gemma 4 12B, bf16 26.26 GB) | **RUNS streamed only** | No quantisation policy reaches `PromptEncoder`. The 15.37 GB int8 encoder is ComfyUI-only. Cost is a 26 GB read + pin per CLI call; compute is trivial. | `ic_lora.py:87-95`; `blocks.py:726-735`; HF card |
| `ic_lora` at the spec's literal 768×448 | Runs, **wrong** | Identity LoRA at 384×224. | §1 #3 |
| `ic_lora --width 1536 --height 896 --num-frames 121` | **RUNS** (correct bucket) | 1536 and 896 are divisible by 64; 121 = 8·15+1. | `helpers.py:576-589`; `args.py:781` |
| KeyframeInterpolation with the spec's files | **FAILS** | Missing dev transformer + distilled LoRA. | §1 #6 |
| Retake (distilled) | **RUNS** | Source must be 8k+1 frames with dims divisible by 32. No identity sheet. | `retake.py:344-354` |
| DFR at 1536×896 | **UNVERIFIED** | Stage 2 ≈ 33.6k tokens; "decode is usually the VRAM cliff". Does not carry Ingredients. | `docs/pipelines.md:187-189` |
| `--compile` on Windows | **UNVERIFIED** | Inductor needs Triton; Windows torch has none unless `triton-windows` is added. | `ltx-core/src/ltx_core/loader/kernels.py:6-8` |
| Python 3.11.9 | **OK** | `requires-python >=3.10`. The HF card "recommends" ≥3.12. | `ltx-core/pyproject.toml:6`; HF card |

---

## 3. Where the spec fights the model's design

**3.1 A reference video, not an image: the spec is right.** `--video-conditioning PATH STRENGTH` is `required=True` and takes a video file or an EXR folder (`ic_lora.py:413-423`). The card says the still sheet is "looped to the output's length", at ≥121 frames. What the spec misses is the cost: the reference is encoded at full length and **appended as tokens** (`iclora_utils.py:141-167`). That doubles the stage-1 sequence (5,376 → 10,752 tokens at 768×448): linear FLOPs ×2, attention ×4. `reference_temporal_scale_factor` could shrink it, but only if the LoRA metadata sets it (`iclora_utils.py:41-48,143-144`). The card does not mention it, so assume 1.

**3.2 The IC-LoRA lives only in stage 1.** Stage 2 is built with `loras=()` and gets image conditionings only, no reference (`ic_lora.py:114-124,312-343`; `CLAUDE.md:83`). Identity is therefore decided in a 24×14-cell latent (32 px per cell). Stage 2 refines faces with no identity signal. For medium-wide shots, a face is 2–3 latent cells. That is the real identity ceiling, and neither `10-quality-validation.md` nor the retry budget accounts for it.

**3.3 Bucket and `--num-frames`.**
- Nothing in `ic_lora.py` enforces the bucket. It accepts any size divisible by 64 (`ic_lora.py:228`; `helpers.py:576-589`) and any 8k+1 frame count (`args.py:781`, default 121).
- The reference is read with `frame_cap=num_frames` (`iclora_utils.py:141`). A reference shorter than the target yields fewer reference latent frames ("break the reference-encoding bucket", per the card).
- Correct invocation: author the sheet at **768×448**, loop it to exactly **121 frames at 24 fps**, and pass `--width 1536 --height 896 --num-frames 121 --frame-rate 24`. Use `--skip-stage-2` for a 768×448 preview (`ic_lora.py:300-305,440-447`).
- 768×448 is 1.71:1, not 16:9. 16:9 delivery needs a crop.

**3.4 Base-model mismatch (UNVERIFIED impact).** The card lists the base as "LTX-2.5-22B (dev)", but the CLI example and `ICLoraPipeline` require the distilled transformer (`docs/pipelines.md:65`). A LoRA trained on dev and run on distilled may be weaker. This is a Phase-0 measurement.

**3.5 The final-quality story contradicts identity.** DFR (§1 #4) and a VAE swap (§1 #5) either drop Ingredients or change the generation. The only identity-preserving "final" path is: keep the approved take's **latent**, then run stage 2 and/or a DiffVAE decode on it. That needs the Python API and `PipelineOutput.video_latent` (`ic_lora.py:347`).

**3.6 Out-of-memory ladder (`07:160-171`).**
- Step 2 (swap VAE) changes the generation.
- Step 3 (enable offload) is mandatory from the start.
- Step 4 (reduce resolution) leaves the only trained bucket.
- On Windows, the NVIDIA "CUDA sysmem fallback" policy (UNVERIFIED default for this driver) turns an out-of-memory error into silent spilling into system RAM and a large slowdown. The ladder then never triggers.

---

## 4. The seam problem

The spec lists "native multishot" (`15:27`) and then deliberately does not use it. It also never uses the model's continuation primitives. Its seam plan is: hard cuts, plus 12–48-frame handles on independent generations, blended with flow-aware cross-fades and bridged with keyframe interpolation (`06:13-29,62-79`). This is the expensive, artefact-prone way to do it.

**What the model actually provides:**

| Primitive | Surface | Seam value | Evidence |
|---|---|---|---|
| **Native multishot** | Prompt prose ("A hard cut transitions to…"), 2–4 cuts per generation, audio continuity stated in the prompt. No flag. | Cuts *inside* one generation share identity, lighting, voice and a continuous audio track. Seams exist only between generations. | HF LTX-2.5 card ("connected scenes in a single pass … across cuts"); LTX prompting guide via deAPI and Runware (search results) |
| **Multi-frame latent prefix** | Python API: `VideoConditionByLatentIndex` with a multi-frame latent at `latent_idx=0`. | True continuation: the new window's first N latent frames *are* the previous window's tail. You hand over at the prefix end with nothing to blend. | `ltx-core/.../conditioning/types/latent_cond.py:21-37` |
| **Keyframes at any frame index** | CLI: `--image PATH IDX STRENGTH`, repeatable, on the **distilled** pipelines, including `ic_lora`. | First+last keyframe "interpolation" on the fast model, with no dev model needed. | `args.py:814-831`; `helpers.py:285-321` |
| **Multi-frame keyframe clips** | Python API: `VideoConditionByKeyframeIndex(num_pixel_frames=…)`. | A tail clip placed at any offset. | `keyframe_cond.py:10-34` |
| **Retake (`TemporalRegionMask`)** | CLI: `--video-path --start-time --end-time`. Python: separate `regenerate_video` / `regenerate_audio`. | (a) Extension: pad a clip made of the previous tail and retake the pad. (b) **Seam retake**: cut a 97-frame excerpt spanning a boundary and regenerate the middle ~1 s with context on both sides, video **and** audio. (c) Audio-only seam repair via the Python API. | `retake.py:150-330` |
| Generated keyframe slots | distilled `--num-generated-keyframes` | Fast-motion fidelity; not a seam tool. | `docs/conditioning.md:29-61` |

**The honest design.** Minimal seams on this model come from **generating fewer boundaries and conditioning across the ones that remain**, not from post-hoc stitching of independent clips.

1. **Unit = scene, not shot.** Generate 10–20 s scene windows (duration head default range 1–20 s, `utils/types.py:147-155`). Write 2–4 multishot cuts per window, and keep the soundscape continuous in the prompt. A 90 s video becomes about 6–9 windows instead of about 18–22 shots.
2. **Identity.**
   - Ingredients is locked to 121 frames at 768×448, so it cannot drive 10–20 s multishot windows.
   - Use it where it is strongest: close-ups and dialogue coverage, plus **authoring identity-correct anchor frames** by extracting a clean frame from an Ingredients shot.
   - Seed the multishot windows from those anchors.
   - Phase 0 must measure which gives the better identity score per GPU-minute: Ingredients shots vs. anchor-seeded multishot.
3. **Continuous links:** a latent-prefix continuation of the last 17 frames (3 latent frames), with a hard handover at the prefix end. There is no flow blend and no face cross-fade. The CLI fallback is retake-extension. Cap chains at about 3 windows, then re-anchor; the spec's anti-drift instinct (`04:115-131`) is correct here.
4. **Remaining continuous seams:** a seam retake (97-frame excerpt, regenerate about 1–1.5 s). It replaces most flow blends *and* most keyframe-interpolation bridges, needs no dev model, and repairs audio at the same time.
5. **Deliberate cuts between scenes:** keep them. Make them audio-led. That requires continuous audio, and the spec generates independent per-shot audio (each pipeline emits its own track), so every cut is also an audio seam. Either do an audio-only seam retake, or lay a continuous score/ambience bed and treat model audio as dialogue/foley stems.
6. Keep the spec's transition taxonomy and seam metrics (`06:94-151`). They become validation, not the primary mechanism.

---

## 5. Compute budget (all ESTIMATE)

**Assumptions:**
- 5070 Ti BF16 dense (FP32 accumulate) is about 88 TFLOPS peak (UNVERIFIED), with 50–60 effective.
- Video stream: dim 4096 × 48 layers (`model_configurator.py:48-53`). That gives about 22.5 GFLOP per token in linears, plus self-attention of 4·N²·4096 per layer.
- Tokens = `((F-1)/8+1)·(H/32)·(W/32)` (`docs/optimization.md:130`). This cross-checks: 1024×1536 → 24,576 (`optimization.md:140`).
- fp8-cast gives no compute speedup.
- Streaming 21–42 GB per step at about 25–40 GB/s is mostly hidden under a 6–15 s step.
- Per-CLI-call load overhead: text encoder 26 GB, plus the transformer built **twice** (stage 1 with the LoRA fused, stage 2 without), each reading 42 GB with fp8 downcast and pin. With page-cache contention that comes to about 1.5–3 min.

**Per take:**

| Mode | Tokens (S1 / S2) | Denoise | CLI total | Warm custom worker |
|---|---|---|---|---|
| Ingredients preview (`--width 1536 --height 896 --skip-stage-2`, 768×448 out) | 10,752 / – | ~0.9 min | 2–3 min | ~1.2 min |
| Ingredients full (1536×896 out) | 10,752 / 21,504 | ~1.8 min | 3.3–4.8 min | ~2.2 min |
| Spec command as written (1536×1024 out) | 12,288 / 24,576 | ~2.1 min | 3.6–5 min | – |
| Seam retake (97 f, 1536×896, 8 steps) | 17,472 | ~1.5 min | ~3 min | ~1.7 min |
| KeyframeInterpolation (dev, 30 steps × 3–4 passes) | 5,376 / 21,504 | ~5 min | 6–9 min | – |
| 20 s multishot window (1536×896) | 20,496 / 81,984 | ~8–10 min | 10–13 min | ~9 min (UNVERIFIED VRAM at 82k tokens) |

**Per video.** Assumptions: Ingredients-per-shot architecture as specced, but with the bucket fixed; 5.04 s shots; about 2.2 attempts per shot (within the budget at `10:111-116`); plus seam fixes. "Power-on" means GPU busy; energy at about 0.45 kW at the wall.

| Target | Generations | Takes | CLI | Warm worker, latents reused | Energy | Disk |
|---|---|---|---|---|---|---|
| 90 s | ~22 | ~48 + ~8 seam fixes | ~3.5–4 h | ~1.6–2 h | 0.8–1.8 kWh | Models 72 GB (+51 GB if keyframe interp, +1.5 GB DiffVAE); project 2–5 GB (MP4s + ~5.5 MB latents per take), or 15–40 GB if QA frame dumps are kept as PNG |
| 240 s | ~58 | ~128 + ~20 | ~9–10 h | ~4–5 h | 2–4.5 kWh | Same models; project 5–12 GB, or 40–100 GB with frame dumps |

Scene-window architecture (§4), rough: 90 s ≈ 7 windows × 2 attempts × 10–13 min ≈ 2.5–3 h CLI. It is **not** faster in GPU time. It wins on seams and on load amortisation.

The spec's own KPI "generation minutes per delivered minute" (`10:143`) comes out at about 60–140 on this card. There is no sub-hour path to a finished 4-minute video.

Model-disk math, from the HF API: 42.02 (distilled) + 26.26 (Gemma) + 1.45 (conv VAE) + 0.36 (audio VAE) + 1.00 (spatial upsampler) + 1.31 (Ingredients) = **72.4 GB**. The user's 516 GB free is ample. The spec's 150 GB (`07:7`) is fine unless someone also pulls the nvfp4 (18.7 GB) and dev (42 GB) transformers.

---

## 6. The 16 GB reality check

**What fits in VRAM:** 2 streamed block slots (about 0.9 GB fp8 or 1.75 GB bf16; ESTIMATE, one forty-eighth of the weights per slot), the non-block weights, and activations. At 21.5k tokens the hidden state is 176 MB per tensor and the FF intermediate is about 0.7 GB; SDPA memory is linear in N. **The denoise is not VRAM-bound at ≤1536×896 × 121 frames.** Even 241 frames (41.7k tokens) is plausible.

**What does not fit:** every weight file. Transformer 42.0 GB bf16 (about 21 GB fp8), nvfp4 18.7 GB, text encoder 26.3 GB. All of it is streamed, so **RAM (96 GB) is the real weight store**, and pinned-memory behaviour on Windows at 21–42 GB is untested here (UNVERIFIED).

**Dominant costs, in order:**
1. **Per-invocation weight reload.** About 50% of wall-clock for a 5 s shot via the CLI. There are two transformer builds per `ic_lora` call, and the pipelines never persist models (`CLAUDE.md:63`).
2. **Transformer compute.** Attention is about 43% of FLOPs at 21.5k tokens, and the Ingredients reference doubles stage-1 N.
3. **VAE decode.** Negligible with the conv VAE. With the DiffVAE on Windows it falls back to eager (slow). Keyframe decode is the documented "VRAM cliff" (`docs/pipelines.md:189`).
4. **Text encoder.** Pure I/O, and cacheable per prompt.

Offload (PCIe streaming) is largely **free** at these token counts. The spec's "offload is too slow" risk (`14:90-99`) targets the wrong thing.

**fp8-cast versus bf16 (B′).** fp8-cast buys RAM, not speed. On Windows without Triton it fuses the Ingredients delta into e4m3 weights with **nearest rounding** (`fp8_cast.py:226-241`). e4m3 has 3 mantissa bits, so a small LoRA delta rounds back to the original weight. That is exactly why upstream uses stochastic rounding when Triton is present. Expect a weakened identity LoRA: an inference, marked Likely. Fixes: install `triton-windows` (then `_use_triton_fp8_kernel` is true on sm_120, `fp8_cast.py:62-81`), or run B′ (bf16 streaming). Benchmark both in Phase 0.

**Honest ceiling:** about 1.2–2.2 GPU-minutes per 5 s of 1536×896 footage, best case (warm worker, first-try accept). That is about 15–27 GPU-min per final minute before retries, and about 60–140 with them. On quality: one trained identity bucket, stage-2 refinement with no identity signal, and 24 fps base.

---

## 7. Missing risks

1. **Windows sysmem fallback** masks out-of-memory as a large slowdown. Set "Prefer No Sysmem Fallback" for `python.exe`, and add a watchdog on step time (UNVERIFIED driver default).
2. **Deterministic fp8 LoRA fusion without Triton** erodes the Ingredients effect (§6).
3. **Reload tax.** The spec's scheduler rules (`07:151-158`) assume models can stay warm. With the upstream classes they cannot. A resident worker on ltx-core blocks with a `ModelRegistry(cache_weights=True)`, prompt-embedding cache and latent persistence is a real engineering item that is missing from the roadmap.
4. **Ingredients was trained without a first frame** (`first_frame_conditioning_p 0.0`). FR-030/031/032 all combine it with images or tails. Untested.
5. **A single 121-frame, 768×448 bucket.** It caps shot length, excludes 9:16/1:1, and the center-crop can amputate sheet panels.
6. **Identity is decided only in stage 1 at half resolution.** Wide shots fundamentally cannot carry facial identity.
7. **Audio seams.** Per-generation audio resets room tone and music at every boundary. Voice identity across shots is out of MVP (`01:90`), yet the shot template asks the model for sound (`13:18`).
8. **Unnamed heavy dependencies:**
   - an image model for anchors and turnaround views (`04:47`; `05:100`);
   - a planner LLM (FR-020);
   - face and flow evaluators.

   Each needs VRAM on the same 16 GB lane, or a CPU, or a cloud service (which conflicts with NFR-030/031). Face-embedding models commonly carry non-commercial licences (UNVERIFIED per model).
9. **Upstream churn.** v1.2.0 → v1.3.0 in 14 days removed DFR flags and changed return types to `PipelineOutput` (`ltx2/CHANGELOG.md:3-34,46`). The spec pins revisions (`14:120-127`), which is correct, but the adapter must use the Python API rather than scraping the CLI.
10. **Torch drift on Windows.** Torch is pinned to 2.13 only on Linux (`ltx-core/pyproject.toml:39`). Windows floats `torch~=2.7` from cu132. The local CUDA 13.0 toolkit is irrelevant unless something compiles (Triton JIT, kernels).
11. **Gated weights.** The Ingredients repo requires accepting contact-sharing terms; an unauthenticated range request for the LTX-2.5 transformer returned 401. Budget for a login step in setup (NFR-013).
12. **Sustained thermals and power** over 4–10 h unattended runs on a consumer card. There are no checkpoints inside a take; a crash loses up to about 5 min.
13. **Reproducibility.** Manifests record seeds, but streaming, driver and torch versions make bit-exact replays unlikely across updates. FR-035 "reproducible manifest" (`03:37`) should read "re-runnable".

---

## What the spec gets right

- Model file names are correct: `07:73-83` against `ltx2/README.md:35-39,101-127` and the HF listing.
- fp8-cast + CPU offload is the official low-VRAM path (`07:35-46`; `ltx2/README.md:62`).
- Sheet practice matches the card: static video ≥121 frames, strength 1.0, black background, no text, big panels, close-up + turnaround (`04:53-77`).
- Star-shaped canonical conditioning against chain drift (`README.md:44-52`; ADR-002).
- No single 4-minute pass; hard cuts over morphs; never cross-fade faces; RIFE only for fps conversion (`README.md:74`; `AGENTS.md:14`; `06:110-123`).
- A single GPU lane (`AGENTS.md:67`).
- Pinning plus capability probing (`14:120-127`).
- Phase 0 as a feasibility spike before any UI (`11:3-17`): the right instinct, currently aimed at the wrong questions.

## Prioritised changes

1. **P0.** Delete NVFP4 and fp8-scaled-mm everywhere. Make B and B′ the only profiles; install `triton-windows`; run the worker natively on Windows; drop the WSL requirement.
2. **P0.** Fix the Ingredients invocation (`--width 1536 --height 896 --num-frames 121 --frame-rate 24`, sheet at 768×448). Cap Ingredients shots at 121 frames. Restrict Ingredients to landscape.
3. **P0.** Replace CLI shell-outs with a resident Python worker: cached weights, cached embeddings, persisted stage-1/stage-2 latents, re-decode on approval. Delete "DFR for approved shots".
4. **P0. Phase-0 questions:**
   - Ingredients + frame-0 image;
   - fp8 vs bf16 LoRA fidelity;
   - which prompt heading format works;
   - multishot quality at 10–20 s;
   - latent-prefix continuation quality;
   - real seconds per take;
   - sysmem fallback disabled.
5. **P1.** Rebuild the seam strategy around §4: scene windows, prefix continuation, seam retake, continuous audio. Budget KeyframeInterpolation (+51 GB, 6–9 min per bridge) only if the seam retake loses.
6. **P1.** Name the image model, planner LLM and evaluators, with their VRAM, licence and scheduling on the single lane. Rewrite the out-of-memory ladder (§3.6).
7. **P2.** Replace the 9–18 / 24–48 shot counts (`05:50`) with bucket-derived math (≥18 / ≥48 at 5.04 s), and publish the §5 time and disk budget in the UI's pre-flight estimate.

## Sources

- [Lightricks/LTX-2.5 model card](https://huggingface.co/Lightricks/LTX-2.5)
- [Lightricks/LTX-2.5-22b-IC-LoRA-Ingredients model card](https://huggingface.co/Lightricks/LTX-2.5-22b-IC-LoRA-Ingredients)
- [HF tree API, LTX-2.5 file sizes](https://huggingface.co/api/models/Lightricks/LTX-2.5/tree/main/diffusion_models)
- [LTX-2.5 prompting guide (deAPI)](https://deapi.ai/blog/ltx-2-5-prompting-guide-multi-shot-scenes-native-audio-and-prompts-that-actually-cut)
- [Runware LTX-2.5 multi-shot guide](https://runware.ai/docs/models/lightricks-ltx-2-5-pro/guides/multi-shot)
- [LTX prompting guide](https://docs.ltx.io/api-documentation/implementation-guides/prompting-guide)
- Local repo `ltx2/` @ `a95ab85`.
