"""CPU-only accelerator routing, fallback, ownership and lifecycle regression tests."""

from __future__ import annotations

import asyncio
import sys
from pathlib import Path
from types import SimpleNamespace

import pytest

from ltx_video_worker import ltx25_acceleration as O
from ltx_video_worker import ltx25_attention as A
from ltx_video_worker import ltx25_compile as C
from ltx_video_worker import ltx25_render as R
from ltx_video_worker import ltx25_sol_attention as S

torch = pytest.importorskip("torch")


class _Log:
    def __init__(self):
        self.events = []

    def info(self, event, **fields):
        self.events.append((event, fields))

    def warning(self, event, **fields):
        self.events.append((event, fields))


def _native(q, k, v, heads):
    return q + 1


def _masked(q, k, v, heads, mask):
    return q


class _Attention(torch.nn.Module):
    def __init__(self):
        super().__init__()
        self.attention_function = _native
        self.masked_attention_function = _masked


class _Block(torch.nn.Module):
    def __init__(self):
        super().__init__()
        self.weight = torch.nn.Parameter(torch.ones(1))
        self.attn1 = _Attention()
        self.attn2 = _Attention()
        self.audio_attn1 = _Attention()

    def forward(self, q):
        return self.attn1.attention_function(q, q, q, 1)


class _Transformer(torch.nn.Module):
    def __init__(self):
        super().__init__()
        self.transformer_blocks = torch.nn.ModuleList([_Block(), _Block(), _Block()])

    def forward(self, q):
        return [block(q) for block in self.transformer_blocks]


@pytest.fixture(autouse=True)
def _cpu_only(monkeypatch):
    monkeypatch.setattr(torch.cuda, "is_available", lambda: False)


def _compile_eager(monkeypatch):
    calls = []

    def compile_fn(fn, **kwargs):
        calls.append((fn, kwargs))
        return lambda *a, **kw: fn(*a, **kw)

    monkeypatch.setattr(torch, "compile", compile_fn)
    return calls


def _sol_fake(monkeypatch, kernel=None):
    calls = []

    def fake(q, k, v, **kwargs):
        calls.append((q, k, v, kwargs))
        return q

    monkeypatch.setattr(S, "_load_sol_attn", lambda: (kernel or fake, None))
    monkeypatch.setattr(S, "_shape_reason", lambda *a: None)
    return calls


def test_recipe_old_defaults_and_true_false_are_preserved():
    assert R.resolve_recipe({}, {}).refine_compile is False
    assert R.resolve_recipe({}, {"refine_compile": False}).refine_compile is False
    assert R.resolve_recipe({}, {"refine_compile": True}).refine_compile is True
    recipe = R.resolve_recipe({}, {"attention_backend": " Sol_Refine "})
    assert recipe.attention_backend == "sol_refine"
    assert recipe.stage1_samp["sampler"] == "euler_ancestral"
    assert recipe.stage2_samp["sampler"] == "euler"


@pytest.mark.parametrize("invalid", [1, 0, "true", "false", [], {}])
def test_recipe_rejects_non_boolean_compile(invalid):
    with pytest.raises(ValueError, match="refine_compile must be a boolean"):
        R.resolve_recipe({}, {"refine_compile": invalid})


def test_real_compile_options_construct_without_running_compiled_code():
    model, fallbacks = _Transformer(), []
    handle = C.apply_refine_compile(model, _Log(), fallbacks)
    try:
        assert handle is not None, fallbacks
        assert fallbacks == []
    finally:
        O.restore_accelerators(model)


def test_compile_preserves_block_parameter_state_and_accelerate_hook_identity(monkeypatch):
    calls = _compile_eager(monkeypatch)
    model, log = _Transformer(), _Log()
    block = model.transformer_blocks[1]
    block._hf_hook = hook = object()
    block._old_forward = original = block.forward
    block.forward = outer = lambda q: block._old_forward(q)
    block_ids = [id(x) for x in model.transformer_blocks]
    parameter_ids = [id(x) for x in model.parameters()]
    state = model.state_dict()
    handle = C.apply_refine_compile(model, log, [])
    q = torch.zeros(1, 4, 128, dtype=torch.bfloat16)
    assert torch.equal(block(q), original(q))
    assert block.forward is outer and block._hf_hook is hook
    assert block._old_forward is not original
    assert [id(x) for x in model.transformer_blocks] == block_ids
    assert [id(x) for x in model.parameters()] == parameter_ids
    assert all(torch.equal(value, model.state_dict()[key]) for key, value in state.items())
    assert calls[0][1] == {
        "backend": "inductor", "fullgraph": False,
        "dynamic": None, "options": {"triton.cudagraphs": False},
    }
    assert log.events[0][1]["effective"] == "pending"
    assert log.events[-1][1]["effective"] == "inductor"
    handle.restore()
    assert block._old_forward is original and block.forward is outer


