# Runtime and Offload — CORRECTED for RTX 5070 Ti 16 GB on native Windows

Replaces spec `docs/07-runtime-and-offload.md`. Every claim is verified against `Lightricks/LTX-2` @ `a95ab85` (v1.3.0) and this machine. Items marked **ESTIMATE** are derived; **UNVERIFIED** means not confirmed on this box.

## Verified target profile

| | |
|---|---|
| GPU | RTX 5070 Ti, **16,303 MiB**, compute capability **12.0 (sm_120)**, driver 616.92 |
| System RAM | **96 GB** — the real weight store, since every weight file is streamed |
| Storage | ~516 GB free; model set is 72.4 GB |
| Concurrency | **one** GPU generation at a time |
| OS | **Native Windows 11.** No WSL distro is installed. |
| Python | 3.11.9 native (`requires-python >=3.10` is satisfied) |

## CRITICAL: the quantization × offload matrix

Enabling any offload makes `DiffusionStage` build a `StreamingModelBuilder`, which rejects every quantization policy whose fuse rule is not fp8-cast's (`ltx-pipelines/src/ltx_pipelines/utils/blocks.py:384-388`).

```python
if quantization is not None and quantization.fuse_rule is not fp8_cast_fuse_rule:
    raise ValueError("Block streaming is not supported with this quantization policy "
                     "(only bf16 and fp8_cast are currently supported).")
```

| Policy | fuse rule (`file:line`) | `--offload cpu` | `--offload none` | Notes |
|---|---|---|---|---|
| *(omit the flag — bf16)* | `bf16_fuse_rule` | **RUNS** | ✗ | ~42 GB pinned in RAM |
| `fp8-cast` | `fp8_cast_fuse_rule` (`fp8_cast.py:263,360`) | **RUNS — only real low-VRAM path** | ✗ | see the LoRA-rounding caveat below |
| `nvfp4-prequant` | `nvfp4_fuse_rule` (`nvfp4/__init__.py:63`) | **✗ FAILS** | ✗ | also imports Linux-only `ltx_kernels` at parse time |
| `nvfp4-cast` | `nvfp4_fuse_rule` (`nvfp4/__init__.py:46`) | **✗ FAILS** | ✗ | same |
| `fp8-scaled-mm` | `fp8_scaled_mm_fuse_rule` (`fp8_scaled_mm.py:189`) | **✗ FAILS** | ✗ | no fp8 LTX-2.5 checkpoint published |

`--offload none` fails regardless, because the **bf16 text encoder alone is 26.26 GB** > 16 GB VRAM, and `PromptEncoder` has no streaming-by-quantization path.

**Conclusion: NVFP4 is dead on this machine, on any OS.** Delete it from the spec (it appears in README:33, `docs/07:12-33`, `docs/08:154`, `docs/11:13`, `docs/14:57,94`, `docs/15:24`).

## Profile A (default): fp8-cast + CPU offload

```bash
export PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True
uv run python -m ltx_pipelines.ic_lora \
  --transformer-path   models/ltx-2.5/diffusion_models/ltx-2.5-22b-distilled-transformer-bf16.safetensors \
  --text-encoder-path  models/ltx-2.5/text_encoders/gemma4-12b-with-proj-ltx-2.5-bf16.safetensors \
  --video-vae-path     models/ltx-2.5/vae/ltx-2.5-video-vae-conv-bf16.safetensors \
  --audio-vae-path     models/ltx-2.5/vae/ltx-2.5-audio-vae-bf16.safetensors \
  --spatial-upsampler-path models/ltx-2.5/latent_upscale_models/ltx-2.5-latent-spatial-upscaler-x2-bf16-1.0.safetensors \
  --lora models/ingredients/ltx-2.5-22b-ic-lora-ingredients-0.9.safetensors 1.0 \
  --video-conditioning work/reference-sheet-121f-24fps.mp4 1.0 \
  --quantization fp8-cast --offload cpu --max-batch-size 1 \
  --width 1536 --height 896 --num-frames 121 --frame-rate 24 \
  --prompt "..." --output-path work/shot.mp4
```

