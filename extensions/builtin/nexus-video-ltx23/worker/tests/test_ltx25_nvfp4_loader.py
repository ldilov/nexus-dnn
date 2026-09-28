"""Tests for the LTX-2.5 NVFP4 loader.

These pin the two behaviours that were MEASURED to be silently wrong if
changed, so a future refactor cannot regress them unnoticed:

1. the sd_ops chain must include a key-rewriting map, or the loader loads
   zero tensors with no error;
2. the connector remap must target `*_connector.`, not the checkpoint's
   `*_embeddings_connector.`.

The heavier end-to-end tests (real checkpoint) are skipped when the weights
or ltx_core are absent, so the file still runs in a bare checkout.
"""

from __future__ import annotations

import json
import struct
from pathlib import Path

import pytest

from ltx_video_worker import ltx25_nvfp4_loader as loader_mod

CKPT = Path(
    "D:/Workspace/repos/nexus-dnn/.nexus-data/models/Lightricks/LTX-2.5/"
    "diffusion_models/ltx-2.5-22b-distilled-transformer-nvfp4.safetensors"
)


def _ltx_core_available() -> bool:
    try:
        import ltx_core  # noqa: F401

        return True
    except Exception:
        return False


needs_ltx_core = pytest.mark.skipif(
    not _ltx_core_available(), reason="ltx_core not importable in this env"
)


# --------------------------------------------------------------------------
# sd_ops chain — the silent-zero-tensor trap
# --------------------------------------------------------------------------


@needs_ltx_core
def test_policy_sd_ops_is_value_only_so_the_chain_is_mandatory():
    """`policy.sd_ops` has no ContentMatching: unchained it skips everything.

    This is the single most dangerous property of the upstream API, so it is
    asserted directly rather than assumed.
    """
    from ltx_core.loader.sd_ops import ContentMatching

    if not CKPT.is_file():
        pytest.skip("checkpoint absent")

    policy = loader_mod.build_policy(CKPT)
    matchers = [m for m in policy.sd_ops.mapping if isinstance(m, ContentMatching)]
    assert matchers == [], (
        "policy.sd_ops gained ContentMatching; the chain may no longer be "
        "mandatory and this module's comments are stale"
    )
    # ...and therefore apply_to_key returns None for BOTH key shapes.
    assert policy.sd_ops.apply_to_key("model.diffusion_model.x.weight") is None
    assert policy.sd_ops.apply_to_key("transformer_blocks.0.x.weight") is None


@needs_ltx_core
def test_chained_sd_ops_returns_a_usable_key_where_the_raw_policy_does_not():
    if not CKPT.is_file():
        pytest.skip("checkpoint absent")

    policy = loader_mod.build_policy(CKPT)
    chained = loader_mod.chained_sd_ops(policy)

    raw_key = "model.diffusion_model.transformer_blocks.0.attn1.to_q.weight"
    # The chain strips the comfy prefix (so keys match the model's names)...
    assert chained.apply_to_key(raw_key) == "transformer_blocks.0.attn1.to_q.weight"
    # ...and the policy's 4 KV ops must be preserved in the chain. They are
    # `SDKeyValueOperation`s (suffix-matched), not `ContentMatching`, so check
    # the suffixes rather than any name.
    from ltx_core.loader.sd_ops import SDKeyValueOperation

    kv_suffixes = {
        m.key_matcher.suffix
        for m in chained.mapping
        if isinstance(m, SDKeyValueOperation)
    }
    assert kv_suffixes == {
        ".input_scale",
        ".weight_scale_2",
        ".weight_scale",
        ".weight",
    }, f"policy KV ops lost by the chain: {kv_suffixes}"
    # And the chain name must record both halves, so a log line is diagnosable.
    assert "NVFP4" in chained.name and "COMFY" in chained.name
    # A non-NVFP4 key must survive the value ops untouched.
    out = chained.apply_to_key_value("transformer_blocks.0.attn1.to_q.bias", None)
    assert out[0].new_key == "transformer_blocks.0.attn1.to_q.bias"


# --------------------------------------------------------------------------
# Connector remap — the two-models-in-one-file trap
# --------------------------------------------------------------------------


