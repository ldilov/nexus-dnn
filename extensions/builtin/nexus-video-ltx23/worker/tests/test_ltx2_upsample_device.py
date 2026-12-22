"""Latent upsampling on the GPU, with the CPU as the fallback."""

from __future__ import annotations

from types import SimpleNamespace

import pytest

torch = pytest.importorskip("torch")

from ltx_video_worker import ltx2_upsampler as ups  # noqa: E402


class _Log:
    def __init__(self) -> None:
        self.warnings: list[str] = []

    def info(self, *_args, **_kwargs) -> None:
        pass

    def warning(self, event, **_kwargs) -> None:
        self.warnings.append(event)


class _Movable:
    def __init__(self) -> None:
        self.moves: list[str] = []

    def to(self, device):
        self.moves.append(str(device))
        return self


def _run(monkeypatch, failure=None, log=None):
    upsampler, statistics = _Movable(), _Movable()
    attempts: list[str] = []

    def upsample(grid, encoder, model):
        attempts.append(model.moves[-1])
        if failure is not None and len(attempts) == 1:
            raise failure
        return grid * 2

    monkeypatch.setattr(ups, "upsample_grid_latent", upsample)
    encoder = SimpleNamespace(per_channel_statistics=statistics)
    result = None
    error = None
    try:
        result = ups.upsample_on_device(
            torch.ones(1), encoder, upsampler, "cuda", log or _Log()
        )
    except RuntimeError as exc:
        error = exc
    return result, error, attempts, upsampler.moves[-1], statistics.moves[-1]


def test_upsamples_on_the_device_and_returns_everything_to_the_cpu(monkeypatch) -> None:
    result, error, attempts, upsampler_at, statistics_at = _run(monkeypatch)
    assert error is None
    assert result.item() == 2 and result.device.type == "cpu"
    assert attempts == ["cuda"]
    assert (upsampler_at, statistics_at) == ("cpu", "cpu")


@pytest.mark.parametrize(
    "failure",
    [torch.cuda.OutOfMemoryError("full"), RuntimeError("CUDA error: out of memory")],
)
def test_out_of_memory_repeats_the_upsample_on_the_cpu(monkeypatch, failure) -> None:
    log = _Log()
    result, error, attempts, _, _ = _run(monkeypatch, failure, log)
    assert log.warnings == ["ltx2.latent_upsample_on_cpu"]
    assert error is None
    assert result.item() == 2
    assert attempts == ["cuda", "cpu"]


def test_other_failures_surface_and_still_free_the_device(monkeypatch) -> None:
    _, error, attempts, upsampler_at, statistics_at = _run(monkeypatch, RuntimeError("bad shape"))
    assert str(error) == "bad shape"
    assert attempts == ["cuda"]
    assert (upsampler_at, statistics_at) == ("cpu", "cpu")
