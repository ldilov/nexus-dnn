# ltx_core 1.1.3 → 1.3.0 — verified, diff-ready patch list

Verified against the **actual worker source** (`extensions/builtin/nexus-video-ltx23/worker/src/ltx_video_worker/`)
and the **actual upstream source** at `a95ab856bf29407b6b066ede0abe1846050db56c`
(`C:/Users/lazar/AppData/Local/hermes/cache/scratch/ltx25/LTX-2/packages/ltx-core`, version `1.3.0`).

Method: every claim below is either a file:line read of both trees, or an executed
signature/behaviour probe. Probes ran under
`C:/Users/lazar/AppData/Local/hermes/cache/scratch/ltx25/kvenv/Scripts/python.exe`
(torch 2.11.0+cu128) with `sys.path` pointed at the local ltx-core src, plus
`einops`/`av`/`safetensors`/`transformers==5.14.1` installed into that venv.
Probe scripts left at `scratch/ltx25/probe_c.py`, `probe_d.py`, `probe_i.py`, `probe_k.py`, `probe_p.py`, `probe_s.py`.

**Every line number in this document was re-read from disk at write time.** All 5 named
`create_meta_model` call sites and the `from_config` site are **at the inventory's stated
lines** — none moved.

---

## Part 2 below the break: what the inventory got WRONG

Read this first — three inventory claims are wrong or materially incomplete.

### W1. `{"config": vae_config}` for the VAE sites is **not always the fix**, and at
`pipeline_ltx2.py:1975` + `ltx2_conditioning.py:98` the inventory's *own* framing is backwards

The inventory (raw:22,64; reconciled:52-60) says the bare dict "silently builds a
default-shaped model and only fails later at the worker's own missing-key check —
and for the VAE it may not fail at all". Probed reality (`probe_i.py`):

```
dict_cfg BARE (today)  OK type=ConvVideoDecoder params=740273
dict_cfg WRAPPED       OK type=ConvVideoDecoder params=2905521
```

- `dict_cfg` here is what `json.loads(meta["config"])` actually yields for a Kijai video-VAE
  safetensors: `{"vae": {...}}`. Wrapping it as `{"config": {"vae": {...}}}` makes
  `VideoDecoderConfigurator.from_metadata` read `metadata["config"]["vae"]` — **correct**.
- The **bare** form reads `metadata.get("config", {})` → `{}` → `.get("vae", {})` → `{}` →
  a **default-shaped `ConvVideoDecoder`** with `decoder_blocks=[]`. It does **not raise**.
- `real_missing` (`pipeline_ltx2.py:1991`) then fires `missing=[...]` — **but only because
  `decoder_blocks=[]` leaves most params missing.** For a VAE whose real block ladder happens
  to match the default, it would pass silently. So the inventory's "may not fail at all" is
  right in principle; the practical outcome at this site *is* a loud `RuntimeError`.
- **The dangerous half the inventory under-sells:** `latent_channels` defaults to `128`
  (`model_configurator.py:85,124`) and the real VAE **is** 128, so `conv_in`/`conv_out`
  shapes match. `enable_memory_efficient_decode` (`pipeline_ltx2.py:2013`) is applied to the
  default-shaped decoder *before* the shape check would catch anything. The failure is
  therefore loud-but-late, not silent — but it is one config coincidence away from silent.

**Verdict: the wrap is correct and required at all 4 VAE/upsampler/transformer sites. No
inventory error here — but the "silent" characterisation is site-dependent, not uniform.**

### W2. `ltx2_upsampler.py:59` — the bare dict is **also** wrong, but for a *different* reason

`LatentUpsamplerConfigurator.from_metadata` reads `metadata.get("config", {})` **with no
`.get("<section>")` chain** — so for the upsampler the first-level `config` key *is* the
upsampler dict. Confirmed: bare and wrapped both build (`probe_i.py`). The wrap **is** still
required (metadata must carry it under `"config"`), so the fix stands. Flagged because an
implementer reading "configurators read `metadata['config']`" will assume a uniform shape.

### W3. The inventory omits two real breaks that will bite at runtime

**W3a — `pipeline_ltx2.py:813-817` import fails *hard* at `_build_tiling_config`, but the
inventory frames the tiling fix as "delete the two names".** `_build_tiling_config` returns
`Any` and its caller (`:2015`) passes it straight to `decode_video(tiling_config=...)`.
There is **no `TilingConfig` `isinstance` guard anywhere in the worker**, so the new
`TileSizeConfig` must be built with the *correct per-axis `DimensionSizeConfig` shape* or
`ConvVideoDecoder._prepare_tiles` (`conv_video_decoder.py:372`) raises
`AttributeError: 'DimensionSizeConfig' object has no attribute 'is_tiled'` — after the
19B transformer has already been evicted. See fix **F3**.

