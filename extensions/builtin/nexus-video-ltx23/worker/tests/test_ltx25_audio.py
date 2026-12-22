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
        slot = chain._segment_audio(job, layout, recipe, [], _Log())
        if index and context:
            assert slot.pinned.shape[2] == 76
        _store(layout, job, slot)
    timeline = audio.load_timeline([layout.audio(i) for i in range(parts)])
    stitched_frames = 121 + 120 * (parts - 1)
    assert abs(timeline.shape[2] - stitched_frames / 24 * 25) <= 1


def test_audio_is_off_by_default():
    assert render.resolve_recipe({}, {}).generate_audio is False
    recipe = render.resolve_recipe({}, {})
    assert chain._segment_audio(_job(0, 121, 0), chain.ChainLayout(Path("x")), recipe, [], _Log()) is None


def test_missing_earlier_audio_is_reported_and_skips_the_track(tmp_path):
    fallbacks: list[str] = []
    recipe = render.resolve_recipe({}, {"generate_audio": True})
    layout = chain.ChainLayout(tmp_path)
    slot = chain._segment_audio(_job(1, 193, 73), layout, recipe, fallbacks, _Log())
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


@pytest.mark.parametrize(("frames", "parts"), [(121, 60), (81, 12), (105, 12)])
def test_bridged_seams_keep_the_sound_in_step(monkeypatch, tmp_path, frames, parts):
    monkeypatch.setattr(chain, "_raw_frame_count", lambda path: frames)
    layout = chain.ChainLayout(tmp_path)
    recipe = render.resolve_recipe({}, {"generate_audio": True})
    overlap = chain._seam_overlap({"join_mode": "handoff", "seam_mode": "rife_bridge"}, _Log())
    for index in range(parts):
        job = _job(index, frames, 0)
        _store(layout, job, chain._segment_audio(job, layout, recipe, [], _Log(), overlap))
    timeline = audio.load_timeline([layout.audio(i) for i in range(parts)])
    assert abs(timeline.shape[2] - frames * parts / 24 * 25) <= 1


@pytest.mark.parametrize(
    ("advanced", "overlap"),
    [({"seam_mode": "rife_bridge"}, 1), ({"join_mode": "handoff"}, 1)],
)
def test_cut_seams_repeat_one_frame(advanced, overlap):
    assert chain._seam_overlap(advanced, _Log()) == overlap


def test_corrupt_earlier_audio_gives_a_silent_video_not_a_failed_render(tmp_path):
    layout = chain.ChainLayout(tmp_path)
    layout.audio(0).parent.mkdir(parents=True)
    layout.audio(0).write_bytes(b"not safetensors")
    recipe = render.resolve_recipe({}, {"generate_audio": True})
    fallbacks: list[str] = []
    assert chain._segment_audio(_job(1, 193, 73), layout, recipe, fallbacks, _Log()) is None
    assert fallbacks == ["audio:unavailable"]


def test_failed_audio_save_is_reported_and_leaves_no_partial_file(monkeypatch, tmp_path):
    def broken(path, latent, start):
        path.write_bytes(b"partial")
        raise OSError("disk full")

    monkeypatch.setattr(audio, "save_window", broken)
    slot = render.SegmentAudio(tmp_path / "audio.safetensors", 0)
    fallbacks: list[str] = []
    render._save_audio_window(slot, None, _Log(), fallbacks)
    assert fallbacks == ["audio:unavailable"] and not slot.path.exists()


def test_unknown_video_length_never_reaches_ffmpeg(tmp_path):
    video = tmp_path / "final.mp4"
    video.write_bytes(b"video")
    with pytest.raises(ValueError, match="unknown video length"):
        audio.mux(video, tmp_path / "sound.wav", 0.0)
    assert video.read_bytes() == b"video"


def test_one_latent_rounding_gap_is_filled_so_later_starts_stay_absolute(tmp_path):
    first, second = tmp_path / "a.safetensors", tmp_path / "b.safetensors"
    audio.save_window(first, torch.zeros(1, 8, 10, 16), 0)
    audio.save_window(second, torch.zeros(1, 8, 10, 16), 11)
    assert audio.load_timeline([first, second]).shape[2] == 21


@pytest.mark.parametrize(
    ("stages", "on_stage1", "reported"),
    [("both", True, []), ("stage2", False, ["reference:ignored_by_dfr"])],
)
def test_dfr_drops_the_final_pass_reference(stages, on_stage1, reported):
    advanced = {"reference_strength": 0.8, "reference_stages": stages}
    fallbacks: list[str] = []
    recipe = render._without_stage2_reference(
        render.resolve_recipe({}, advanced), _Log(), fallbacks
    )
    assert (recipe.ref_on_stage1, recipe.ref_on_stage2) == (on_stage1, False)
    assert fallbacks == reported


def test_render_job_uses_the_seam_mode_of_the_run(monkeypatch, tmp_path):
    seen: list = []

    class Stop(Exception):
        pass

    def spy(job, layout, recipe, fallbacks, logger, seam_overlap):
        seen.append(seam_overlap)
        raise Stop

    class Worker:
        async def emit_notification(self, *args):
            pass

    monkeypatch.setattr(chain, "_segment_audio", spy)
    advanced = {"join_mode": "handoff", "seam_mode": "rife_bridge"}
    with pytest.raises(Stop):
        asyncio.run(
            chain._render_job(
                Worker(), SimpleNamespace(run_id="r"), job=_job(1, 121, 0), count=2,
                layout=chain.ChainLayout(tmp_path), recipe=None, advanced=advanced, paths=None,
                embeds={}, image_path=None, logger=_Log(), on_progress=None, generation=1,
            )
        )
    assert seen == [0]


def test_locked_partial_audio_does_not_fail_the_render(monkeypatch, tmp_path):
    def denied(*args, **kwargs):
        raise PermissionError("in use")

    monkeypatch.setattr(audio, "save_window", denied)
    monkeypatch.setattr(Path, "unlink", denied)
    fallbacks: list[str] = []
    slot = render.SegmentAudio(tmp_path / "audio.safetensors", 0)
    render._save_audio_window(slot, None, _Log(), fallbacks)
    assert fallbacks == ["audio:unavailable"]
