"""Unit tests for the spec-048 two-stage distilled pipeline config surface.

The GPU render path (``run_two_stage_denoise``, the LatentUpsampler load)
is exercised by the ``smoke-ltxv2-*`` scripts; these cover the pure
CPU-only config resolution.
"""

from __future__ import annotations

import pytest

torch = pytest.importorskip("torch")

from ltx_video_worker import pipeline_ltx2 as pl


def test_resolve_sampling_two_stage_default_on() -> None:
    samp = pl._resolve_sampling({})
    assert samp["two_stage"] is True
    assert samp["motion_intensity"] == "dynamic"


def test_resolve_sampling_two_stage_is_configurable() -> None:
    assert pl._resolve_sampling({"two_stage": False})["two_stage"] is False
    assert pl._resolve_sampling({"two_stage": True})["two_stage"] is True


def test_resolve_sampling_motion_intensity_is_configurable() -> None:
    for level in ("dynamic", "intense"):
        samp = pl._resolve_sampling({"motion_intensity": level})
        assert samp["motion_intensity"] == level


def test_resolve_sampling_motion_intensity_invalid_falls_back() -> None:
    # Dropped levels (calm/moderate) and unknowns fall back to the default.
    for level in ("bogus", "calm", "moderate"):
        samp = pl._resolve_sampling({"motion_intensity": level})
        assert samp["motion_intensity"] == pl._DEF_MOTION_INTENSITY


def test_motion_intensity_levels_all_have_a_suffix() -> None:
    assert set(pl._MOTION_INTENSITY_SUFFIX) == {"dynamic", "intense"}
    assert pl._DEF_MOTION_INTENSITY in pl._MOTION_INTENSITY_SUFFIX