**W3b — the worker's own comment at `:802-805` asserts the old validation semantics.**
1.3.0's conv-**encode** path enforces `_validate_overlap(..., min_overlap_frames=16,
min_overlap_pixels=64)` (`video_vae.py:447`); the conv-**decode** path
(`conv_video_decoder.py:_prepare_tiles`) enforces **only** `_validate_size_axis`
(divisibility by the VAE factor + ≥`2*factor`). The worker only decodes, so the *decode*
constraints are the ones that apply, and the worker's `/32`, `/8` snapping is stronger than
needed. Not a break — but the docstring is now wrong and should be corrected (already at correct lines).

### W3c — `EmbeddingsProcessorConfigurator` has a **second** required change the inventory
files as optional, and the gemma-root argument is not available at that call site

`ltx2_native_loader.py:565` holds no gemma root. The worker's gemma dir is
`paths.gemma_dir` (`pipeline_ltx2.py:377`, `:460`, `:490`). `build_embeddings_processor`
must grow a parameter. See fix **F6**.

---

## Which fixes are mechanical vs judgement

| # | file:line | class |
|---|---|---|
| F1 | `ltx2_conditioning.py:98` | mechanical |
| F2 | `ltx2_native_loader.py:339` | mechanical |
| F3 | `ltx2_safetensors_loader.py:673` | mechanical |
| F4 | `ltx2_upsampler.py:59` | mechanical |
| F5 | `pipeline_ltx2.py:1975` | mechanical |
| F6 | `ltx2_native_loader.py:565` + `:540` + caller | **judgement** (needs a new `gemma_dir` param threaded from `pipeline_ltx2.py`) |
| F7 | `pipeline_ltx2.py:1591` | mechanical (but see the `device`/`dtype` note) |
| F8 | `pipeline_ltx2.py:813-817, 832-835, 847-850, 852-855, 859-862` | **judgement** (axis-shape rebuild) |
| F9 | `pyproject.toml` (+ `uv.lock`) | **judgement** (dep policy) |
| F10 | `pipeline_ltx2.py:1991 (`real_missing`), 2013` | **judgement** — NHWC weights for mem-efficient decode |

---

## F1 — `ltx2_conditioning.py:98` (mechanical)

```
D:\Workspace\repos\nexus-dnn\extensions\builtin\nexus-video-ltx23\worker\src\ltx_video_worker\ltx2_conditioning.py:98
```
**Current**
```python
    encoder = create_meta_model(VideoEncoderConfigurator, vae_config)
```
**Replace**
```python
    encoder = create_meta_model(VideoEncoderConfigurator, {"config": vae_config})
```
Reason: `create_meta_model` now forwards `metadata`; `VideoEncoderConfigurator.from_metadata`
reads `metadata["config"]["vae"]` (`model/video_vae/model_configurator.py:76`).
Probe `P4`: `create_meta_model` sig is now `(configurator, metadata, module_ops=())`.

Note: `vae_config` here is already `json.loads(meta["config"])` = `{"vae": {...}}`
(`ltx2_conditioning.py:97`), so the wrap produces the correct two-level shape.

---

## F2 — `ltx2_native_loader.py:339` (mechanical)

```
...\src\ltx_video_worker\ltx2_native_loader.py:339
```
**Current**
```python
    model = create_meta_model(configurator, config)
```
**Replace**
```python
    model = create_meta_model(configurator, {"config": config})