@needs_ltx_core
def test_connector_sd_ops_remaps_only_the_connectors():
    ops = loader_mod.connector_sd_ops()

    video = "model.diffusion_model.video_embeddings_connector.learnable_registers"
    audio = "model.diffusion_model.audio_embeddings_connector.learnable_registers".replace(
        "embeddings", "embeddings"
    )
    assert ops.apply_to_key(video) == "video_connector.learnable_registers"
    assert ops.apply_to_key(audio) == "audio_connector.learnable_registers"
    # transformer keys must NOT be claimed by this ops (it is used alone).
    tkey = "model.diffusion_model.transformer_blocks.0.attn1.to_q.weight"
    assert ops.apply_to_key(tkey) is None


def test_connector_rename_table_shape():
    """The checkpoint prefix and the model attr names are both load-bearing."""
    for src, dst in loader_mod._CONNECTOR_RENAMES:
        assert src.startswith("model.diffusion_model.")
        assert src.endswith("_embeddings_connector.")
        assert dst in ("video_connector.", "audio_connector.")
        # the destination must NOT still say `embeddings`
        assert "embeddings" not in dst


# --------------------------------------------------------------------------
# Checkpoint validation
# --------------------------------------------------------------------------


def test_validate_rejects_a_missing_checkpoint(tmp_path):
    with pytest.raises(loader_mod.Nvfp4Unavailable, match="not found"):
        loader_mod.validate_nvfp4_checkpoint(tmp_path / "nope.safetensors")


def test_validate_rejects_a_bf16_transformer(tmp_path):
    """A header with no `_quantization_metadata` is the bf16 weight file."""
    p = tmp_path / "bf16.safetensors"
    header = {"__metadata__": {"config": "{}"}, "w": {"dtype": "BF16"}}
    blob = json.dumps(header).encode()
    p.write_bytes(struct.pack("<Q", len(blob)) + blob)
    with pytest.raises(loader_mod.Nvfp4Unavailable, match="bf16"):
        loader_mod.validate_nvfp4_checkpoint(p)


def test_validate_accepts_a_prequantised_header(tmp_path):
    p = tmp_path / "nvfp4.safetensors"
    layer = "model.diffusion_model.transformer_blocks.0.attn1.to_q"
    header = {
        "__metadata__": {
            "_quantization_metadata": json.dumps(
                {"format_version": "1.0", "layers": {layer: {"format": "nvfp4"}}}
            )
        },
        layer: {"dtype": "U8"},
        f"{layer}.input_scale": {"dtype": "F32"},
        f"{layer}.weight_scale": {"dtype": "F8_E4M3"},
        f"{layer}.weight_scale_2": {"dtype": "F32"},
    }
    blob = json.dumps(header).encode()
    p.write_bytes(struct.pack("<Q", len(blob)) + blob)

    summary = loader_mod.validate_nvfp4_checkpoint(p)
    assert summary["layers"] == 1
    assert summary["with_input_scale"] == 1


def test_validate_rejects_missing_input_scales(tmp_path):
    """Without .input_scale on every layer, ActScale.STATIC is unusable."""
    p = tmp_path / "partial.safetensors"
    layer = "model.diffusion_model.transformer_blocks.0.attn1.to_q"
    header = {
        "__metadata__": {
            "_quantization_metadata": json.dumps(
                {"format_version": "1.0", "layers": {layer: {"format": "nvfp4"}}}
            )
        },
        layer: {"dtype": "U8"},
    }  # note: no .input_scale
    blob = json.dumps(header).encode()
    p.write_bytes(struct.pack("<Q", len(blob)) + blob)
    with pytest.raises(loader_mod.Nvfp4Unavailable, match="input_scale"):
        loader_mod.validate_nvfp4_checkpoint(p)


# --------------------------------------------------------------------------
# Real checkpoint smoke (skipped when the pack is absent)
# --------------------------------------------------------------------------


@needs_ltx_core
@pytest.mark.skipif(not CKPT.is_file(), reason="LTX-2.5 NVFP4 checkpoint absent")
def test_real_checkpoint_is_prequantised_and_fully_calibrated():
    summary = loader_mod.validate_nvfp4_checkpoint(CKPT)
    assert summary["layers"] == loader_mod._EXPECTED_NVFP4_LAYERS
    assert summary["with_input_scale"] == summary["layers"]


@needs_ltx_core
@pytest.mark.skipif(not CKPT.is_file(), reason="LTX-2.5 NVFP4 checkpoint absent")
def test_real_transformer_loads_on_cpu_with_no_missing_keys():
    """The full seam on the real 18 GB checkpoint (CPU, ~1 s of IO)."""
    result = loader_mod.load_transformer(CKPT)
    assert result.quantised_layers == loader_mod._EXPECTED_NVFP4_LAYERS
    assert result.missing_keys == 0
    # 258 connector tensors are expected leftovers for the transformer alone.
    assert result.unexpected_keys == 258

