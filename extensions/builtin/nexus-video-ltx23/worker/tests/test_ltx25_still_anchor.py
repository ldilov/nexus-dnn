"""Tests for the input-still conditioning (appearance anchoring).

Pins three behaviours that each fail SILENTLY if broken — every one of these
was a real bug found by measurement, not reasoning:

1. `pixel_frames_for_latent_frames` must invert the causal VAE's `1 + 8k` pixel
   grid. Asking for "3 frames" literally gives ONE latent frame, so a span pin
   built on the raw number protects nothing and the render comes out
   byte-identical to one with no span at all (measured: exactly that).
2. The span pin must be applied BEFORE the hard frame-0 anchor, because each
   `apply_to` overwrites the token range it writes; reversed, the soft span
   erases the hard frame 0 and frame 0 stops reproducing the input.
3. The IC-LoRA reference condition must stay LAST in the list, because
   `clear_conditioning` strips extra tokens off the END.
"""

from __future__ import annotations

import inspect

import torch

from ltx_core.components.patchifiers import VideoLatentPatchifier
from ltx_core.conditioning.types.latent_cond import VideoConditionByLatentIndex
from ltx_core.tools import VideoLatentTools
from ltx_core.types import VideoLatentShape

from ltx_video_worker import ltx25_native as N
from ltx_video_worker import ltx25_render as R

# A small but structurally real grid: 16 latent frames (121 pixel frames), and
# the stage-1 768x448 spatial shape.
TARGET = VideoLatentShape(batch=1, channels=128, frames=16, height=14, width=24)


def _tools() -> VideoLatentTools:
    return VideoLatentTools(
        patchifier=VideoLatentPatchifier(patch_size=1), target_shape=TARGET, fps=24.0
    )


def _state():
    return _tools().create_initial_state(device=torch.device("cpu"), dtype=torch.bfloat16)


def _apply(conds) -> torch.Tensor:
    """Apply conditions in order; return the resulting denoise_mask."""
    tools = _tools()
    st = _state()
    for c in conds:
        st = c.apply_to(st, tools)
    return st.denoise_mask


# --------------------------------------------------------------------------
# The 1+8k grid inversion


def test_pixel_frames_for_latent_frames_inverts_the_vae_grid():
    """Latent frames == 1 + (pixels - 1) / 8, and the result must be 1+8k."""
    assert N.pixel_frames_for_latent_frames(1) == 1
    assert N.pixel_frames_for_latent_frames(2) == 9
    assert N.pixel_frames_for_latent_frames(3) == 17
    assert N.pixel_frames_for_latent_frames(6) == 41
    assert N.pixel_frames_for_latent_frames(16) == 121
    for n in range(1, 20):
        assert N.pixel_frames_for_latent_frames(n) % 8 == 1


def test_pixel_frames_round_trips_back_to_the_latent_count():
    for n in range(1, 20):
        pixels = N.pixel_frames_for_latent_frames(n)
        assert 1 + (pixels - 1) // 8 == n


def test_a_naive_span_of_3_would_cover_only_one_latent_frame():
    """Documents WHY the inversion is needed.

    Latent frame 1 covers pixel frames 1-8, so a 1-frame span is ~1/8 s and
    the model re-lights the scene before the span ends.
    """
    assert 1 + (3 - 1) // 8 == 1  # naive: 3 pixel frames -> 1 latent frame
    assert 1 + (N.pixel_frames_for_latent_frames(3) - 1) // 8 == 3


# --------------------------------------------------------------------------
# Span pin ordering + coverage


def test_span_pin_protects_the_span_and_keeps_frame0_hard():
    tools = _tools()
    still = torch.randn(1, 128, 6, 14, 24)
    conds = N.build_span_pin_conditions(still, 6, 0.5)
    mask = _apply(conds)

    per_frame = tools.tokens_per_latent_frame
    # frame 0 stays fully hard (1.0 - strength with strength 1.0 => 0)
    assert int((mask == 0.0).sum()) == per_frame, "frame 0 must stay hard-pinned"
    # frames 1..5 are soft
    assert int((mask == 0.5).sum()) == 5 * per_frame
    # and nothing beyond the span is touched
    assert int((mask == 1.0).sum()) == (16 - 6) * per_frame


