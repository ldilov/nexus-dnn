"""LTX-2.5 post-processing: tail frames, segment stitching, RIFE / ESRGAN / fit.

Pure file-in/file-out over ffmpeg. Optional steps never raise; failures are
recorded in ``PostResult.fallbacks``.
"""

from __future__ import annotations

import json
import math
import os
import shutil
import subprocess
import tempfile
from contextlib import contextmanager
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Callable, Iterator, NamedTuple, Sequence

from .esrgan_upscale import try_upscale
from .fps_interp import try_interpolate
from .seam import _color_match, _linear_bridge
from .video_encode import DELIVERED, INTERMEDIATE, EncodeSettings

UPSCALE_TARGETS: dict[str, int] = {"1080p": 1080, "1440p": 1440, "2160p": 2160}
MAX_SHORT_SIDE = 1440
FIT_MODES = ("trim", "pad")

_BRIDGE_FRAMES = 3
_PAIR_FPS = 2
_PROBE_TIMEOUT_S = 60
_FFMPEG_TIMEOUT_S = 3600
_ESRGAN_MIN_SCALE = 1.5
_BRIDGE_LINEAR = "bridge:linear"

CancelCheck = Callable[[], None]


@dataclass(frozen=True)
class PostResult:
    path: Path
    fps: int
    width: int
    height: int
    applied: tuple[str, ...]
    fallbacks: tuple[str, ...]


class _Clip(NamedTuple):
    """A working file and the quality it was encoded at."""

    path: Path
    settings: EncodeSettings


def _check(cancel_check: CancelCheck | None) -> None:
    if cancel_check is not None:
        cancel_check()


@contextmanager
def _scratch(work_dir: Path | None, prefix: str) -> Iterator[Path]:
    """A private scratch dir (under work_dir when given), removed on exit."""
    if work_dir is None:
        with tempfile.TemporaryDirectory(prefix=prefix) as tmp:
            yield Path(tmp)
        return
    work_dir.mkdir(parents=True, exist_ok=True)
    scratch = Path(tempfile.mkdtemp(prefix=prefix, dir=work_dir))
    try:
        yield scratch
    finally:
        shutil.rmtree(scratch, ignore_errors=True)
        try:
            work_dir.rmdir()
        except OSError:
            pass


def _link_or_copy(src: Path, dst: Path) -> None:
    try:
        os.link(src, dst)
    except OSError:
        shutil.copyfile(src, dst)


def _ffmpeg() -> str:
    found = shutil.which("ffmpeg")
    if found is None:
        raise RuntimeError("ffmpeg not found on PATH")
    return found


def _run(*args: str) -> None:
    proc = subprocess.run(
        [_ffmpeg(), "-nostdin", "-hide_banner", "-loglevel", "error", "-y", *args],
        stdin=subprocess.DEVNULL,
        capture_output=True,
        text=True,
        timeout=_FFMPEG_TIMEOUT_S,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"ffmpeg failed: {proc.stderr.strip()[-400:]}")


def _log(logger: Any, **fields: Any) -> None:
    if logger is None:
        return
    try:
        logger.info("ltx25_post", **fields)
    except Exception:
        pass


def _even(value: float) -> int:
    """Nearest even integer, ties up (matches the web's ``Math.floor(v / 2 + 0.5) * 2``)."""
    return max(2, math.floor(value / 2.0 + 0.5) * 2)


def fit_dims(width: int, height: int, short_side: int) -> tuple[int, int]:
    """Scale so the short side equals ``short_side``, long side even; never downscales.

    Mirrors the web's ``upscaleDims``; returns the input unchanged when already large enough.
    """
    short, long = min(width, height), max(width, height)
    if short >= short_side:
        return width, height
    scaled = _even(short_side * long / short)
    return (scaled, short_side) if width >= height else (short_side, scaled)


def _decode_frames(mp4: Path, outdir: Path) -> list[Path]:
    outdir.mkdir(parents=True, exist_ok=True)
    _run("-i", str(mp4), "-vsync", "0", str(outdir / "%06d.png"))
    return sorted(outdir.glob("*.png"))