# --------------------------------------------------------------------------
# Stage-aware block residency (CPU fake, no CUDA)


def _fake_model(n_blocks: int = 48):
    torch = pytest.importorskip("torch")
    pytest.importorskip("accelerate")

    class Model(torch.nn.Module):
        def __init__(self):
            super().__init__()
            self.proj_in = torch.nn.Linear(4, 4)
            self.transformer_blocks = torch.nn.ModuleList(
                torch.nn.Linear(4, 4) for _ in range(n_blocks)
            )

    return Model(), torch.device("cpu")


def _hooked(model):
    return [
        i for i, b in enumerate(model.transformer_blocks) if getattr(b, "_hf_hook", None)
    ]


def test_rebalance_streams_exactly_blocks_keep2_to_keep1():
    model, dev = _fake_model()
    loader_mod._attach_block_cpu_offload(model, dev, keep_resident=24)
    assert _hooked(model) == list(range(24, 48))

    moved, freed = loader_mod.rebalance_block_offload(model, dev, 16)

    assert moved == 8
    assert freed == 8 * (4 * 4 + 4) * 4
    assert _hooked(model) == list(range(16, 48))


def test_rebalance_is_idempotent_and_noop_when_keep_not_smaller():
    model, dev = _fake_model()
    loader_mod._attach_block_cpu_offload(model, dev, keep_resident=24)
    loader_mod.rebalance_block_offload(model, dev, 16)

    assert loader_mod.rebalance_block_offload(model, dev, 16) == (0, 0)
    assert loader_mod.rebalance_block_offload(model, dev, 30) == (0, 0)
    assert _hooked(model) == list(range(16, 48))


def test_rebalanced_blocks_still_forward_correctly():
    torch = pytest.importorskip("torch")
    model, dev = _fake_model()
    x = torch.ones(2, 4)
    want = model.transformer_blocks[20](x)
    loader_mod._attach_block_cpu_offload(model, dev, keep_resident=24)
    loader_mod.rebalance_block_offload(model, dev, 16)
    assert torch.equal(model.transformer_blocks[20](x), want)


def _drive_load_transformer(monkeypatch, tmp_path, **kwargs):
    torch = pytest.importorskip("torch")
    pytest.importorskip("accelerate")
    pytest.importorskip("ltx_core")
    from types import SimpleNamespace

    import ltx_core.loader.helpers as helpers
    import ltx_core.loader.sft_loader as sft

    class NVFP4Linear(torch.nn.Linear):
        pass

    class Model(torch.nn.Module):
        def __init__(self):
            super().__init__()
            self.transformer_blocks = torch.nn.ModuleList(NVFP4Linear(4, 4) for _ in range(4))

    class FakeLoader:
        def metadata(self, path):
            return {}

        def load(self, paths, sd_ops, device):
            return SimpleNamespace(sd={}, size=0)

    seen = {}

    def fake_fuse(sd, lora, strength, **kw):
        seen.update(kw)
        return sd

    monkeypatch.setattr(sft, "SafetensorsModelStateDictLoader", FakeLoader)
    monkeypatch.setattr(helpers, "create_meta_model", lambda *a: Model())
    monkeypatch.setattr(
        loader_mod, "build_policy", lambda p: SimpleNamespace(module_ops=None, fuse_rule="R")
    )
    monkeypatch.setattr(loader_mod, "chained_sd_ops", lambda policy: "OPS")
    monkeypatch.setattr(loader_mod, "fuse_lora_into_state_dict", fake_fuse)
    lora = tmp_path / "lora.safetensors"
    lora.write_bytes(b"x")
    loader_mod.load_transformer(tmp_path / "ckpt", lora_path=lora, **kwargs)
    return seen


def test_lora_fuse_returns_fused_weights_to_cpu_when_offloading(monkeypatch, tmp_path):
    seen = _drive_load_transformer(monkeypatch, tmp_path, block_units=2)
    assert seen["preserve_input_device"] is True


def test_lora_fuse_keeps_the_fusion_device_when_not_offloading(monkeypatch, tmp_path):
    seen = _drive_load_transformer(monkeypatch, tmp_path)
    assert seen["preserve_input_device"] is False