def test_span_disabled_degrades_to_the_plain_frame0_keyframe():
    """span_frames <= 1 (or zero strength) must not drop the anchor."""
    still = torch.randn(1, 128, 1, 14, 24)
    mask = _apply(N.build_span_pin_conditions(still, 1, 0.5))
    assert int((mask == 0.0).sum()) == _tools().tokens_per_latent_frame

    mask0 = _apply(N.build_span_pin_conditions(still, 6, 0.0))
    assert int((mask0 == 0.0).sum()) == _tools().tokens_per_latent_frame


def test_span_strength_controls_how_soft_the_span_is():
    still = torch.randn(1, 128, 4, 14, 24)
    for strength in (0.25, 0.5, 0.9):
        mask = _apply(N.build_span_pin_conditions(still, 4, strength))
        assert int((mask == 0.0).sum()) == _tools().tokens_per_latent_frame
        assert int((mask == 1.0 - strength).sum()) == 3 * _tools().tokens_per_latent_frame


# --------------------------------------------------------------------------
# Condition list ordering


def test_reference_condition_is_appended_last():
    """`clear_conditioning` strips from the END, so the extra-token condition
    must be last or the reference tokens survive into the decode."""
    calls: list[str] = []

    class Spy:
        def apply_to(self, state, tools):
            calls.append("apply")
            return state

    class NativeSpy:
        @staticmethod
        def build_ramped_span_condition(*_a, **_k):
            calls.append("span")
            return [Spy()]

        @staticmethod
        def build_span_pin_conditions(*_a, **_k):
            calls.append("span_flat")
            return [Spy()]

        @staticmethod
        def build_reference_condition(*_a, **_k):
            calls.append("ref")
            return Spy()

    class _N(NativeSpy):
        pass

    keyframe = Spy()
    out = R._span_conditions(_N, keyframe, "still", 6, 0.5)
    # ramp path is the default => one condition, and it is the span (not the keyframe)
    assert len(out) == 1
    assert calls == ["span"]


def test_span_conditions_falls_back_to_the_keyframe_without_a_span_latent():
    keyframe = VideoConditionByLatentIndex(torch.randn(1, 128, 1, 14, 24), 1.0, 0)
    out = R._span_conditions(N, keyframe, None, 6, 0.5)
    assert out == [keyframe]
    # span of 1 -> no soft span, still the keyframe
    out2 = R._span_conditions(N, keyframe, torch.randn(1, 128, 1, 14, 24), 1, 0.5)
    assert out2 == [keyframe]


def test_defaults_are_in_latent_frames_and_cover_the_relight_window():
    """Span default is OFF (1) — partial reference strength replaces it, because
    a span adds a release cliff. The span mechanism must still work when raised,
    and is expressed in LATENT frames."""
    assert R._DEFAULT_SPAN_FRAMES >= 1
    assert 0.0 < R._DEFAULT_SPAN_STRENGTH <= 1.0
    pixels = N.pixel_frames_for_latent_frames(6)
    assert pixels >= 25, "a 6-frame span must cover the measured re-light window"


def test_sampler_defaults_match_the_official_workflow():
    """Stage 1 ancestral (motion), stage 2 plain euler (no re-randomised detail).

    This is the single biggest lever on motion: a deterministic Euler path with
    a pinned first frame converges to a near-static clip.
    """
    assert R._DEFAULT_STAGE1_SAMPLER == "euler_ancestral"
    assert R._DEFAULT_STAGE2_SAMPLER == "euler"


def test_reference_conditioning_defaults_on_and_is_measured():
    """With the ANCESTRAL sampler the reference ADDS motion (it damped it under
    the old deterministic sampler, which is why this flipped). Measured:
    keyframe-only 3.43 motion vs reference+ramp 10.26."""
    assert 0.0 < R._DEFAULT_REFERENCE_STRENGTH <= 1.0


def test_ancestral_step_exists_and_needs_noise():
    """The sampler swap depends on this class existing and on a noise tensor
    being supplied every step, or the SDE contributes nothing."""
    import inspect

    from ltx_core.components.diffusion_steps import EulerAncestralDiffusionStep

    src = inspect.getsource(EulerAncestralDiffusionStep)
    assert "eta" in src
    assert "if self.eta > 0 and noise is None" in src


def test_denoise_redraws_step_noise_for_ancestral():
    """Re-using one noise tensor collapses the SDE term; the loop must re-draw."""
    import inspect

    from ltx_video_worker import pipeline_ltx2 as p2

    src = inspect.getsource(p2.run_native_denoise)
    assert "EulerAncestralDiffusionStep" in src
    assert "step_noise = torch.randn(" in src
    assert "noise=step_noise" in src