def _encode_frames(frames: Sequence[Path], out: Path, fps: int, workdir: Path) -> None:
    seq = workdir / "seq"
    seq.mkdir(parents=True, exist_ok=True)
    try:
        for i, src in enumerate(frames, start=1):
            _link_or_copy(src, seq / f"{i:06d}.png")
        out.parent.mkdir(parents=True, exist_ok=True)
        _run(
            "-framerate", str(fps), "-i", str(seq / "%06d.png"),
            "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2",
            *INTERMEDIATE.ffmpeg_args(), "-r", str(fps), str(out),
        )
    finally:
        shutil.rmtree(seq, ignore_errors=True)


def _frame_size(mp4: Path, workdir: Path) -> tuple[int, int]:
    from PIL import Image  # type: ignore

    probe = workdir / "probe.png"
    _run("-i", str(mp4), "-frames:v", "1", str(probe))
    with Image.open(probe) as img:
        return img.size


def extract_tail_frame(mp4: Path, out_png: Path) -> Path:
    """Write the final frame of ``mp4`` to ``out_png``."""
    out_png.parent.mkdir(parents=True, exist_ok=True)
    _run("-sseof", "-1", "-i", str(mp4), "-update", "1", "-vsync", "0", str(out_png))
    return out_png


def _open_rgb(path: Path) -> Any:
    from PIL import Image  # type: ignore

    with Image.open(path) as img:
        return img.convert("RGB")


def _lock_colour(frames: list[Path], reference: Any) -> None:
    matched = _color_match([_open_rgb(p) for p in frames], reference)
    for path, img in zip(frames, matched):
        img.save(path, "PNG")


def _linear_fallback(tail: Path, head: Path, dest: Path) -> list[Path]:
    made = _linear_bridge(_open_rgb(tail), _open_rgb(head), _BRIDGE_FRAMES)
    paths: list[Path] = []
    for i, img in enumerate(made):
        path = dest / f"bridge_{i}.png"
        img.save(path, "PNG")
        paths.append(path)
    return paths


def _middle_frames(frames: Sequence[Path]) -> list[Path]:
    """_BRIDGE_FRAMES evenly spaced frames strictly between the first and last."""
    intervals = _BRIDGE_FRAMES + 1
    last = len(frames) - 1
    return [frames[round(k * last / intervals)] for k in range(1, intervals)]


def _bridge_frames(
    tail: Path, head: Path, work: Path, dest: Path, logger: Any, fallbacks: list[str] | None
) -> list[Path]:
    """Return _BRIDGE_FRAMES frames strictly between tail and head."""
    pair = work / "pair"
    pair.mkdir(parents=True, exist_ok=True)
    _link_or_copy(tail, pair / "000001.png")
    _link_or_copy(head, pair / "000002.png")
    src, dst = work / "pair.mp4", work / "pair_rife.mp4"
    wanted = _BRIDGE_FRAMES + 2
    try:
        _run("-framerate", str(_PAIR_FPS), "-i", str(pair / "%06d.png"),
             *INTERMEDIATE.ffmpeg_args(), str(src))
        made = try_interpolate(src, dst, _PAIR_FPS, wanted, logger, settings=INTERMEDIATE)
        if made and dst.exists():
            got = _decode_frames(dst, work / "pair_out")
            if len(got) >= wanted:
                return _middle_frames(got)
    except Exception as exc:
        _log(logger, event="bridge_rife_failed", error=str(exc))
    if fallbacks is not None and _BRIDGE_LINEAR not in fallbacks:
        fallbacks.append(_BRIDGE_LINEAR)
    return _linear_fallback(tail, head, dest)


