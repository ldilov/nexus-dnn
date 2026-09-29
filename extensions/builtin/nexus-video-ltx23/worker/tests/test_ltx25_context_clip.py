"""GPU-free tests for `ltx25_native.encode_context_clip` (frame pick, crop, tiling)."""

from __future__ import annotations

from pathlib import Path

import pytest

from ltx_video_worker import ltx25_native as N

_LEVEL_STEP = 12
_TOTAL_FRAMES = 17
_LONG_CONTEXT = 73


@pytest.fixture(autouse=True)
def _cpu_only(monkeypatch):
    monkeypatch.setattr(N, "_resolve_device", lambda: "cpu")


class _Log:
    def __init__(self):
        self.events: list = []

    def info(self, event, **k):
        self.events.append((event, k))


class _FakeEncoder:
    def __init__(self):
        self.plain: list = []
        self.tiled: list = []

    def _latent(self, video):
        import torch

        frames = video.shape[2]
        return torch.zeros(1, 128, 1 + (frames - 1) // 8, video.shape[3] // 32, video.shape[4] // 32)

    def __call__(self, video):
        self.plain.append(video)
        return self._latent(video)

    def tiled_encode(self, video, tiling_config):
        self.tiled.append((video, tiling_config))
        return self._latent(video)


def _write_mp4(path: Path, width: int, height: int, total: int = _TOTAL_FRAMES) -> None:
    import av
    import numpy as np

    with av.open(str(path), "w") as out:
        stream = out.add_stream("mpeg4", rate=24)
        stream.width, stream.height, stream.pix_fmt = width, height, "yuv420p"
        for i in range(total):
            level = min(10 + _LEVEL_STEP * i, 255)
            arr = np.full((height, width, 3), level, dtype=np.uint8)
            for packet in stream.encode(av.VideoFrame.from_ndarray(arr, format="rgb24")):
                out.mux(packet)
        for packet in stream.encode():
            out.mux(packet)


def _encode(monkeypatch, tmp_path, width, height, frames=9, total=_TOTAL_FRAMES, logger=None, **kw):
    enc = _FakeEncoder()
    monkeypatch.setattr(N, "_load_video_encoder", lambda vae, device: enc)
    mp4 = tmp_path / "prev.mp4"
    _write_mp4(mp4, width, height, total)
    geometry = {"width": width, "height": height, "num_frames": 33, "frame_rate": 24}
    latent = N.encode_context_clip(Path("vae"), mp4, geometry, frames, logger or _Log(), **kw)
    return enc, latent


def _first_level(pixels) -> float:
    return float((pixels[0, :, 0].float().mean() + 1.0) * 127.5)


def test_the_last_context_frames_are_selected(monkeypatch, tmp_path):
    enc, latent = _encode(monkeypatch, tmp_path, 128, 64)

    (pixels,) = enc.plain
    assert pixels.shape[2] == 9
    expected = 10 + _LEVEL_STEP * (_TOTAL_FRAMES - 9)
    assert _first_level(pixels) == pytest.approx(expected, abs=_LEVEL_STEP / 2)
    assert latent.shape[2] == 2


def test_width_above_832_takes_the_tiled_path(monkeypatch, tmp_path):
    enc, _ = _encode(monkeypatch, tmp_path, 896, 64, tiling="width")

    assert enc.plain == []
    ((_, cfg),) = enc.tiled
    assert (cfg.width.tile_size, cfg.width.overlap) == (832, 128)


def test_width_at_or_below_832_is_not_tiled(monkeypatch, tmp_path):
    enc, _ = _encode(monkeypatch, tmp_path, 832, 64, tiling="width")

    assert enc.tiled == [] and len(enc.plain) == 1


def _encode_long(monkeypatch, tmp_path, width, **kw):
    return _encode(
        monkeypatch, tmp_path, width, 64, frames=_LONG_CONTEXT, total=_LONG_CONTEXT + 8, **kw
    )


def test_temporal_is_the_default_above_49_frames(monkeypatch, tmp_path):
    enc, _ = _encode_long(monkeypatch, tmp_path, 896)

    assert enc.plain == []
    ((_, cfg),) = enc.tiled
    assert (cfg.frames.tile_size, cfg.frames.overlap) == (48, 16)
    assert cfg.width.tile_size == 0


def test_temporal_at_or_below_49_frames_is_plain(monkeypatch, tmp_path):
    enc, _ = _encode(monkeypatch, tmp_path, 896, 64, frames=9, tiling="temporal")

    assert enc.tiled == [] and len(enc.plain) == 1


def test_temporal_threshold_edges_are_pinned(monkeypatch, tmp_path):
    plain, _ = _encode(monkeypatch, tmp_path, 128, 64, frames=49, total=57)
    tiled, _ = _encode(monkeypatch, tmp_path, 128, 64, frames=57, total=65)

    assert plain.tiled == [] and len(plain.plain) == 1
    ((_, cfg),) = tiled.tiled
    assert (cfg.frames.tile_size, cfg.frames.overlap) == (48, 16)


def test_logged_tiling_is_the_effective_mode(monkeypatch, tmp_path):
    plain_log, tiled_log = _Log(), _Log()
    _encode(monkeypatch, tmp_path, 128, 64, frames=9, logger=plain_log)
    _encode(monkeypatch, tmp_path, 128, 64, frames=57, total=65, logger=tiled_log)

    assert plain_log.events[-1][1]["tiling"] == "none"
    assert tiled_log.events[-1][1]["tiling"] == "temporal"


def test_width_mode_keeps_832_128_for_a_long_context(monkeypatch, tmp_path):
    enc, _ = _encode_long(monkeypatch, tmp_path, 896, tiling="width")

    ((_, cfg),) = enc.tiled
    assert (cfg.width.tile_size, cfg.width.overlap) == (832, 128)
    assert cfg.frames.tile_size == 0


def test_frames_are_cover_cropped_to_the_geometry(monkeypatch, tmp_path):
    enc = _FakeEncoder()
    monkeypatch.setattr(N, "_load_video_encoder", lambda vae, device: enc)
    mp4 = tmp_path / "prev.mp4"
    _write_mp4(mp4, 128, 64)
    geometry = {"width": 64, "height": 64, "num_frames": 33, "frame_rate": 24}

    N.encode_context_clip(Path("vae"), mp4, geometry, 9, _Log())

    assert tuple(enc.plain[0].shape[3:]) == (64, 64)


def test_a_clip_shorter_than_the_context_is_rejected(monkeypatch, tmp_path):
    with pytest.raises(RuntimeError, match="frames"):
        _encode(monkeypatch, tmp_path, 128, 64, frames=25)


def test_a_wrong_latent_frame_count_is_rejected(monkeypatch, tmp_path):
    import torch

    enc = _FakeEncoder()
    monkeypatch.setattr(enc, "_latent", lambda video: torch.zeros(1, 128, 5, 2, 4))
    monkeypatch.setattr(N, "_load_video_encoder", lambda vae, device: enc)
    mp4 = tmp_path / "prev.mp4"
    _write_mp4(mp4, 128, 64)

    with pytest.raises(RuntimeError, match="latent frames"):
        N.encode_context_clip(
            Path("vae"), mp4, {"width": 128, "height": 64, "num_frames": 33, "frame_rate": 24}, 9, _Log()
        )