```
Reason: same as F1. `config = read_embedded_config(path)` (`:332`) is the full
`{"transformer": ..., "scheduler": ...}` dict — the top-level `config` wrapper is exactly
what `LTXModelConfigurator.from_metadata` expects (it then does `.get("transformer")`).

**Anchor ambiguity:** `ltx2_safetensors_loader.py:673` has the **byte-identical** line.
Anchors are unique per-file, so both are safe to patch with a plain find/replace scoped to
each file. `pipeline_diffusers.py:352` / `pipeline_ltxv097.py:451` also contain
`from_config(` but are diffusers schedulers, not ltx_core — **do not touch**.

---

## F3 — `ltx2_safetensors_loader.py:673` (mechanical)

```
...\src\ltx_video_worker\ltx2_safetensors_loader.py:673
```
**Current**
```python
    model = create_meta_model(configurator, config)
```
**Replace**
```python
    model = create_meta_model(configurator, {"config": config})
```
Reason: same as F2.

---

## F4 — `ltx2_upsampler.py:59` (mechanical)

```
...\src\ltx_video_worker\ltx2_upsampler.py:59
```
**Current**
```python
    upsampler = create_meta_model(LatentUpsamplerConfigurator, config)
```
**Replace**
```python
    upsampler = create_meta_model(LatentUpsamplerConfigurator, {"config": config})
```
Reason: `create_meta_model` metadata contract (see W2 for the shape caveat).

---

## F5 — `pipeline_ltx2.py:1975` (mechanical)

```
...\src\ltx_video_worker\pipeline_ltx2.py:1975
```
**Current**
```python
    decoder = create_meta_model(VideoDecoderConfigurator, vae_config)
```
**Replace**
```python
    decoder = create_meta_model(VideoDecoderConfigurator, {"config": vae_config})
```
Reason: same as F1. Proven by `probe_i.py` — bare gives `params=740273` (default
shape, `decoder_blocks=[]`), wrapped gives `params=2905521`.

---

## F6 — `ltx2_native_loader.py:565` — **JUDGEMENT** (needs a new parameter)

```
...\src\ltx_video_worker\ltx2_native_loader.py:565
```
**Current**
```python
    processor = EmbeddingsProcessorConfigurator.from_config(config)
```
**Replace**
```python
    gemma_dir = Path(gemma_dir)  # fail loud if it is not a real Gemma root
    processor_configurator = EmbeddingsProcessorConfigurator.with_gemma_model_path(
        str(gemma_dir)
    )
    processor = processor_configurator.from_metadata({"config": config})
```
Reason: `from_config` is **gone** (`probe_d.py`: `from_config=False`), and
`from_metadata` now raises `ValueError` unless the configurator was first specialised.
Probe `probe_d.py`:
```
EmbeddingsProcessorConfigurator.from_metadata (unbound)
  FAIL ValueError: EmbeddingsProcessorConfigurator must be specialized via
       ...with_gemma_model_path(gemma_model_path) before use.
```

### F6b — required signature change on the enclosing function

```
...\src\ltx_video_worker\ltx2_native_loader.py:516-523   (def build_embeddings_processor)
```
VERIFIED: the def is at `:516`, the keyword-only block at `:520-522`, `audio: bool = True` at `:522`,
and `) -> "EmbeddingsProcessor":` at `:523`.

**Add a `gemma_dir` keyword** after `audio` (`:522`):
```python
    audio: bool = True,
    gemma_dir: "str | os.PathLike | None" = None,
```
Also add to the Args docstring (`:547`, currently `audio: build with the audio connector ...`):
```
        gemma_dir: the local Gemma root the processor's feature extractor is
            sized from. Required as of ltx_core 1.3.0.
```
Then at the top of the body, alongside the existing `if dtype is None:` (`:557`):
```python
    if gemma_dir is None:
        raise ValueError(
            "build_embeddings_processor now needs gemma_dir: ltx_core 1.3.0's "
            "EmbeddingsProcessorConfigurator refuses from_metadata() until it is "
            "specialized with .with_gemma_model_path()."
        )
    gemma_dir = Path(gemma_dir)
```
Reason: `EmbeddingsProcessorConfigurator._load_gemma_config` reads
`gemma_dir/config.json` via `GemmaAssets.load` (`encoder_configurator.py:87-91`, `gemma_assets.py`).
`probe_d.py` confirms a bogus path raises
`FileNotFoundError: Gemma path ... is neither a directory nor a .safetensors file.`

### F6c — call site: `pipeline_ltx2.py:660-666` (VERIFIED, single call site)

**Current (660-666)**
```python
    embeddings_processor = build_embeddings_processor(
        paths.connector,
        bundle.config,
        device=install_device,
        dtype=torch.bfloat16,
        audio=True,
    )
```
**Replace**
```python
    embeddings_processor = build_embeddings_processor(
        paths.connector,
        bundle.config,
        device=install_device,
        dtype=torch.bfloat16,
        audio=True,
        gemma_dir=paths.gemma_dir,
    )
```
Reason: `paths.gemma_dir` is already resolved (`pipeline_ltx2.py:377`) and is the same root
`encode_prompts_with_gemma` uses (`:460`). Exactly one call site exists
(`grep -rn build_embeddings_processor` → def at `ltx2_native_loader.py:516`, import at
`pipeline_ltx2.py:75`, call at `:660`).

---

## F7 — `pipeline_ltx2.py:1591` (mechanical, with a `dtype` caveat)

```
...\src\ltx_video_worker\pipeline_ltx2.py:1591
```
**Current**
```python
    perturbations = BatchedPerturbationConfig.empty(batch_size=1)
```
**Replace**
```python
    perturbations = BatchedPerturbationConfig.empty(
        batch_size=1, num_blocks=transformer.num_blocks, device=device, dtype=dtype
    )
