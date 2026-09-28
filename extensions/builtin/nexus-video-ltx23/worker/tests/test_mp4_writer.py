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

import inspect
import sys
from pathlib import Path

import pytest
from PIL import Image

from ltx_video_worker import pipeline_ltx2 as p2

WORKER = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(WORKER / "src"))


def _writer_src() -> str:
    return inspect.getsource(p2._write_frames_as_mp4)


def test_writer_uses_a_bounded_wait_not_a_bare_run():
    """`.run()` waits forever; the writer must set an explicit timeout."""
    src = _writer_src()
    assert "run_async(" in src, "must use run_async so a timeout can be set"
    assert "communicate(timeout=" in src, "must bound the wait"


def test_writer_kills_the_child_on_timeout_and_reports_stderr():
    src = _writer_src()
    assert "process.kill()" in src
    assert "TimeoutError" in src
    assert "stderr" in src, "the real ffmpeg stderr must reach the message"


def test_writer_raises_on_nonzero_exit():
    src = _writer_src()
    assert "returncode" in src
    assert "RuntimeError" in src


def test_writer_timeout_scales_with_frame_count():
    """A fixed small timeout would false-positive on long clips."""
    src = _writer_src()
    assert "n_frames" in src
    assert "2.0 * n_frames" in src


def test_writer_requests_stderr_pipe_so_errors_are_capturable():
    src = _writer_src()
    assert "pipe_stderr=True" in src


def test_writer_passes_nostdin():
    """The worker's stdin is the host's JSON-RPC pipe (open, never read).

    Without `-nostdin` ffmpeg inherits that pipe and can block on it forever:
    measured ffmpeg wedged with 0.0 s CPU delta for 20+ minutes in the worker,
    while the identical command from a shell finished in 1 s — leaving a
    moov-less, unplayable mp4. Do not drop this flag.
    """
    src = _writer_src()
    assert 'global_args("-nostdin")' in src
    assert "-nostdin" in src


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