def _clip_timing(mp4: Path) -> tuple[int, str] | None:
    """(frame count, frame rate) of the video stream, or None when unknown."""
    try:
        proc = subprocess.run(
            ["ffprobe", "-v", "error", "-select_streams", "v:0",
             "-show_entries", "stream=nb_frames,r_frame_rate", "-of", "json", str(mp4)],
            stdin=subprocess.DEVNULL,
            capture_output=True,
            text=True,
            timeout=_PROBE_TIMEOUT_S,
        )
        stream = json.loads(proc.stdout)["streams"][0]
        return int(stream["nb_frames"]), stream["r_frame_rate"]
    except (OSError, subprocess.SubprocessError, ValueError, KeyError, IndexError):
        return None


def _is_already_stitched(segment: Path, fps: int, keep_frames: int | None) -> bool:
    timing = _clip_timing(segment)
    if timing is None:
        return False
    count, rate = timing
    trims = keep_frames is not None and 0 < keep_frames < count
    return rate == f"{fps}/1" and not trims


def stitch_segments(
    segments: Sequence[Path],
    out: Path,
    *,
    fps: int,
    seam_mode: str = "cut",
    color_lock: bool = False,
    reference_png: Path | None = None,
    logger: Any = None,
    work_dir: Path | None = None,
    cancel_check: CancelCheck | None = None,
    fallbacks: list[str] | None = None,
    keep_frames: int | None = None,
) -> Path:
    """Concatenate segment mp4s into one constant-fps h264 file at out.

    Scratch frames live under work_dir (system temp when None) and are removed
    on exit. Degraded bridges go to fallbacks; keep_frames trims from the end.
    """
    if not segments:
        raise ValueError("no segments to stitch")
    bridging = seam_mode == "rife_bridge"
    reference = _open_rgb(reference_png) if color_lock and reference_png else None
    untouched = len(segments) == 1 and not bridging and reference is None
    if untouched and _is_already_stitched(segments[0], fps, keep_frames):
        _check(cancel_check)
        out.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(segments[0], out)
        _log(logger, event="stitched", segments=1, mode=seam_mode)
        return out
    with _scratch(work_dir, "ltx25_stitch_") as work:
        timeline: list[Path] = []
        for idx, seg in enumerate(segments):
            _check(cancel_check)
            frames = _decode_frames(seg, work / f"seg{idx:02d}")
            if reference is not None:
                _lock_colour(frames, reference)
            if idx == 0:
                timeline.extend(frames)
                continue
            drop = _BRIDGE_FRAMES if bridging else 1
            if bridging and len(frames) > drop and timeline:
                bdir = work / f"bridge{idx:02d}"
                bdir.mkdir()
                timeline.extend(
                    _bridge_frames(
                        timeline[-1], frames[drop], work / f"b{idx:02d}", bdir, logger, fallbacks
                    )
                )
            timeline.extend(frames[drop:])
        _check(cancel_check)
        if keep_frames is not None and 0 < keep_frames < len(timeline):
            timeline = timeline[:keep_frames]
        _encode_frames(timeline, out, fps, work)
    _log(logger, event="stitched", segments=len(segments), mode=seam_mode)
    return out


def _progress(cb: Callable[[str, float], None] | None, stage: str, frac: float) -> None:
    if cb is None:
        return
    try:
        cb(stage, frac)
    except Exception:
        pass


def _transcode(src: Path, dst: Path, fps: int, settings: EncodeSettings) -> bool:
    _run("-i", str(src), *settings.ffmpeg_args(), "-r", str(fps), str(dst))
    return True


def _scale_lanczos(
    src: Path, dst: Path, width: int, height: int, fps: int, settings: EncodeSettings
) -> bool:
    _run(
        "-i", str(src), "-vf", f"scale={width}:{height}:flags=lanczos",
        *settings.ffmpeg_args(), "-r", str(fps), str(dst),
    )
    return True


def clamp_delivered(width: int, height: int) -> tuple[int, int]:
    """Even dims with the short side capped at MAX_SHORT_SIDE (aspect kept)."""
    short = min(width, height)
    if short > MAX_SHORT_SIDE:
        width, height = width * MAX_SHORT_SIDE / short, height * MAX_SHORT_SIDE / short
    return _even(width), _even(height)