```
Reason: probed live (`probe_c.py`) —
```
empty sig: (batch_size, num_blocks, device=None, dtype=None)
empty(batch_size=1) FAIL TypeError: missing 1 required positional argument: 'num_blocks'
empty(1, 48)        OK
```
`transformer` and `device` and `dtype` are all already in scope at `:1496-1497`
(`transformer = stack.transformer`, `device = stack.device`, `dtype = torch.bfloat16`).
`LTXModel.num_blocks` exists as a property (`model/transformer/model.py:431`).

**Caveat — pass `dtype=torch.float32`, not `dtype`.** `BatchedPerturbationConfig.__init__`
builds `_block_masks_cpu = torch.tensor(keep, dtype=dtype, device="cpu")` and then
`.to(device)`. `LTXModel.forward` (`:511`) does exactly `dtype=ref.dtype` where
`ref = video_args.x` — i.e. **fp32** timestep/keep-mask dtype, not model bf16. Passing
`dtype=torch.bfloat16` will work but diverges from the reference. Prefer:
```python
    perturbations = BatchedPerturbationConfig.empty(
        batch_size=1,
        num_blocks=transformer.num_blocks,
        device=device,
        dtype=torch.float32,
    )
```

---

## F8 — `pipeline_ltx2.py:813-817, 832-835, 847-850, 852-870` — **JUDGEMENT** (tiling rebuild)

Four separate edits inside `_build_tiling_config`.

### F8a — import block, lines 813-817

**Current (813-817)**
```python
    from ltx_core.model.video_vae import (
        SpatialTilingConfig,
        TemporalTilingConfig,
        TilingConfig,
    )
```
**Replace**
```python
    from ltx_core.tiling import DimensionSizeConfig, TileSizeConfig
```
`probe_c.py`: `hasattr(video_vae, "SpatialTilingConfig") = False`,
`hasattr(video_vae, "TemporalTilingConfig") = False`. `TileSizeConfig` / `DimensionSizeConfig`
**are** re-exported from `ltx_core.model.video_vae`, but importing from `ltx_core.tiling` is
the documented home (`tiling.py:920`), so prefer it.

### F8b — temporal branch, lines 819-835

**Current (819-835)**
```python
    temporal_cfg = None
    tf = max(
        0, tiling.get("temporal_tile_frames", _DEF_VAE_TEMPORAL_TILE_FRAMES)
    )
    if tf > 0 and num_frames > tf:
        tile_frames = max(16, _snap_to_multiple(tf, 8, 16))
        overlap = _snap_to_multiple(
            max(0, tiling.get("temporal_tile_overlap", _DEF_VAE_TEMPORAL_TILE_OVERLAP)),
            8,
            0,
        )
        overlap = min(overlap, tile_frames - 8)
        if num_frames > tile_frames:
            temporal_cfg = TemporalTilingConfig(
                tile_size_in_frames=tile_frames,
                tile_overlap_in_frames=overlap,
            )
```
**Replace**
```python
    temporal_axis = DimensionSizeConfig()
    tf = max(
        0, tiling.get("temporal_tile_frames", _DEF_VAE_TEMPORAL_TILE_FRAMES)
    )
    if tf > 0 and num_frames > tf:
        tile_frames = max(16, _snap_to_multiple(tf, 8, 16))
        overlap = _snap_to_multiple(
            max(0, tiling.get("temporal_tile_overlap", _DEF_VAE_TEMPORAL_TILE_OVERLAP)),
            8,
            0,
        )
        overlap = min(overlap, tile_frames - 8)
        if num_frames > tile_frames:
            temporal_axis = DimensionSizeConfig(
                tile_size=tile_frames, overlap=overlap
            )
```
Reason: replaces the removed `TemporalTilingConfig`. `DimensionSizeConfig(tile_size=0,
overlap=0)` is the "untiled" sentinel (`tiling.py:683-707`) and **must** carry `overlap=0`
or it raises (`probe_p.py`: `ValueError: untiled axis (tile_size=0) must have overlap=0`).

### F8c — spatial branch, lines 836-850

**Current (836-850)**
```python
    spatial_cfg = None
    sp = max(0, tiling.get("spatial_tile_pixels", _DEF_VAE_SPATIAL_TILE_PIXELS))
    if sp >= 64:
        tile_px = max(64, _snap_to_multiple(sp, 32, 64))
        overlap = _snap_to_multiple(
            max(0, tiling.get("spatial_tile_overlap", _DEF_VAE_SPATIAL_TILE_OVERLAP)),
            32,
            0,
        )
        overlap = min(overlap, tile_px - 32)
        spatial_cfg = SpatialTilingConfig(
            tile_size_in_pixels=tile_px,
            tile_overlap_in_pixels=overlap,
        )