def test_compile_lazy_failure_restores_all_blocks_and_retries_eager_once(monkeypatch):
    model, log, fallbacks = _Transformer(), _Log(), []
    originals = [b.forward for b in model.transformer_blocks]

    def compiled(*a, **kw):
        raise RuntimeError("Inductor unsupported NVFP4 op")

    monkeypatch.setattr(torch, "compile", lambda *a, **kw: compiled)
    handle = C.apply_refine_compile(model, log, fallbacks)
    stale = model.transformer_blocks[1].forward
    q = torch.zeros(1, 4, 128, dtype=torch.bfloat16)
    assert torch.equal(stale(q), q + 1)
    assert not handle.active
    assert all(b.forward == original for b, original in zip(model.transformer_blocks, originals))
    assert torch.equal(stale(q), q + 1)
    assert fallbacks == ["compile:eager"]
    assert len([x for x in log.events if x[1]["effective"] == "eager"]) == 1


def test_compile_install_failure_restores_partial_installation(monkeypatch):
    model, fallbacks = _Transformer(), []
    originals = [b.forward for b in model.transformer_blocks]
    count = 0

    def compile_fn(fn, **kwargs):
        nonlocal count
        count += 1
        if count == 2:
            raise RuntimeError("compiler missing")
        return fn

    monkeypatch.setattr(torch, "compile", compile_fn)
    assert C.apply_refine_compile(model, _Log(), fallbacks) is None
    assert all(b.forward == original for b, original in zip(model.transformer_blocks, originals))
    assert fallbacks == ["compile:eager"]


@pytest.mark.parametrize("error", [
    torch.cuda.OutOfMemoryError("out of memory"),
    RuntimeError("CUDA error: an illegal memory access was encountered"),
    RuntimeError("CUDA error: device-side assert triggered"),
])
def test_compile_fatal_cuda_errors_propagate(monkeypatch, error):
    def boom(*a, **kwargs):
        raise error

    monkeypatch.setattr(torch, "compile", lambda *a, **kw: boom)
    model, fallbacks = _Transformer(), []
    C.apply_refine_compile(model, _Log(), fallbacks)
    with pytest.raises(type(error), match=str(error)):
        model.transformer_blocks[0](torch.zeros(1, 4, 128))
    assert fallbacks == []
    O.restore_accelerators(model)


def test_compiler_wrapped_oom_is_still_fatal(monkeypatch):
    from torch._dynamo.exc import BackendCompilerFailed

    error = BackendCompilerFailed(
        lambda: None, torch.cuda.OutOfMemoryError("allocation failed"), None,
    )
    monkeypatch.setattr(torch, "compile", lambda *a, **kw: (_ for _ in ()).throw(error))
    model, fallbacks = _Transformer(), []
    with pytest.raises(BackendCompilerFailed):
        C.apply_refine_compile(model, _Log(), fallbacks)
    assert fallbacks == []


def test_sol_load_stage_one_is_native(monkeypatch):
    monkeypatch.setattr(S, "_load_sol_attn", lambda: pytest.fail("stage-one Sol import"))
    model, fallbacks = _Transformer(), []
    assert A.apply_attention_backend(model, "sol_refine", _Log(), fallbacks) == ("native", None)
    assert all(b.attn1.attention_function is _native for b in model.transformer_blocks)
    assert fallbacks == []


def test_sol_kernel_children_stay_outside_block_compilation(monkeypatch):
    compiling = []

    def kernel(q, k, v, **kwargs):
        compiling.append(torch.compiler.is_compiling())
        return q

    _sol_fake(monkeypatch, kernel)
    model = _Transformer()
    handle = S.apply_sol_refine_attention(model, _Log(), [], samp={"sampler": "euler"})
    try:
        compiled = torch.compile(model, backend="eager", fullgraph=False)
        compiled(torch.zeros(1, 5, 128, dtype=torch.bfloat16))
        assert compiling == [False, False]
    finally:
        handle.restore()
        torch._dynamo.reset()