**`--width/--height` are the FINAL size; stage 1 runs at half.** 1536×896 → stage 1 at 768×448 (the trained bucket). Omitting them defaults to 512×768 stage 1 / 1024×1536 final — off-bucket.

Add `--skip-stage-2` for a 768×448 preview at roughly half the cost (this is your free preview mode).

## Profile B (recommended to A/B): bf16 + CPU offload

Same command with `--quantization` omitted. Requires ~42 GB pinned RAM (fits 96 GB). Fuses the Ingredients LoRA in **bf16 with no fp8 rounding**, so run this if Profile A weakens identity. Compute speed is identical — fp8-cast upcasts to bf16 before the matmul — so fp8-cast buys **RAM only, not speed**.

**Caveat that motivates Profile B:** without Triton, fp8-cast fuses LoRA deltas into e4m3 weights with deterministic nearest rounding (`fp8_cast.py:91,226-241`). e4m3 step near 1.0 is 0.0625, so a small LoRA delta can round back to the base weight. Upstream uses stochastic rounding when Triton is present. **Install `triton-windows`** and benchmark A vs B on a character shot. Status: **Likely**, not proven.

## Profile C: disk offload

`--offload disk` streams from disk with two CPU slots. With 96 GB RAM it is pointless for the transformer — but note the **text encoder is always streamed** when offload is on (`StreamingModelBuilder`, `blocks.py:726-735`), with `cpu_slots_count` set only for DISK. Disk offload re-reads 42 GB per pass. Use only if RAM is tight.

## Windows specifics

- `uv sync --extra natten` **works but skips natten** (linux-only markers, `ltx-core/pyproject.toml:38-39`). Diffusion-VAE decode then falls back to Triton → eager SDPA (`docs/optimization.md:189-192`). Install `triton-windows`, or accept "slowest, last resort".
- The keyframe-aware decode path has its own ladder and is fine (~4% against Triton); it is "not a degraded path, it is the only one".
- `--diffvae-optimization blackwell_dsl` **does not apply**: it needs tcgen05/Tensor Memory, present only on sm_100/101/103 datacenter Blackwell. Consumer sm_120 gets natten/Triton/eager.
- `--compile` needs Triton; without it Windows has none.
- **Windows torch drift:** torch is pinned to `2.13` only under a linux marker, so Windows resolves `torch~=2.7` from the cu132 index. Pin it yourself.
- **NVIDIA sysmem fallback** can convert an OOM into silent spilling + a big slowdown, so the OOM ladder never triggers. Set "Prefer No Sysmem Fallback" for `python.exe` and add a step-time watchdog. (Driver default UNVERIFIED.)
- The local CUDA 13.0 toolkit is irrelevant unless something compiles (Triton JIT).

## The real performance problem: weight reload

Pipelines do **not** keep models warm. `ltx-pipelines/CLAUDE.md:63`: "All blocks build their model on call and free it on exit. `gpu_model()` moves params to `meta` device on exit." `ic_lora` additionally builds the transformer **twice** per call (stage 1 with the LoRA, stage 2 with `loras=()`).

Per CLI invocation: 26 GB text-encoder read + 2 × 42 GB transformer builds + fp8 downcast + pin ≈ **1.5–3 min of pure loading** (ESTIMATE). For a 5 s shot that is roughly half the wall-clock.

**Fix: a resident Python worker** that caches weights, prompt embeddings, and stage-1/stage-2 latents. `--help` is not sufficient capability probing either: it builds the parser with LTX-2.3 defaults, and v1.2.0 → v1.3.0 removed DFR flags in 14 days. Pin the commit and use the Python API.

## Model files (verified sizes from the HF API)

