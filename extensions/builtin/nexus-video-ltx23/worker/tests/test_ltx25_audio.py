"""Soundtrack timeline maths, muxing, and the chain's silent fallback."""

from __future__ import annotations

import asyncio
import shutil
from pathlib import Path
from types import SimpleNamespace

import pytest
from PIL import Image

torch = pytest.importorskip("torch")

from ltx_video_worker import ltx25_audio as audio  # noqa: E402
from ltx_video_worker import ltx25_chain as chain  # noqa: E402
from ltx_video_worker import ltx25_media as media  # noqa: E402
from ltx_video_worker import ltx25_post as post  # noqa: E402
from ltx_video_worker import ltx25_render as render  # noqa: E402

needs_ffmpeg = pytest.mark.skipif(not shutil.which("ffmpeg"), reason="ffmpeg not on PATH")


class _Log:
    def info(self, *args, **kwargs):
        pass

    warning = info


def _job(index, frames, context):
    geometry = {"width": 64, "height": 64, "num_frames": frames, "frame_rate": 24}
    return chain.SegmentJob(index, 1, "p", geometry, context)


def _store(layout, job, slot):
    count = render.audio_latent_count(job.geometry["num_frames"], 24)
    audio.save_window(slot.path, torch.full((1, 8, count, 16), float(job.index)), slot.start)


@pytest.mark.parametrize(("window", "context"), [(193, 73), (121, 0)])
def test_timeline_stays_in_step_with_the_stitched_video(monkeypatch, tmp_path, window, context):
    monkeypatch.setattr(chain, "_raw_frame_count", lambda path: 121)
    layout = chain.ChainLayout(tmp_path)
    recipe = render.resolve_recipe({}, {"generate_audio": True})
    parts = 6
    for index in range(parts):
        job = _job(index, 121 if index == 0 else window, 0 if index == 0 else context)
        slot = chain._segment_audio(job, layout, recipe, [])
        if index and context:
            assert slot.pinned.shape[2] == 76
        _store(layout, job, slot)
    timeline = audio.load_timeline([layout.audio(i) for i in range(parts)])
    stitched_frames = 121 + 120 * (parts - 1)
    assert abs(timeline.shape[2] - stitched_frames / 24 * 25) <= 1


def test_audio_is_off_by_default():
    assert render.resolve_recipe({}, {}).generate_audio is False
    recipe = render.resolve_recipe({}, {})
    assert chain._segment_audio(_job(0, 121, 0), chain.ChainLayout(Path("x")), recipe, []) is None


def test_missing_earlier_audio_is_reported_and_skips_the_track(tmp_path):
    fallbacks: list[str] = []
    recipe = render.resolve_recipe({}, {"generate_audio": True})
    slot = chain._segment_audio(_job(1, 193, 73), chain.ChainLayout(tmp_path), recipe, fallbacks)
    assert slot is None and fallbacks == ["audio:unavailable"]


def test_a_gap_in_the_timeline_is_rejected(tmp_path):
    first, second = tmp_path / "a.safetensors", tmp_path / "b.safetensors"
    audio.save_window(first, torch.zeros(1, 8, 10, 16), 0)
    audio.save_window(second, torch.zeros(1, 8, 10, 16), 12)
    with pytest.raises(RuntimeError, match="audio gap"):
        audio.load_timeline([first, second])


@needs_ffmpeg
def test_soundtrack_is_muxed_to_the_video_length(monkeypatch, tmp_path):
    import av

    video = tmp_path / "final.mp4"
    media.write_segment([Image.new("RGB", (64, 64), "red")] * 48, video, 24)
    segment = tmp_path / "audio.safetensors"
    audio.save_window(segment, torch.zeros(1, 8, 25, 16), 0)
    one_second = torch.sin(torch.arange(48000) / 20).repeat(2, 1) * 0.5
    monkeypatch.setattr(audio, "decode_timeline", lambda *args: (one_second, 48000))
    audio.add_soundtrack(video, [segment], Path("vae"), "cpu", 2.0)
    with av.open(str(video)) as container:
        assert len(container.streams.audio) == 1
        assert abs(container.duration / av.time_base - 2.0) < 0.05
        assert sum(1 for _ in container.decode(video=0)) == 48
    assert sorted(p.name for p in tmp_path.iterdir()) == ["audio.safetensors", "final.mp4"]


def test_soundtrack_failure_keeps_the_video_and_reports_it(tmp_path):
    result = post.PostResult(tmp_path / "final.mp4", 24, 64, 64, ("rife",), ())
    kept, fallbacks = asyncio.run(
        chain._with_soundtrack(
            result, [], layout=chain.ChainLayout(tmp_path), count=1,
            base_fps=24, vae_path=Path("vae"), logger=_Log(),
        )
    )
    assert kept is result and fallbacks == ["audio:unavailable"]


def test_dfr_without_its_lora_falls_back_to_standard(tmp_path):
    recipe = render.resolve_recipe({}, {"refine_mode": "DFR"})
    fallbacks: list[str] = []
    paths = SimpleNamespace(detail_lora=tmp_path / "absent")
    assert render._dfr_available(recipe, paths, _Log(), fallbacks) is False
    assert fallbacks == ["dfr:lora_missing"]
    present = tmp_path / "lora"
    present.write_bytes(b"x")
    assert render._dfr_available(recipe, SimpleNamespace(detail_lora=present), _Log(), []) is True
