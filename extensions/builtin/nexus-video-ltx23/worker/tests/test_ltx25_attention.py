import sys
from pathlib import Path
from types import SimpleNamespace

import pytest

from ltx_video_worker import ltx25_attention as A
from ltx_video_worker import ltx25_native as N
from ltx_video_worker import ltx25_render as R

_WORKER = Path(__file__).resolve().parents[1]
_WHEEL = "sageattention-2.2.0+cu128torch2.10.0andhigher.post6-cp310-abi3-win_amd64.whl"
_WHEEL_SHA = "103e06df49486daa87c3338bf2490ada2b074da1422f2b90566a8f2f81a6b76e"


class _Log:
    def __init__(self):
        self.events = []

    def info(self, event, **kw):
        self.events.append((event, kw))


def _native(q, k, v, heads):
    return "native"


def _masked(q, k, v, heads, mask):
    return "masked"


class _Attn:
    def __init__(self):
        self.attention_function = _native
        self.masked_attention_function = _masked


class _Transformer:
    def __init__(self, n=3):
        self.attns = [_Attn() for _ in range(n)]
        self.others = {
            f"transformer_blocks.0.{name}": _Attn()
            for name in ("attn2", "audio_attn1", "audio_attn2", "audio_to_video_attn")
        }

    def named_modules(self):
        yield "", object()
        for i, attn in enumerate(self.attns):
            yield f"transformer_blocks.{i}.attn1", attn
        yield from self.others.items()


def _fake_sage(monkeypatch, fn=lambda *a, **k: "sage-out"):
    monkeypatch.setattr(A, "_load_sageattn", lambda: (fn, None))


def test_default_backend_leaves_every_slot_native(monkeypatch):
    _fake_sage(monkeypatch)
    model, log = _Transformer(), _Log()
    effective, reason = A.apply_attention_backend(model, "native", log)
    assert (effective, reason) == ("native", None)
    assert all(a.attention_function is _native for a in model.attns)
    ((event, kw),) = log.events
    assert event == "ltx25.attention_backend"
    assert (kw["requested"], kw["effective"]) == ("native", "native")


def test_sage_swaps_only_the_unmasked_slot_on_every_attention(monkeypatch):
    _fake_sage(monkeypatch)
    model, log, fallbacks = _Transformer(), _Log(), []
    effective, reason = A.apply_attention_backend(model, "sage", log, fallbacks)
    assert (effective, reason) == ("sage", None)
    assert all(a.attention_function is not _native for a in model.attns)
    assert all(a.masked_attention_function is _masked for a in model.attns)
    assert fallbacks == []
    assert log.events[-1][1] == {
        "requested": "sage", "effective": "sage", "reason": None, "stage": 1,
    }


def test_sage_not_installed_falls_back_and_records_the_reason(monkeypatch):
    torch = pytest.importorskip("torch")
    monkeypatch.setattr(torch.cuda, "is_available", lambda: True)
    monkeypatch.setattr(torch.cuda, "get_device_capability", lambda *a: (12, 0))
    monkeypatch.setitem(sys.modules, "sageattention", None)
    model, log, fallbacks = _Transformer(), _Log(), []
    effective, reason = A.apply_attention_backend(model, "sage", log, fallbacks)
    assert effective == "native" and "sageattention" in reason
    assert fallbacks == ["attention:native"]
    assert all(a.attention_function is _native for a in model.attns)
    assert log.events[-1][1]["effective"] == "native"
    assert log.events[-1][1]["reason"] == reason


def test_old_gpu_falls_back(monkeypatch):
    torch = pytest.importorskip("torch")
    monkeypatch.setattr(torch.cuda, "is_available", lambda: True)
    monkeypatch.setattr(torch.cuda, "get_device_capability", lambda *a: (7, 5))
    fn, reason = A._load_sageattn()
    assert fn is None and "7.5" in reason


def test_no_cuda_falls_back(monkeypatch):
    torch = pytest.importorskip("torch")
    monkeypatch.setattr(torch.cuda, "is_available", lambda: False)
    assert A._load_sageattn() == (None, "cuda unavailable")