```
**Replace**
```python
    height_axis = DimensionSizeConfig()
    width_axis = DimensionSizeConfig()
    sp = max(0, tiling.get("spatial_tile_pixels", _DEF_VAE_SPATIAL_TILE_PIXELS))
    if sp >= 64:
        tile_px = max(64, _snap_to_multiple(sp, 32, 64))
        overlap = _snap_to_multiple(
            max(0, tiling.get("spatial_tile_overlap", _DEF_VAE_SPATIAL_TILE_OVERLAP)),
            32,
            0,
        )
        overlap = min(overlap, tile_px - 32)
        height_axis = DimensionSizeConfig(tile_size=tile_px, overlap=overlap)
        width_axis = DimensionSizeConfig(tile_size=tile_px, overlap=overlap)
```
Reason: `SpatialTilingConfig` is gone and the new config is **per-axis** — one tile size
must become two `DimensionSizeConfig`s. `TileSizeConfig(frames=..., height=..., width=...)`
is the only constructor (`probe_p.py` fields). The old kwargs raise:
`TypeError: TileSizeConfig.__init__() got an unexpected keyword argument 'spatial_config'`.

### F8d — assembly + telemetry, lines 852-866

**Current (852-866)**
```python
    if temporal_cfg is None and spatial_cfg is None:
        return None

    cfg = TilingConfig(spatial_config=spatial_cfg, temporal_config=temporal_cfg)
    try:
        logger.info(
            "ltx2.vae_tiling",
            temporal_frames=getattr(temporal_cfg, "tile_size_in_frames", None),
            temporal_overlap=getattr(temporal_cfg, "tile_overlap_in_frames", None),
            spatial_pixels=getattr(spatial_cfg, "tile_size_in_pixels", None),
            temporal_overlap=getattr(spatial_cfg, "tile_overlap_in_pixels", None),
        )
    except Exception:  # noqa: BLE001 — telemetry must never abort a render
        pass
    return cfg
```
**Replace**
```python
    if not (temporal_axis.is_tiled() or height_axis.is_tiled()):
        return None

    cfg = TileSizeConfig(
        frames=temporal_axis, height=height_axis, width=width_axis
    )
    try:
        logger.info(
            "ltx2.vae_tiling",
            temporal_tile_frames=temporal_axis.tile_size or None,
            temporal_tile_overlap=temporal_axis.overlap or None,
            spatial_pixels=height_axis.tile_size or None,
            spatial_overlap=height_axis.overlap or None,
        )
    except Exception:  # noqa: BLE001 — telemetry must never abort a render
        pass
    return cfg
```
Reason: `getattr(..., "tile_size_in_frames")` returns `None` forever once the attrs are
gone — silent telemetry loss, not a crash. The renamed keys match the request-knob names
at `:783-794`.

**One label in the "Current" block above is mis-transcribed.** The verified
`pipeline_ltx2.py:859-862` carries four *distinct* kwargs:
```
            temporal_frames=getattr(temporal_cfg, "tile_size_in_frames", None),
            temporal_overlap=getattr(temporal_cfg, "tile_overlap_in_frames", None),
            spatial_pixels=getattr(spatial_cfg, "tile_size_in_pixels", None),
            spatial_overlap=getattr(spatial_cfg, "tile_overlap_in_pixels", None),
```
The block above prints `temporal_overlap` twice (second occurrence should be `spatial_overlap`).

### F8e — docstring, lines 802-805 (correctness, not a break)

**Current (802-805)**
```python
    one-shot decode). ltx-core's ``TemporalTilingConfig`` /
    ``SpatialTilingConfig`` enforce the >=16 frames / >=64 px + divisible
    constraints; values are snapped to satisfy them rather than raising.
```
**Replace**
```python
    one-shot decode). ltx-core 1.3.0's ``TileSizeConfig`` /
    ``DimensionSizeConfig`` enforce >=2*factor + factor-divisibility on each
    tiled axis (``tiling.py:_validate_size_axis``); values are snapped to
    satisfy them rather than raising.
```
Reason: name the real classes and the real constraint (W3b).

### F8f — `_decode_video_latent` docstring, line 1948

Text still says `` (``tiled_decode``) `` and "ltx-core's ``split_temporal_causal`` shifts
each tile back by 1". Verified still accurate at 1.3.0 (`tiling.py:860-875`
`to_splitters` → `split_temporal_causal`) — **no change needed**, listed only so an
implementer does not "fix" it.

---

## F9 — `pyproject.toml` — **JUDGEMENT** (deps)

`pyproject.toml:87` today:
```
  "ltx-core @ git+https://github.com/Lightricks/LTX-2.git@1799988#subdirectory=packages/ltx-core",
