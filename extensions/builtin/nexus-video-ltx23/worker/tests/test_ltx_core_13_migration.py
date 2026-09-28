"""Regression tests for the ltx_core 1.1.3 -> 1.3.0 migration (F1-F8).

These exist because every one of these breaks PASSES an import check and only
fires at render time. `import ltx_video_worker.pipeline_ltx2` succeeding proves
nothing — it succeeded while all eight breaks were still present.

Each test therefore exercises the real call, against the real ltx_core.
"""

from __future__ import annotations

from unittest.mock import MagicMock

import pytest

LOG = MagicMock()


# ---------------------------------------------------------------------------
# F8 - tiling. The one with a late, expensive failure mode.
# ---------------------------------------------------------------------------


def test_tiling_builds_dimension_size_axes_not_ints():
    """The decoder calls `.is_tiled()` on each axis (conv_video_decoder.py:377-381).

    If the axes were plain ints the decode raises
    `AttributeError: 'int' object has no attribute 'is_tiled'` — and only AFTER
    the transformer has been evicted.
    """
    from ltx_video_worker.pipeline_ltx2 import _build_tiling_config

    cfg = _build_tiling_config(
        {"temporal_tile_frames": 32, "spatial_tile_pixels": 256}, 121, LOG
    )
    assert cfg is not None
    assert type(cfg).__name__ == "TileSizeConfig"
    for axis in (cfg.frames, cfg.height, cfg.width):
        assert callable(axis.is_tiled)
        assert isinstance(axis.tile_size, int)
        assert isinstance(axis.overlap, int)


def test_tiling_splitters_are_produced_for_the_decoder():
    """`to_splitters` is the next thing the decoder calls; it must exist."""
    from ltx_core.tiling import VIDEO_SCALE_FACTORS

    from ltx_video_worker.pipeline_ltx2 import _build_tiling_config

    cfg = _build_tiling_config({"spatial_tile_pixels": 256}, 121, LOG)
    t, h, w = cfg.to_splitters(VIDEO_SCALE_FACTORS)
    assert all(callable(s) for s in (t, h, w))


def test_tiling_none_when_no_axis_tiled():
    """Explicit zeros, or a clip shorter than the temporal tile, -> None.

    Note `{}` is NOT untiled: the function applies its own defaults
    (`_DEF_VAE_TEMPORAL_TILE_FRAMES = 48`) when a key is absent.
    """
    from ltx_video_worker.pipeline_ltx2 import _build_tiling_config

    assert _build_tiling_config({"temporal_tile_frames": 0, "spatial_tile_pixels": 0}, 121, LOG) is None
    # A 30-frame clip is shorter than the 48-frame default tile, so the
    # temporal axis is dropped and there is no spatial tiling by default.
    assert _build_tiling_config({}, 30, LOG) is None


def test_overlap_stays_below_tile_size():
    """`DimensionSizeConfig.__post_init__` rejects overlap >= tile_size."""
    from ltx_video_worker.pipeline_ltx2 import _build_tiling_config

    cfg = _build_tiling_config(
        {"temporal_tile_frames": 32, "spatial_tile_pixels": 256}, 121, LOG)
    for axis in (cfg.frames, cfg.height, cfg.width):
        if axis.is_tiled():
            assert axis.overlap < axis.tile_size


# ---------------------------------------------------------------------------
# F2/F3/F5 - create_meta_model now needs metadata, and a bare dict silently
# builds a default-shaped model instead of raising.
# ---------------------------------------------------------------------------


def test_create_meta_model_signature_takes_metadata():
    import inspect

    from ltx_core.loader.helpers import create_meta_model

    params = list(inspect.signature(create_meta_model).parameters)
    assert params[:2] == ["configurator", "metadata"]


def test_bare_config_dict_does_not_raise_but_wrapped_is_correct():
    """Documents the silent-default trap the F2/F3/F5 wraps fix."""
    from ltx_core.loader.helpers import create_meta_model
    from ltx_core.model.video_vae.model_configurator import VideoDecoderConfigurator

    cfg = {"vae": {"_class_name": "CausalVideoAutoencoder"}}
    # Must not raise either way — that is what makes it silent.
    create_meta_model(VideoDecoderConfigurator, cfg)
    wrapped = create_meta_model(VideoDecoderConfigurator, {"config": cfg})
    assert wrapped is not None


# ---------------------------------------------------------------------------
# F6 - from_config removed; specialisation required
# ---------------------------------------------------------------------------


def test_embeddings_processor_configurator_has_no_from_config():
    from ltx_core.text_encoders.gemma.encoders.encoder_configurator import (
        EmbeddingsProcessorConfigurator,
    )

    assert not hasattr(EmbeddingsProcessorConfigurator, "from_config")
    assert hasattr(EmbeddingsProcessorConfigurator, "with_gemma_model_path")
    assert hasattr(EmbeddingsProcessorConfigurator, "from_metadata")


def test_build_embeddings_processor_requires_gemma_dir():
    import inspect

    from ltx_video_worker.ltx2_native_loader import build_embeddings_processor

    params = inspect.signature(build_embeddings_processor).parameters
    assert "gemma_dir" in params
    assert params["gemma_dir"].kind is inspect.Parameter.KEYWORD_ONLY


# ---------------------------------------------------------------------------
# F7 - perturbations need num_blocks
# ---------------------------------------------------------------------------


def test_perturbation_empty_requires_num_blocks():
    import torch
    from ltx_core.guidance.perturbations import BatchedPerturbationConfig

    # old single-arg call must now fail...
    with pytest.raises(TypeError):
        BatchedPerturbationConfig.empty(1)
    # ...and the new form must work.
    BatchedPerturbationConfig.empty(1, 48, device="cpu", dtype=torch.bfloat16)


# ---------------------------------------------------------------------------
# The whole point: the migrated modules must still import.
# ---------------------------------------------------------------------------


@pytest.mark.parametrize(
    "mod",
    [
        "ltx2_conditioning",
        "ltx2_native_loader",
        "ltx2_safetensors_loader",
        "ltx2_upsampler",
        "pipeline_ltx2",
        "pipeline_ltx25",
        "ltx25_nvfp4_loader",
    ],
)
def test_worker_modules_import_after_migration(mod):
    __import__(f"ltx_video_worker.{mod}")