def test_wrapper_views_nhd_and_preserves_shape_and_dtype():
    torch = pytest.importorskip("torch")
    seen = {}

    def fake_sageattn(q, k, v, tensor_layout, is_causal):
        seen.update(shape=tuple(q.shape), layout=tensor_layout, causal=is_causal)
        return q

    q = torch.randn(1, 16, 32 * 128, dtype=torch.bfloat16)
    out = A.make_sage_attention(fake_sageattn)(q, q, q, 32)
    assert seen == {"shape": (1, 16, 32, 128), "layout": "NHD", "causal": False}
    assert out.shape == (1, 16, 4096) and out.dtype == torch.bfloat16
    assert torch.equal(out, q)


def test_first_call_failure_restores_native_and_records_fallback(monkeypatch):
    def boom(*a, **k):
        raise RuntimeError("kernel launch failed")

    _fake_sage(monkeypatch, boom)
    torch = pytest.importorskip("torch")
    model, log, fallbacks = _Transformer(), _Log(), []
    A.apply_attention_backend(model, "sage", log, fallbacks)
    q = torch.zeros(1, 4, 8)
    assert model.attns[0].attention_function(q, q, q, 2) == "native"
    assert all(a.attention_function is _native for a in model.attns)
    assert fallbacks == ["attention:native"]
    assert log.events[-1][1]["effective"] == "native"
    assert "kernel launch failed" in log.events[-1][1]["reason"]


def test_transformer_without_attention_modules_stays_native(monkeypatch):
    _fake_sage(monkeypatch)
    fallbacks = []
    effective, reason = A.apply_attention_backend(_Transformer(0), "sage", _Log(), fallbacks)
    assert effective == "native" and reason and fallbacks == ["attention:native"]


def test_recipe_reads_attention_backend_and_defaults_to_native():
    assert R.resolve_recipe({}, {}).attention_backend == "native"
    assert R.resolve_recipe({}, {"attention_backend": "sage"}).attention_backend == "sage"
    assert R.resolve_recipe({}, {"attention_backend": "flash"}).attention_backend == "native"


def test_load_bundle_applies_the_backend_after_the_load(monkeypatch):
    calls = []
    result = SimpleNamespace(transformer="M", quantised_layers=1, tensors_loaded=1)
    monkeypatch.setattr(N.nvfp4, "load_transformer", lambda path, **kw: result)
    monkeypatch.setattr(N, "_resolve_device", lambda: "cpu")
    monkeypatch.setattr(
        N.ltx25_attention,
        "apply_attention_backend",
        lambda model, backend, logger, fallbacks=None: calls.append((model, backend, fallbacks)),
    )
    paths = SimpleNamespace(transformer=Path("x"), lora=None)
    marker = []
    N.load_bundle(paths, _Log(), attention_backend="sage", fallbacks=marker)
    N.load_bundle(paths, _Log())
    assert calls == [("M", "sage", marker), ("M", "native", None)]


def test_pyproject_gates_sage_and_triton_to_windows():
    text = (_WORKER / "pyproject.toml").read_text(encoding="utf-8")
    assert "\"sageattention ; sys_platform == 'win32'\"" in text
    assert "\"triton-windows==3.7.1.post27 ; sys_platform == 'win32'\"" in text
    assert _WHEEL in text
    lock = (_WORKER / "uv.lock").read_text(encoding="utf-8")
    assert _WHEEL_SHA in lock
    assert "sys_platform == 'win32' and extra == 'diffusers'" in lock


def test_only_video_self_attention_is_swapped(monkeypatch):
    _fake_sage(monkeypatch)
    model = _Transformer()
    A.apply_attention_backend(model, "sage", _Log())
    assert all(a.attention_function is not _native for a in model.attns)
    assert all(a.attention_function is _native for a in model.others.values())


