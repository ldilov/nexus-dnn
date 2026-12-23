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
    def fake_interp(src: Path, dst: Path, base: int, target: int, logger: object = None, **kw) -> bool:
        shutil.copyfile(src, dst)
        return True

    def fake_up(src: Path, dst: Path, tw: int, th: int, logger: object = None, **kw) -> bool:
        shutil.copyfile(src, dst)
        return True

    monkeypatch.setattr(post, "try_interpolate", fake_interp)
    monkeypatch.setattr(post, "try_upscale", fake_up)
    src = _make_clip(tmp_path / "s.mp4", "red", 8)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=8, output_fps=16, upscale_engine="realesrgan"
    )
    assert res.applied == ("esrgan", "rife")
    assert res.fps == 16 and res.fallbacks == ()


def _rife_like(colors_by_frame: list[str] | None = None):
    """Fake `try_interpolate` behaving like the RIFE binary: n_out = round(2*t/b)."""

    def fake(src: Path, dst: Path, base: int, target: int, logger: object = None, **kw) -> bool:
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
    segs = [_make_clip(tmp_path / f"{i}.mp4", "red", 6) for i in range(2)]
    out = post.stitch_segments(segs, tmp_path / "o.mp4", fps=FPS, work_dir=tmp_path / "w")
    assert _count(out) == 11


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


def _colour_at(mp4: Path, tmp: Path, x: int, y: int) -> tuple[int, int, int]:
    from PIL import Image

    png = tmp / "px.png"
    subprocess.run(
        [FFMPEG, "-nostdin", "-loglevel", "error", "-y", "-i", str(mp4), "-frames:v", "1", str(png)],
        check=True,
    )
    return Image.open(png).convert("RGB").getpixel((x, y))


def test_stitch_keep_frames_trims_the_end_of_the_timeline(tmp_path: Path) -> None:
    segs = [_make_clip(tmp_path / f"{i}.mp4", "red", 9) for i in range(3)]
    full = post.stitch_segments(segs, tmp_path / "f.mp4", fps=FPS)
    cut = post.stitch_segments(segs, tmp_path / "c.mp4", fps=FPS, keep_frames=20)
    assert _count(full) == 9 + 8 + 8 and _count(cut) == 20


def test_stitch_keep_frames_larger_than_timeline_is_a_no_op(tmp_path: Path) -> None:
    seg = _make_clip(tmp_path / "s.mp4", "red", 9)
    out = post.stitch_segments([seg], tmp_path / "o.mp4", fps=FPS, keep_frames=500)
    assert _count(out) == 9


def test_stitch_trim_does_not_touch_stored_raw_clips(tmp_path: Path) -> None:
    seg = _make_clip(tmp_path / "s.mp4", "red", 9)
    before = seg.read_bytes()
    post.stitch_segments([seg], tmp_path / "o.mp4", fps=FPS, keep_frames=4)
    assert seg.read_bytes() == before and _count(seg) == 9


def test_trim_before_rife_keeps_the_exact_frame_count(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setattr(post, "try_interpolate", _rife_like())
    segs = [_make_clip(tmp_path / f"{i}.mp4", "red", 9) for i in range(2)]
    stitched = post.stitch_segments(segs, tmp_path / "s.mp4", fps=FPS, keep_frames=10)
    res = post.apply_post(stitched, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS * 2)
    assert _count(stitched) == 10 and "rife" in res.applied


def test_exact_smaller_size_uses_lanczos_crop_and_never_esrgan(tmp_path: Path, monkeypatch) -> None:
    def no_esrgan(*a: object, **k: object) -> bool:
        raise AssertionError("ESRGAN ran for a smaller delivered size")

    monkeypatch.setattr(post, "try_upscale", no_esrgan)
    src = _make_clip(tmp_path / "s.mp4", "red", 4, w=160, h=96)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        upscale_engine="realesrgan", output_width=128, output_height=72, fit_mode="trim",
    )
    assert (res.width, res.height) == (128, 72) and res.fallbacks == ()
    assert _size(res.path) == (128, 72) and _count(res.path) == 4


