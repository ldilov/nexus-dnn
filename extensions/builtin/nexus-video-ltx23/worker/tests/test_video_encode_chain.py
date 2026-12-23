"""Encode quality through the LTX-2.5 chain: raw clip, stitch, post stages, delivery."""

from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

import numpy as np
import pytest
from PIL import Image

from ltx_video_worker import esrgan_upscale as eu
from ltx_video_worker import fps_interp as fi
from ltx_video_worker import ltx25_post as post
from ltx_video_worker import pipeline_diffusers, pipeline_ltxv097
from ltx_video_worker import pipeline_ltx2 as p2
from ltx_video_worker import video_encode as ve

FFMPEG = shutil.which("ffmpeg")
FFPROBE = shutil.which("ffprobe")
pytestmark = pytest.mark.skipif(
    FFMPEG is None or FFPROBE is None, reason="ffmpeg/ffprobe not on PATH"
)

WIDTH, HEIGHT, FPS, COUNT = 128, 96, 8, 9
OLD_DEFAULT_CRF = 23


def _frames(count: int = COUNT) -> list[Image.Image]:
    rng = np.random.default_rng(7)
    ramp = np.linspace(20, 200, WIDTH)[None, :, None]
    images = []
    for index in range(count):
        noise = rng.normal(0, 12, (HEIGHT, WIDTH, 1))
        grey = np.clip(ramp + noise + index, 0, 255).astype(np.uint8)
        pixels = np.repeat(grey, 3, axis=2)
        images.append(Image.fromarray(pixels, "RGB"))
    return images


def _raw(path: Path, count: int = COUNT) -> Path:
    p2._write_frames_as_mp4(_frames(count), path, FPS, ve.INTERMEDIATE)
    return path


def _crf(path: Path) -> float:
    found = re.search(rb"crf=(\d+(?:\.\d+)?)", path.read_bytes())
    assert found, f"no x264 settings embedded in {path}"
    return float(found.group(1))


def _probe(path: Path) -> dict:
    proc = subprocess.run(
        [FFPROBE, "-v", "error", "-count_frames", "-select_streams", "v:0",
         "-show_streams", "-of", "json", str(path)],
        stdin=subprocess.DEVNULL, capture_output=True, text=True, check=True,
    )
    return json.loads(proc.stdout)["streams"][0]


def _assert_shape(path: Path, frames: int, size: tuple[int, int], fps: int) -> None:
    stream = _probe(path)
    assert int(stream["nb_read_frames"]) == frames
    assert (stream["width"], stream["height"]) == size
    assert stream["r_frame_rate"] == f"{fps}/1"
    assert stream["pix_fmt"] == "yuv420p"


def _decode(path: Path, count: int = COUNT) -> np.ndarray:
    proc = subprocess.run(
        [FFMPEG, "-nostdin", "-loglevel", "error", "-i", str(path),
         "-f", "rawvideo", "-pix_fmt", "rgb24", "pipe:1"],
        stdin=subprocess.DEVNULL, capture_output=True, check=True,
    )
    return np.frombuffer(proc.stdout, np.uint8).reshape(count, HEIGHT, WIDTH, 3)


def _psnr(path: Path, frames: list[Image.Image]) -> float:
    source = np.stack([np.asarray(frame) for frame in frames]).astype(float)
    error = np.mean((source - _decode(path).astype(float)) ** 2)
    return float(10 * np.log10(255**2 / error))