def test_sol_only_video_unmasked_after_first_block_and_thresholds_are_local(monkeypatch):
    calls = _sol_fake(monkeypatch)
    model, log = _Transformer(), _Log()
    handle = S.apply_sol_refine_attention(model, log, [], samp={"sampler": "euler"})
    assert handle.active
    assert len(model._forward_pre_hooks) == 1
    assert model.transformer_blocks[0].attn1.attention_function is _native
    for block in model.transformer_blocks:
        assert block.attn2.attention_function is _native
        assert block.audio_attn1.attention_function is _native
        assert block.attn1.masked_attention_function is _masked
    q = torch.zeros(1, 5, 128, dtype=torch.bfloat16)
    for _ in range(3):
        out = model(q)
        assert torch.equal(out[0], q + 1)
        assert torch.equal(out[1], q)
    assert [entry[3]["tau"] for entry in calls] == [1.0, 1.0, 1.25, 1.25, 1.5, 1.5]
    assert all(entry[0].shape == (1, 5, 1, 128) and entry[0].is_contiguous() for entry in calls)
    assert all(entry[3]["thresh_type"] == "diag" and entry[3]["kv_splits"] == 1 for entry in calls)
    assert log.events[0][1]["effective"] == "pending"
    assert log.events[1][1]["effective"] == "sol"
    handle.restore()
    assert len(model._forward_pre_hooks) == 0
    assert all(b.attn1.attention_function is _native for b in model.transformer_blocks)
    other = _Transformer()
    S.apply_sol_refine_attention(other, _Log(), [], samp={"sampler": "euler"})
    other(q)
    assert calls[-1][3]["tau"] == 1.0


@pytest.mark.parametrize(("sigmas", "samp", "reason"), [
    ([0.725, 0.421875, 0], {"sampler": "euler"}, "sigma ladder"),
    (None, {"sampler": "euler_ancestral"}, "Euler"),
    (None, {"sampler": "euler", "guidance_scale": 2.0}, "guidance scale 1"),
])
def test_sol_unsupported_schedule_stays_native_before_import(monkeypatch, sigmas, samp, reason):
    monkeypatch.setattr(S, "_load_sol_attn", lambda: pytest.fail("invalid schedule imported Sol"))
    model, fallbacks, log = _Transformer(), [], _Log()
    assert S.apply_sol_refine_attention(model, log, fallbacks, sigmas=sigmas, samp=samp) is None
    assert fallbacks == ["attention:native"]
    assert reason in log.events[-1][1]["reason"]
    assert all(b.attn1.attention_function is _native for b in model.transformer_blocks)
    assert not model._forward_pre_hooks


def test_sol_package_unavailable_is_visible_and_deduplicated(monkeypatch):
    monkeypatch.setattr(S, "_load_sol_attn", lambda: (None, "No module named sol_attn"))
    model, fallbacks = _Transformer(), []
    for _ in range(2):
        assert S.apply_sol_refine_attention(model, _Log(), fallbacks, samp={}) is None
    assert fallbacks == ["attention:native"]


def test_sol_import_probe_rejects_no_cuda_and_missing_package(monkeypatch):
    assert S._load_sol_attn() == (None, "cuda unavailable")
    monkeypatch.setattr(torch.cuda, "is_available", lambda: True)
    monkeypatch.setitem(sys.modules, "sol_attn", None)
    kernel, reason = S._load_sol_attn()
    assert kernel is None and "sol_attn" in reason


@pytest.mark.parametrize(("shape", "dtype", "heads", "reason"), [
    ((1, 4, 64), torch.bfloat16, 1, "head dimension 128"),
    ((1, 4, 128), torch.float32, 1, "BF16"),
    ((1, 4, 128), torch.bfloat16, 1, "CUDA device"),
    ((1, 4, 128), torch.bfloat16, 0, "head dimension 128"),
    ((1, 4, 1, 128), torch.bfloat16, 1, "rank-three"),
])
def test_sol_shape_guards(shape, dtype, heads, reason):
    q = torch.zeros(shape, dtype=dtype)
    assert reason in S._shape_reason(q, q, q, heads)