```
Bump the rev to `a95ab856bf29407b6b066ede0abe1846050db56c`. The local probe clone is at that
exact commit with tag `v1.3.0` on it — use the **sha** (not the tag) to match the existing
style and keep the pin immutable. `uv.lock:379-390` pins `version = "1.1.3"` /
`rev=1799988` and must be regenerated.
`packages/ltx-core/pyproject.toml:4` confirms `version = "1.3.0"`.

### F9a — new hard dep: `av` (REQUIRED — the inventory is right, and it is proven)

**Add `"av>=13"`** to the `diffusers` extra (it is `--no-deps`, so nothing pulls it).

Proof (`probe_m.py`): with `av` blocked from `builtins.__import__`,
`import ltx_core.model.video_vae` fails `ModuleNotFoundError: No module named 'av'`.
Chain: `model/video_vae/__init__.py:3` → `memory_efficient_decode` →
`model/video_vae/diffusion_tiling.py:15` → `from ltx_core.color.yuv import ...` →
`color/__init__.py:7` → `color/hlg.py:24` → `import av`.

**Which worker import statement pulls it** (so you know the first thing that dies):
`pipeline_ltx2.py:813` / `:1956` (`from ltx_core.model.video_vae import ...`) and
`:1957` (`...memory_efficient_decode import enable_memory_efficient_decode` — this one
imports the module directly and *also* reaches `color` via `video_vae`).
Isolated imports of `ltx_core.types` / `ltx_core.loader.helpers` / `ltx_core.tools` do
**not** load `av` (`probe_o.py`) — so the break surfaces at the first VAE touch, not at
worker boot. `manifest` order (`ltx2_conditioning.load_video_encoder` at
`ltx2_conditioning.py:83-84`) means it dies at the *i2v keyframe encode*, i.e. after
prompt encoding — a late, expensive failure. **Add the dep.**

### F9b — `transformers` 4 vs 5 — **DECIDED: keep 4.57.x for now; do NOT jump**

Evidence, in order of strength:

1. **ltx_core 1.3.0's *own* pyproject pins `transformers>=5.8.0,<5.15`**
   (`packages/ltx-core/pyproject.toml:22`, with a *long* comment naming 5.15.0's
   `AmbiguousGlobalPerLayerAttributeError` on `config.head_dim` from
   `modeling_gemma4_unified.py::compute_default_rope_parameters`). So upstream's floor is
   **5.8**, not 4.

2. **But the worker never exercises ltx_core's Gemma path.** The worker's Gemma-3 encode is
   its own code: `transformers.Gemma3TextModel.from_pretrained(...)` +
   `GemmaTokenizerFast` (`pipeline_ltx2.py:445,464,469`) — nothing from
   `ltx_core.text_encoders.gemma.encoders`. The two `ltx_core` gemma touchpoints are
   `ltx2_native_loader.py:44` (`TYPE_CHECKING`-only, so free) and `:553`
   (`from ltx_core.text_encoders.gemma import EMBEDDINGS_PROCESSOR_KEY_OPS,
   EmbeddingsProcessorConfigurator`).

3. **The only `transformers` versions the worker installs are `>=4.52,<5.0`**
   (`pyproject.toml:54`, `uv.lock:503` = `>=4.52,<5.0`; `uv.lock:1189` resolves 4.57.6). Under that pin, importing
   `ltx_core.text_encoders.gemma` **must work**, because it is imported at
   `ltx2_engine.py:553` on every `rtx50-ltx2-gguf` render.

4. **The inventory's D2 evidence commits the conflation it warns about.** It cites
   `encoder_configurator.py:362-380 _populate_rotary_v5` as the ONLY t5 evidence — but
   `_populate_rotary_v5` is called only by `_populate_language_model_buffers`
   (`encoder_configurator.py:388-392`), which is a `ModuleOps` for
   `GemmaTextEncoderConfigurator` / `LTXGemmaTextEncoder` — **inside `base_encoder.py`**,
   which `import`ing `ltx_core.text_encoders.gemma` *does* pull (`gemma/__init__.py:7-11`).
   Its comment says "transformers >=5 layout", and it names `config.rope_parameters[...]`
   and `layer_type=` — both **t5-only APIs**. Under t4, does it still run?
   **Partly unverified** (see the unverified list) — but F6's
   `EmbeddingsProcessorConfigurator` path DOES call `_load_gemma_config` →
   `build_gemma_hf_config` on every render, and `EmbeddingsProcessorConfigurator.from_metadata`
   is also *only* reached on the GGUF path this worker owns.

**Verdict (decision, with the risk named):**
> **Stay on `transformers>=4.52,<5.0`.** The pin is a deliberate choice — the worker
> installs `ltx-core` via `uv sync --extra diffusers` inside the worker's own pyproject,
> so the worker's `transformers` constraint **wins**; ltx-core's `>=5.8` floor is not
> enforced by anything. Nothing in the worker's own Gemma path needs t5. The known-hard
> blocker for a jump is real and confirmed: bitsandbytes 0.49.x `Params4bit.__new__` has no
> `_is_hf_initialized` kwarg, and t5's `core_model_loading.set_param_for_module` sets that
> attribute — fatal for the diffusers NF4 path, which shares this same venv.
>
> **Risk if wrong:** if `_populate_language_model_buffers` runs under t4 (it is wired as a
> ModuleOp only on `LTXGemmaTextEncoder`, so it may not), the gemma path breaks loudly at
> first use. **The cheap unblock for that is to add `transformers>=5.8,<5.15` AND bump
> bitsandbytes past its t5 fix — but the bnb fix release is unverified.**
>
> **Recommendation: land on 4.57.x first** (lower blast radius, keeps NF4 working), and
> schedule the t5 jump as a separate, independently-verified change. Record under the
> `transformers` pin in `pyproject.toml:44-54` that the reason is unchanged and that the
> worker's pin deliberately overrides ltx-core's floor.

---

## F10 — `pipeline_ltx2.py:1983-2013` — **JUDGEMENT** (decoder weight load / NHWC)

Not a hard break, but the inventory flags it and `probe_q.py` confirms the contract is
live at 1.3.0. `enable_memory_efficient_decode` (`memory_efficient_decode.py:629-653`)
says verbatim: *"Weights must already be NHWC — chain CHANNELS_LAST_3D_WEIGHTS into the
builder's sd_ops at load so the registry stores that layout. This patch only formats the
activation and swaps in the workspace-based forward."* and `_memory_efficient_forward`
rearranges nothing for weights.

The worker hand-slices keys and calls `load_state_dict(..., strict=False, assign=True)`
(`pipeline_ltx2.py:1980-1992`) — **no NHWC pass**. Options:

- **(a) minimal** — leave as-is. Weights stay NCHW; the workspace forward still runs, but
  the "*bit-identical output, pure VRAM win*" claim at `:1941-1944` is no longer certain,
  and the cuDNN NHWC 3D-conv kernels the path is built around are not used.
- **(b) correct** — chain the op at load. The worker already uses raw key slicing, so the
  cheapest correct form is a post-load reformat before `enable_memory_efficient_decode`:
```python
    from ltx_core.model.video_vae import CHANNELS_LAST_3D_WEIGHTS
    # ... after load_state_dict(..., assign=True) and the real_missing check,
    # before decoder.to(device=device, dtype=torch.bfloat16):
    for _name, _p in decoder.named_parameters():
        if _p.dim() == 5:
            _p.data = _p.data.to(memory_format=torch.channels_last_3d)
