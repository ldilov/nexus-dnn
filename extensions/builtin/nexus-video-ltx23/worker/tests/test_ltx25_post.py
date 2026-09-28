"""LTX-2.5 post-processing: tail frame, stitching, RIFE/ESRGAN/aspect-fit."""

from __future__ import annotations

import re
import shutil
import subprocess
from pathlib import Path

import pytest

from ltx_video_worker import ltx25_post as post

FFMPEG = shutil.which("ffmpeg")
pytestmark = pytest.mark.skipif(FFMPEG is None, reason="ffmpeg not on PATH")

W, H, FPS = 64, 48, 8


def _make_clip(path: Path, color: str, frames: int, w: int = W, h: int = H) -> Path:
    subprocess.run(
        [FFMPEG, "-nostdin", "-loglevel", "error", "-y", "-f", "lavfi", "-i",
         f"color=c={color}:s={w}x{h}:r={FPS}", "-frames:v", str(frames),
         "-c:v", "libx264", "-pix_fmt", "yuv420p", str(path)],
        check=True,
    )
    return path


def _count(path: Path) -> int:
    proc = subprocess.run(
        [FFMPEG, "-nostdin", "-i", str(path), "-map", "0:v:0", "-c", "copy",
         "-f", "null", "-"],
        capture_output=True, text=True,
    )
    return int(re.findall(r"frame=\s*(\d+)", proc.stderr)[-1])


def _size(path: Path) -> tuple[int, int]:
    proc = subprocess.run(
        [FFMPEG, "-nostdin", "-i", str(path)], capture_output=True, text=True
    )
    m = re.search(r"Video:.*?, (\d{2,5})x(\d{2,5})", proc.stderr)
    assert m
    return int(m.group(1)), int(m.group(2))


def _mean_rgb(png: Path) -> tuple[float, float, float]:
    from PIL import Image
    import numpy as np

    arr = np.asarray(Image.open(png).convert("RGB"), dtype=float)
    return tuple(arr.reshape(-1, 3).mean(axis=0))


def test_extract_tail_frame_writes_last_frame_colour(tmp_path: Path) -> None:
    clip = tmp_path / "a.mp4"
    subprocess.run(
        [FFMPEG, "-nostdin", "-loglevel", "error", "-y", "-f", "lavfi", "-i",
         f"color=c=red:s={W}x{H}:r={FPS}:d=1", "-f", "lavfi", "-i",
         f"color=c=blue:s={W}x{H}:r={FPS}:d=1",
         "-filter_complex", "[0][1]concat=n=2:v=1:a=0", "-c:v", "libx264",
         "-pix_fmt", "yuv420p", str(clip)],
        check=True,
    )
    out = post.extract_tail_frame(clip, tmp_path / "tail.png")
    assert out == tmp_path / "tail.png" and out.exists()
    r, _g, b = _mean_rgb(out)
    assert b > r


def test_stitch_cut_drops_first_frame_of_later_segments(tmp_path: Path) -> None:
    segs = [_make_clip(tmp_path / f"s{i}.mp4", c, 10)
            for i, c in enumerate(["red", "green", "blue"])]
    out = post.stitch_segments(segs, tmp_path / "o.mp4", fps=FPS, seam_mode="cut")
    assert _count(out) == 30 - 2
    assert _size(out) == (W, H)


def test_stitch_rife_bridge_keeps_total_frame_count(tmp_path: Path) -> None:
    segs = [_make_clip(tmp_path / f"s{i}.mp4", c, 10) for i, c in enumerate(["red", "blue"])]
    out = post.stitch_segments(segs, tmp_path / "o.mp4", fps=FPS, seam_mode="rife_bridge")
    assert _count(out) == 20 - 3 + 3


def test_stitch_single_segment_is_identity_count(tmp_path: Path) -> None:
    seg = _make_clip(tmp_path / "s.mp4", "red", 10)
    out = post.stitch_segments([seg], tmp_path / "o.mp4", fps=FPS)
    assert _count(out) == 10


def test_color_lock_moves_segment_toward_reference(tmp_path: Path) -> None:
    from PIL import Image

    ref = tmp_path / "ref.png"
    Image.new("RGB", (W, H), (255, 0, 0)).save(ref)
    segs = [_make_clip(tmp_path / "s0.mp4", "red", 6), _make_clip(tmp_path / "s1.mp4", "blue", 6)]
    plain = post.stitch_segments(segs, tmp_path / "p.mp4", fps=FPS)
    locked = post.stitch_segments(
        segs, tmp_path / "l.mp4", fps=FPS, color_lock=True, reference_png=ref
    )
    tail_plain = post.extract_tail_frame(plain, tmp_path / "tp.png")
    tail_locked = post.extract_tail_frame(locked, tmp_path / "tl.png")
    assert _mean_rgb(tail_locked)[0] > _mean_rgb(tail_plain)[0] + 50


