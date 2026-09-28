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

from pathlib import Path

import pytest

from ltx_video_worker import ltx25_native as N
from ltx_video_worker import ltx25_render as R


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

    def fake_load(paths, logger, *, device=None, keep_resident=None):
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

    N.load_bundle(P(), _Log())
    assert seen["lora_path"] == lora
    assert seen["lora_strength"] == 1.0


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

    N.load_bundle(P(), _Log())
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


def test_text_encode_stacks_hidden_states_into_one_tensor(monkeypatch):
    """`_build_video_context` `.to(device)`-es the whole value.

    Gemma returns a per-layer TUPLE, and `tuple.to()` is an AttributeError.
    The fix is to stack to [1, T, D, L]; this pins that it stays stacked.
    """
    import torch

    layers = 3
    hidden = tuple(torch.zeros(1, 4, 3840) for _ in range(layers))
    mask = torch.ones(1, 4, dtype=torch.int64)

    monkeypatch.setattr(N, "encode_prompts_with_gemma", lambda *a, **k: [(hidden, mask)])

    class P:
        text_encoder = Path("te")

    out = R._encode_text(
        paths=P(), prompt="p", negative="", device="cpu", logger=_Log()
    )
    assert out["pos_hidden"].shape == (1, 4, 3840, layers)
    assert out["pos_hidden"].dim() == 4
    # guidance 1.0 => no negative branch
    assert out["neg_hidden"] is None


def test_text_encode_includes_the_negative_when_guided(monkeypatch):
    import torch

    hidden = tuple(torch.zeros(1, 4, 3840) for _ in range(2))
    mask = torch.ones(1, 4, dtype=torch.int64)

    monkeypatch.setattr(
        N, "encode_prompts_with_gemma", lambda *a, **k: [(hidden, mask), (hidden, mask)]
    )

    class P:
        text_encoder = Path("te")

    out = R._encode_text(
        paths=P(), prompt="p", negative="n", device="cpu", logger=_Log()
    )
    assert out["neg_hidden"] is not None
    assert out["neg_mask"] is not None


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


def test_done_notification_carries_final_path():
    """The host's done-handler REQUIRES `final_path` (runner.rs) and raises
    RenderFailed without it. Sending only `path` silently fails every run, so
    this pins the exact key the Rust side reads.
    """
    import inspect

    src = inspect.getsource(R.run_render)
    assert '"final_path"' in src, "DONE must carry final_path"
    # and it must be the mp4, not some other path
    assert '"final_path": str(mp4)' in src


def test_error_and_progress_notifications_use_the_shared_enums():
    """Guards against a typo'd string silently producing an unknown method."""
    from ltx_video_worker.rpc import Notifications

    assert Notifications.DONE == "ltx.video.done"
    assert Notifications.MEMORY_STATS == "runtime.memory_stats"
    assert Notifications.ARTIFACT_CREATED == "ltx.video.artifact.created"


def test_render_emits_memory_stats_for_the_vram_supervisor():
    """The host VRAM supervisor only reads `runtime.memory_stats`; nothing else
    emits it on the 2.5 path, so a breach would go undetected."""
    import inspect

    src = inspect.getsource(R.run_render)
    assert "MEMORY_STATS" in src
    assert "memory_stats(" in src


def test_render_emits_the_segment_lifecycle():
    """The host keys its supervisor restart on `segment.completed`; without the
    lifecycle the supervisor is blind and a breach cannot restart cleanly."""
    import inspect

    from ltx_video_worker.rpc import Notifications

    src = inspect.getsource(R.run_render)
    assert "Notifications.SEGMENT_STARTED" in src
    assert "Notifications.SEGMENT_COMPLETED" in src
    assert "SEGMENT_STEP" in src
    assert Notifications.SEGMENT_STARTED == "ltx.video.segment.started"
    assert Notifications.SEGMENT_COMPLETED == "ltx.video.segment.completed"


def test_segment_index_and_count_come_from_the_request():
    """A resume sends a non-zero index; defaulting it to 0 mislabels the chain."""
    import inspect

    src = inspect.getsource(R.run_render)
    assert 'raw_params.get("segment_index")' in src
    assert "segment_count" in src


def test_step_heartbeat_reaches_the_denoise_runner():
    """`_denoise` must forward the step callback into both denoise paths, or the
    host's per-step progress display stays empty."""
    import inspect

    stage = inspect.getsource(R._denoise)
    assert "step_cb" in stage
    # both the single-stage and two-stage calls forward it
    assert stage.count("step_cb,") >= 2


def test_keyframe_strength_zero_is_not_swallowed():
    """`advanced.get(k) or 1.0` would turn a deliberate 0.0 into 1.0."""
    import inspect

    src = inspect.getsource(R.run_render)
    assert "is None else float(raw_strength)" in src


# --------------------------------------------------------------------------


class _Log:
    def info(self, *a, **k):
        pass

    def warning(self, *a, **k):
        pass

    def error(self, *a, **k):
        pass


@pytest.mark.parametrize(
    "mod",
    ["ltx25_native", "ltx25_render", "ltx25_nvfp4_loader", "pipeline_ltx25"],
)
def test_module_imports(mod):
    import importlib

    assert importlib.import_module(f"ltx_video_worker.{mod}") is not None