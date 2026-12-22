"""Tests for the LTX-2.5 render wiring.

These pin the decisions that were expensive to establish and are easy to
"tidy up" into a silent bug. Each assertion below corresponds to something
that fails *quietly* rather than loudly if broken:

* the two-stage geometry rule (pass DOUBLE, so stage 1 lands on the trained
  768x448 bucket — passing it literally quarters the pixel count);
* the stacked hidden-state layout (`_build_video_context` calls `.to(device)`
  on the whole tensor, which a tuple of per-layer tensors cannot take);
* the resident-slice default (all-resident spills into shared memory and the
  render gets an order of magnitude slower, with no error);
* that `keep_resident` is actually THREADED into the bundle loader (it was
  silently dropped once already);
* the i2v request shape, so the image path cannot regress to t2v.
"""

from __future__ import annotations

import gc
import time
import weakref
from pathlib import Path
from types import SimpleNamespace

import pytest

from ltx_video_worker import ltx25_native as N
from ltx_video_worker import ltx25_render as R
from ltx_video_worker.rpc import Notifications


# --------------------------------------------------------------------------
# Geometry


def test_default_geometry_puts_stage1_on_the_trained_bucket():
    """1536x896 default => stage 1 at exactly the IC-LoRA trained 768x448.

    The IC-LoRA pipeline HALVES the requested size for stage 1, so requesting
    the trained bucket literally (768x448) would run stage 1 at 384x224 — a
    quarter of the trained pixel count, which degrades output with no error.
    """
    geo = N.resolve_geometry({}, {})
    assert (geo["width"], geo["height"]) == (1536, 896)
    assert (geo["width"] // 2, geo["height"] // 2) == (768, 448)


def test_frame_count_snaps_to_8n_plus_1():
    """A non-conforming frame count is silently CROPPED by the causal VAE."""
    for raw in (120, 121, 122, 128, 100):
        got = N.resolve_geometry({"num_frames": raw}, {})["num_frames"]
        assert got % 8 == 1, f"{raw} -> {got} is not 8n+1"


def test_dimensions_snap_to_the_64_grid():
    """Width/height snap to 64: 32 is the VAE scale, x2 keeps stage-1 integral."""
    geo = N.resolve_geometry({"width": 1500, "height": 900}, {})
    assert geo["width"] % 64 == 0
    assert geo["height"] % 64 == 0


def test_advanced_overrides_beat_plan():
    geo = N.resolve_geometry(
        {"num_frames": 49, "width": 512}, {"num_frames": 121, "width": 1536}
    )
    assert geo["num_frames"] == 121
    assert geo["width"] == 1536


# --------------------------------------------------------------------------
# VRAM staging


def test_keep_resident_default_is_the_measured_partial_slice():
    """All 48 blocks resident peaks over the card; 32 is the measured default.

    Bounded by the stage-2 forward (21504 tokens, ~7.6 GB of activation
    headroom), NOT by the decode: `evict_transformer` drops the transformer
    before the VAE runs, so the 10.9 GiB decode peak never coexists with the
    resident slice. Measured free-after-stage-2 on the 17.07 GB 5070 Ti:
    keep24 1.92 GB, keep28 1.34 GB, keep32 0.64 GB. Beyond ~34 the WDDM
    driver starts spilling into shared GPU memory.
    """
    assert R._DEFAULT_KEEP_RESIDENT == 32
    assert R._resolve_keep_resident({}) == 32


def test_keep_resident_shrinks_for_long_clips():
    """The optimum INVERTS with length, so the default must key off frames.

    Stage-2 activations scale with the token count (21504 tok at 121 frames vs
    61824 at 361). At 361 the activations alone need ~13 GB of the 17.07 GB
    card, so a 32-block resident slice starves them and WDDM thrashes: measured
    stage-2 forward 67 s at keep 8 vs 664 s at keep 32.
    """
    assert R._resolve_keep_resident({}, 121) == 32
    assert R._resolve_keep_resident({}, 300) == 32
    assert R._resolve_keep_resident({}, 361) == 8
    # an explicit value still wins at any length
    assert R._resolve_keep_resident({"keep_resident_blocks": 24}, 361) == 24


def test_keep_resident_sentinels():
    assert R._resolve_keep_resident({"keep_resident_blocks": 0}) == 0
    assert R._resolve_keep_resident({"keep_resident_blocks": -1}) == 48
    assert R._resolve_keep_resident({"keep_resident_blocks": 999}) == 48
    # the legacy key name still resolves
    assert R._resolve_keep_resident({"vae_keep_resident_blocks": 8}) == 8


def test_keep_resident_is_threaded_into_the_bundle_loader():
    """`keep_resident` must reach `load_bundle`, which forwards it as
    `block_units`. Dropping it is silent: the render loads every block onto
    the card, the driver spills into shared memory, and it runs far slower.
    """
    import asyncio

    captured = {}

    def fake_load(paths, logger, *, device=None, keep_resident=None, **_):
        captured["keep"] = keep_resident
        return "STACK"

    original = N.load_bundle
    N.load_bundle = fake_load
    try:
        out = asyncio.run(
            R._to_thread(N.load_bundle, object(), object(), keep_resident=7)
        )
    finally:
        N.load_bundle = original
    assert captured["keep"] == 7
    assert out == "STACK"


def test_load_bundle_passes_block_units_to_the_loader(monkeypatch):
    """The loader's knob is `block_units`; the bundle must forward it there."""
    seen = {}

    class _LoadResult:
        transformer = "M"
        quantised_layers = 1176
        tensors_loaded = 7877

    class _ConnResult:
        missing_keys: list = []
        unexpected_keys: list = []

    monkeypatch.setattr(N.nvfp4, "load_transformer", lambda path, **kw: (
        seen.update(kw) or _LoadResult()
    ))
    monkeypatch.setattr(
        N.nvfp4,
        "load_embedding_connectors",
        lambda *a, **k: ("P", _ConnResult()),
    )
    monkeypatch.setattr(N, "_resolve_device", lambda: "cpu")

    class P:
        transformer = Path("nonexistent-transformer.safetensors")
        text_encoder = Path("nonexistent-te.safetensors")
        lora = None

    N.load_bundle(P(), _Log(), keep_resident=12)
    assert seen.get("block_units") == 12
    # a nonexistent LoRA path must not be handed to the fuse step
    assert seen.get("lora_path") is None


def test_load_bundle_fuses_the_lora_when_present(monkeypatch, tmp_path):
    seen = {}
    lora = tmp_path / "lora.safetensors"
    lora.write_bytes(b"x")

    class _LoadResult:
        transformer = "M"
        quantised_layers = 1176
        tensors_loaded = 7877

    class _ConnResult:
        missing_keys: list = []
        unexpected_keys: list = []

    monkeypatch.setattr(N.nvfp4, "load_transformer", lambda path, **kw: (
        seen.update(kw) or _LoadResult()
    ))
    monkeypatch.setattr(
        N.nvfp4, "load_embedding_connectors", lambda *a, **k: ("P", _ConnResult())
    )
    monkeypatch.setattr(N, "_resolve_device", lambda: "cpu")

    class P:
        transformer = Path("nonexistent.safetensors")
        text_encoder = Path("nonexistent-te.safetensors")
        lora: Path = Path()

    P.lora = lora

    N.load_bundle(P(), _Log(), use_reference=True)
    assert seen["lora_path"] == lora
    assert seen["lora_strength"] == 1.0


def _load_with_lora(monkeypatch, lora, **kwargs):
    seen: dict = {}
    result = SimpleNamespace(transformer="M", quantised_layers=1, tensors_loaded=1)

    def fake_load(path, **kw):
        seen.update(kw)
        return result

    monkeypatch.setattr(N.nvfp4, "load_transformer", fake_load)
    monkeypatch.setattr(N, "_resolve_device", lambda: "cpu")
    paths = SimpleNamespace(transformer=Path("t"), text_encoder=Path("te"), lora=lora)
    N.load_bundle(paths, _Log(), **kwargs)
    return seen["lora_path"]


def test_plain_render_does_not_fuse_an_installed_reference_lora(monkeypatch, tmp_path):
    lora = tmp_path / "lora.safetensors"
    lora.write_bytes(b"x")
    assert _load_with_lora(monkeypatch, lora) is None


def test_missing_reference_lora_is_reported_when_reference_is_on(monkeypatch, tmp_path):
    fallbacks: list[str] = []
    missing = tmp_path / "absent.safetensors"
    fused = _load_with_lora(monkeypatch, missing, use_reference=True, fallbacks=fallbacks)
    assert fused is None
    assert fallbacks == ["reference_lora:missing"]


def test_detail_lora_is_fused_at_half_strength(monkeypatch, tmp_path):
    seen: dict = {}

    def fake_load(path, **kw):
        seen.update(kw)
        return SimpleNamespace(transformer="M", quantised_layers=1, tensors_loaded=1)

    monkeypatch.setattr(N.nvfp4, "load_transformer", fake_load)
    monkeypatch.setattr(N, "_resolve_device", lambda: "cpu")
    detail = tmp_path / "detail.safetensors"
    N.load_bundle(SimpleNamespace(transformer=Path("t"), lora=None), _Log(), detail_lora=detail)
    assert (seen["lora_path"], seen["lora_strength"]) == (detail, 0.5)


def test_lora_strength_is_honoured_from_paths(monkeypatch, tmp_path):
    """A caller-supplied strength must reach the fuse, not hardcode 1.0."""
    seen = {}
    lora = tmp_path / "lora.safetensors"
    lora.write_bytes(b"x")

    class _LoadResult:
        transformer = "M"
        quantised_layers = 1176
        tensors_loaded = 7877

    class _ConnResult:
        missing_keys: list = []
        unexpected_keys: list = []

    monkeypatch.setattr(N.nvfp4, "load_transformer", lambda path, **kw: (
        seen.update(kw) or _LoadResult()
    ))
    monkeypatch.setattr(
        N.nvfp4, "load_embedding_connectors", lambda *a, **k: ("P", _ConnResult())
    )
    monkeypatch.setattr(N, "_resolve_device", lambda: "cpu")

    class P:
        transformer = Path("nonexistent.safetensors")
        text_encoder = Path("nonexistent-te.safetensors")
        lora: Path = Path()
        lora_strength: float = 0.75

    P.lora = lora

    N.load_bundle(P(), _Log(), use_reference=True)
    assert seen["lora_strength"] == 0.75


# --------------------------------------------------------------------------
# Request shape


def test_input_image_is_read_from_the_request_shape_the_host_sends():
    assert R._input_image_path({"input_image": {"path": "X:/a.png"}}) == "X:/a.png"
    assert R._input_image_path({"input_image": "X:/a.png"}) == "X:/a.png"
    assert R._input_image_path({"input_image_path": "X:/b.png"}) == "X:/b.png"
    # t2v must stay reachable
    assert R._input_image_path({}) is None
    assert R._input_image_path({"input_image": {}}) is None


# --------------------------------------------------------------------------
# Hidden-state layout


def _fake_gemma(calls):
    import torch

    def fake(te_path, prompts, logger, *, device=None):
        calls.append(list(prompts))
        hidden = tuple(torch.zeros(1, 4, 3840) for _ in range(3))
        mask = torch.ones(1, 4, dtype=torch.int64)
        return [(hidden, mask) for _ in prompts]

    return fake


class _TePaths:
    text_encoder = Path("te")
    transformer = Path("t")


def _patch_encode(monkeypatch, calls):
    monkeypatch.setattr(N, "encode_prompts_with_gemma", _fake_gemma(calls))
    monkeypatch.setattr(N, "build_video_contexts", lambda paths, embeds, device: embeds)


def test_encode_prompts_stacks_hidden_states_into_one_tensor(monkeypatch):
    """`_build_video_context` `.to(device)`-es the whole value; a tuple cannot."""
    calls: list = []
    _patch_encode(monkeypatch, calls)

    out = R.encode_prompts(
        paths=_TePaths(), prompts=["p"], negative="", device="cpu", logger=_Log()
    )
    assert out["p"]["pos_hidden"].shape == (1, 4, 3840, 3)
    assert out["p"]["neg_hidden"] is None


def test_encode_prompts_loads_gemma_once_for_every_unique_prompt(monkeypatch):
    calls: list = []
    _patch_encode(monkeypatch, calls)

    out = R.encode_prompts(
        paths=_TePaths(), prompts=["a", "b", "a"], negative="", device="cpu", logger=_Log()
    )
    assert calls == [["a", "b"]]
    assert set(out) == {"a", "b"}


def test_encode_prompts_shares_the_negative_when_guided(monkeypatch):
    calls: list = []
    _patch_encode(monkeypatch, calls)

    out = R.encode_prompts(
        paths=_TePaths(), prompts=["a", "b"], negative="n", device="cpu", logger=_Log()
    )
    assert calls == [["a", "b", "n"]]
    assert out["a"]["neg_hidden"] is not None
    assert out["b"]["neg_mask"] is not None

# --------------------------------------------------------------------------
# Denoise dispatch


def test_two_stage_is_the_default_and_dispatches_to_the_two_stage_runner(monkeypatch):
    import ltx_video_worker.ltx2_conditioning as cond
    import ltx_video_worker.ltx2_upsampler as ups
    import ltx_video_worker.pipeline_ltx2 as p2

    calls = {}

    class Paths:
        spatial_upsampler = Path("u")
        video_vae = Path("v")

    monkeypatch.setattr(ups, "load_latent_upsampler", lambda *a, **k: "UP")
    monkeypatch.setattr(cond, "load_video_encoder", lambda *a, **k: "VE")

    def fake_two(stack, embeds, geometry, samp, seed, hb, logger, up, ve, **kw):
        calls["up"] = (up, ve)
        calls["kw"] = kw
        return ("REFINED", "HALF")

    monkeypatch.setattr(p2, "run_two_stage_denoise", fake_two)

    out = R._denoise(
        stack=object(),
        embeds={},
        geometry={"width": 1536, "height": 896, "num_frames": 121, "frame_rate": 24},
        samp={},
        seed=1,
        step_cb=None,
        conditioning_stage1=["kf1"],
        conditioning_stage2=["kf2"],
        paths=Paths(),
        logger=_Log(),
    )
    assert out == "REFINED"
    assert calls["up"] == ("UP", "VE")
    assert calls["kw"]["conditioning_stage1"] == ["kf1"]
    assert calls["kw"]["conditioning_stage2"] == ["kf2"]


def test_single_stage_fallback_uses_the_full_res_geometry(monkeypatch):
    """`two_stage=False` must not go through the upsampler at all."""
    import ltx_video_worker.pipeline_ltx2 as p2

    seen = {}

    def fake_denoise(stack, embeds, geometry, samp, seed, hb, logger, items=None, **kw):
        seen["geo"] = geometry
        seen["items"] = items
        return "GRID"

    monkeypatch.setattr(p2, "run_native_denoise", fake_denoise)

    out = R._denoise(
        stack=object(),
        embeds={},
        geometry={"width": 1536, "height": 896, "num_frames": 121, "frame_rate": 24},
        samp={"two_stage": False},
        seed=1,
        step_cb=None,
        conditioning_stage1=["kf1"],
        conditioning_stage2=["kf2"],
        paths=object(),
        logger=_Log(),
    )
    assert out == "GRID"
    assert seen["geo"]["width"] == 1536
    # the FULL-res keyframe conditions the single-stage pass
    assert seen["items"] == ["kf2"]


# --------------------------------------------------------------------------
# Host notification contract


def test_error_and_progress_notifications_use_the_shared_enums():
    """Guards against a typo'd string silently producing an unknown method."""
    from ltx_video_worker.rpc import Notifications

    assert Notifications.DONE == "ltx.video.done"
    assert Notifications.MEMORY_STATS == "runtime.memory_stats"
    assert Notifications.ARTIFACT_CREATED == "ltx.video.artifact.created"
    assert Notifications.SEGMENT_STARTED == "ltx.video.segment.started"
    assert Notifications.SEGMENT_COMPLETED == "ltx.video.segment.completed"


def test_step_heartbeat_reaches_the_denoise_runner():
    """`_denoise` must forward the step callback into both denoise paths, or the
    host's per-step progress display stays empty."""
    import inspect

    stage = inspect.getsource(R._denoise)
    assert "step_cb" in stage
    # both the single-stage and two-stage calls forward it
    assert stage.count("step_cb,") >= 2


# --------------------------------------------------------------------------
# Profile D recipe


def test_empty_advanced_resolves_to_profile_d():
    recipe = R.resolve_recipe({}, {})
    assert recipe.keyframe_strength == 1.0
    assert recipe.reference_strength == 0.0
    assert recipe.span_frames == 0
    assert recipe.stage1_samp["sampler"] == "euler_ancestral"
    assert recipe.stage2_samp["sampler"] == "euler"
    assert recipe.stage1_samp["eta"] == 1.0
    assert recipe.stage1_samp["s_noise"] == 1.0
    assert recipe.ref_on_stage1 is False and recipe.ref_on_stage2 is False
    assert recipe.seed == 42


def test_explicit_advanced_values_beat_profile_d_including_zeroes():
    recipe = R.resolve_recipe(
        {"seed": 7},
        {
            "keyframe_strength": 0.0,
            "reference_strength": 0.5,
            "still_span_frames": 6,
            "still_span_strength": 0.0,
            "sampler": "euler",
            "stage2_sampler": "euler_ancestral",
            "eta": 0.0,
            "s_noise": 0.5,
        },
    )
    assert recipe.keyframe_strength == 0.0
    assert recipe.reference_strength == 0.5
    assert recipe.ref_on_stage1 and recipe.ref_on_stage2
    assert recipe.span_frames == 6
    assert recipe.span_strength == 0.0
    assert recipe.stage1_samp["sampler"] == "euler"
    assert recipe.stage2_samp["sampler"] == "euler_ancestral"
    assert recipe.stage1_samp["eta"] == 0.0
    assert recipe.stage1_samp["s_noise"] == 0.5
    assert recipe.seed == 7


def test_stage2_start_sigma_keeps_the_shipped_rungs_below_it():
    recipe = R.resolve_recipe({}, {"stage2_start_sigma": 0.8})
    assert recipe.stage2_sigmas == (0.8, 0.725, 0.421875, 0.0)
    assert R.resolve_recipe({}, {}).stage2_sigmas is None


def test_negative_is_read_from_the_c1_prompt_block():
    recipe = R.resolve_recipe(
        {"prompt": {"action": "a", "negative": "blur"}}, {"guidance_scale": 3.0}
    )
    assert recipe.negative == "blur"
    assert recipe.guided is True
    assert R.resolve_recipe({"prompt": {"negative": "blur"}}, {}).guided is False


def test_profile_d_defaults_are_defined_once_and_rife_is_gone():
    import inspect

    src = inspect.getsource(R)
    assert src.count("_DEFAULT_SPAN_FRAMES =") == 1
    assert "try_interpolate" not in src
    assert not hasattr(R, "run_render")


# --------------------------------------------------------------------------
# D2 geometry from the host's `video` block


def test_geometry_is_read_from_the_video_block():
    geo = R.resolve_render_geometry(
        {"video": {"width": 1024, "height": 576, "base_fps": 30, "frames_per_segment": 97}},
        {},
    )
    assert geo == {"width": 1024, "height": 576, "num_frames": 97, "frame_rate": 30}


def test_video_geometry_is_snapped():
    geo = R.resolve_render_geometry(
        {"video": {"width": 1500, "height": 900, "frames_per_segment": 120}}, {}
    )
    assert geo["width"] % 64 == 0 and geo["height"] % 64 == 0
    assert geo["num_frames"] % 8 == 1


def test_geometry_precedence_advanced_then_video_then_top_level():
    params = {"width": 512, "num_frames": 49, "video": {"width": 1024, "height": 576}}
    geo = R.resolve_render_geometry(params, {"width": 1536})
    assert geo["width"] == 1536
    assert geo["height"] == 576
    assert geo["num_frames"] == 49
    assert R.resolve_render_geometry(params, {})["width"] == 1024
    assert R.resolve_render_geometry({"plan": {"width": 768}}, {})["width"] == 768


def test_geometry_defaults_to_the_native_bucket():
    assert R.resolve_render_geometry({}, {}) == {
        "width": 1536, "height": 896, "num_frames": 121, "frame_rate": 24,
    }


def test_per_segment_frame_count_overrides_frames_per_segment():
    geo = R.resolve_render_geometry(
        {"video": {"frames_per_segment": 121}}, {}, num_frames=73
    )
    assert geo["num_frames"] == 73


# --------------------------------------------------------------------------
# render_segment


class _SegWorker:
    def __init__(self):
        self.notes: list = []

    async def emit_notification(self, name, payload):
        self.notes.append((name, payload))


class _SegRun:
    def __init__(self):
        import asyncio

        self.cancel = asyncio.Event()


class _SegPaths:
    video_vae = Path("vae")


class _Latent(str):
    """Weakref-able stand-in for a latent tensor; equals its plain string."""


class _Obj:
    pass


def _settle(is_dead, timeout=2.0):
    """gc + poll: the executor thread drops its work-item args just after the future resolves."""
    deadline = time.monotonic() + timeout
    gc.collect()
    while not is_dead() and time.monotonic() < deadline:
        time.sleep(0.005)
        gc.collect()


def _patch_render_stack(monkeypatch, order, fail_load=False, refs=None, decode_raises=False):
    import torch

    import ltx_video_worker.pipeline_ltx2 as p2

    refs = {} if refs is None else refs

    def fake_kf(vae, image, geo, logger, strength):
        order.append(("kf", geo["width"], strength))
        return _Latent(f"KF{geo['width']}")

    def fake_ref(*a, **k):
        order.append(("ref",))
        return "REF"

    class _Stack:
        quantised_layers = 1
        transformer = None

    def fake_load(paths, logger, *, device=None, keep_resident=None, **_):
        order.append(("load", keep_resident))
        if "processor" in refs:
            refs["processor_alive_at_load"] = refs["processor"]() is not None
        if fail_load:
            raise RuntimeError("no weights")
        stack = _Stack()
        stack.transformer = _Obj()
        refs["stack"] = weakref.ref(stack)
        refs["transformer"] = weakref.ref(stack.transformer)
        return stack

    def fake_denoise(**kw):
        cond = list(kw["conditioning_stage1"]) + list(kw["conditioning_stage2"])
        order.append((
            "denoise", kw["seed"],
            [str(x) for x in kw["conditioning_stage1"]],
            [str(x) for x in kw["conditioning_stage2"]],
        ))
        refs["cond"] = [weakref.ref(x) for x in cond]
        refs["denoise_has_context"] = kw["embeds"].get("video_context") is not None
        kw["step_cb"](0)
        grid = _Latent("GRID")
        refs["grid"] = weakref.ref(grid)
        return grid

    def fake_evict(stack):
        order.append(("evict",))
        stack.transformer = None

    def fake_decode(grid, paths, device, logger, n, tiling):
        order.append(("decode", n))
        _settle(lambda: refs["stack"]() is None and not any(r() for r in refs["cond"]))
        refs["alive_at_decode"] = {
            "stack": refs["stack"]() is not None,
            "transformer": refs["transformer"]() is not None,
            "cond": any(r() is not None for r in refs["cond"]),
        }
        if decode_raises:
            raise RuntimeError("decode boom")
        return "FRAMES"

    def fake_write(frames, path, fps):
        order.append(("write", fps))
        _settle(lambda: refs["grid"]() is None)
        refs["grid_alive_at_write"] = refs["grid"]() is not None
        Path(path).write_bytes(b"mp4")

    monkeypatch.setattr(N, "encode_keyframe", fake_kf)
    monkeypatch.setattr(N, "encode_reference_video", fake_ref)
    monkeypatch.setattr(N, "load_bundle", fake_load)
    monkeypatch.setattr(R, "_denoise", fake_denoise)
    monkeypatch.setattr(R, "_driver_vram_gb", lambda t: 0.0)
    monkeypatch.setattr(R, "memory_stats", lambda g: {})
    monkeypatch.setattr(p2, "evict_transformer", fake_evict)
    monkeypatch.setattr(p2, "decode_grid_to_frames", fake_decode)
    monkeypatch.setattr(R.ltx25_media, "write_segment", fake_write)
    monkeypatch.setattr(torch.cuda, "is_available", lambda: True)
    monkeypatch.setattr(torch.cuda, "synchronize", lambda *a: order.append(("sync",)))
    monkeypatch.setattr(torch.cuda, "empty_cache", lambda: order.append(("empty_cache",)))
    monkeypatch.setattr(
        torch._C, "_cuda_clearCublasWorkspaces",
        lambda: order.append(("clearCublas",)), raising=False,
    )
    return refs


def _render(worker, rs, tmp_path, recipe, image="in.png", embeds=None):
    import asyncio

    phases: list = []

    async def on_progress(phase, frac):
        phases.append((phase, frac))

    out = asyncio.run(
        R.render_segment(
            worker,
            rs,
            run_id="r1",
            paths=_SegPaths(),
            recipe=recipe,
            geometry={"width": 1536, "height": 896, "num_frames": 121, "frame_rate": 24},
            advanced={},
            image_path=image,
            embeds={"pos_hidden": "E"} if embeds is None else embeds,
            seed=99,
            out_mp4=tmp_path / "segments" / "001" / "raw.mp4",
            segment_index=1,
            segment_count=3,
            logger=_Log(),
            on_progress=on_progress,
        )
    )
    return out, phases


def test_render_segment_stages_vram_and_writes_the_mp4(monkeypatch, tmp_path):
    from ltx_video_worker.rpc import Notifications

    order: list = []
    _patch_render_stack(monkeypatch, order)
    w = _SegWorker()

    out, phases = _render(w, _SegRun(), tmp_path, R.resolve_recipe({}, {}))

    assert out == tmp_path / "segments" / "001" / "raw.mp4" and out.is_file()
    kinds = [o[0] for o in order]
    assert kinds == [
        "kf", "kf", "load", "denoise", "evict", "decode", "write",
        "sync", "empty_cache", "clearCublas", "empty_cache",
    ]
    assert order[0] == ("kf", 768, 1.0)
    assert order[2] == ("load", 32)
    assert order[3] == ("denoise", 99, ["KF768"], ["KF1536"])
    names = [n for n, _ in w.notes]
    assert Notifications.MEMORY_STATS in names
    assert Notifications.WEIGHTS_RESIDENT in names
    step = next(p for n, p in w.notes if n == Notifications.SEGMENT_STEP)
    assert (step["segment_index"], step["segment_count"], step["step"]) == (1, 3, 1)
    fracs = [f for _, f in phases]
    assert fracs == sorted(fracs) and fracs[-1] == 1.0


def test_render_segment_encodes_the_reference_only_when_asked(monkeypatch, tmp_path):
    order: list = []
    _patch_render_stack(monkeypatch, order)

    _render(_SegWorker(), _SegRun(), tmp_path, R.resolve_recipe({}, {"reference_strength": 1.0}))

    assert ("ref",) in order


def test_render_segment_raises_a_stage_error_instead_of_emitting(monkeypatch, tmp_path):
    order: list = []
    _patch_render_stack(monkeypatch, order, fail_load=True)
    w = _SegWorker()

    with pytest.raises(R.RenderStageError) as info:
        _render(w, _SegRun(), tmp_path, R.resolve_recipe({}, {}))
    assert info.value.code == "nvfp4_load_failed"
    assert all("error" not in n for n, _ in w.notes)


def test_render_segment_stops_between_stages_when_cancelled(monkeypatch, tmp_path):
    order: list = []
    _patch_render_stack(monkeypatch, order)
    rs = _SegRun()
    rs.cancel.set()

    with pytest.raises(R.SegmentCancelled):
        _render(_SegWorker(), rs, tmp_path, R.resolve_recipe({}, {}))
    assert ("load", 32) not in order


def test_render_segment_evicts_the_transformer_when_the_denoise_raises(monkeypatch, tmp_path):
    order: list = []
    _patch_render_stack(monkeypatch, order)

    def exploding_denoise(**kw):
        raise RuntimeError("cuda oom")

    monkeypatch.setattr(R, "_denoise", exploding_denoise)

    with pytest.raises(R.RenderStageError) as info:
        _render(_SegWorker(), _SegRun(), tmp_path, R.resolve_recipe({}, {}))
    assert info.value.code == "denoise_failed"
    assert ("evict",) in order
    assert ("decode", 121) not in order


def test_advanced_seed_is_honoured_and_beats_the_payload_seed():
    assert R.resolve_recipe({"seed": 7}, {"seed": 11}).seed == 11
    assert R.resolve_recipe({"seed": 7}, {}).seed == 7
    assert R.resolve_recipe({}, {"seed": 0}).seed == 0


def test_wire_error_maps_stage_reasons_to_distinct_numeric_codes():
    from ltx_video_worker.rpc import ErrorCodes

    reasons = [
        "segment_missing", "denoise_failed", "text_encode_failed", "keyframe_encode_failed",
        "nvfp4_load_failed", "decode_failed", "encode_failed", "tail_extract_failed",
        "stitch_failed", "post_failed",
    ]
    codes = [R.wire_error(r)[0] for r in reasons]
    assert all(isinstance(c, int) and -32139 <= c <= -32130 for c in codes)
    assert len(set(codes)) == len(codes)
    assert not set(codes) & set(range(-32109, -32099))
    assert R.wire_error("denoise_failed") == (codes[1], "denoise_failed")
    assert R.wire_error(ErrorCodes.INVALID_PARAMS) == (ErrorCodes.INVALID_PARAMS, None)
    assert R.wire_error("brand_new") == (ErrorCodes.INTERNAL_ERROR, "brand_new")


# --------------------------------------------------------------------------


class _Log:
    def info(self, *a, **k):
        pass

    def warning(self, *a, **k):
        pass

    def error(self, *a, **k):
        pass


def _render_extend(monkeypatch, tmp_path, *, decoded=193, context_frames=73, advanced=None):
    import asyncio

    import ltx_video_worker.pipeline_ltx2 as p2

    order: list = []
    _patch_render_stack(monkeypatch, order)
    written: dict = {}
    monkeypatch.setattr(
        p2, "decode_grid_to_frames",
        lambda grid, paths, device, logger, n, tiling: list(range(decoded)),
    )
    monkeypatch.setattr(
        R.ltx25_media, "write_segment", lambda frames, path, fps: written.update(frames=list(frames))
    )
    monkeypatch.setattr(N, "encode_context_clip", lambda *a, **k: _Latent("CTX"), raising=False)

    async def on_progress(phase, frac):
        return None

    worker = _SegWorker()
    asyncio.run(
        R.render_segment(
            worker, _SegRun(), run_id="r1", paths=_SegPaths(),
            recipe=R.resolve_recipe({}, advanced or {}),
            geometry={"width": 1536, "height": 896, "num_frames": 193, "frame_rate": 24},
            advanced=advanced or {}, image_path="in.png", embeds={"pos_hidden": "E"}, seed=99,
            out_mp4=tmp_path / "segments" / "001" / "raw.mp4", segment_index=1,
            segment_count=3, logger=_Log(), on_progress=on_progress,
            context_video=tmp_path / "prev.mp4", context_frames=context_frames,
        )
    )
    return written, worker.notes


def test_extend_render_keeps_121_of_193_frames_starting_at_index_72(monkeypatch, tmp_path):
    written, _ = _render_extend(monkeypatch, tmp_path)

    assert len(written["frames"]) == 121
    assert written["frames"][0] == 72 and written["frames"][-1] == 192


def test_extend_render_rejects_a_wrong_decoded_frame_count(monkeypatch, tmp_path):
    with pytest.raises(R.RenderStageError) as exc:
        _render_extend(monkeypatch, tmp_path, decoded=190)

    assert exc.value.code == "decode_failed"


def test_extend_render_uses_the_lean_stage2_keep_above_121_frames(monkeypatch, tmp_path):
    _, notes = _render_extend(monkeypatch, tmp_path)

    (resident,) = [p for n, p in notes if n == Notifications.WEIGHTS_RESIDENT]
    assert (resident["keep_resident_blocks"], resident["keep_resident_blocks_stage2"]) == (32, 16)


def test_extend_conditioning_is_a_single_latent_index_zero_pin(monkeypatch):
    import asyncio

    calls: list = []
    monkeypatch.setattr(
        N, "encode_context_clip",
        lambda vae, mp4, geo, c, logger, tiling=None: calls.append((geo["width"], c, tiling))
        or _Latent(f"CTX{geo['width']}"),
        raising=False,
    )
    monkeypatch.setattr(N, "build_context_condition", lambda lat: ("PIN", str(lat)), raising=False)
    for name in ("encode_keyframe", "encode_reference_video"):
        monkeypatch.setattr(N, name, lambda *a, **k: calls.append("forbidden"))

    cond = asyncio.run(
        R._encode_conditioning(
            paths=_SegPaths(), recipe=R.resolve_recipe({}, {}),
            geometry={"width": 1536, "height": 896, "num_frames": 193, "frame_rate": 24},
            image_path="in.png", logger=_Log(), context_video=Path("prev.mp4"), context_frames=73,
        )
    )

    assert cond.stage1 == [("PIN", "CTX768")] and cond.stage2 == [("PIN", "CTX1536")]
    assert calls == [(768, 73, "temporal"), (1536, 73, "temporal")]


def test_extend_conditioning_forwards_width_tiling_to_both_encodes(monkeypatch):
    import asyncio

    seen: list = []
    monkeypatch.setattr(
        N, "encode_context_clip",
        lambda vae, mp4, geo, c, logger, tiling=None: seen.append(tiling) or _Latent("CTX"),
        raising=False,
    )
    monkeypatch.setattr(N, "build_context_condition", lambda lat: "PIN", raising=False)
    monkeypatch.setattr(N, "encode_reference_video", lambda *a, **k: "REF")
    monkeypatch.setattr(N, "build_reference_condition", lambda ref, s: "R")

    asyncio.run(
        R._encode_conditioning(
            paths=_SegPaths(), recipe=R.resolve_recipe({}, {"extend_context_tiling": "width"}),
            geometry={"width": 1536, "height": 896, "num_frames": 193, "frame_rate": 24},
            image_path="in.png", logger=_Log(), context_video=Path("prev.mp4"), context_frames=73,
        )
    )

    assert seen == ["width", "width"]


def test_extend_conditioning_keeps_the_reference_last(monkeypatch):
    import asyncio

    monkeypatch.setattr(N, "encode_context_clip", lambda *a, **k: _Latent("CTX"), raising=False)
    monkeypatch.setattr(N, "build_context_condition", lambda lat: "PIN", raising=False)
    monkeypatch.setattr(N, "encode_reference_video", lambda *a, **k: "REF")
    monkeypatch.setattr(N, "build_reference_condition", lambda ref, s: f"R:{ref}")

    cond = asyncio.run(
        R._encode_conditioning(
            paths=_SegPaths(), recipe=R.resolve_recipe({}, {"reference_strength": 1.0}),
            geometry={"width": 1536, "height": 896, "num_frames": 193, "frame_rate": 24},
            image_path="in.png", logger=_Log(), context_video=Path("prev.mp4"), context_frames=73,
        )
    )

    assert cond.stage1 == ["PIN", "R:REF"] and cond.stage2 == ["PIN", "R:REF"]


def test_context_condition_is_a_full_strength_pin_at_latent_zero():
    import torch

    cond = N.build_context_condition(torch.zeros(1, 128, 10, 2, 2))

    assert (cond.strength, cond.latent_idx) == (1.0, 0)


def test_stage2_keep_defaults_to_16_above_121_frames_and_explicit_wins():
    assert R._resolve_keep_resident_stage2({}, 32, 193) == 16
    assert R._resolve_keep_resident_stage2({}, 8, 193) == 8
    assert R._resolve_keep_resident_stage2({}, 32, 121) == 32
    assert R._resolve_keep_resident_stage2({}, 32) == 32
    assert R._resolve_keep_resident_stage2({"keep_resident_blocks_stage2": 24}, 32, 193) == 24
    assert R._resolve_keep_resident_stage2({"keep_resident_blocks_stage2": -1}, 32, 193) == 32


def test_context_tiling_defaults_temporal_and_parses_overrides():
    assert R.resolve_recipe({}, {}).extend_context_tiling == "temporal"
    assert R.resolve_recipe({}, {"extend_context_tiling": "width"}).extend_context_tiling == "width"
    assert R.resolve_recipe({}, {"extend_context_tiling": "Temporal"}).extend_context_tiling == "temporal"
    assert R.resolve_recipe({}, {"extend_context_tiling": "diagonal"}).extend_context_tiling == "temporal"


def test_join_knobs_default_to_extend_73_and_parse_overrides():
    default = R.resolve_recipe({}, {})
    assert (default.join_mode, default.extend_context_frames) == ("extend", 73)
    custom = R.resolve_recipe({}, {"join_mode": "handoff", "extend_context_frames": 41})
    assert (custom.join_mode, custom.extend_context_frames) == ("handoff", 41)


@pytest.mark.parametrize(
    "mod",
    ["ltx25_native", "ltx25_render", "ltx25_chain", "ltx25_nvfp4_loader", "pipeline_ltx25"],
)
def test_module_imports(mod):
    import importlib

    assert importlib.import_module(f"ltx_video_worker.{mod}") is not None

# --------------------------------------------------------------------------
# Stage-aware block residency


def test_keep_resident_stage2_defaults_and_clamps():
    assert R._resolve_keep_resident_stage2({}, 32) == 32
    assert R._resolve_keep_resident_stage2({}, 8) == 8
    assert R._resolve_keep_resident_stage2({"keep_resident_blocks_stage2": 16}, 32) == 16
    assert R._resolve_keep_resident_stage2({"keep_resident_blocks_stage2": 40}, 24) == 24
    assert R._resolve_keep_resident_stage2({"keep_resident_blocks_stage2": 0}, 24) == 0
    assert R._resolve_keep_resident_stage2({"keep_resident_blocks_stage2": -1}, 24) == 24
    assert R._resolve_keep_resident_stage2({"keep_resident_blocks_stage2": "x"}, 32) == 32


def test_denoise_forwards_between_stages_and_the_stack_device(monkeypatch):
    import ltx_video_worker.ltx2_conditioning as cond
    import ltx_video_worker.ltx2_upsampler as ups
    import ltx_video_worker.pipeline_ltx2 as p2

    seen = {}
    monkeypatch.setattr(ups, "load_latent_upsampler", lambda *a, **k: "UP")
    monkeypatch.setattr(cond, "load_video_encoder", lambda *a, **k: "VE")
    monkeypatch.setattr(
        p2, "run_two_stage_denoise", lambda *a, **kw: seen.update(kw) or ("R", "H")
    )

    class Paths:
        spatial_upsampler = Path("u")
        video_vae = Path("v")

    hook = lambda: None  # noqa: E731
    R._denoise(
        stack=SimpleNamespace(device="cuda"), embeds={},
        geometry={"width": 1536, "height": 896},
        samp={}, seed=1, step_cb=None, conditioning_stage1=[], conditioning_stage2=[],
        paths=Paths(), logger=_Log(), between_stages=hook,
    )
    assert seen["between_stages"] is hook
    assert seen["upsample_device"] == "cuda"


def test_stage2_rebalancer_calls_loader_and_logs(monkeypatch):
    import ltx_video_worker.ltx25_nvfp4_loader as loader

    calls = []
    monkeypatch.setattr(
        loader, "rebalance_block_offload",
        lambda model, device, keep: calls.append((model, device, keep)) or (16, 5_000_000_000),
    )
    logged = []

    class Log:
        def info(self, event, **kw):
            logged.append((event, kw))

    stack = type("S", (), {"transformer": "T"})()
    R._stage2_rebalancer(stack, "dev", Log(), 32, 16)()
    assert calls == [("T", "dev", 16)]
    assert logged == [
        ("ltx25.stage2_rebalance",
         {"keep_stage1": 32, "keep_stage2": 16, "moved": 16, "freed_gb": 5.0})
    ]


def _clear_foreign_frames(exc):
    """Drop frame locals held by a caught traceback, except the render_segment frame."""
    while exc is not None:
        tb = exc.__traceback__
        while tb is not None:
            if tb.tb_frame.f_code.co_name != "render_segment":
                try:
                    tb.tb_frame.clear()
                except RuntimeError:
                    pass
            tb = tb.tb_next
        exc = exc.__cause__ or exc.__context__


def _all_dead(refs):
    gc.collect()
    live = [refs[k] for k in ("stack", "transformer", "grid") if refs[k]() is not None]
    live += [r for r in refs["cond"] if r() is not None]
    return not live


def test_render_segment_frees_state_before_decode_and_ends_with_the_cache_release(
    monkeypatch, tmp_path
):
    order: list = []
    refs = _patch_render_stack(monkeypatch, order)

    _render(_SegWorker(), _SegRun(), tmp_path, R.resolve_recipe({}, {}))

    assert refs["alive_at_decode"] == {"stack": False, "transformer": False, "cond": False}
    assert refs["grid_alive_at_write"] is False
    assert _all_dead(refs)
    assert order[-5:] == [
        ("write", 24), ("sync",), ("empty_cache",), ("clearCublas",), ("empty_cache",)
    ]


def test_render_segment_releases_state_and_cache_when_decode_raises(monkeypatch, tmp_path):
    order: list = []
    refs = _patch_render_stack(monkeypatch, order, decode_raises=True)

    with pytest.raises(R.RenderStageError) as info:
        _render(_SegWorker(), _SegRun(), tmp_path, R.resolve_recipe({}, {}))
    _clear_foreign_frames(info.value)

    assert info.value.code == "decode_failed"
    assert _all_dead(refs)
    assert order[-4:] == [("sync",), ("empty_cache",), ("clearCublas",), ("empty_cache",)]


def test_cache_release_failure_does_not_mask_the_stage_error(monkeypatch, tmp_path):
    order: list = []
    _patch_render_stack(monkeypatch, order, decode_raises=True)

    def sticky_fault():
        raise RuntimeError("CUDA error: unspecified launch failure")

    monkeypatch.setattr(R, "release_cuda_cache", sticky_fault)

    with pytest.raises(R.RenderStageError) as info:
        _render(_SegWorker(), _SegRun(), tmp_path, R.resolve_recipe({}, {}))
    _clear_foreign_frames(info.value)

    assert info.value.code == "decode_failed"


def test_connectors_are_freed_before_the_transformer_loads(monkeypatch, tmp_path):
    order: list = []
    refs = _patch_render_stack(monkeypatch, order)

    class Proc:
        def process_hidden_states(self, *, hidden_states, attention_mask, padding_side):
            return SimpleNamespace(
                video_encoding=hidden_states[..., 0].clone(), attention_mask=attention_mask
            )

    def fake_connectors(*a, **k):
        proc = Proc()
        refs["processor"] = weakref.ref(proc)
        return proc, None

    monkeypatch.setattr(N.nvfp4, "load_embedding_connectors", fake_connectors)
    monkeypatch.setattr(N, "encode_prompts_with_gemma", _fake_gemma([]))

    class Paths(_TePaths):
        video_vae = Path("vae")

    embeds = R.encode_prompts(
        paths=Paths(), prompts=["p"], negative="n", device="cpu", logger=_Log()
    )
    entry = embeds["p"]
    assert entry["video_context"][0].shape == (1, 4, 3840)
    assert entry["neg_video_context"] is not None

    _render(_SegWorker(), _SegRun(), tmp_path, R.resolve_recipe({}, {}), embeds=entry)

    assert refs["processor_alive_at_load"] is False
    assert refs["denoise_has_context"] is True


def test_video_context_prefers_the_precomputed_pair_and_falls_back_otherwise(monkeypatch):
    import torch

    import ltx_video_worker.pipeline_ltx2 as p2

    stack = SimpleNamespace(device="cpu", embeddings_processor=None)
    ready = (torch.ones(1, 2), torch.zeros(1, 2))
    keys = ("video_context", "pos_hidden", "pos_mask")
    got = p2._video_context(stack, {"video_context": ready}, keys, torch)
    assert got[0] is ready[0] and got[1] is ready[1]

    with pytest.raises(RuntimeError, match="no video_context"):
        p2._video_context(stack, {"pos_hidden": 1, "pos_mask": 2}, keys, torch)

    stack.embeddings_processor = object()
    monkeypatch.setattr(p2, "_build_video_context", lambda st, h, m, t: (h, m))
    assert p2._video_context(stack, {"pos_hidden": 1, "pos_mask": 2}, keys, torch) == (1, 2)


def test_load_bundle_leaves_the_connectors_to_build_video_contexts(monkeypatch):
    class _LoadResult:
        transformer = "M"
        quantised_layers = 1
        tensors_loaded = 1

    def boom(*a, **k):
        raise AssertionError("load_bundle must not load the connectors")

    monkeypatch.setattr(N.nvfp4, "load_transformer", lambda path, **kw: _LoadResult())
    monkeypatch.setattr(N.nvfp4, "load_embedding_connectors", boom)
    monkeypatch.setattr(N, "_resolve_device", lambda: "cpu")

    class P:
        transformer = Path("t.safetensors")
        text_encoder = Path("te.safetensors")
        lora = None

    assert N.load_bundle(P(), _Log()).embeddings_processor is None


def test_render_segment_threads_backend_and_fallbacks_into_load_bundle(monkeypatch, tmp_path):
    import asyncio
    import dataclasses

    order: list = []
    _patch_render_stack(monkeypatch, order)
    inner = N.load_bundle
    seen: dict = {}

    def capturing(paths, logger, **kw):
        seen.update(kw)
        kw["fallbacks"].append("attention:native")
        return inner(paths, logger, **kw)

    monkeypatch.setattr(N, "load_bundle", capturing)
    fallbacks: list[str] = []
    recipe = dataclasses.replace(R.resolve_recipe({}, {}), attention_backend="sage")

    async def on_progress(phase, frac):
        return None

    asyncio.run(
        R.render_segment(
            _SegWorker(), _SegRun(), run_id="r1", paths=_SegPaths(), recipe=recipe,
            geometry={"width": 1536, "height": 896, "num_frames": 121, "frame_rate": 24},
            advanced={}, image_path="in.png", embeds={"pos_hidden": "E"}, seed=99,
            out_mp4=tmp_path / "segments" / "001" / "raw.mp4", segment_index=1,
            segment_count=3, logger=_Log(), on_progress=on_progress, fallbacks=fallbacks,
        )
    )
    assert seen["attention_backend"] == "sage"
    assert fallbacks == ["attention:native"]


def test_dfr_clip_is_trimmed_and_its_second_stage_gets_no_reference(monkeypatch, tmp_path):
    import asyncio

    import ltx_video_worker.pipeline_ltx2 as p2

    order: list = []
    _patch_render_stack(monkeypatch, order)
    monkeypatch.setattr(N, "build_reference_condition", lambda latent, strength: _Latent("REFERENCE"))
    decoded: list = []

    def fake_decode(grid, paths, device, logger, count, tiling):
        decoded.append(count)
        return list(range(count))

    written: list = []
    monkeypatch.setattr(p2, "decode_grid_to_frames", fake_decode)
    monkeypatch.setattr(R.ltx25_media, "write_segment", lambda frames, *a: written.extend(frames))
    paths = _SegPaths()
    paths.detail_lora = tmp_path / "detail.safetensors"
    paths.detail_lora.write_bytes(b"x")

    async def on_progress(phase, frac):
        return None

    asyncio.run(
        R.render_segment(
            _SegWorker(), _SegRun(), run_id="r1", paths=paths,
            recipe=R.resolve_recipe({}, {"refine_mode": "dfr", "reference_strength": 0.8}),
            geometry={"width": 1536, "height": 896, "num_frames": 113, "frame_rate": 24},
            advanced={}, image_path="in.png", embeds={"pos_hidden": "E"}, seed=1,
            out_mp4=tmp_path / "raw.mp4", segment_index=0, segment_count=1,
            logger=_Log(), on_progress=on_progress,
        )
    )
    ((_, _seed, stage1, stage2),) = [entry for entry in order if entry[0] == "denoise"]
    assert "REFERENCE" in stage1 and "REFERENCE" not in stage2
    assert decoded == [121]
    assert written == list(range(113))


@pytest.mark.parametrize(
    ("advanced", "fused"),
    [({}, False), ({"classic_look": True}, True), ({"reference_strength": 0.5}, True)],
)
def test_reference_lora_is_requested_only_for_classic_look_or_a_reference(
    monkeypatch, tmp_path, advanced, fused
):
    _patch_render_stack(monkeypatch, [])
    inner = N.load_bundle
    seen: list = []

    def capturing(paths, logger, **kw):
        seen.append(kw["use_reference"])
        return inner(paths, logger, **kw)

    monkeypatch.setattr(N, "load_bundle", capturing)
    monkeypatch.setattr(N, "build_reference_condition", lambda latent, strength: _Latent("REF"))
    _render(_SegWorker(), _SegRun(), tmp_path, R.resolve_recipe({}, advanced))
    assert seen == [fused]
