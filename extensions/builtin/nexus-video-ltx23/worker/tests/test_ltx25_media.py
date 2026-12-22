"""Segment writer: near-lossless, bounded, and safe when ffmpeg dies."""

from __future__ import annotations

import shutil
import sys

import numpy as np
import pytest
from PIL import Image

from ltx_video_worker import ltx25_media as media
from ltx_video_worker import ltx25_post as post

needs_ffmpeg = pytest.mark.skipif(not shutil.which("ffmpeg"), reason="ffmpeg not on PATH")


def _textured_frames(count: int) -> list[Image.Image]:
    """Panning luma texture with a slow colour wash, which 4:2:0 can represent."""
    rng = np.random.default_rng(7)
    coarse = Image.fromarray(rng.integers(40, 200, (24, 32), dtype=np.uint8))
    luma = np.asarray(coarse.resize((256, 192), Image.BICUBIC), dtype=float)
    wash = np.linspace(-25, 25, 256)
    pixels = np.stack([luma + wash, luma, luma - wash], axis=-1).clip(0, 255).astype(np.uint8)
    return [Image.fromarray(np.roll(pixels, i * 2, axis=0)) for i in range(count)]


def _bias(actual: Image.Image, expected: Image.Image) -> float:
    return float((np.asarray(actual, dtype=float) - np.asarray(expected, dtype=float)).mean())


@needs_ffmpeg
def test_segment_survives_the_context_round_trip_nearly_lossless(tmp_path):
    frames = _textured_frames(17)
    out = tmp_path / "raw.mp4"
    media.write_segment(frames, out, 24)

    tail = media.read_tail_frames(out, 9)
    errors = [
        np.abs(np.asarray(a, dtype=int) - np.asarray(b, dtype=int)).mean()
        for a, b in zip(frames[-9:], tail)
    ]
    assert max(errors) < 1.5


@needs_ffmpeg
def test_segment_keeps_frame_count_and_is_playable(tmp_path):
    out = tmp_path / "raw.mp4"
    media.write_segment(_textured_frames(12), out, 24)
    assert b"moov" in out.read_bytes()
    assert len(media.read_tail_frames(out, 12)) == 12


@needs_ffmpeg
def test_encoder_failure_reports_ffmpeg_stderr(tmp_path):
    blocked = tmp_path / "raw.mp4"
    blocked.mkdir()
    with pytest.raises(RuntimeError, match="ffmpeg exited"):
        media.write_segment(_textured_frames(3), blocked, 24)


def test_hung_encoder_is_killed():
    hang = [sys.executable, "-c", "import time; time.sleep(60)"]
    with pytest.raises(TimeoutError, match="did not finish"):
        media._run_encoder(hang, [], 0.5)


def test_empty_clip_is_rejected(tmp_path):
    with pytest.raises(ValueError, match="no frames"):
        media.write_segment([], tmp_path / "raw.mp4", 24)


@needs_ffmpeg
def test_repeated_context_hand_offs_do_not_darken_the_picture(tmp_path):
    original = _textured_frames(9)
    frames = original
    for generation in range(6):
        out = tmp_path / f"{generation}.mp4"
        media.write_segment(frames, out, 24)
        frames = media.read_tail_frames(out, 9)
    assert abs(_bias(frames[4], original[4])) < 0.3


@needs_ffmpeg
def test_last_frame_and_stitch_paths_do_not_darken_the_picture(tmp_path):
    original = _textured_frames(9)
    raw = tmp_path / "raw.mp4"
    media.write_segment(original, raw, 24)
    tail = post.extract_tail_frame(raw, tmp_path / "tail.png")
    stitched = post.stitch_segments([raw], tmp_path / "stitched.mp4", fps=24)
    assert abs(_bias(Image.open(tail), original[-1])) < 0.3
    assert abs(_bias(media.read_tail_frames(stitched, 9)[4], original[4])) < 0.3