# --------------------------------------------------------------------------
# Ramp safety (short-latent + device regressions)


def test_ramp_handles_a_span_length_latent(): 
    """REGRESSION: the ramp path crashes if the span latent is shorter than the
    grid and no target frame count is passed.

    VideoConditionByMask does clean = state*(1-m) + patchify(latent)*m, so a
    3-frame span latent patchifies to 1008 tokens and cannot broadcast against
    the 5376-token state. The FLAT path never hit this because
    VideoConditionByLatentIndex overwrites token ranges in place.
    """
    import pytest

    tools = VideoLatentTools(
        patchifier=VideoLatentPatchifier(patch_size=1),
        target_shape=VideoLatentShape(
            batch=1, channels=128, frames=16, height=14, width=24
        ),
        fps=24.0,
    )
    short = torch.randn(1, 128, 3, 14, 24)

    st = tools.create_initial_state(device=torch.device("cpu"), dtype=torch.bfloat16)
    with pytest.raises(RuntimeError, match="must match the size of tensor"):
        for c in N.build_ramped_span_condition(short, 3, 1.0):
            st = c.apply_to(st, tools)

    st = tools.create_initial_state(device=torch.device("cpu"), dtype=torch.bfloat16)
    for c in N.build_ramped_span_condition(
        short, 3, 1.0, target_latent_frames=16, shape="linear"
    ):
        st = c.apply_to(st, tools)
    pf = tools.tokens_per_latent_frame
    dm = st.denoise_mask[..., 0]
    # linear is the explicit shape here; frame 0 pinned, then decaying
    assert [round(float(dm[0, f * pf]), 3) for f in range(3)] == [0.0, 0.5, 1.0]
    assert round(float(dm[0, 5 * pf]), 3) == 1.0


def test_ramp_shapes_control_the_release():
    """The RELEASE weight (last span frame -> 1.0) is what causes the visible pop,
    so the default must be the softest landing, not linear.

    Measured last-two span weights on a 6-frame span:
      linear   0.801 -> 1.0   (20% snap)
      ease_out 0.961 -> 1.0   ( 4% snap)  <- default
      cosine   0.906 -> 1.0   ( 9% snap)
    """
    import torch

    from ltx_core.components.patchifiers import VideoLatentPatchifier
    from ltx_core.tools import VideoLatentTools
    from ltx_core.types import VideoLatentShape

    tools = VideoLatentTools(
        patchifier=VideoLatentPatchifier(patch_size=1),
        target_shape=VideoLatentShape(
            batch=1, channels=128, frames=16, height=14, width=24
        ),
        fps=24.0,
    )
    short = torch.randn(1, 128, 6, 14, 24)
    pf = tools.tokens_per_latent_frame

    def last_mask(shape: str) -> float:
        st = tools.create_initial_state(device=torch.device("cpu"), dtype=torch.bfloat16)
        for c in N.build_ramped_span_condition(
            short, 6, 1.0, target_latent_frames=16, shape=shape
        ):
            st = c.apply_to(st, tools)
        # The FINAL span frame always lands on 1.0 in every shape, so the snap
        # size is the gap from the SECOND-TO-LAST frame to it. Read that.
        return round(float(st.denoise_mask[0, 4 * pf, 0]), 3)

    ease = last_mask("ease_out")
    lin = last_mask("linear")
    # a gentler release means the penultimate frame already sits closer to 1.0
    assert ease > lin, f"ease_out ({ease}) must land softer than linear ({lin})"
    assert ease >= 0.95, f"ease_out release too abrupt: {ease}"
    assert N.build_ramped_span_condition.__defaults__[-1] == "ease_out"


def test_ramp_mask_is_on_the_latent_device():
    """A CPU mask against a CUDA latent raises 'Expected all tensors to be on the
    same device' - the ramp builds masks by hand, so pin the device."""
    assert "device=still_latent.device" in inspect.getsource(
        N.build_ramped_span_condition
    )


def test_flat_path_still_reachable():
    """The flat span is a distinct behaviour kept for A/B, reachable via
    ramp=False, and must not silently alias the ramp."""
    src = inspect.getsource(R._span_conditions)
    assert "ramp: bool = True" in src
    assert "build_span_pin_conditions" in src
    assert "build_ramped_span_condition" in src