def _fit_scaled(src_w: int, src_h: int, dst_w: int, dst_h: int, mode: str) -> tuple[int, int]:
    """Size before crop (trim: cover) or pad (pad: contain)."""
    if mode == "pad":
        ratio = min(dst_w / src_w, dst_h / src_h)
        return min(dst_w, round(src_w * ratio)), min(dst_h, round(src_h * ratio))
    ratio = max(dst_w / src_w, dst_h / src_h)
    return max(dst_w, math.ceil(src_w * ratio - 1e-9)), max(dst_h, math.ceil(src_h * ratio - 1e-9))


def _fit_filter(scaled: tuple[int, int], dst: tuple[int, int], mode: str) -> str:
    sw, sh = scaled
    dw, dh = dst
    scale = f"scale={sw}:{sh}:flags=lanczos"
    if mode == "pad":
        return f"{scale},pad={dw}:{dh}:(ow-iw)/2:(oh-ih)/2:color=black"
    return f"{scale},crop={dw}:{dh}"


def _fit_exact(
    src: Path,
    dst: Path,
    scaled: tuple[int, int],
    size: tuple[int, int],
    mode: str,
    fps: int,
    settings: EncodeSettings,
) -> bool:
    _run(
        "-i", str(src), "-vf", _fit_filter(scaled, size, mode),
        *settings.ffmpeg_args(), "-r", str(fps), str(dst),
    )
    return True


def _even_up(value: int) -> int:
    return value + (value % 2)


def _deliver_exact(
    clip: _Clip,
    work: Path,
    size: tuple[int, int],
    mode: str,
    engine: str,
    fps: int,
    logger: Any,
    applied: list[str],
    fallbacks: list[str],
    cancel_check: CancelCheck | None,
    settings: EncodeSettings,
) -> _Clip:
    src_w, src_h = _frame_size(clip.path, work)
    dst_w, dst_h = size
    if (src_w, src_h) == size:
        return clip
    scaled = _fit_scaled(src_w, src_h, dst_w, dst_h, mode)
    enlarges = scaled[0] > src_w and scaled[1] > src_h
    enlargement = max(scaled[0] / src_w, scaled[1] / src_h)
    lanczos_by_choice = engine != "off" and enlarges and enlargement < _ESRGAN_MIN_SCALE
    if engine != "off" and enlarges and not lanczos_by_choice:
        esrgan = work / "esrgan.mp4"
        target = (_even_up(scaled[0]), _even_up(scaled[1]))
        if _attempt(
            lambda: try_upscale(
                clip.path, esrgan, target[0], target[1], logger, settings=INTERMEDIATE
            ),
            esrgan,
        ):
            applied.append("esrgan")
            clip = _Clip(esrgan, INTERMEDIATE)
        else:
            fallbacks.append("esrgan:unavailable")
    _check(cancel_check)
    fitted = work / "fit.mp4"
    if _attempt(lambda: _fit_exact(clip.path, fitted, scaled, size, mode, fps, settings), fitted):
        if lanczos_by_choice:
            applied.append("lanczos")
        applied.append("fit")
        return _Clip(fitted, settings)
    fallbacks.append("fit:failed")
    return clip


def _attempt(fn: Callable[[], bool], dst: Path) -> bool:
    try:
        return bool(fn()) and dst.exists()
    except Exception:
        return False


def _upscale(
    clip: _Clip,
    work: Path,
    dims: tuple[int, int],
    fps: int,
    logger: Any,
    applied: list[str],
    fallbacks: list[str],
    cancel_check: CancelCheck | None,
    src_size: tuple[int, int],
    settings: EncodeSettings,
) -> _Clip:
    width, height = dims
    dst = work / "esrgan.mp4"
    if min(dims) / min(src_size) >= _ESRGAN_MIN_SCALE:
        if _attempt(
            lambda: try_upscale(clip.path, dst, width, height, logger, settings=settings), dst
        ):
            applied.append("esrgan")
            return _Clip(dst, settings)
        fallbacks.append("esrgan:unavailable")
        _check(cancel_check)
    dst = work / "lanczos.mp4"
    if _attempt(lambda: _scale_lanczos(clip.path, dst, width, height, fps, settings), dst):
        applied.append("lanczos")
        return _Clip(dst, settings)
    fallbacks.append("lanczos:failed")
    return clip