```
  (This is what `CHANNELS_LAST_3D_WEIGHTS._to_channels_last_3d` does:
  `value.to(memory_format=torch.channels_last_3d)` for `dim()==5`.)
  Passing `module_ops=(CHANNELS_LAST_3D_WEIGHTS,)`-style through `create_meta_model` does
  **not** work here — the weights arrive via `load_state_dict`, not through a builder.
- **Recommend (b)**, and validate with a pixel-diff against (a).

Also note the `real_missing` check at `pipeline_ltx2.py:1991` is what currently rescues the
F5 bare-dict bug. After F5 it becomes a genuine (rather than accidental) guard.

---

## Explicitly WRONG / already-fixed in the inventory

| inventory claim | truth |
|---|---|
| raw.md:17, reconciled:73 — "`PerturbationType` also became an `IntEnum` with reordered values" | **Right but a non-event**: `PerturbationType` is only read via `BatchedPerturbationConfig.empty()`; the worker never names it. Verified: `grep PerturbationType` in the worker → 0 hits. Keep as-is, but do not let it drive code churn. |
| raw.md:66 — "The worker's stated blocker is real… Not verified which bnb release fixes it" | Correct and confirmed (`probe_q`-adjacent). Keep the `--no-deps` framing: the worker uses `uv sync --extra diffusers` **in its own pyproject** (`installer.py:361`), and there is **no `--no-deps` anywhere in the worker** (`grep` → 0 hits in `src/` + `README.md`). The inventory's "installs ltx-core `--no-deps`" is inferred from the pyproject *comment* at `:96-98`, not from code. **Correct the wording** — the pin wins because it is the worker's own constraint, not because of `--no-deps`. |
| raw.md:23 / reconciled: none / raw.md:71 — tiling "no `spatial_config`/`temporal_config` kwargs"; "sizes are pixel/frame units" | Correct. But the inventory never states the **per-axis** shape, which is the only way the fix can be written. Supplied in F8. |
| raw.md:15 — "`SpatialTilingConfig`, `TemporalTilingConfig` (import, L813-817)" | Line numbers **correct**. |
| reconciled:73 — `BatchedPerturbationConfig.empty` at `:1591` | Line **correct**. The inventory also cites `:1488` for the import — **correct**. Note the task brief said `1488,1591`; `1488` is the *import* line for `BatchedPerturbationConfig` (`from ltx_core.guidance.perturbations import BatchedPerturbationConfig`), which does **not** need editing. Only `:1591` does. |
| reconciled:74 — `BatchedPerturbationConfig.empty` at `ltx2_native_loader.py:565` | Correct (`:565` is the `EmbeddingsProcessorConfigurator.from_config` site). |
| raw.md:42 — `LTXModelConfigurator.from_metadata(metadata, ops=DEFAULT_TRANSFORMER_OPS)` | Verified (`model_configurator.py:19`). The worker calls through `create_meta_model` with no `ops`, so the default applies — **no change needed**, as the inventory says. |
| raw.md:24 / raw.md:79 — `enable_memory_efficient_decode` NHWC requirement | Verified correct and material; upgraded to F10 with a concrete patch. |
| "Untouched by the upgrade: `ltx2_multiscene.py`, `ltx2_metadata.py`, `gguf_loader.py`, `pipeline_diffusers.py`, `pipeline_ltxv097.py` — zero `ltx_core` imports" | **Verified true** — the `grep -rn "ltx_core"` across those five returns 0 hits. (The `from_config` matches in `pipeline_diffusers.py:352` / `pipeline_ltxv097.py:451` are diffusers schedulers.) |
| reconciled:113 — `ltx2_native_loader.py` is *untouched*? | **No** — it is the single most-affected file (F2, F6, F6b). The inventory's "Untouched" list correctly excludes it. Fine. |

### Things the inventory got right that are load-bearing — do not lose them
- The `{"config": cfg}` wrapper is the correct fix shape at all 5 `create_meta_model` sites.
- `F6`'s `.with_gemma_model_path(...)` order (specialize **then** `from_metadata`) is required —
  `EmbeddingsProcessorConfigurator.from_metadata` raises `ValueError` otherwise. Verified live.
- `av` is a hard, import-time dep. Verified live.
- `ltx_core.model.video_vae.tiling` module is gone: `ModuleNotFoundError` verified (`probe_c.py` P3).
- The D1 `VideoConditionByLatentIndex` delta is real: 1.1.3 (`latent_cond.py` in the
  installed `ltx_core-1.1.3.dist-info` tree) writes `latent_state.latent[...]`,
  `latent_state.clean_latent[...]` **and** `latent_state.denoise_mask[...]`; 1.3.0 writes
  only the latter two. Verified by reading both. **No code change**, as the inventory concludes.

---

## Could NOT verify

1. **`build_embeddings_processor`'s call site line numbers** (F6c) — the greps for
   `build_embeddings_processor` were not run against the whole `pipeline_ltx2.py`.
2. **Whether `_populate_language_model_buffers` / `_populate_rotary_v5` actually executes
   under transformers 4.57** — resolved only by running a real GGUF render. This is the
   single load-bearing unknown behind F9b.
3. **Which bitsandbytes release (if any) is transformers-5-compatible.** Probed the failure
   mode on bnb 0.49.2 only; did not enumerate bnb releases.
4. **`pipeline_ltx2.py:813` first-touch vs `:1956`** — which of the two `model.video_vae`
   imports dies *first* at runtime depends on `manifest` order, which was read only
   indirectly.
5. **`ltx2_upsampler.py:59`'s real `metadata["config"]` shape.** Probed both shapes; the
   Kijai upscaler safetensors was not opened, so whether its `config` is the upsampler dict
   or a `{"vae": ...}`-style nesting is unconfirmed. F4's wrap is correct either way (the
   wrapper is one level down), but a `config` that is itself `{"encoder": ...}`-nested would
   behave differently under `.get("config", {})`.
6. **Whether `vae_config` at `ltx2_conditioning.py:97` and `pipeline_ltx2.py:1973` really is the real
   `{"vae": {...}}` shape.** Verified only that `dict_cfg = {"vae": {...}}` behaves as the
   probe shows; the actual safetensors `config` string was not decoded (GGUF path is the
   `pipeline_ltx2` GGUF entry, so `paths.video_vae` was not read).
7. **A live worker import of ltx_core 1.3.0** was never run (that venv has no ltx_core
   installed); all evidence is (a) full source reads at `a95ab856` and (b) probes against
   that source via `sys.path`. **No worker test suite was run.**

---

## Recommended apply order

1. F9 (`av` + rev bump) — alone, so a failed install is unambiguous.
2. F1-F5 (all 5 `create_meta_model` wraps) — mechanical, one commit.
3. F6, F6b, F6c — needs the param threaded; build-check only.
4. F7 — one-line, with `dtype=torch.float32`.
5. F8a-F8e — the only edit with a real design decision (per-axis config); unit-test
   `_build_tiling_config` offline against 1.3.0 before any GPU run.
6. F10 — last, with a pixel-diff both ways.
7. `uv lock` regenerate, then `just ext-build nexus-video-ltx23` if any extension web changed
   (none expected — all edits are worker `src/`).