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