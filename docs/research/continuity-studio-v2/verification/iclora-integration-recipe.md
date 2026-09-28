# LTX-2.5 Ingredients IC-LoRA — custom-denoise-loop integration recipe

Verified against LTX-2 @ `a95ab856bf29407b6b066ede0abe1846050db56c`. Every claim below was
re-checked against source (not just read from the upstream `ICLoraPipeline` class), because
the nexus-dnn worker drives `ltx_core` directly.

**Scope:** this is the identity mechanism for character/art-style consistency across
independently generated clips. The reference sheet is the conditioning; there is no
alternative identity path in the MVP.

## 0. Read the scale factors FIRST

```python
from ltx_pipelines.iclora_utils import (read_lora_reference_downscale_factor,
                                        read_lora_reference_temporal_scale_factor)
```

`iclora_utils.py:30-38` / `:41-49` — reads safetensors metadata keys
**`reference_downscale_factor`** and **`reference_temporal_scale_factor`**, `int()`, default
`1`, warn-and-default on exception. These decide reference resolution and temporal stride,
so they must be read before encoding anything.

For the shipped Ingredients LoRA both are `1` (the card states `Reference Downscale Factor: 1`).

## 1. Load + fuse the LoRA at model-build time (stage 1 only)

```python
from ltx_core.loader import LoraPathStrengthAndSDOps, LTXV_LORA_COMFY_RENAMING_MAP
lora = LoraPathStrengthAndSDOps(path, strength, LTXV_LORA_COMFY_RENAMING_MAP)
```

- `LoraPathStrengthAndSDOps(path, strength, sd_ops)` — `loader/primitives.py:160`.
- `LTXV_LORA_COMFY_RENAMING_MAP` — `loader/sd_ops.py:135`: `SDOps(...).with_matching().with_replacement("diffusion_model.", "")`.
  `with_matching()` with an empty prefix/suffix matches **every** key, so the map only strips
  the `diffusion_model.` prefix. That is the ComfyUI layout the trainer writes.
- Fuse by passing `loras=(lora,)` to `DiffusionStage.from_checkpoint(...)`.
- Internals: `_load_model_weights` (`single_gpu_model_builder.py:75-119`) loads the LoRA sd
  with `lora.sd_ops`, wraps in `LoraStateDictWithStrength`, calls `apply_loras` →
  `fuse_lora_weights` → `aggregate_lora_products` = `Σ (B·strength) @ A`
  (`fuse_loras.py:99-116`), then `bf16_fuse_rule` adds to the base weight (`:61-71`).
- **Key layout required:** `…lora_A.weight` / `…lora_B.weight` pairs (`fuse_loras.py:185,197-198`).

### alpha handling — verified absent

`grep -rn "lora_alpha" ltx-core/src/` returns **nothing**. `_products_for_sd_key`
(`fuse_loras.py:191-205`) only looks for `lora_A.weight` / `lora_B.weight` and silently
skips anything else. So:
- a LoRA carrying `lora_alpha` or `.alpha` tensors has them **silently ignored**;
- the trainer keeps `alpha == rank`, so `B@A` needs no rescale for trainer-produced LoRAs;
- for any other LoRA with `alpha != rank`, pre-scale `lora_B` or pass `strength *= alpha/rank`.

## 2. Encode the reference video

```python
ref_h, ref_w = height // downscale_factor, width // downscale_factor   # iclora_utils.py:116-117
frames = decode_video_by_frame(path, frame_cap=num_frames, device=device)
video  = video_preprocess(frames, ref_h, ref_w, dtype, device)
if temporal_scale_factor > 1:
    video = temporal_subsample(video, temporal_scale_factor)           # iclora_utils.py:87-90
encoded = video_encoder(video)   # or .tiled_encode(video, tiling)
```

- `video_preprocess` resizes with `resize_and_center_crop` (aspect-preserving bilinear to
  cover, then centre-crop) and normalizes to `[-1,1]`; output `(1,C,F,H,W)`.
- `frame_cap=num_frames` **caps, never pads**.
- Encoder: `VideoEncoder.forward` / `.tiled_encode`. Causal VAE needs `F = 1 + 8k` —
  verified at `model/video_vae/video_vae.py:278-288`: a non-conforming count logs
  `"Invalid number of frames %s for encode; cropping last %s frames"` and **silently crops
  the tail**. Output `(B,128,1+(F-1)/8,H/32,W/32)`.

## 3. Build + apply the conditioning item