```
models/ltx-2.5/
  diffusion_models/ltx-2.5-22b-distilled-transformer-bf16.safetensors   42.02 GB
  text_encoders/gemma4-12b-with-proj-ltx-2.5-bf16.safetensors           26.26 GB
  vae/ltx-2.5-video-vae-conv-bf16.safetensors                            1.45 GB
  vae/ltx-2.5-audio-vae-bf16.safetensors                                 0.36 GB
  latent_upscale_models/ltx-2.5-latent-spatial-upscaler-x2-bf16-1.0.safetensors  1.00 GB
models/ingredients/ltx-2.5-22b-ic-lora-ingredients-0.9.safetensors       1.31 GB
                                                              TOTAL     72.40 GB
```

Do **not** download (unless a specific workflow needs them):

| File | Size | Why skip |
|---|---|---|
| `ltx-2.5-22b-distilled-transformer-nvfp4.safetensors` | 18.72 GB | unusable with offload |
| `ltx-2.5-22b-dev-transformer-bf16.safetensors` | 42.02 GB | only for `KeyframeInterpolationPipeline` |
| `ltx-2.5-22b-distilled-lora-450-bf16.safetensors` | 8.90 GB | only to pair with the dev transformer |
| `vae/ltx-2.5-video-vae-bf16.safetensors` | 1.47 GB | diffusion decoder — see caveat |
| ComfyUI int8 text encoder | ~15.4 GB | Comfy-only; no policy reaches `PromptEncoder` |

**Diffusion-VAE caveat:** `--video-vae-path` supplies the **encoder and decoder together** — image conditioning and the stage-2 upsampler build from the same file (`docs/optimization.md:181`). So swapping it changes **generation**, not just decode. And the CLI never saves the latent, so you cannot re-decode without re-running.

**Gated weights:** the LTX-2.5 repo and Ingredients card require accepting terms; budget an `hf auth login` step. Make download interruption resumable (NFR-013 is correct).

## Ingredients invocation (the part the spec got wrong)

The IC-LoRA is trained at **768×448 / 121 frames / 24 fps**, and the card says that is the only trained bucket.

1. Compose the reference sheet at exactly **768×448** (black bg, large panels, no text).
2. Loop it to exactly **121 frames at 24 fps** (`ffmpeg -loop 1 -t 5.04 -r 24`). A shorter reference "breaks the reference-encoding bucket" (card).
3. Call with `--width 1536 --height 896 --num-frames 121 --frame-rate 24` so stage 1 lands on 768×448.
4. `--num-frames` must satisfy `8k+1`. Dimensions must be divisible by 64 (32 for one-stage).
5. Cap Ingredients shots at 121 frames (5.04 s). Longer is out of distribution for this LoRA.
6. **Landscape only.** The reference is `resize_and_center_crop`'d to the target aspect (`media_io/decode.py:101`), so 9:16 crops sheet panels off. And 768×448 is 1.71:1 — not 16:9.
7. `first_frame_conditioning_p` is **0.0** on this LoRA: it was trained with **no first-frame image**. Combining `--image` with `--video-conditioning` is accepted by the code but untested. Verify in Phase 0.

## OOM fallback ladder — rewritten

The spec's ladder is mostly wrong: step 2 (swap VAE) changes generation, step 3 (enable offload) is mandatory from the start, step 4 (reduce resolution) leaves the only trained bucket.

1. Empty process-local caches, retry once.
2. Ensure `PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True`; disable sysmem fallback so failures are loud.
3. Reduce `--max-batch-size` to 1 (already default for this profile).
4. Switch decode to the conv VAE (cheaper) — accepting the generation change.
5. Drop `--skip-stage-2` off; or split the shot at a motivated cut.
6. `--offload disk` last.

## Where memory actually goes (ESTIMATE)

2 streamed block slots (~0.9 GB fp8) + non-block weights + activations. At 21.5k tokens the hidden state is ~176 MB/tensor and the FF intermediate ~0.7 GB. **The denoise is not VRAM-bound at ≤1536×896 × 121 frames** — even 241 frames (~41.7k tokens, 41.4 GB) looks plausible. RAM is the constraint; VRAM is not the bottleneck, weight loading is. Offload (PCIe streaming) is largely **free** at these token counts, so the spec's "offload is too slow" risk targets the wrong thing.