def test_sol_shape_failure_restores_native_before_kernel(monkeypatch):
    monkeypatch.setattr(S, "_load_sol_attn", lambda: (lambda *a, **kw: pytest.fail("kernel"), None))
    model, fallbacks, log = _Transformer(), [], _Log()
    S.apply_sol_refine_attention(model, log, fallbacks, samp={})
    q = torch.zeros(1, 4, 64, dtype=torch.bfloat16)
    assert all(torch.equal(out, q + 1) for out in model(q))
    assert fallbacks == ["attention:native"]
    assert not model._forward_pre_hooks
    assert "head dimension 128" in log.events[-1][1]["reason"]


def test_sol_runtime_kernel_failure_restores_all_and_returns_own_original(monkeypatch):
    def boom(*a, **kw):
        raise RuntimeError("unsupported Triton kernel")

    _sol_fake(monkeypatch, boom)
    model, fallbacks = _Transformer(), []
    S.apply_sol_refine_attention(model, _Log(), fallbacks, samp={})
    q = torch.zeros(1, 4, 128, dtype=torch.bfloat16)
    assert all(torch.equal(out, q + 1) for out in model(q))
    assert fallbacks == ["attention:native"]
    assert not model._forward_pre_hooks
    assert all(b.attn1.attention_function is _native for b in model.transformer_blocks)


@pytest.mark.parametrize("error", [
    torch.cuda.OutOfMemoryError("out of memory"),
    RuntimeError("CUDA error: an illegal memory access was encountered"),
])
def test_sol_fatal_cuda_errors_propagate(monkeypatch, error):
    def boom(*a, **kw):
        raise error

    _sol_fake(monkeypatch, boom)
    model, fallbacks = _Transformer(), []
    S.apply_sol_refine_attention(model, _Log(), fallbacks, samp={})
    with pytest.raises(type(error), match=str(error)):
        model(torch.zeros(1, 4, 128, dtype=torch.bfloat16))
    assert fallbacks == []
    O.restore_accelerators(model)
    assert not model._forward_pre_hooks


def test_sol_extra_evaluation_degrades_to_native(monkeypatch):
    calls = _sol_fake(monkeypatch)
    model, fallbacks = _Transformer(), []
    S.apply_sol_refine_attention(model, _Log(), fallbacks, samp={})
    q = torch.zeros(1, 4, 128, dtype=torch.bfloat16)
    for _ in range(3):
        model(q)
    assert all(torch.equal(out, q + 1) for out in model(q))
    assert len(calls) == 6 and fallbacks == ["attention:native"]


def test_refinement_phase_orders_rebalance_attention_compile(monkeypatch):
    order = []
    monkeypatch.setattr(R, "_stage2_rebalancer", lambda *a: lambda: order.append("rebalance"))
    monkeypatch.setattr(R, "apply_sol_refine_attention", lambda *a, **kw: order.append("sol"))
    monkeypatch.setattr(R, "apply_refine_compile", lambda *a, **kw: order.append("compile"))
    recipe = R.resolve_recipe({}, {"attention_backend": "sol_refine", "refine_compile": True})
    hook = R._between_stages_hook(recipe, SimpleNamespace(transformer=_Transformer()), "cpu", _Log(), 32, 16, [])
    assert order == []
    hook()
    assert order == ["rebalance", "sol", "compile"]


def test_single_stage_and_default_never_install_refinement_accelerators(monkeypatch):
    monkeypatch.setattr(R, "_stage2_rebalancer", lambda *a: lambda: None)
    monkeypatch.setattr(R, "apply_sol_refine_attention", lambda *a, **kw: pytest.fail("Sol installed"))
    monkeypatch.setattr(R, "apply_refine_compile", lambda *a, **kw: pytest.fail("compile installed"))
    for settings in ({}, {"two_stage": False, "attention_backend": "sol_refine", "refine_compile": True}):
        recipe = R.resolve_recipe({}, settings)
        R._between_stages_hook(recipe, SimpleNamespace(transformer=_Transformer()), "cpu", _Log(), 32, 16, [])()


def test_restore_unwinds_compile_before_sol_and_is_idempotent(monkeypatch):
    _compile_eager(monkeypatch)
    _sol_fake(monkeypatch)
    model = _Transformer()
    native_forward = model.transformer_blocks[1].forward
    S.apply_sol_refine_attention(model, _Log(), [], samp={})
    C.apply_refine_compile(model, _Log(), [])
    assert model.transformer_blocks[1].forward != native_forward
    O.restore_accelerators(model)
    O.restore_accelerators(model)
    assert model.transformer_blocks[1].forward == native_forward
    assert model.transformer_blocks[1].attn1.attention_function is _native
    assert not model._forward_pre_hooks
    assert not hasattr(model, "_ltx25_accelerator_handles")


