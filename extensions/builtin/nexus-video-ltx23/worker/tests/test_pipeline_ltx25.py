"""Tests for the LTX-2.5 pipeline wiring.

The important assertions are the ones that encode decisions that are easy to
"tidy up" into a bug:

* the stage-1 bucket rule (pass DOUBLE the trained size);
* the profile slug used for plan validation;
* that the module registers the RPC surface the host expects.
"""

from __future__ import annotations

import pytest

from ltx_video_worker import pipeline_ltx25 as P


def test_stage1_bucket_rule_is_doubled():
    """LTX-2.5 trains at 768x448; the IC-LoRA pipeline HALVES stage 1.

    Passing the trained bucket literally puts stage 1 at a quarter of the
    trained pixel count — the single most likely silent quality bug.
    Tracked sizes are the DOUBLED ones (stage 1 == 768x448).
    """
    assert (P._DEF_WIDTH, P._DEF_HEIGHT) == (1536, 896)
    assert P._DEF_WIDTH // 2 == 768
    assert P._DEF_HEIGHT // 2 == 448


def test_frames_satisfy_the_8n_plus_1_constraint():
    assert P._DEF_FRAMES % 8 == 1, "num_frames must be 8n+1"
    assert P._DEF_FRAMES == 121  # the IC-LoRA cap


def test_paths_mirror_the_profile_manifest_and_installer():
    """On-disk relative paths must match models.yaml + PROFILE_MULTI_REPO."""
    assert P._TRANSFORMER_REL.startswith("Lightricks/LTX-2.5/")
    assert P._TRANSFORMER_REL.endswith("-nvfp4.safetensors")
    assert "IC-LoRA-Ingredients" in P._LORA_REL
    assert P._LORA_REL.endswith("ltx-2.5-22b-ic-lora-ingredients-0.9.safetensors")
    # the file name in _LORA_REL must be the real one, not a guess
    assert "1.0.safetensors" not in P._LORA_REL


def test_resolve_paths_honours_env_override(monkeypatch, tmp_path):
    monkeypatch.setenv("NEXUS_HOST_DATA_DIR", str(tmp_path))
    monkeypatch.setenv("NEXUS_VIDEO_LTX23_LTX25_TRANSFORMER", "X:/custom/t.safetensors")
    paths = P._resolve_paths()
    assert str(paths.transformer).replace("\\", "/") == "X:/custom/t.safetensors"
    # non-overridden entries fall back under <host_data>/models/
    assert str(paths.text_encoder).startswith(str(tmp_path))


def test_resolve_paths_requires_host_data_dir(monkeypatch):
    monkeypatch.delenv("NEXUS_HOST_DATA_DIR", raising=False)
    with pytest.raises(RuntimeError, match="NEXUS_HOST_DATA_DIR"):
        P._resolve_paths()


class _FakeWorker:
    def __init__(self):
        self.handlers = {}
        self.notes = []

    def register(self, method, fn):
        self.handlers[method] = fn

    async def emit_notification(self, name, payload):
        self.notes.append((name, payload))


@pytest.mark.asyncio
async def test_registers_the_rpc_surface(monkeypatch, tmp_path):
    from ltx_video_worker.rpc import Methods

    monkeypatch.setenv("NEXUS_HOST_DATA_DIR", str(tmp_path))
    w = _FakeWorker()
    P.register_ltx25_handlers(w)

    for m in (
        Methods.MODELS_LIST,
        Methods.PLAN_VALIDATE,
        Methods.RENDER_START,
        Methods.RENDER_CANCEL,
    ):
        assert m in w.handlers, f"missing handler {m}"


@pytest.mark.asyncio
async def test_models_list_reports_missing_files_without_raising(monkeypatch, tmp_path):
    monkeypatch.setenv("NEXUS_HOST_DATA_DIR", str(tmp_path))
    w = _FakeWorker()
    P.register_ltx25_handlers(w)

    out = await w.handlers["ltx.video.models.list"]({})
    assert out["pack_complete"] is False
    assert set(out["missing"]) == {"transformer", "lora", "text_encoder"}


@pytest.mark.asyncio
async def test_plan_validate_passes_the_short_slug(monkeypatch, tmp_path):
    monkeypatch.setenv("NEXUS_HOST_DATA_DIR", str(tmp_path))
    w = _FakeWorker()
    P.register_ltx25_handlers(w)

    # 'external_segments' is the only supported mode; a wrong mode must be
    # reported by the shared validator, proving the profile string reached it.
    out = await w.handlers["ltx.video.plan.validate"]({"mode": "nope"})
    assert out["errors"], "validator should reject an unknown mode"
    assert "external_segments" in " ".join(out["errors"])