def _encode_pngs(frames: list[Image.Image], folder: Path, out: Path, *args: str) -> Path:
    folder.mkdir()
    for index, frame in enumerate(frames):
        frame.save(folder / f"{index:05d}.png")
    subprocess.run(
        [FFMPEG, "-nostdin", "-loglevel", "error", "-y", "-framerate", str(FPS),
         "-i", str(folder / "%05d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p",
         *args, str(out)],
        stdin=subprocess.DEVNULL, check=True,
    )
    return out


def _no_binaries(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(fi, "_resolve_rife_binary", lambda logger=None: None)
    monkeypatch.setattr(eu, "_resolve_binary", lambda logger=None: None)


def _fake_binary(monkeypatch: pytest.MonkeyPatch, tmp_path: Path) -> None:
    """RIFE and ESRGAN stand-ins that copy input PNGs; ffmpeg still runs for real."""
    real_run = subprocess.run
    binary = tmp_path / "fake-ncnn"

    def run(command, *args, **kwargs):
        argv = [str(part) for part in command]
        if argv[0] != str(binary):
            return real_run(command, *args, **kwargs)
        sources = sorted(Path(argv[argv.index("-i") + 1]).glob("*.png"))
        outdir = Path(argv[argv.index("-o") + 1])
        total = len(sources)
        if "%08d.png" in argv:
            total = int(argv[argv.index("-n") + 1])
        for index in range(total):
            source = sources[index * len(sources) // total]
            shutil.copyfile(source, outdir / f"{index + 1:08d}.png")
        return subprocess.CompletedProcess(argv, 0, b"", b"")

    monkeypatch.setattr(subprocess, "run", run)
    monkeypatch.setattr(fi, "_resolve_rife_binary", lambda logger=None: (binary, tmp_path))
    monkeypatch.setattr(eu, "_resolve_binary", lambda logger=None: (binary, tmp_path))


def test_the_two_settings_are_near_lossless_and_delivered() -> None:
    assert 8 <= ve.INTERMEDIATE.crf <= 10
    assert (ve.DELIVERED.crf, ve.DELIVERED.preset) == (14, "medium")


def test_writer_defaults_to_delivered_quality(tmp_path: Path) -> None:
    out = tmp_path / "clip.mp4"
    p2._write_frames_as_mp4(_frames(), out, FPS)
    assert _crf(out) == ve.DELIVERED.crf
    _assert_shape(out, COUNT, (WIDTH, HEIGHT), FPS)


def test_raw_intermediate_beats_the_old_default(tmp_path: Path) -> None:
    frames = _frames()
    old = _encode_pngs(frames, tmp_path / "png", tmp_path / "old.mp4")
    raw = _raw(tmp_path / "raw.mp4")
    assert _crf(old) == OLD_DEFAULT_CRF
    assert _crf(raw) == ve.INTERMEDIATE.crf
    assert _psnr(raw, frames) > _psnr(old, frames) + 3


def test_piped_frames_decode_identically_to_the_png_route(tmp_path: Path) -> None:
    settings = ve.INTERMEDIATE
    png = _encode_pngs(
        _frames(), tmp_path / "png", tmp_path / "png.mp4",
        "-crf", str(settings.crf), "-preset", settings.preset,
    )
    raw = _raw(tmp_path / "raw.mp4")
    assert np.array_equal(_decode(png), _decode(raw))
    for tag in ("color_range", "color_space", "color_transfer", "color_primaries"):
        assert _probe(png).get(tag) == _probe(raw).get(tag)


@pytest.mark.parametrize("output_fps", [FPS, FPS * 2])
@pytest.mark.parametrize(
    "options, size",
    [
        ({}, (WIDTH, HEIGHT)),
        ({"output_width": 96, "output_height": 96}, (96, 96)),
        ({"output_width": 256, "output_height": 180, "upscale_engine": "esrgan"}, (256, 180)),
        ({"upscale_engine": "esrgan"}, (1440, 1080)),
    ],
)
@pytest.mark.parametrize("binaries", [True, False])
def test_delivered_file_uses_the_delivered_settings(
    tmp_path: Path, monkeypatch, binaries: bool, options: dict, size, output_fps: int
) -> None:
    if binaries:
        _fake_binary(monkeypatch, tmp_path)
    else:
        _no_binaries(monkeypatch)
    stitched = post.stitch_segments([_raw(tmp_path / "raw.mp4")], tmp_path / "s.mp4", fps=FPS)
    result = post.apply_post(
        stitched, tmp_path / "final.mp4", base_fps=FPS, output_fps=output_fps, **options
    )
    assert _crf(result.path) == ve.DELIVERED.crf
    assert result.fps == output_fps
    stream = _probe(result.path)
    assert (stream["width"], stream["height"]) == size
    if binaries:
        _assert_shape(result.path, COUNT * output_fps // FPS, size, output_fps)


@pytest.mark.parametrize("failing", ["rife", "fit"])
def test_a_failed_last_stage_still_delivers_the_delivered_settings(
    tmp_path: Path, monkeypatch, failing: str
) -> None:
    _fake_binary(monkeypatch, tmp_path)
    output_fps = FPS
    if failing == "rife":
        monkeypatch.setattr(post, "try_interpolate", lambda *a, **k: False)
        output_fps = FPS * 2
    else:
        monkeypatch.setattr(post, "_fit_exact", lambda *a, **k: False)
    result = post.apply_post(
        _raw(tmp_path / "raw.mp4"), tmp_path / "final.mp4", base_fps=FPS, output_fps=output_fps,
        upscale_engine="esrgan", output_width=256, output_height=180,
    )
    assert any(entry.startswith(failing) for entry in result.fallbacks)
    assert _crf(result.path) == ve.DELIVERED.crf
    assert int(_probe(result.path)["nb_read_frames"]) == COUNT


def test_stages_before_the_last_use_intermediate_settings(tmp_path: Path, monkeypatch) -> None:
    _fake_binary(monkeypatch, tmp_path)
    seen: list[float] = []
    real = post.try_interpolate

    def spy(src: Path, *args: object, **kwargs: object) -> bool:
        seen.append(_crf(src))
        return real(src, *args, **kwargs)

    monkeypatch.setattr(post, "try_interpolate", spy)
    post.apply_post(
        _raw(tmp_path / "raw.mp4"), tmp_path / "final.mp4", base_fps=FPS, output_fps=FPS * 2,
        output_width=96, output_height=96,
    )
    assert seen == [ve.INTERMEDIATE.crf]


def test_multi_segment_stitch_is_intermediate(tmp_path: Path) -> None:
    segments = [_raw(tmp_path / "a.mp4"), _raw(tmp_path / "b.mp4")]
    out = post.stitch_segments(segments, tmp_path / "s.mp4", fps=FPS)
    assert _crf(out) == ve.INTERMEDIATE.crf
    _assert_shape(out, COUNT * 2 - 1, (WIDTH, HEIGHT), FPS)


@pytest.mark.parametrize("keep_frames", [None, COUNT, COUNT + 5])
def test_untouched_single_segment_is_copied(tmp_path: Path, monkeypatch, keep_frames) -> None:
    monkeypatch.setattr(post, "_decode_frames", lambda *a: pytest.fail("decoded a plain copy"))
    raw = _raw(tmp_path / "raw.mp4")
    out = post.stitch_segments([raw], tmp_path / "s.mp4", fps=FPS, keep_frames=keep_frames)
    assert out.read_bytes() == raw.read_bytes()
    assert not out.samefile(raw)


def test_single_segment_is_re_encoded_when_trim_or_fps_requires_it(tmp_path: Path) -> None:
    raw = _raw(tmp_path / "raw.mp4")
    trimmed = post.stitch_segments([raw], tmp_path / "t.mp4", fps=FPS, keep_frames=4)
    _assert_shape(trimmed, 4, (WIDTH, HEIGHT), FPS)
    retimed = post.stitch_segments([raw], tmp_path / "r.mp4", fps=FPS * 2)
    _assert_shape(retimed, COUNT, (WIDTH, HEIGHT), FPS * 2)


def test_single_segment_with_colour_lock_is_re_encoded(tmp_path: Path) -> None:
    raw = _raw(tmp_path / "raw.mp4")
    reference = tmp_path / "ref.png"
    Image.new("RGB", (WIDTH, HEIGHT), (10, 200, 10)).save(reference)
    out = post.stitch_segments(
        [raw], tmp_path / "s.mp4", fps=FPS, color_lock=True, reference_png=reference
    )
    assert out.read_bytes() != raw.read_bytes()


def _use_fake_ffmpeg(monkeypatch: pytest.MonkeyPatch, code: str) -> None:
    monkeypatch.setattr(ve, "_command", lambda *a: [sys.executable, "-c", code])


def test_dying_ffmpeg_raises_with_its_stderr(tmp_path: Path, monkeypatch) -> None:
    _use_fake_ffmpeg(
        monkeypatch, "import sys; sys.stderr.write('encoder exploded'); sys.exit(3)"
    )
    with pytest.raises(RuntimeError, match="exited 3.*encoder exploded"):
        p2._write_frames_as_mp4(_frames(200), tmp_path / "o.mp4", FPS)


def test_real_ffmpeg_failure_raises_with_its_stderr(tmp_path: Path) -> None:
    with pytest.raises(RuntimeError, match="ffmpeg exited"):
        p2._write_frames_as_mp4(_frames(), tmp_path / "o.unknown", FPS)


def test_noisy_stderr_does_not_deadlock(tmp_path: Path, monkeypatch) -> None:
    code = (
        "import sys; sys.stderr.write('x' * 5_000_000); sys.stderr.flush();"
        "sys.stdin.buffer.read()"
    )
    _use_fake_ffmpeg(monkeypatch, code)
    p2._write_frames_as_mp4(_frames(), tmp_path / "o.mp4", FPS)


def test_stalled_ffmpeg_is_killed_and_reported(tmp_path: Path, monkeypatch) -> None:
    code = "import sys, time; sys.stderr.write('stuck'); sys.stderr.flush(); time.sleep(60)"
    _use_fake_ffmpeg(monkeypatch, code)
    monkeypatch.setattr(ve, "_timeout_for", lambda count: 3.0)
    started = time.monotonic()
    with pytest.raises(TimeoutError, match="stuck"):
        p2._write_frames_as_mp4(_frames(200), tmp_path / "o.mp4", FPS)
    assert time.monotonic() - started < 30


def test_a_bad_frame_raises_instead_of_writing_a_short_clip(tmp_path: Path) -> None:
    frames = [*_frames(3), Image.new("RGB", (WIDTH // 2, HEIGHT))]
    with pytest.raises(ValueError, match="frame 3"):
        p2._write_frames_as_mp4(frames, tmp_path / "o.mp4", FPS)


def test_timeout_scales_with_the_frame_count() -> None:
    assert ve._timeout_for(10) == 120.0
    assert ve._timeout_for(1000) == 2060.0


OLD_WRITERS = [pipeline_diffusers._write_frames_as_mp4, pipeline_ltxv097._write_frames_as_mp4]


@pytest.mark.parametrize("write", OLD_WRITERS)
def test_older_profiles_write_delivered_quality(tmp_path: Path, write) -> None:
    out = tmp_path / "segment" / "raw.mp4"
    write(_frames(), out, base_fps=FPS)
    assert _crf(out) == ve.DELIVERED.crf
    _assert_shape(out, COUNT, (WIDTH, HEIGHT), FPS)


@pytest.mark.parametrize("write", OLD_WRITERS)
def test_older_profiles_report_a_stalled_ffmpeg(tmp_path: Path, monkeypatch, write) -> None:
    _use_fake_ffmpeg(monkeypatch, "import time; time.sleep(20)")
    monkeypatch.setattr(ve, "_timeout_for", lambda count: 1.0)
    with pytest.raises(TimeoutError):
        write(_frames(), tmp_path / "o.mp4", base_fps=FPS)


STALL_S = 20
SHORT_WAIT_S = 0.5


def _stall(monkeypatch: pytest.MonkeyPatch, program: str, output_suffix: str) -> list:
    """Replace matching child processes with a sleeper whose bounded waits are cut short."""
    real_popen = subprocess.Popen
    stalled: list = []

    def popen(command, *args, **kwargs):
        matches = Path(command[0]).stem == program and str(command[-1]).endswith(output_suffix)
        if not matches:
            return real_popen(command, *args, **kwargs)
        sleeper = [sys.executable, "-c", f"import time; time.sleep({STALL_S})"]
        process = real_popen(sleeper, *args, **kwargs)
        real_wait = process.wait

        def wait(timeout=None):
            if timeout is not None:
                timeout = min(timeout, SHORT_WAIT_S)
            return real_wait(timeout)

        process.wait = wait
        stalled.append((process, kwargs.get("stdin")))
        return process

    monkeypatch.setattr(subprocess, "Popen", popen)
    return stalled


def _run_rife(src: Path, dst: Path) -> bool:
    return fi._interpolate_via_rife_binary(src, dst, FPS, FPS * 2)


def _run_minterpolate(src: Path, dst: Path) -> bool:
    return fi._interpolate_via_ffmpeg(src, dst, FPS * 2)


def _run_esrgan(src: Path, dst: Path) -> bool:
    return eu.try_upscale(src, dst, 256, 192)


@pytest.mark.parametrize(
    "stage, program, output_suffix",
    [
        (_run_rife, "ffprobe", ".mp4"),
        (_run_rife, "ffmpeg", ".png"),
        (_run_rife, "ffmpeg", ".mp4"),
        (_run_minterpolate, "ffmpeg", ".mp4"),
        (_run_esrgan, "ffprobe", ".mp4"),
        (_run_esrgan, "ffmpeg", ".png"),
        (_run_esrgan, "ffmpeg", ".mp4"),
    ],
)
def test_a_stalled_child_is_killed_and_the_stage_reports_failure(
    tmp_path: Path, monkeypatch, stage, program: str, output_suffix: str
) -> None:
    raw = _raw(tmp_path / "raw.mp4")
    _fake_binary(monkeypatch, tmp_path)
    stalled = _stall(monkeypatch, program, output_suffix)
    started = time.monotonic()
    assert stage(raw, tmp_path / "out.mp4") is False
    assert time.monotonic() - started < STALL_S / 2
    assert len(stalled) == 1
    process, stdin = stalled[0]
    assert process.returncode not in (None, 0)
    assert stdin is subprocess.DEVNULL


def test_a_stalled_rife_encode_falls_back_and_the_render_still_delivers(
    tmp_path: Path, monkeypatch
) -> None:
    raw = _raw(tmp_path / "raw.mp4")
    _fake_binary(monkeypatch, tmp_path)
    stalled = _stall(monkeypatch, "ffmpeg", "rife.mp4")
    result = post.apply_post(raw, tmp_path / "final.mp4", base_fps=FPS, output_fps=FPS * 2)
    assert len(stalled) == 2
    assert result.fallbacks == ("rife:unavailable",)
    _assert_shape(result.path, COUNT, (WIDTH, HEIGHT), FPS)