@pytest.mark.parametrize("outcome", ["ok", "fail", "cancel"])
def test_render_restores_before_eviction_for_success_failure_cancel(monkeypatch, tmp_path, outcome):
    from ltx_video_worker import pipeline_ltx2 as p2

    _compile_eager(monkeypatch)
    _sol_fake(monkeypatch)
    model, order = _Transformer(), []
    stack = SimpleNamespace(transformer=model, quantised_layers=1)
    run = SimpleNamespace(cancel=asyncio.Event())
    native_forward = model.transformer_blocks[1].forward

    async def encode(**kw):
        return SimpleNamespace(stage1=[], stage2=[])

    def denoise(**kw):
        S.apply_sol_refine_attention(model, _Log(), [], samp={})
        C.apply_refine_compile(model, _Log(), [])
        if outcome == "fail":
            raise RuntimeError("denoise failed")
        if outcome == "cancel":
            run.cancel.set()
        return "latent"

    def evict(value):
        assert value.transformer.transformer_blocks[1].forward == native_forward
        assert value.transformer.transformer_blocks[1].attn1.attention_function is _native
        assert not value.transformer._forward_pre_hooks
        order.append("evict")
        value.transformer = None

    class Worker:
        async def emit_notification(self, *a):
            pass

    async def progress(*a):
        pass

    monkeypatch.setattr(R, "_encode_conditioning", encode)
    monkeypatch.setattr(R.native, "load_bundle", lambda *a, **kw: stack)
    monkeypatch.setattr(R, "_denoise", denoise)
    monkeypatch.setattr(R, "_release_cache_quietly", lambda *a: None)
    monkeypatch.setattr(p2, "evict_transformer", evict)
    monkeypatch.setattr(p2, "decode_grid_to_frames", lambda *a: [])
    monkeypatch.setattr(p2, "_write_frames_as_mp4", lambda *a: None)
    coroutine = R.render_segment(
        Worker(), run, run_id="run", paths=SimpleNamespace(),
        recipe=R.resolve_recipe({}, {}), geometry={"num_frames": 121, "frame_rate": 24},
        advanced={}, image_path=None, embeds={}, seed=42, out_mp4=tmp_path / "out.mp4",
        segment_index=0, segment_count=1, logger=_Log(), on_progress=progress,
    )
    if outcome == "fail":
        with pytest.raises(R.RenderStageError):
            asyncio.run(coroutine)
    elif outcome == "cancel":
        with pytest.raises(R.SegmentCancelled):
            asyncio.run(coroutine)
    else:
        asyncio.run(coroutine)
    assert order == ["evict"]


def test_notification_failure_restores_loaded_stack_before_eviction(monkeypatch):
    from ltx_video_worker import pipeline_ltx2 as p2

    order = []
    model = _Transformer()
    stack = SimpleNamespace(transformer=model, quantised_layers=1)
    O.own_restoration(model, O.RestorationHandle(lambda: order.append("restore")))

    async def encode(**kwargs):
        return SimpleNamespace(stage1=[], stage2=[])

    async def progress(*args):
        pass

    class Worker:
        async def emit_notification(self, method, payload):
            assert method == R.Notifications.WEIGHTS_RESIDENT
            raise RuntimeError("notification failed")

    def evict(value):
        assert not hasattr(value.transformer, "_ltx25_accelerator_handles")
        order.append("evict")
        value.transformer = None

    monkeypatch.setattr(R, "_encode_conditioning", encode)
    monkeypatch.setattr(R.native, "load_bundle", lambda *args, **kwargs: stack)
    monkeypatch.setattr(R, "_release_cache_quietly", lambda *args: None)
    monkeypatch.setattr(p2, "evict_transformer", evict)
    with pytest.raises(RuntimeError, match="notification failed"):
        asyncio.run(R.render_segment(
            Worker(), SimpleNamespace(cancel=asyncio.Event()), run_id="run",
            paths=SimpleNamespace(), recipe=R.resolve_recipe({}, {}),
            geometry={"num_frames": 121, "frame_rate": 24}, advanced={},
            image_path=None, embeds={}, seed=42, out_mp4=Path("unused.mp4"),
            segment_index=0, segment_count=1, logger=_Log(), on_progress=progress,
        ))
    assert order == ["restore", "evict"]