def test_a_later_call_failure_reverts_and_uses_that_modules_original(monkeypatch):
    torch = pytest.importorskip("torch")
    calls = []

    def flaky(*a, **k):
        calls.append(1)
        if len(calls) > 1:
            raise RuntimeError("late failure")
        return torch.zeros(1, 4, 2, 4)

    _fake_sage(monkeypatch, flaky)
    model, fallbacks = _Transformer(), []

    def own(q, k, v, heads):
        return "own"

    model.attns[1].attention_function = own
    A.apply_attention_backend(model, "sage", _Log(), fallbacks)
    q = torch.zeros(1, 4, 8)
    model.attns[0].attention_function(q, q, q, 2)
    assert fallbacks == []
    assert model.attns[1].attention_function(q, q, q, 2) == "own"
    assert fallbacks == ["attention:native"]
    assert model.attns[1].attention_function is own
    assert model.attns[0].attention_function is _native


def test_cuda_oom_is_not_swallowed(monkeypatch):
    torch = pytest.importorskip("torch")

    def oom(*a, **k):
        raise torch.cuda.OutOfMemoryError("out of memory")

    _fake_sage(monkeypatch, oom)
    model, fallbacks = _Transformer(), []
    A.apply_attention_backend(model, "sage", _Log(), fallbacks)
    q = torch.zeros(1, 4, 8)
    with pytest.raises(torch.cuda.OutOfMemoryError):
        model.attns[0].attention_function(q, q, q, 2)
    assert fallbacks == []


def test_first_success_synchronizes_cuda_and_a_sync_error_falls_back(monkeypatch):
    torch = pytest.importorskip("torch")
    monkeypatch.setattr(torch.cuda, "is_available", lambda: True)

    def bad_sync():
        raise RuntimeError("async kernel error")

    monkeypatch.setattr(torch.cuda, "synchronize", bad_sync)
    _fake_sage(monkeypatch, lambda *a, **k: torch.zeros(1, 4, 2, 4))
    model, fallbacks = _Transformer(), []
    A.apply_attention_backend(model, "sage", _Log(), fallbacks)
    q = torch.zeros(1, 4, 8)
    assert model.attns[0].attention_function(q, q, q, 2) == "native"
    assert fallbacks == ["attention:native"]


def test_sage_refine_normalises_and_unknown_stays_native():
    assert A.normalize_backend(" Sage_Refine ") == "sage_refine"
    assert A.normalize_backend("sage") == "sage"
    assert A.normalize_backend("bogus") == "native"
    assert R.resolve_recipe({}, {"attention_backend": "sage_refine"}).attention_backend == "sage_refine"


def test_sage_refine_load_time_leaves_native_and_logs_stage_one(monkeypatch):
    _fake_sage(monkeypatch)
    model, log, fallbacks = _Transformer(), _Log(), []
    result = A.apply_attention_backend(model, "sage_refine", log, fallbacks)
    assert result == ("native", None) and fallbacks == []
    assert all(a.attention_function is _native for a in model.attns)
    assert log.events[-1][1] == {
        "requested": "sage_refine", "effective": "native", "reason": None, "stage": 1,
    }


def test_refine_attention_swaps_sage_and_logs_stage_two(monkeypatch):
    _fake_sage(monkeypatch)
    model, log, fallbacks = _Transformer(), _Log(), []
    effective, reason = A.apply_refine_attention(model, log, fallbacks)
    assert (effective, reason) == ("sage", None) and fallbacks == []
    assert all(a.attention_function is not _native for a in model.attns)
    assert all(a.attention_function is _native for a in model.others.values())
    assert log.events[-1][1] == {
        "requested": "sage_refine", "effective": "sage", "reason": None, "stage": 2,
    }


def test_refine_attention_unavailable_records_native_fallback(monkeypatch):
    monkeypatch.setattr(A, "_load_sageattn", lambda: (None, "cuda unavailable"))
    model, log, fallbacks = _Transformer(), _Log(), []
    effective, reason = A.apply_refine_attention(model, log, fallbacks)
    assert (effective, reason) == ("native", "cuda unavailable")
    assert fallbacks == ["attention:native"]
    assert all(a.attention_function is _native for a in model.attns)
    assert log.events[-1][1]["stage"] == 2


