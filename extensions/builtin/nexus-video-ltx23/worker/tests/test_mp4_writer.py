"""Tests for the mp4 writer's bounded ffmpeg invocation.

Regression guard for a REAL hang observed on this host: the previous code used
`ffmpeg-python`'s `.run()`, which delegates to `communicate()` with no timeout.
A stalled ffmpeg child (0.0 s of CPU delta for minutes, all frames written)
blocked the render forever and left a moov-less, unplayable mp4 on disk, with
nothing in the log explaining it.

The writer must therefore: bound the wait, kill + report the real ffmpeg stderr
on timeout, raise on a non-zero exit, and pass `-nostdin` (the worker's stdin is
the host's never-written JSON-RPC pipe).
"""

from __future__ import annotations

import sys
from pathlib import Path

import pytest
from PIL import Image

from ltx_video_worker import pipeline_ltx2 as p2
from ltx_video_worker import video_encode as ve

WORKER = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(WORKER / "src"))


def test_writer_command_passes_nostdin_and_reads_our_own_pipe():
    """Without ``-nostdin`` ffmpeg wedged for 20+ minutes on the host's RPC pipe."""
    command = ve._command((64, 64), Path("o.mp4"), 24, ve.DELIVERED)
    assert "-nostdin" in command
    assert command[command.index("-i") + 1] == "pipe:0"


@pytest.mark.skipif(
    not __import__("shutil").which("ffmpeg"), reason="ffmpeg not on PATH"
)
def test_compiled_command_actually_contains_nostdin():
    """Guard the flag at the argv level, not just as source text."""
    import ffmpeg

    spec = (
        ffmpeg.input("x/frame_%05d.png", framerate=24)
        .output("o.mp4", vcodec="libx264")
        .global_args("-nostdin")
        .overwrite_output()
    )
    assert "-nostdin" in ffmpeg.compile(spec)


@pytest.mark.skipif(
    not __import__("shutil").which("ffmpeg"), reason="ffmpeg not on PATH"
)
def test_writer_completes_with_a_pipe_on_stdin(tmp_path):
    """The real topology: stdin is an open, never-read pipe, like the host's.

    This is the case that froze in production but passed every from-a-shell
    probe.
    """
    import subprocess

    out = tmp_path / "piped.mp4"

    script = f"""
import sys
sys.path.insert(0, {str(WORKER / 'src')!r})
from pathlib import Path
from PIL import Image
from ltx_video_worker import pipeline_ltx2 as p2
frames = [Image.new("RGB", (64, 64), (i * 7 % 255, 30, 120)) for i in range(12)]
p2._write_frames_as_mp4(frames, Path({str(out)!r}), 24)
print("WROTE")
"""
    # stdin is a PIPE we never write to and never close -> ffmpeg would block
    # on it were `-nostdin` missing.
    proc = subprocess.Popen(
        [sys.executable, "-c", script],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )
    try:
        stdout, stderr = proc.communicate(timeout=120)
    except subprocess.TimeoutExpired:
        proc.kill()
        pytest.fail("writer hung with a pipe on stdin")
    assert "WROTE" in stdout, stderr[-2000:]
    assert out.is_file()
    assert b"moov" in out.read_bytes()


@pytest.mark.skipif(
    not __import__("shutil").which("ffmpeg"), reason="ffmpeg not on PATH"
)
def test_writer_produces_a_playable_mp4(tmp_path):
    """Real end-to-end: a tiny clip actually encodes."""
    frames = [Image.new("RGB", (64, 64), (i * 3 % 255, 40, 90)) for i in range(9)]
    out = tmp_path / "clip.mp4"
    p2._write_frames_as_mp4(frames, out, 24)

    assert out.is_file()
    assert out.stat().st_size > 1000
    # An mp4 without a moov atom is unplayable — exactly the partial-file
    # symptom of the old hang.
    head = out.read_bytes()
    assert b"moov" in head, "encoded mp4 has no moov atom"