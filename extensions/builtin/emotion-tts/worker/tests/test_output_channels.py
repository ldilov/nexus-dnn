"""Unit tests for dual-mono stereo output.

IndexTTS-2 synthesizes a single mono voice; `output_channels=2` in the
generation map duplicates it into an L=R stereo file for downstream tools
that reject mono input. The helpers resolve the requested channel count
(coercion + clamp) and tile the mono waveform without touching the mono
path (channels<=1 returns the array unchanged).
"""

from __future__ import annotations

import numpy as np

from emotion_tts_worker.indextts_adapter import (
    _apply_output_channels,
    _resolve_output_channels,
)


def test_resolve_defaults_to_mono_when_absent() -> None:
    assert _resolve_output_channels({}) == 1


def test_resolve_reads_explicit_stereo() -> None:
    assert _resolve_output_channels({"output_channels": 2}) == 2


def test_resolve_coerces_string_and_float() -> None:
    assert _resolve_output_channels({"output_channels": "2"}) == 2
    assert _resolve_output_channels({"output_channels": 2.0}) == 2


def test_resolve_clamps_above_two_to_stereo() -> None:
    assert _resolve_output_channels({"output_channels": 6}) == 2


def test_resolve_falls_back_to_mono_on_garbage_or_null() -> None:
    assert _resolve_output_channels({"output_channels": "nope"}) == 1
    assert _resolve_output_channels({"output_channels": None}) == 1
    assert _resolve_output_channels({"output_channels": 0}) == 1


def test_apply_mono_returns_array_unchanged() -> None:
    mono = np.arange(8, dtype=np.float32)
    out = _apply_output_channels(mono, 1)
    assert out.ndim == 1
    assert np.array_equal(out, mono)


def test_apply_stereo_duplicates_into_two_identical_channels() -> None:
    mono = np.arange(8, dtype=np.float32)
    out = _apply_output_channels(mono, 2)
    assert out.shape == (8, 2)
    assert np.array_equal(out[:, 0], out[:, 1])
    assert np.array_equal(out[:, 0], mono)


def test_apply_stereo_flattens_row_vector_before_tiling() -> None:
    row = np.arange(8, dtype=np.float32).reshape(1, 8)
    out = _apply_output_channels(row, 2)
    assert out.shape == (8, 2)
    assert np.array_equal(out[:, 0], out[:, 1])