def test_refine_attention_call_failure_reverts_and_keeps_requested_mode(monkeypatch):
    torch = pytest.importorskip("torch")

    def boom(*a, **k):
        raise RuntimeError("kernel launch failed")

    _fake_sage(monkeypatch, boom)
    model, log, fallbacks = _Transformer(), _Log(), []
    A.apply_refine_attention(model, log, fallbacks)
    q = torch.zeros(1, 4, 8)
    assert model.attns[0].attention_function(q, q, q, 2) == "native"
    assert fallbacks == ["attention:native"]
    assert log.events[-1][1]["requested"] == "sage_refine"


def _recipe(backend, two_stage=True):
    return SimpleNamespace(attention_backend=backend, stage1_samp={"two_stage": two_stage})


def _hook_env(monkeypatch):
    import ltx_video_worker.ltx25_nvfp4_loader as loader

    order = []
    monkeypatch.setattr(
        loader, "rebalance_block_offload",
        lambda model, device, keep: order.append("rebalance") or (0, 0),
    )
    _fake_sage(monkeypatch)
    return order


def test_between_stages_hook_swaps_sage_after_the_rebalance(monkeypatch):
    order = _hook_env(monkeypatch)
    model, fallbacks = _Transformer(), []
    real = A.apply_refine_attention
    monkeypatch.setattr(
        R, "apply_refine_attention", lambda *a, **k: order.append("sage") or real(*a, **k)
    )
    stack = SimpleNamespace(transformer=model)
    hook = R._between_stages_hook(_recipe("sage_refine"), stack, "cpu", _Log(), 32, 16, fallbacks)
    assert all(a.attention_function is _native for a in model.attns)
    hook()
    assert order == ["rebalance", "sage"]
    assert all(a.attention_function is not _native for a in model.attns)


@pytest.mark.parametrize(
    ("backend", "two_stage"), [("native", True), ("sage", True), ("sage_refine", False)]
)
def test_between_stages_hook_only_rebalances_otherwise(monkeypatch, backend, two_stage):
    order = _hook_env(monkeypatch)
    model = _Transformer()
    stack = SimpleNamespace(transformer=model)
    hook = R._between_stages_hook(_recipe(backend, two_stage), stack, "cpu", _Log(), 32, 16, [])
    hook()
    assert order == ["rebalance"]
    assert all(a.attention_function is _native for a in model.attns)


def test_between_stages_hook_unavailable_sage_records_fallback(monkeypatch):
    _hook_env(monkeypatch)
    monkeypatch.setattr(A, "_load_sageattn", lambda: (None, "no sage"))
    model, fallbacks = _Transformer(), []
    stack = SimpleNamespace(transformer=model)
    R._between_stages_hook(_recipe("sage_refine"), stack, "cpu", _Log(), 32, 16, fallbacks)()
    assert fallbacks == ["attention:native"]
    assert all(a.attention_function is _native for a in model.attns)


def test_load_bundle_keeps_sage_refine_native_at_load(monkeypatch):
    _fake_sage(monkeypatch)
    model = _Transformer()
    result = SimpleNamespace(transformer=model, quantised_layers=1, tensors_loaded=1)
    monkeypatch.setattr(N.nvfp4, "load_transformer", lambda path, **kw: result)
    monkeypatch.setattr(N, "_resolve_device", lambda: "cpu")
    fallbacks = []
    N.load_bundle(
        SimpleNamespace(transformer=Path("x"), lora=None), _Log(),
        attention_backend="sage_refine", fallbacks=fallbacks,
    )
    assert all(a.attention_function is _native for a in model.attns) and fallbacks == []


def _fake_sol(monkeypatch, calls):
    def kernel(q, k, v, *, tau, thresh_type):
        calls.append((tuple(q.shape), tau, thresh_type))
        return q

    monkeypatch.setattr(A, "_load_sol_attn", lambda: (kernel, None))