def _ready_worker(monkeypatch, tmp_path, calls):
    from ltx_video_worker import ltx25_chain

    monkeypatch.setenv("NEXUS_HOST_DATA_DIR", str(tmp_path))
    monkeypatch.setattr(P.nvfp4, "validate_nvfp4_checkpoint", lambda path: None)

    async def fake_chain(worker, rs, params, cache, **kw):
        calls.append(("chain", rs.run_id, rs.workdir))

    async def fake_retry(worker, rs, params, cache, *, segment_index, **kw):
        calls.append(("retry", rs.run_id, segment_index))

    monkeypatch.setattr(ltx25_chain, "run_chain", fake_chain)
    monkeypatch.setattr(ltx25_chain, "run_segment_retry", fake_retry)
    w = _FakeWorker()
    w.logger = None
    P.register_ltx25_handlers(w)
    return w


async def _drain():
    import asyncio

    for _ in range(5):
        await asyncio.sleep(0)


@pytest.mark.asyncio
async def test_render_start_keys_the_run_on_the_hosts_request_id(monkeypatch, tmp_path):
    from ltx_video_worker.rpc import Methods

    calls: list = []
    w = _ready_worker(monkeypatch, tmp_path, calls)
    ack = await w.handlers[Methods.RENDER_START](
        {"request_id": "run-42", "workdir": str(tmp_path / "wd"),
         "video": {"width": 1024, "height": 576, "base_fps": 30, "frames_per_segment": 97}}
    )
    await _drain()

    assert ack["run_id"] == "run-42" and ack["accepted"] is True
    assert (ack["width"], ack["height"], ack["num_frames"], ack["frame_rate"]) == (1024, 576, 97, 30)
    assert calls == [("chain", "run-42", tmp_path / "wd")]


@pytest.mark.asyncio
async def test_render_cancel_accepts_the_hosts_request_id(monkeypatch, tmp_path):
    from ltx_video_worker.rpc import Methods

    w = _ready_worker(monkeypatch, tmp_path, [])
    await w.handlers[Methods.RENDER_START]({"request_id": "run-7", "render": False})
    out = await w.handlers[Methods.RENDER_CANCEL]({"request_id": "run-7"})
    assert out["cancelled"] is True


@pytest.mark.asyncio
async def test_segment_retry_is_registered_and_dispatches(monkeypatch, tmp_path):
    from ltx_video_worker.rpc import Methods

    calls: list = []
    w = _ready_worker(monkeypatch, tmp_path, calls)
    out = await w.handlers[Methods.SEGMENT_RETRY](
        {"request_id": "run-9", "workdir": str(tmp_path), "segment_index": 2}
    )
    await _drain()

    assert out == {"run_id": "run-9", "segment_index": 2, "status": "retrying"}
    assert calls == [("retry", "run-9", 2)]


@pytest.mark.asyncio
@pytest.mark.parametrize("bad", [None, "x", -1])
async def test_segment_retry_rejects_a_bad_index(monkeypatch, tmp_path, bad):
    from ltx_video_worker.rpc import Methods

    w = _ready_worker(monkeypatch, tmp_path, [])
    params = {"request_id": "run-9"}
    if bad is not None:
        params["segment_index"] = bad
    with pytest.raises(ValueError, match="segment_index"):
        await w.handlers[Methods.SEGMENT_RETRY](params)


@pytest.mark.asyncio
@pytest.mark.parametrize("workdir", ["../x", "runs/../../x"])
async def test_render_start_rejects_a_traversing_workdir(monkeypatch, tmp_path, workdir):
    from ltx_video_worker.rpc import Methods

    calls: list = []
    w = _ready_worker(monkeypatch, tmp_path, calls)
    with pytest.raises(ValueError, match="workdir"):
        await w.handlers[Methods.RENDER_START]({"request_id": "run-1", "workdir": workdir})
    await _drain()
    assert calls == [] and w.notes == []


@pytest.mark.asyncio
@pytest.mark.parametrize("workdir", ["../x", "runs/../../x"])
async def test_segment_retry_rejects_a_traversing_workdir(monkeypatch, tmp_path, workdir):
    from ltx_video_worker.rpc import Methods

    calls: list = []
    w = _ready_worker(monkeypatch, tmp_path, calls)
    with pytest.raises(ValueError, match="workdir"):
        await w.handlers[Methods.SEGMENT_RETRY](
            {"request_id": "run-1", "workdir": workdir, "segment_index": 0}
        )
    await _drain()
    assert calls == []


@pytest.mark.asyncio
async def test_preflight_failure_uses_a_numeric_code_with_the_reason(monkeypatch, tmp_path):
    from ltx_video_worker.rpc import ErrorCodes, Methods, Notifications

    w = _ready_worker(monkeypatch, tmp_path, [])

    def bad_checkpoint(path):
        raise P.nvfp4.Nvfp4Unavailable("bf16 checkpoint")

    monkeypatch.setattr(P.nvfp4, "validate_nvfp4_checkpoint", bad_checkpoint)
    ack = await w.handlers[Methods.RENDER_START]({"request_id": "run-3"})
    (name, payload) = w.notes[0]
    assert ack["accepted"] is False and name == Notifications.ERROR
    assert payload["code"] == ErrorCodes.NVFP4_LOAD_FAILED
    assert payload["data"] == {"reason": "nvfp4_load_failed"}
