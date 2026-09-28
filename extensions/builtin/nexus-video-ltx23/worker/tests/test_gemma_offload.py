"""GPU-free tests for the bounded-VRAM Gemma placement."""

from __future__ import annotations


import pytest

torch = pytest.importorskip("torch")

from ltx_video_worker import gemma_offload as G  # noqa: E402
from ltx_video_worker import ltx25_native as N  # noqa: E402

CPU = torch.device("cpu")
GIB = 1024**3


class _Stack(torch.nn.Module):
    def __init__(self, n=6):
        super().__init__()
        torch.manual_seed(0)
        self.embed = torch.nn.Embedding(11, 8)
        self.layers = torch.nn.ModuleList(torch.nn.Linear(8, 8) for _ in range(n))
        self.norm = torch.nn.LayerNorm(8)

    def forward(self, ids):
        h = self.embed(ids)
        for layer in self.layers:
            h = layer(h)
        return self.norm(h)


def _hooked(model):
    return [hasattr(layer, "_hf_hook") for layer in model.layers]


def test_resident_count_honoured_and_rest_hooked():
    model = _Stack()
    assert G.place_encoder(model, CPU, 2) == 2
    assert _hooked(model) == [False, False, True, True, True, True]


def test_zero_streams_every_layer():
    model = _Stack()
    assert G.place_encoder(model, CPU, 0) == 0
    assert all(_hooked(model))


def test_minus_one_keeps_all_resident_without_hooks():
    model = _Stack()
    assert G.place_encoder(model, CPU, G.ALL_RESIDENT) == 6
    assert not any(_hooked(model))


def test_streaming_output_is_bit_identical():
    ids = torch.tensor([[1, 2, 3]])
    want = _Stack()(ids)
    model = _Stack()
    G.place_encoder(model, CPU, 1)
    assert torch.equal(model(ids), want)


class _Target:
    """Sentinel device: records which weights `place_encoder` sends to it."""


def _record_moves(monkeypatch, target):
    moved = set()
    real_to = torch.Tensor.to

    def spy(self, *args, **kwargs):
        if args and args[0] is target:
            moved.add(self.data_ptr())
            return self
        return real_to(self, *args, **kwargs)

    monkeypatch.setattr(torch.Tensor, "to", spy)
    return moved


def test_only_resident_weights_are_moved_to_the_target_device(monkeypatch):
    model = _Stack()
    target = _Target()
    ptrs = {n: p.data_ptr() for n, p in model.named_parameters()}
    moved = _record_moves(monkeypatch, target)
    G.place_encoder(model, target, 2)
    on_target = {n for n, ptr in ptrs.items() if ptr in moved}
    resident = {"embed.weight", "norm.weight", "norm.bias"}
    for i in range(2):
        resident |= {f"layers.{i}.weight", f"layers.{i}.bias"}
    assert on_target == resident
    assert all(model.layers[i]._hf_hook.execution_device is target for i in (2, 3, 4, 5))
    assert _hooked(model) == [False, False, True, True, True, True]


def test_default_budget_for_48_layer_26gb_model():
    layer_bytes = 24 * GIB
    other_bytes = int(2.3 * GIB)
    assert G.default_resident_layers(layer_bytes, other_bytes, 48) == 6


def test_default_budget_never_negative_or_above_layer_count():
    assert G.default_resident_layers(24 * GIB, 10 * GIB, 48) == 0
    assert G.default_resident_layers(GIB, 0, 4) == 4


def test_release_removes_hooks():
    model = _Stack()
    G.place_encoder(model, CPU, 1)
    G.release_encoder(model)
    assert not any(_hooked(model))


class _Log:
    def info(self, *a, **k):
        pass


class _FakeEncoder(_Stack):
    def encode(self, prompts):
        h = self(torch.tensor([[1, 2, 3]]))
        return [((h,), torch.ones(1, 3)) for _ in prompts]


def test_teardown_releases_offload_hooks_after_encode(monkeypatch):
    seen = {}

    def fake_load(te_path, device, logger, *, resident_layers=None):
        enc = _FakeEncoder()
        G.place_encoder(enc, CPU, resident_layers)
        seen["enc"] = enc
        return enc

    monkeypatch.setattr(N, "load_text_encoder", fake_load)
    out = N.encode_prompts_with_gemma(None, ["a"], _Log(), device=CPU, resident_layers=1)
    assert len(out) == 1
    assert not any(_hooked(seen["enc"]))


def test_release_offload_failure_is_logged_not_raised(monkeypatch):
    def boom(_enc):
        raise RuntimeError("hook removal failed")

    monkeypatch.setattr(G, "release_encoder", boom)
    events = []

    class _Rec:
        def warning(self, event, **kw):
            events.append(event)

    N._release_offload(object(), _Rec())
    assert events == ["ltx25.offload_release_failed"]


def test_recipe_threads_gemma_resident_layers():
    from ltx_video_worker import ltx25_render as R

    assert R.resolve_recipe({}, {"gemma_resident_layers": 3}).gemma_resident_layers == 3
    assert R.resolve_recipe({}, {"gemma_resident_layers": -1}).gemma_resident_layers == -1
    assert R.resolve_recipe({}, {}).gemma_resident_layers is None