def test_larger_delivered_size_runs_esrgan_at_cover_dims_then_crops(
    tmp_path: Path, monkeypatch
) -> None:
    calls: list[tuple[int, int]] = []

    def fake_up(src: Path, dst: Path, tw: int, th: int, logger: object = None, **kw) -> bool:
        calls.append((tw, th))
        _make_clip(dst, "red", 4, w=tw, h=th)
        return True

    monkeypatch.setattr(post, "try_upscale", fake_up)
    src = _make_clip(tmp_path / "s.mp4", "red", 4, w=80, h=48)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        upscale_engine="realesrgan", output_width=120, output_height=68, fit_mode="trim",
    )
    assert calls == [(120, 72)]
    assert (res.width, res.height) == (120, 68) and res.applied == ("esrgan", "fit")


def test_esrgan_missing_falls_back_to_lanczos_and_records_it(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setattr(post, "try_upscale", lambda *a, **k: False)
    src = _make_clip(tmp_path / "s.mp4", "red", 4, w=80, h=48)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        upscale_engine="realesrgan", output_width=120, output_height=68,
    )
    assert res.fallbacks == ("esrgan:unavailable",)
    assert (res.width, res.height) == (120, 68)


def test_engine_off_upscales_with_lanczos_only(tmp_path: Path, monkeypatch) -> None:
    def no_esrgan(*a: object, **k: object) -> bool:
        raise AssertionError("ESRGAN ran with the engine off")

    monkeypatch.setattr(post, "try_upscale", no_esrgan)
    src = _make_clip(tmp_path / "s.mp4", "red", 4, w=96, h=56)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        output_width=120, output_height=68,
    )
    assert (res.width, res.height) == (120, 68) and res.applied == ("fit",)


def test_pad_mode_contains_and_adds_black_bars(tmp_path: Path) -> None:
    src = _make_clip(tmp_path / "s.mp4", "white", 4, w=96, h=160)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        output_width=108, output_height=192, fit_mode="pad",
    )
    assert _size(res.path) == (108, 192)
    assert sum(_colour_at(res.path, tmp_path, 54, 1)) < 60
    assert sum(_colour_at(res.path, tmp_path, 54, 96)) > 600


def test_trim_mode_fills_the_frame_without_bars(tmp_path: Path) -> None:
    src = _make_clip(tmp_path / "s.mp4", "white", 4, w=96, h=160)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        output_width=108, output_height=192, fit_mode="trim",
    )
    assert _size(res.path) == (108, 192)
    assert sum(_colour_at(res.path, tmp_path, 54, 1)) > 600


def test_fit_scaled_matches_the_spec_vectors() -> None:
    assert post._fit_scaled(1536, 896, 1920, 1080, "trim") == (1920, 1120)
    assert post._fit_scaled(896, 1536, 1080, 1920, "pad") == (1080, 1851)


def test_clamp_delivered_caps_short_side_and_keeps_even() -> None:
    assert post.clamp_delivered(3840, 2160) == (2560, 1440)
    assert post.clamp_delivered(1920, 1080) == (1920, 1080)
    assert all(v % 2 == 0 for v in post.clamp_delivered(2561, 1441))


def test_legacy_2160p_target_is_clamped_to_1440(tmp_path: Path, monkeypatch) -> None:
    seen: list[tuple[int, int]] = []

    def fake_up(src: Path, dst: Path, tw: int, th: int, logger: object = None, **kw) -> bool:
        seen.append((tw, th))
        return False

    monkeypatch.setattr(post, "try_upscale", fake_up)
    monkeypatch.setattr(post, "_scale_lanczos", lambda *a, **k: True)
    src = _make_clip(tmp_path / "s.mp4", "red", 2, w=1152, h=896)
    post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        upscale_engine="realesrgan", upscale_target="2160p",
    )
    assert seen and min(seen[0]) == 1440


def test_exact_size_cancel_is_checked_before_the_fit_stage(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setattr(post, "try_upscale", lambda *a, **k: False)
    src = _make_clip(tmp_path / "s.mp4", "red", 2, w=80, h=48)
    calls = {"n": 0}

    def check() -> None:
        calls["n"] += 1
        if calls["n"] >= 2:
            raise RuntimeError("cancelled")

    monkeypatch.setattr(post, "_fit_exact", lambda *a, **k: pytest.fail("fit ran after cancel"))
    with pytest.raises(RuntimeError, match="cancelled"):
        post.apply_post(
            src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
            upscale_engine="realesrgan", output_width=120, output_height=68, cancel_check=check,
        )
    assert not (tmp_path / "o.mp4").exists()


def test_pad_that_shrinks_the_frame_never_runs_esrgan(tmp_path: Path, monkeypatch) -> None:
    calls: list[object] = []
    monkeypatch.setattr(post, "try_upscale", lambda *a, **k: calls.append(a) or False)
    src = _make_clip(tmp_path / "s.mp4", "red", 2, w=96, h=160)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        upscale_engine="realesrgan", output_width=200, output_height=100, fit_mode="pad",
    )
    assert _size(res.path) == (200, 100) and res.applied == ("fit",) and not calls