def test_resolve_geometry_snaps_to_64_for_clean_half_res() -> None:
    geo = pl._resolve_geometry({"width": 700, "height": 500})
    assert geo["width"] % 64 == 0
    assert geo["height"] % 64 == 0
    # The two-stage half-res geometry must be a clean VAE-scale multiple.
    assert (geo["width"] // 2) % pl._VAE_SPATIAL_SCALE == 0
    assert (geo["height"] // 2) % pl._VAE_SPATIAL_SCALE == 0


def test_stage2_distilled_sigmas_are_a_descending_3_step_schedule() -> None:
    sigmas = pl._STAGE2_DISTILLED_SIGMAS
    assert len(sigmas) == 4  # 3 Euler steps
    assert sigmas[0] == pytest.approx(0.909375)
    assert sigmas[-1] == 0.0
    assert list(sigmas) == sorted(sigmas, reverse=True)


def test_renoise_leaves_hard_and_noise_tokens_untouched() -> None:
    latent = torch.randn(1, 4, 8)
    clean = torch.randn(1, 4, 8)
    noise = torch.randn(1, 4, 8)
    # All tokens are either hard pins (mask 0) or pure noise (mask 1).
    denoise_mask = torch.tensor([[[0.0], [1.0], [0.0], [1.0]]])
    out = pl._renoise_soft_conditioned_tokens(
        latent, clean, denoise_mask, noise, sigma0=1.0
    )
    assert torch.equal(out, latent)


def test_renoise_reseeds_soft_tokens_to_declared_sigma() -> None:
    latent = torch.randn(1, 3, 8)
    clean = torch.randn(1, 3, 8)
    noise = torch.randn(1, 3, 8)
    # Token 1 is soft (mask 0.5); tokens 0 and 2 are hard pin / pure noise.
    denoise_mask = torch.tensor([[[0.0], [0.5], [1.0]]])
    out = pl._renoise_soft_conditioned_tokens(
        latent, clean, denoise_mask, noise, sigma0=1.0
    )
    # Soft token 1: (1 - 1.0*0.5)*clean + 1.0*0.5*noise.
    expected_soft = 0.5 * clean[:, 1] + 0.5 * noise[:, 1]
    assert torch.allclose(out[:, 1], expected_soft, atol=1e-5)
    # Untouched.
    assert torch.equal(out[:, 0], latent[:, 0])
    assert torch.equal(out[:, 2], latent[:, 2])


def test_soft_pin_mask_hard_and_noise_tokens_ignore_scale() -> None:
    # denoise_mask 0 = hard pin -> pin fraction 1.0 (fully pinned);
    # denoise_mask 1 = pure noise -> pin fraction 0.0 (not pinned).
    dm = torch.tensor([[[0.0], [1.0]]])
    for scale in (0.0, 0.5, 1.0):
        pin = pl._soft_pin_mask(dm, scale)
        assert pin[0, 0, 0] == pytest.approx(1.0)
        assert pin[0, 1, 0] == pytest.approx(0.0)


def test_soft_pin_mask_scales_only_soft_tokens() -> None:
    dm = torch.tensor([[[0.5]]])  # soft token, denoise_mask 0.5
    # scale 1.0 == welded behaviour: pin fraction == 1 - denoise_mask.
    assert pl._soft_pin_mask(dm, 1.0)[0, 0, 0] == pytest.approx(0.5)
    # scale 0.5 decouples: pin fraction halved, sigma mask untouched.
    assert pl._soft_pin_mask(dm, 0.5)[0, 0, 0] == pytest.approx(0.25)
    # scale 0.0: soft token noised but not pinned to old content at all.
    assert pl._soft_pin_mask(dm, 0.0)[0, 0, 0] == pytest.approx(0.0)


def test_resolve_sampling_soft_pin_scale_default_and_clamp() -> None:
    assert pl._resolve_sampling({})["soft_pin_scale"] == pl._DEF_SOFT_PIN_SCALE
    assert pl._resolve_sampling({"soft_pin_scale": 0.3})["soft_pin_scale"] == 0.3
    assert pl._resolve_sampling({"soft_pin_scale": 5.0})["soft_pin_scale"] == 1.0
    assert pl._resolve_sampling({"soft_pin_scale": -1.0})["soft_pin_scale"] == 0.0


def _two_stage_run(monkeypatch, with_hook: bool, upsample_device=None):
    from types import SimpleNamespace

    from ltx_video_worker import ltx2_upsampler as ups

    events: list[str] = []

    class Grid:
        shape = (1, 1)

        def to(self, *a, **k):
            return self

    def fake_native(*a, **k):
        events.append("stage2" if k.get("initial_latent") is not None else "stage1")
        return Grid()

    def fake_upsample(*a, **k):
        events.append("upsample")
        return Grid()

    class Log:
        def info(self, *a, **k):
            pass

    monkeypatch.setattr(pl, "run_native_denoise", fake_native)
    def fake_device_upsample(grid, encoder, upsampler, device, logger):
        events.append(f"upsample:{device}")
        return Grid()

    monkeypatch.setattr(ups, "upsample_grid_latent", fake_upsample)
    monkeypatch.setattr(ups, "upsample_on_device", fake_device_upsample)
    kw = {"between_stages": lambda: events.append("hook")} if with_hook else {}
    if upsample_device is not None:
        kw["upsample_device"] = upsample_device
    pl.run_two_stage_denoise(
        SimpleNamespace(device="cpu"), {}, {"width": 128, "height": 128, "num_frames": 9},
        {}, 1, None, Log(), "UP", "VE", **kw
    )
    return events


def test_upsample_device_runs_the_upsample_there_between_the_stages(monkeypatch) -> None:
    events = _two_stage_run(monkeypatch, True, "cuda")
    assert events == ["stage1", "hook", "upsample:cuda", "stage2"]


def test_between_stages_runs_once_after_stage1_before_upsample(monkeypatch) -> None:
    events = _two_stage_run(monkeypatch, True)
    assert events == ["stage1", "hook", "upsample", "stage2"]


def test_between_stages_omitted_leaves_the_sequence_unchanged(monkeypatch) -> None:
    assert _two_stage_run(monkeypatch, False) == ["stage1", "upsample", "stage2"]


def test_repin_restores_only_hard_tokens() -> None:
    latent = torch.randn(1, 4, 8)
    clean = torch.randn(1, 4, 8)
    mask = torch.tensor([[0.0, 1.0, 0.5, 0.0]])
    out = pl._repin_hard_conditioned_tokens(latent, clean, mask)
    assert torch.equal(out[:, [0, 3]], clean[:, [0, 3]])
    assert torch.equal(out[:, [1, 2]], latent[:, [1, 2]])


class _RecordingTransformer:
    num_blocks = 1

    def __init__(self, input_dependent: bool = False) -> None:
        self.latents: list = []
        self.input_dependent = input_dependent

    def __call__(self, video, audio, perturbations):
        self.latents.append(video.latent.clone())
        if self.input_dependent:
            mean = video.latent.mean(dim=1, keepdim=True)
            return mean.expand_as(video.latent).clone(), None
        return torch.zeros_like(video.latent), None


class _NullLogger:
    def info(self, *args, **kwargs) -> None:
        pass


def _denoise_with_keyframe(sampler: str, input_dependent: bool = False):
    from types import SimpleNamespace

    from ltx_core.conditioning.types.latent_cond import VideoConditionByLatentIndex

    transformer = _RecordingTransformer(input_dependent)
    stack = SimpleNamespace(device="cpu", transformer=transformer)
    embeds = {
        "video_context": (torch.zeros(1, 4, 8), torch.ones(1, 4)),
        "neg_hidden": None,
    }
    geometry = {"width": 64, "height": 64, "num_frames": 9, "frame_rate": 24}
    samp = {"guidance_scale": 1.0, "sampler": sampler}
    keyframe = torch.randn(1, 128, 1, 2, 2, generator=torch.Generator().manual_seed(7))
    out = pl.run_native_denoise(
        stack,
        embeds,
        geometry,
        samp,
        seed=3,
        step_heartbeat=None,
        logger=_NullLogger(),
        conditioning_items=[VideoConditionByLatentIndex(keyframe, 1.0, 0)],
        sigmas_override=[1.0, 0.9, 0.6, 0.3, 0.0],
    )
    return out, transformer.latents, keyframe


def _assert_frame0_clean(fed, keyframe) -> None:
    clean = keyframe[0, :, 0].permute(1, 2, 0).reshape(4, 128).to(torch.bfloat16)
    assert len(fed) == 4
    for step_idx, latent in enumerate(fed):
        assert torch.allclose(
            latent[0, :4].float(), clean.float(), atol=2e-2
        ), f"frame-0 tokens not clean at forward {step_idx}"


def test_ancestral_loop_keeps_hard_pinned_frame_clean_every_step() -> None:
    _out, fed, keyframe = _denoise_with_keyframe("euler_ancestral")
    _assert_frame0_clean(fed, keyframe)


def test_euler_loop_keeps_hard_pinned_frame_clean_every_step() -> None:
    _out, fed, keyframe = _denoise_with_keyframe("euler")
    _assert_frame0_clean(fed, keyframe)


def test_euler_output_intentionally_differs_from_unpinned_run(monkeypatch) -> None:
    with_pin, _fed, _kf = _denoise_with_keyframe("euler", input_dependent=True)
    monkeypatch.setattr(
        pl, "_repin_hard_conditioned_tokens", lambda latent, clean, mask: latent
    )
    without_pin, _fed2, _kf2 = _denoise_with_keyframe("euler", input_dependent=True)
    assert not torch.equal(with_pin, without_pin)
