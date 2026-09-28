"""Regression test for the off-hook child-call bug.

BEFORE the fix, `test_load_native_stack_round_trip_with_sequential_offload`
passed ~85% of the time and produced NaN the rest, because:
  * the offload hook lives on the transformer BLOCK;
  * a forward through a CHILD module never runs the hook's `pre_forward`;
  * so the param stayed on `meta` and the matmul read uninitialised memory.

That test only asserted `isfinite`, which uninitialised memory usually
satisfies. This test asserts the VALUE is correct, so it cannot pass by luck.
"""

from __future__ import annotations

import json
from pathlib import Path

import pytest
import torch

WANT = 0.5
IN = 4


class _Blk(torch.nn.Module):
    @classmethod
    def make_meta(cls) -> "_Blk":
        b = cls.__new__(cls)
        torch.nn.Module.__init__(b)
        b.fp8_proj = torch.nn.Linear(IN, IN, bias=True, device="meta")
        b.bf16_proj = torch.nn.Linear(IN, IN, bias=False, device="meta")
        return b

    def forward(self, x):
        return self.bf16_proj(x)


class _M(torch.nn.Module):
    @classmethod
    def make_meta(cls) -> "_M":
        m = cls.__new__(cls)
        torch.nn.Module.__init__(m)
        m.transformer_blocks = torch.nn.ModuleList([_Blk.make_meta()])
        return m


@pytest.fixture
def synth(tmp_path, monkeypatch):
    from safetensors.torch import save_file

    import ltx_core.loader.helpers as helpers
    import ltx_core.model.transformer.model_configurator as mc

    monkeypatch.setattr(
        helpers, "create_meta_model", lambda c, cfg: _M.make_meta(), raising=True
    )
    monkeypatch.setattr(mc, "LTXModelConfigurator", object, raising=False)
    monkeypatch.setattr(mc, "LTXVideoOnlyModelConfigurator", object, raising=False)

    import ltx_video_worker.ltx2_safetensors_loader as L

    monkeypatch.setattr(L, "_rebind_preprocessor_modules", lambda _m: None)
    monkeypatch.setattr(L, "rename_comfy_keys", lambda sd: sd)

    sf = tmp_path / "s.safetensors"
    save_file(
        {
            "transformer_blocks.0.fp8_proj.weight": (
                torch.randn(IN, IN) * 0.05
            ).to(torch.float8_e4m3fn),
            "transformer_blocks.0.fp8_proj.bias": torch.zeros(IN, dtype=torch.bfloat16),
            "transformer_blocks.0.fp8_proj.weight_scale": torch.tensor(1.0),
            "transformer_blocks.0.bf16_proj.weight": torch.full(
                (IN, IN), WANT, dtype=torch.bfloat16
            ),
        },
        str(sf),
        metadata={"config": json.dumps({"transformer": {}})},
    )
    return sf


def _load(sf: Path, mode: str):
    from ltx_video_worker.ltx2_safetensors_loader import (
        load_native_stack_from_safetensors,
    )

    return load_native_stack_from_safetensors(
        sf, audio=False, install_device="cpu", offload_mode=mode, strict_schema=False
    )


@pytest.mark.parametrize("mode", ["sequential", "group"])
def test_no_params_left_on_meta_after_offload_attach(synth, mode):
    """Nothing may remain on meta once the load returns.

    Regression: the hook parks params on meta and only restores them on a
    BLOCK-level forward, so a child call used to read uninitialised memory.
    """
    bundle = _load(synth, mode)
    left = [n for n, p in bundle.transformer.named_parameters() if p.device.type == "meta"]
    assert left == [], f"params still on meta after offload attach: {left}"


@pytest.mark.parametrize("mode", ["sequential", "group"])
def test_child_level_forward_is_value_correct_not_merely_finite(synth, mode):
    """The real assertion: a CHILD call must produce the right numbers.

    `isfinite` is not enough — uninitialised memory is finite ~85% of the time,
    which is what made the original test flake.
    """
    bundle = _load(synth, mode)
    blk = bundle.transformer.transformer_blocks[0]

    x = torch.randn(1, IN, dtype=torch.bfloat16)
    out = blk.bf16_proj(x)
    want = x.float() @ torch.full((IN, IN), WANT).T

    assert torch.allclose(out.float(), want, atol=1e-2), (
        f"child-level forward wrong for offload_mode={mode}: "
        f"got {out}, want {want}"
    )


def test_child_forward_matches_block_forward(synth):
    """A child call and a block call must agree — they used to differ."""
    bundle = _load(synth, "sequential")
    blk = bundle.transformer.transformer_blocks[0]
    x = torch.randn(1, IN, dtype=torch.bfloat16)

    child = blk.bf16_proj(x)
    block = blk(x)
    assert torch.allclose(child.float(), block.float(), atol=1e-2)


@pytest.mark.parametrize("seed", range(8))
def test_child_forward_is_deterministically_correct_across_rng_states(synth, seed):
    """Flake hunt: unseeded RNG used to decide pass/fail. Now it must not."""
    torch.manual_seed(seed)
    bundle = _load(synth, "sequential")
    blk = bundle.transformer.transformer_blocks[0]
    x = torch.randn(1, IN, dtype=torch.bfloat16)
    out = blk.bf16_proj(x)
    want = x.float() @ torch.full((IN, IN), WANT).T
    assert torch.allclose(out.float(), want, atol=1e-2), f"seed={seed}"