def _record_stages(monkeypatch, esrgan_calls: list[tuple[int, int]], order: list[str]) -> None:
    def fake_up(src: Path, dst: Path, tw: int, th: int, logger: object = None, **kw) -> bool:
        esrgan_calls.append((tw, th))
        order.append("esrgan")
        _make_clip(dst, "red", 4, w=tw, h=th)
        return True

    def fake_rife(src: Path, dst: Path, base: int, target: int, logger: object = None, **kw) -> bool:
        order.append(f"rife@{_size(src)[0]}x{_size(src)[1]}")
        shutil.copyfile(src, dst)
        return True

    monkeypatch.setattr(post, "try_upscale", fake_up)
    monkeypatch.setattr(post, "try_interpolate", fake_rife)


def test_rife_runs_after_the_fit_at_the_delivered_size(tmp_path: Path, monkeypatch) -> None:
    calls: list[tuple[int, int]] = []
    order: list[str] = []
    _record_stages(monkeypatch, calls, order)
    src = _make_clip(tmp_path / "s.mp4", "red", 4, w=80, h=48)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS * 2,
        upscale_engine="realesrgan", output_width=120, output_height=68,
    )
    assert order == ["esrgan", "rife@120x68"]
    assert res.applied == ("esrgan", "fit", "rife") and res.fps == FPS * 2


def test_low_enlargement_uses_lanczos_not_esrgan_and_records_no_fallback(
    tmp_path: Path, monkeypatch
) -> None:
    calls: list[tuple[int, int]] = []
    _record_stages(monkeypatch, calls, [])
    src = _make_clip(tmp_path / "s.mp4", "red", 4, w=56, h=96)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        upscale_engine="realesrgan", output_width=68, output_height=120, fit_mode="trim",
    )
    assert not calls and res.fallbacks == ()
    assert res.applied == ("lanczos", "fit") and _size(res.path) == (68, 120)


def test_enlargement_at_the_threshold_still_runs_esrgan(tmp_path: Path, monkeypatch) -> None:
    calls: list[tuple[int, int]] = []
    _record_stages(monkeypatch, calls, [])
    src = _make_clip(tmp_path / "s.mp4", "red", 4, w=48, h=80)
    post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        upscale_engine="realesrgan", output_width=72, output_height=120, fit_mode="trim",
    )
    assert calls == [(72, 120)]


def test_legacy_low_enlargement_skips_esrgan(tmp_path: Path, monkeypatch) -> None:
    calls: list[tuple[int, int]] = []
    _record_stages(monkeypatch, calls, [])
    monkeypatch.setattr(post, "_scale_lanczos", lambda s, d, *_: shutil.copyfile(s, d) or True)
    src = _make_clip(tmp_path / "s.mp4", "red", 2, w=1152, h=896)
    res = post.apply_post(
        src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS,
        upscale_engine="realesrgan", upscale_target="1080p",
    )
    assert not calls and res.applied == ("lanczos",) and res.fallbacks == ()


def test_cancel_is_checked_before_rife_after_the_fit(tmp_path: Path, monkeypatch) -> None:
    order: list[str] = []
    _record_stages(monkeypatch, [], order)
    src = _make_clip(tmp_path / "s.mp4", "red", 4, w=80, h=48)
    calls = {"n": 0}

    def check() -> None:
        calls["n"] += 1
        if calls["n"] == 3:
            raise RuntimeError("cancelled")

    with pytest.raises(RuntimeError, match="cancelled"):
        post.apply_post(
            src, tmp_path / "o.mp4", base_fps=FPS, output_fps=FPS * 2,
            upscale_engine="realesrgan", output_width=120, output_height=68, cancel_check=check,
        )
    assert order == ["esrgan"]