```python
from ltx_core.conditioning import (VideoConditionByReferenceLatent,
                                   ConditioningItemAttentionStrengthWrapper)
cond = VideoConditionByReferenceLatent(latent=encoded,
                                       downscale_factor=downscale_factor,
                                       temporal_scale_factor=temporal_scale_factor,
                                       strength=1.0)
if attn_mask is not None:
    cond = ConditioningItemAttentionStrengthWrapper(cond, attention_mask=attn_mask)
conditionings.append(cond)          # MUST be last
```

- `apply_to` patchifies the ref, computes pixel coords, divides the time axis by
  `fps/temporal_scale_factor`, shifts/clamps by `(S-1)/fps`, multiplies H/W by
  `downscale_factor`, appends `zeros_like(tokens)` to `latent` and the real tokens to
  `clean_latent`, and sets `denoise_mask = 1 - strength` (`reference_video_cond.py:79-84`).
- Tokens are appended **after** the target tokens; `keyframes_mask` is extended unmarked.
- `attention_mask` is `(B,M)`/`(M,)`/scalar in `[0,1]`; `build_attention_mask` makes a
  `(B,N+M,N+M)` block mask with new-ref↔prior-ref = **0**. `None` ⇒ no mask (full attention).
- Pixel-space mask helper: `downsample_mask_video_to_latent`, requires
  `(f_pix-1) % (f_lat-1) == 0`.

## 4. Denoise, then stage 2

Stage 1 = `DiffusionStage` built **with** `loras`, `DISTILLED_SIGMAS`, at half resolution.
Stage 2 = a **second** `DiffusionStage.from_checkpoint(..., loras=())` — **verified at
`ic_lora.py:118`** — with `STAGE_2_DISTILLED_SIGMAS` and conditionings from
`combined_image_conditionings` only.

**Implication:** stage 2 has no IC-LoRA weights and no reference tokens. Identity/style must
be fully baked into the stage-1 latent; the upsampler + 3-step refine only sharpens. Do not
expect the reference to re-assert itself in stage 2. Judge identity on **final** frames.

## 5. Length / fps / resolution

- Trained bucket 768×448 / 121f / 24fps ⇒ stage 1 runs at 384×224 with the ref at
  `768/downscale` × `448/downscale`. `height%64==0`, `width%64==0`, `height%downscale==0`.
- The ref is **not required to match target frames** — it is encoded at its own length and
  appended as extra tokens. But positions align so the ref's *last* patch lands on the
  target's last patch, so a much-shorter ref compresses into the tail. Loop the sheet to
  `>= num_frames` (121) so identity spans the clip.
- `temporal_subsample` keeps frame 0 then every Nth — keep `(F-1) % S == 0` to stay on the
  VAE grid.

## Gotchas

1. **Stage 2 is LoRA-free and reference-free** (`ic_lora.py:118`). Don't feed the ref cond
   into stage 2; it expects the stage-1 half-res latent grid.
2. **Ref cond must be appended last.** `clear_conditioning` (`tools.py:88-105`) removes
   extra tokens from the **end** and its docstring says so explicitly.
3. **`strength` is not attention strength** — it only sets `denoise_mask = 1-strength`
   (`reference_video_cond.py:79-84`). Use `ConditioningItemAttentionStrengthWrapper` to
   control influence.
4. `LTXV_LORA_COMFY_RENAMING_MAP` matches all keys; non-`lora_A/B` extras are silently
   dropped (see alpha note above).
5. `frame_cap` truncates, never pads — loop/pad the sheet yourself.
6. `reference_downscale_factor` must divide the output dims; resulting ref dims must be
   `/32`-aligned.
7. Multiple LoRAs with different scale factors raise.
8. `attention_mask=None` + no prior mask ⇒ full attention — cheap, but the ref attends to
   everything.
9. `first_frame_conditioning_p=0.0`: the target's first frame is **not** an image
   conditioning. Don't add one at `frame_idx=0` or you mismatch training.
10. Fused weights are bf16 and loaded with `assign=True` — an fp32-only LoRA gets downcast.

## Prompt format (from the model card, not the repo)

The card's own examples use `### Reference Sheet Description` + `### Target Description`
with **positional panel labels** ("**Top Row Left (Character):** …"). The repo contains zero
occurrences of these strings — the format lives only on the card, so it is empirically the
trained convention. Card rules: black background, one clean panel per element, bigger panels
carry over better, no text inside panels, front close-up + turnaround for people.

Suggested negative prompt (from the card): `worst quality, inconsistent motion, blurry,
jittery, distorted`.