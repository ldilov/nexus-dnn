"""LTX-2.5 segment clips: near-lossless write, unbiased read-back of the tail."""

from __future__ import annotations

import subprocess
import tempfile
import threading
from collections import deque
from collections.abc import Sequence
from pathlib import Path
from typing import Any, BinaryIO

from .ltx25_post import ACCURATE_SWS, _ffmpeg

# Extend re-encodes a segment's tail as the next segment's context, so loss here compounds.
SEGMENT_CRF = 4
_SEGMENT_PRESET = "veryfast"
_MIN_TIMEOUT_S = 120.0
_TIMEOUT_PER_FRAME_S = 2.0
_STDERR_TAIL = 1500


def _encode_args(path: Path, size: tuple[int, int], fps: int) -> list[str]:
    width, height = size
    return [
        _ffmpeg(), "-hide_banner", "-loglevel", "error", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{width}x{height}",
        "-framerate", str(fps), "-i", "pipe:0",
        "-vf", f"scale=flags={ACCURATE_SWS}",
        "-c:v", "libx264", "-pix_fmt", "yuv420p",
        "-crf", str(SEGMENT_CRF), "-preset", _SEGMENT_PRESET,
        "-movflags", "+faststart", str(path),
    ]


def _feed(stdin: BinaryIO, frames: Sequence[Any]) -> None:
    """Write every frame; a dead ffmpeg is reported by its exit code, not here."""
    try:
        for frame in frames:
            stdin.write(frame.tobytes())
        stdin.close()
    except OSError:
        return


def _run_encoder(args: list[str], frames: Sequence[Any], timeout: float) -> None:
    expired = threading.Event()
    with tempfile.TemporaryFile() as errors:
        process = subprocess.Popen(
            args, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=errors
        )

        def kill_on_timeout() -> None:
            expired.set()
            process.kill()

        watchdog = threading.Timer(timeout, kill_on_timeout)
        watchdog.start()
        try:
            _feed(process.stdin, frames)
            code = process.wait()
        except BaseException:
            process.kill()
            process.wait()
            raise
        finally:
            watchdog.cancel()
        errors.seek(0)
        detail = errors.read().decode("utf-8", "replace")[-_STDERR_TAIL:]
    if expired.is_set():
        raise TimeoutError(f"ffmpeg did not finish within {timeout:.0f}s. stderr: {detail}")
    if code != 0:
        raise RuntimeError(f"ffmpeg exited {code}: {detail}")


def _rgb_converter(frame: Any) -> Any:
    """A filter graph turning frames shaped like `frame` into RGB without truncation bias."""
    import av

    graph = av.filter.Graph()
    source = graph.add_buffer(
        width=frame.width, height=frame.height,
        format=frame.format.name, time_base=frame.time_base,
    )
    scale = graph.add("scale", f"flags={ACCURATE_SWS}")
    rgb = graph.add("format", "rgb24")
    sink = graph.add("buffersink")
    source.link_to(scale)
    scale.link_to(rgb)
    rgb.link_to(sink)
    graph.configure()
    return graph


def read_tail_frames(mp4: Path, count: int) -> list[Any]:
    """Last `count` frames of `mp4` as PIL images."""
    import av

    tail: deque[Any] = deque(maxlen=count)
    with av.open(str(mp4)) as container:
        for frame in container.decode(video=0):
            tail.append(frame)
    if len(tail) < count:
        raise RuntimeError(f"{mp4} has {len(tail)} frames, fewer than the {count} context frames")
    graph = _rgb_converter(tail[0])
    images = []
    for frame in tail:
        graph.push(frame)
        images.append(graph.pull().to_image())
    return images


def write_segment(frames: Sequence[Any], path: Path, fps: int) -> None:
    """Encode PIL frames to a near-lossless H.264 mp4 that plays in a browser."""
    if not frames:
        raise ValueError("no frames to encode")
    path.parent.mkdir(parents=True, exist_ok=True)
    timeout = max(_MIN_TIMEOUT_S, _TIMEOUT_PER_FRAME_S * len(frames))
    _run_encoder(_encode_args(path, frames[0].size, fps), frames, timeout)