def test_sol_refine_keeps_first_layer_dense_and_raises_tau_each_step(monkeypatch):
    torch = pytest.importorskip("torch")
    calls: list = []
    _fake_sol(monkeypatch, calls)
    model, log, fallbacks = _Transformer(), _Log(), []
    result = A.apply_refine_attention(model, log, fallbacks, "sol_refine")
    assert result == ("sol", None) and fallbacks == []
    assert model.attns[0].attention_function is _native
    assert all(a.attention_function is _native for a in model.others.values())

    q = torch.zeros(1, 8, 2 * 128, dtype=torch.bfloat16)
    for _step in range(4):
        for attn in model.attns[1:]:
            assert attn.attention_function(q, q, q, 2).shape == q.shape
    assert [tau for _, tau, _ in calls] == [1.0, 1.0, 1.25, 1.25, 1.5, 1.5, 1.5, 1.5]
    assert calls[0] == ((1, 8, 2, 128), 1.0, "diag")


def test_sol_refine_unavailable_records_native_fallback(monkeypatch):
    monkeypatch.setattr(A, "_load_sol_attn", lambda: (None, "no triton"))
    model, fallbacks = _Transformer(), []
    result = A.apply_refine_attention(model, _Log(), fallbacks, "sol_refine")
    assert result == ("native", "no triton")
    assert fallbacks == ["attention:native"]


def test_between_stages_hook_swaps_sol_only_after_stage_one(monkeypatch):
    _hook_env(monkeypatch)
    _fake_sol(monkeypatch, [])
    model = _Transformer()
    A.apply_attention_backend(model, "sol_refine", _Log(), [])
    assert all(a.attention_function is _native for a in model.attns)
    stack = SimpleNamespace(transformer=model)
    R._between_stages_hook(_recipe("sol_refine"), stack, "cpu", _Log(), 32, 16, [])()
    assert all(a.attention_function is not _native for a in model.attns[1:])


def test_vendored_sol_attn_matches_dense_attention_when_nothing_is_pruned():
    torch = pytest.importorskip("torch")
    kernel, reason = A._load_sol_attn()
    if kernel is None:
        pytest.skip(reason)
    generator = torch.Generator("cuda").manual_seed(0)
    shape = (1, 1000, 4, 128)
    q, k, v = (
        torch.randn(shape, device="cuda", generator=generator, dtype=torch.bfloat16)
        for _ in range(3)
    )
    every_block_exact = -1000.0
    actual = kernel(q, k, v, tau=every_block_exact, thresh_type="diag")
    expected = torch.nn.functional.scaled_dot_product_attention(
        q.transpose(1, 2), k.transpose(1, 2), v.transpose(1, 2)
    ).transpose(1, 2)
    assert (actual.float() - expected.float()).abs().max() < 0.03


def test_guided_runs_advance_sol_tau_once_per_step():
    torch = pytest.importorskip("torch")
    taus: list = []

    def kernel(q, k, v, *, tau, thresh_type):
        taus.append(tau)
        return q

    layer = A.make_sol_attention(kernel, calls_per_step=2)
    q = torch.zeros(1, 8, 256, dtype=torch.bfloat16)
    for _call in range(6):
        layer(q, q, q, 2)
    assert taus == [1.0, 1.0, 1.25, 1.25, 1.5, 1.5]


def test_refine_hook_tells_sol_when_the_run_is_guided(monkeypatch):
    _hook_env(monkeypatch)
    seen: list = []
    monkeypatch.setattr(
        R, "apply_refine_attention", lambda *args, **kwargs: seen.append(kwargs["calls_per_step"])
    )
    for guided in (False, True):
        recipe = _recipe("sol_refine")
        recipe.guided = guided
        stack = SimpleNamespace(transformer=_Transformer())
        R._between_stages_hook(recipe, stack, "cpu", _Log(), 32, 16, [])()
    assert seen == [1, 2]