def test_apply_post_passthrough_when_nothing_requested(tmp_path: Path) -> None:
    src = _make_clip(tmp_path / "s.mp4", "red", 8)
    res = post.apply_post(src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS)
    assert res.applied == () and res.fallbacks == ()
    assert res.path.exists() and res.fps == FPS and (res.width, res.height) == (W, H)
    assert _count(res.path) == 8


def test_upscale_targets_are_short_side_classes() -> None:
    assert post.UPSCALE_TARGETS == {"1080p": 1080, "1440p": 1440, "2160p": 2160}


# Mirrored in web/tests/unit/output_frame.test.ts (upscaleDims).
@pytest.mark.parametrize(
    "w, h, target, expected",
    [
        (1536, 896, "1080p", (1852, 1080)),
        (1536, 896, "1440p", (2468, 1440)),
        (1536, 896, "2160p", (3702, 2160)),
        (896, 1536, "1080p", (1080, 1852)),
        (896, 1536, "1440p", (1440, 2468)),
        (896, 1536, "2160p", (2160, 3702)),
        (1216, 512, "1080p", (2566, 1080)),
        (768, 768, "1440p", (1440, 1440)),
        (1152, 1152, "1080p", (1152, 1152)),
        (1152, 1152, "1440p", (1440, 1440)),
        (1344, 1024, "1080p", (1418, 1080)),
    ],
)
def test_fit_dims_short_side_vectors(
    w: int, h: int, target: str, expected: tuple[int, int]
) -> None:
    assert post.fit_dims(w, h, post.UPSCALE_TARGETS[target]) == expected


def test_apply_post_never_downscales(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    def must_not_run(*a: object, **k: object) -> bool:
        raise AssertionError("upscale ran on a frame already above the target")

    monkeypatch.setattr(post, "try_upscale", must_not_run)
    monkeypatch.setattr(post, "_scale_lanczos", must_not_run)
    src = _make_clip(tmp_path / "s.mp4", "red", 4, w=1152, h=1152)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        upscale_engine="realesrgan", upscale_target="1080p",
    )
    assert (res.width, res.height) == (1152, 1152)
    assert res.applied == () and res.fallbacks == ()


def test_apply_post_missing_binaries_record_fallbacks_and_do_not_raise(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(post, "try_interpolate", lambda *a, **k: False)
    monkeypatch.setattr(post, "try_upscale", lambda *a, **k: False)
    src = _make_clip(tmp_path / "s.mp4", "red", 8)
    seen: list[str] = []
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=8, output_fps=16,
        upscale_engine="realesrgan", upscale_target="1080p",
        on_progress=lambda stage, f: seen.append(stage),
    )
    assert any(f.startswith("rife") for f in res.fallbacks)
    assert any(f.startswith("esrgan") for f in res.fallbacks)
    assert res.fps == 8 and res.path.exists()
    assert res.height == 1080 and res.width % 2 == 0
    assert "rife" in seen and "upscale" in seen


def test_apply_post_swallows_exceptions_from_helpers(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    def boom(*a: object, **k: object) -> bool:
        raise RuntimeError("no binary")

    monkeypatch.setattr(post, "try_interpolate", boom)
    monkeypatch.setattr(post, "try_upscale", boom)
    src = _make_clip(tmp_path / "s.mp4", "red", 8)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=8, output_fps=16, upscale_engine="realesrgan"
    )
    assert len(res.fallbacks) >= 2 and res.path.exists()


def test_apply_post_success_paths_are_recorded(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    def fake_interp(src: Path, dst: Path, base: int, target: int, logger: object = None) -> bool:
        shutil.copyfile(src, dst)
        return True

    def fake_up(src: Path, dst: Path, tw: int, th: int, logger: object = None) -> bool:
        shutil.copyfile(src, dst)
        return True

    monkeypatch.setattr(post, "try_interpolate", fake_interp)
    monkeypatch.setattr(post, "try_upscale", fake_up)
    src = _make_clip(tmp_path / "s.mp4", "red", 8)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=8, output_fps=16, upscale_engine="realesrgan"
    )
    assert res.applied[0] == "rife" and "esrgan" in res.applied
    assert res.fps == 16 and res.fallbacks == ()