def _finish(clip: _Clip, out: Path, work: Path, fps: int, logger: Any) -> None:
    """Write ``out`` at delivered quality; a failed encode ships the better-quality clip."""
    source = clip.path
    if clip.settings != DELIVERED:
        encoded = work / "delivered.mp4"
        if _attempt(lambda: _transcode(clip.path, encoded, fps, DELIVERED), encoded):
            source = encoded
        else:
            _log(logger, event="delivery_encode_failed", source=str(clip.path))
    shutil.copyfile(source, out)


def apply_post(
    src: Path,
    out: Path,
    *,
    base_fps: int,
    output_fps: int,
    upscale_engine: str = "off",
    upscale_target: str = "1080p",
    logger: Any = None,
    on_progress: Callable[[str, float], None] | None = None,
    work_dir: Path | None = None,
    cancel_check: CancelCheck | None = None,
    output_width: int | None = None,
    output_height: int | None = None,
    fit_mode: str = "trim",
) -> PostResult:
    """Fit to the delivered size (ESRGAN only for real enlargements), then RIFE.

    cancel_check runs before every stage and may raise to abort.
    """
    applied: list[str] = []
    fallbacks: list[str] = []
    fps = base_fps
    out.parent.mkdir(parents=True, exist_ok=True)
    with _scratch(work_dir, "ltx25_post_") as work:
        clip = _Clip(src, INTERMEDIATE)
        upscale_settings = DELIVERED
        if output_fps > base_fps:
            upscale_settings = INTERMEDIATE

        if output_width and output_height:
            _check(cancel_check)
            _progress(on_progress, "upscale", 0.0)
            mode = fit_mode if fit_mode in FIT_MODES else "trim"
            size = clamp_delivered(output_width, output_height)
            clip = _deliver_exact(
                clip, work, size, mode, upscale_engine, fps, logger, applied, fallbacks,
                cancel_check, upscale_settings,
            )
            _progress(on_progress, "upscale", 1.0)
        elif upscale_engine != "off":
            _check(cancel_check)
            _progress(on_progress, "upscale", 0.0)
            short_side = min(
                UPSCALE_TARGETS.get(upscale_target, UPSCALE_TARGETS["1080p"]), MAX_SHORT_SIDE
            )
            src_w, src_h = _frame_size(clip.path, work)
            dims = fit_dims(src_w, src_h, short_side)
            if dims == (src_w, src_h):
                _log(logger, event="upscale_skipped", width=src_w, height=src_h, target=short_side)
            else:
                clip = _upscale(
                    clip, work, dims, fps, logger, applied, fallbacks, cancel_check,
                    (src_w, src_h), upscale_settings,
                )
            _progress(on_progress, "upscale", 1.0)

        if output_fps > base_fps:
            _check(cancel_check)
            _progress(on_progress, "rife", 0.0)
            dst = work / "rife.mp4"
            if _attempt(lambda: try_interpolate(clip.path, dst, base_fps, output_fps, logger), dst):
                clip, fps = _Clip(dst, DELIVERED), output_fps
                applied.append("rife")
            else:
                fallbacks.append("rife:unavailable")
            _progress(on_progress, "rife", 1.0)

        _check(cancel_check)
        _finish(clip, out, work, fps, logger)
        final_w, final_h = _frame_size(out, work)
    _log(logger, event="post_done", applied=applied, fallbacks=fallbacks)
    return PostResult(out, fps, final_w, final_h, tuple(applied), tuple(fallbacks))
