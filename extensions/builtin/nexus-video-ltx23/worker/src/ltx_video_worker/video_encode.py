"""The two H.264 settings used across the render chain, and the raw-frame encoder."""

from __future__ import annotations

import json
import subprocess
import tempfile
import threading
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Iterable

_CODEC = "libx264"
_PIXEL_FORMAT = "yuv420p"
_MOVFLAGS = "+faststart"

_MIN_TIMEOUT_S = 120.0
_TIMEOUT_PER_FRAME_S = 2.0
_TIMEOUT_SLACK_S = 60.0
_FEEDER_JOIN_S = 10.0
_STDERR_TAIL_CHARS = 1500
_FFMPEG_TIMEOUT_S = 3600.0
_FFPROBE_TIMEOUT_S = 60.0


@dataclass(frozen=True)
class EncodeSettings:
    crf: int
    preset: str

    def ffmpeg_args(self) -> list[str]:
        """Output options for a plain ffmpeg command line."""
        return [
            "-c:v", _CODEC, "-pix_fmt", _PIXEL_FORMAT, "-crf", str(self.crf),
            "-preset", self.preset, "-movflags", _MOVFLAGS,
        ]

    def ffmpeg_kwargs(self) -> dict[str, Any]:
        """The same output options for an ffmpeg-python ``.output()`` call."""
        return {
            "vcodec": _CODEC,
            "pix_fmt": _PIXEL_FORMAT,
            "crf": self.crf,
            "preset": self.preset,
            "movflags": _MOVFLAGS,
        }


INTERMEDIATE = EncodeSettings(crf=10, preset="fast")
DELIVERED = EncodeSettings(crf=14, preset="medium")


def _run_bounded(command: list[str], timeout: float, stdout: Any) -> None:
    """Run a child off the worker's stdin; kill it and raise when it overruns."""
    process = subprocess.Popen(command, stdin=subprocess.DEVNULL, stdout=stdout)
    try:
        process.wait(timeout=timeout)
    except subprocess.TimeoutExpired:
        process.kill()
        process.wait()
        raise TimeoutError(f"{command[0]} did not finish within {timeout:.0f}s") from None
    if process.returncode:
        raise RuntimeError(f"{command[0]} exited {process.returncode}")


def run_ffmpeg(stream: Any, timeout: float = _FFMPEG_TIMEOUT_S) -> None:
    """Run an ffmpeg-python output stream with a bounded wait."""
    program, *arguments = stream.compile()
    _run_bounded([program, "-nostdin", "-y", *arguments], timeout, subprocess.DEVNULL)


def probe_video(path: Path) -> dict[str, Any] | None:
    """The first video stream's ffprobe entry, or None when there is none."""
    command = [
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_streams", "-of", "json", str(path),
    ]
    with tempfile.TemporaryFile() as stdout:
        _run_bounded(command, _FFPROBE_TIMEOUT_S, stdout)
        stdout.seek(0)
        streams = json.loads(stdout.read()).get("streams", [])
    if not streams:
        return None
    return streams[0]


class _FrameFeeder(threading.Thread):
    """Writes rgb24 frames to a pipe so the caller never blocks on it."""

    def __init__(self, frames: Iterable[Any], size: tuple[int, int], pipe: Any) -> None:
        super().__init__(name="ffmpeg-frame-feeder", daemon=True)
        self._frames = frames
        self._size = size
        self._pipe = pipe
        self.error: Exception | None = None

    def run(self) -> None:
        try:
            with self._pipe:
                self._write_all()
        except Exception as exc:  # noqa: BLE001
            self.error = exc

    def _write_all(self) -> None:
        for index, frame in enumerate(self._frames):
            if frame.size != self._size:
                raise ValueError(f"frame {index} is {frame.size}, expected {self._size}")
            self._pipe.write(frame.convert("RGB").tobytes())


def _command(
    size: tuple[int, int], path: Path, frame_rate: int, settings: EncodeSettings
) -> list[str]:
    width, height = size
    return [
        "ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{width}x{height}",
        "-framerate", str(frame_rate), "-i", "pipe:0",
        *settings.ffmpeg_args(), str(path),
    ]


def _timeout_for(frame_count: int) -> float:
    return max(_MIN_TIMEOUT_S, _TIMEOUT_PER_FRAME_S * frame_count + _TIMEOUT_SLACK_S)


def _stderr_tail(stderr: Any) -> str:
    stderr.seek(0)
    return stderr.read().decode("utf-8", "replace")[-_STDERR_TAIL_CHARS:]


def encode_frames(
    frames: Any, path: Path, frame_rate: int, settings: EncodeSettings
) -> None:
    """Pipe PIL frames into ffmpeg; a dead or stalled child raises with its stderr.

    stdin is our own pipe, never the worker's inherited JSON-RPC stdin. stderr
    goes to a file so it cannot fill up, and the wait for ffmpeg is bounded.
    """
    if not hasattr(frames, "__len__"):
        frames = list(frames)
    if len(frames) == 0:
        raise ValueError("no frames to encode")
    size = frames[0].size
    timeout = _timeout_for(len(frames))
    with tempfile.TemporaryFile() as stderr:
        process = subprocess.Popen(
            _command(size, path, frame_rate, settings),
            stdin=subprocess.PIPE,
            stdout=subprocess.DEVNULL,
            stderr=stderr,
        )
        feeder = _FrameFeeder(frames, size, process.stdin)
        feeder.start()
        try:
            process.wait(timeout=timeout)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait()
            raise TimeoutError(
                f"ffmpeg did not finish within {timeout:.0f}s for {len(frames)} "
                f"frames ({frame_rate} fps). stderr: {_stderr_tail(stderr)}"
            ) from None
        feeder.join(_FEEDER_JOIN_S)
        _raise_on_failure(process.returncode, feeder.error, _stderr_tail(stderr))


def _raise_on_failure(returncode: int, feed_error: Exception | None, stderr: str) -> None:
    pipe_broke = isinstance(feed_error, OSError)
    if feed_error is not None and not pipe_broke:
        raise feed_error
    if returncode:
        raise RuntimeError(f"ffmpeg exited {returncode}: {stderr}")
    if pipe_broke:
        raise RuntimeError(f"ffmpeg stopped reading frames: {stderr}") from feed_error