def _rife_like(colors_by_frame: list[str] | None = None):
    """Fake `try_interpolate` behaving like the RIFE binary: n_out = round(2*t/b)."""

    def fake(src: Path, dst: Path, base: int, target: int, logger: object = None) -> bool:
        n_out = max(2, round(2 * target / base))
        subprocess.run(
            [FFMPEG, "-nostdin", "-loglevel", "error", "-y", "-f", "lavfi", "-i",
             f"color=c=green:s={W}x{H}:r={FPS}", "-frames:v", str(n_out),
             "-c:v", "libx264", "-pix_fmt", "yuv420p", str(dst)],
            check=True,
        )
        return True

    return fake


def test_rife_bridge_uses_rife_frames_and_reports_no_fallback(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(post, "try_interpolate", _rife_like())
    segs = [_make_clip(tmp_path / f"s{i}.mp4", c, 10) for i, c in enumerate(["red", "blue"])]
    fb: list[str] = []
    out = post.stitch_segments(
        segs, tmp_path / "o.mp4", fps=FPS, seam_mode="rife_bridge", fallbacks=fb
    )
    assert fb == []
    assert _count(out) == 20 - 3 + 3


def test_rife_bridge_records_the_linear_fallback(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(post, "try_interpolate", lambda *a, **k: False)
    segs = [_make_clip(tmp_path / f"s{i}.mp4", c, 10) for i, c in enumerate(["red", "blue"])]
    fb: list[str] = []
    post.stitch_segments(segs, tmp_path / "o.mp4", fps=FPS, seam_mode="rife_bridge", fallbacks=fb)
    assert fb == ["bridge:linear"]


def test_stitch_works_under_the_work_dir_and_cleans_up(tmp_path: Path) -> None:
    segs = [_make_clip(tmp_path / f"s{i}.mp4", c, 6) for i, c in enumerate(["red", "blue"])]
    work = tmp_path / "wd" / "stitch"
    seen: list[Path] = []
    orig = post._decode_frames

    def spy(mp4: Path, outdir: Path) -> list[Path]:
        seen.append(outdir)
        return orig(mp4, outdir)

    post._decode_frames = spy  # type: ignore[assignment]
    try:
        out = post.stitch_segments(segs, tmp_path / "o.mp4", fps=FPS, work_dir=work)
    finally:
        post._decode_frames = orig  # type: ignore[assignment]
    assert out.exists() and seen and all(work in p.parents for p in seen)
    assert not list(work.rglob("*.png"))


def test_stitch_does_not_copy_frames_into_the_sequence(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    def no_copy(*a: object, **k: object) -> None:
        raise AssertionError("frames must be linked, not copied")

    monkeypatch.setattr(post.shutil, "copyfile", no_copy)
    segs = [_make_clip(tmp_path / "s.mp4", "red", 6)]
    out = post.stitch_segments(segs, tmp_path / "o.mp4", fps=FPS, work_dir=tmp_path / "w")
    assert _count(out) == 6


def test_stitch_stops_between_segments_when_cancelled(tmp_path: Path) -> None:
    segs = [_make_clip(tmp_path / f"s{i}.mp4", "red", 4) for i in range(3)]
    calls: list[int] = []

    class Stop(Exception):
        pass

    def check() -> None:
        calls.append(1)
        if len(calls) >= 2:
            raise Stop

    with pytest.raises(Stop):
        post.stitch_segments(segs, tmp_path / "o.mp4", fps=FPS, cancel_check=check)
    assert not (tmp_path / "o.mp4").exists()


def test_apply_post_checks_cancel_before_every_stage(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(post, "try_interpolate", lambda *a, **k: False)
    monkeypatch.setattr(post, "try_upscale", lambda *a, **k: False)
    src = _make_clip(tmp_path / "s.mp4", "red", 8)
    stages: list[str] = []

    class Stop(Exception):
        pass

    def check() -> None:
        stages.append("check")
        if len(stages) == 2:
            raise Stop

    with pytest.raises(Stop):
        post.apply_post(
            src, tmp_path / "o.mp4", base_fps=8, output_fps=16,
            upscale_engine="realesrgan", cancel_check=check,
        )
    assert len(stages) == 2
    assert not (tmp_path / "o.mp4").exists()


def test_apply_post_uses_and_cleans_the_work_dir(tmp_path: Path) -> None:
    src = _make_clip(tmp_path / "s.mp4", "red", 8)
    work = tmp_path / "wd" / "post"
    post.apply_post(src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS, work_dir=work)
    assert not list(work.rglob("*.mp4")) and not list(work.rglob("*.png"))
