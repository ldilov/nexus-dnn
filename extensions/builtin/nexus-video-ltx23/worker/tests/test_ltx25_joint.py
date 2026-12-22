"""Joint audio track, keyframe markers and DFR on a stub transformer."""

from __future__ import annotations

from types import SimpleNamespace

import pytest

torch = pytest.importorskip("torch")
pytest.importorskip("ltx_core")

from ltx_core.conditioning import VideoGeneratedKeyframeSlots  # noqa: E402

from ltx_video_worker import ltx25_dfr as dfr  # noqa: E402
from ltx_video_worker import ltx25_joint as joint  # noqa: E402
from ltx_video_worker import pipeline_ltx2 as p2  # noqa: E402

_GEOMETRY = {"width": 64, "height": 64, "num_frames": 49, "frame_rate": 24}
_SIGMAS = [1.0, 0.7, 0.3, 0.0]


class _Log:
    def info(self, *args, **kwargs):
        pass


class _Transformer:
    """Zero velocity; records what each modality was fed."""

    num_blocks = 1

    def __init__(self):
        self.video, self.audio = [], []

    def __call__(self, video, audio, perturbations):
        self.video.append(video)
        self.audio.append(audio)
        audio_velocity = None if audio is None else torch.zeros_like(audio.latent)
        return torch.zeros_like(video.latent), audio_velocity


def _track(pinned=None, seed=3):
    length = joint.audio_latent_count(_GEOMETRY["num_frames"], 24)
    return joint.AudioTrack(length, torch.zeros(1, 4, 8), seed, pinned=pinned)


def _denoise(extras=None, items=(), sampler="euler_ancestral"):
    transformer = _Transformer()
    stack = SimpleNamespace(device="cpu", transformer=transformer)
    embeds = {"video_context": (torch.zeros(1, 4, 8), torch.ones(1, 4)), "neg_hidden": None}
    grid = p2.run_native_denoise(
        stack, embeds, _GEOMETRY, {"guidance_scale": 1.0, "sampler": sampler}, 3, None, _Log(),
        conditioning_items=list(items), sigmas_override=_SIGMAS, extras=extras,
    )
    return grid, transformer


def test_first_latent_frame_is_marked_as_a_keyframe():
    _, transformer = _denoise()
    mask = transformer.video[0].keyframes_mask[0, :, 0]
    assert mask[:4].eq(1).all() and mask[4:].eq(0).all()


def test_audio_does_not_change_the_video_noise():
    silent, _ = _denoise()
    with_sound, transformer = _denoise(joint.StageExtras(audio=_track()))
    assert torch.equal(silent, with_sound)
    assert transformer.audio[0].latent.shape == (1, 51, 128)


def test_pinned_audio_is_fed_clean_and_returned_verbatim():
    pinned = torch.randn(1, 8, 10, 16)
    extras = joint.StageExtras(audio=_track(pinned))
    _, transformer = _denoise(extras)
    kept = extras.audio.latent[:, :, :10]
    assert torch.allclose(kept.float(), pinned, atol=2e-2)
    for modality in transformer.audio:
        assert modality.timesteps[0, :10].eq(0).all()
        assert modality.timesteps[0, 10:].gt(0).all()


def test_second_stage_starts_from_the_first_stage_audio():
    track = _track()
    _denoise(joint.StageExtras(audio=track))
    first = track.latent.clone()
    track.begin(0.0, "cpu", torch.bfloat16)
    track.finish()
    assert torch.allclose(track.latent.float(), first.float(), atol=1e-3)


def test_generated_slots_start_as_noise_and_are_returned():
    extras = joint.StageExtras()
    _, transformer = _denoise(extras, [VideoGeneratedKeyframeSlots([24, 48])])
    fed = transformer.video[0]
    slots = fed.latent[0, 7 * 4 :]
    assert slots.shape[0] == 8 and 0.8 < slots.float().std() < 1.2
    assert fed.keyframes_mask[0, 7 * 4 :, 0].eq(1).all()
    assert extras.generated_keyframes.shape == (1, 128, 2, 2, 2)


@pytest.mark.parametrize(("frames", "canvas"), [(121, 121), (193, 193), (113, 121), (9, 25)])
def test_canvas_is_padded_to_a_whole_number_of_slots(frames, canvas):
    assert dfr.canvas_frames(frames) == canvas


def test_slots_skip_the_context_and_include_the_last_frame():
    assert dfr.slot_positions(121, 0) == [24, 48, 72, 96, 120]
    assert dfr.slot_positions(193, 73) == [96, 128, 160, 192]


def test_dfr_evicts_the_first_transformer_before_loading_the_detail_one(monkeypatch):
    from ltx_video_worker import ltx2_upsampler as ups

    first, second = _Transformer(), _Transformer()
    stack = SimpleNamespace(device="cpu", transformer=first)
    detail = SimpleNamespace(device="cpu", transformer=second)

    def load_detail():
        assert stack.transformer is None
        return detail

    monkeypatch.setattr(
        ups, "upsample_grid_latent",
        lambda grid, *_: grid.repeat_interleave(2, dim=3).repeat_interleave(2, dim=4),
    )
    embeds = {"video_context": (torch.zeros(1, 4, 8), torch.ones(1, 4)), "neg_hidden": None}
    geometry = {**_GEOMETRY, "width": 128, "height": 128}
    grid = dfr.run_dfr(
        stack=stack, reload_for_detail=load_detail, embeds=embeds, geometry=geometry,
        samp={"guidance_scale": 1.0, "num_inference_steps": 8}, seed=1, step_cb=None,
        conditioning_stage1=[], conditioning_stage2=[], context_frames=0,
        upsampler=None, vae_encoder=None, extras=joint.StageExtras(), logger=_Log(),
    )
    target, slots, reference = 7 * 16, 2 * 16, 7 * 4
    assert grid.shape == (1, 128, 7, 4, 4)
    assert len(first.video) == 8 and len(second.video) == 3
    fed = second.video[0]
    assert fed.latent.shape[1] == target + slots + reference
    assert fed.timesteps[0, target + slots :].eq(0).all()
    assert detail.transformer is None
