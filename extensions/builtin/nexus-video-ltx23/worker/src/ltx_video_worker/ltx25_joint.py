"""Joint-generation extras for one denoise run: soundtrack latent and keyframe slots."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

AUDIO_LATENTS_PER_SECOND = 25.0
# A separate stream keeps the video noise identical with audio on or off.
_AUDIO_SEED_OFFSET = 20_000
_AUDIO_CHANNELS = 8
_AUDIO_MEL_BINS = 16


def audio_latent_count(num_frames: int, fps: float) -> int:
    """Audio latent frames that span `num_frames` video frames."""
    return round(num_frames / fps * AUDIO_LATENTS_PER_SECOND)


@dataclass
class _AudioState:
    tokens: Any
    clean: Any
    mask: Any
    positions: Any


@dataclass
class AudioTrack:
    """The audio modality across both stages; `pinned` leading latents are kept verbatim.

    `begin` starts a stage from noise, or re-noises the previous stage's result.
    """

    length: int
    context: Any
    seed: int
    pinned: Any = None
    latent: Any = None
    _state: _AudioState | None = field(default=None, repr=False)
    _generator: Any = field(default=None, repr=False)

    def begin(self, sigma: float, device: Any, dtype: Any) -> None:
        import torch

        if self._generator is None:
            self._generator = torch.Generator("cpu").manual_seed(self.seed + _AUDIO_SEED_OFFSET)
        tools = self._tools()
        start = None if self.latent is None else self.latent.to(device=device, dtype=dtype)
        initial = tools.create_initial_state(device=device, dtype=dtype, initial_latent=start)
        mask = torch.ones(1, self.length, 1, device=device, dtype=torch.float32)
        clean = initial.latent
        if self.pinned is not None:
            count = self.pinned.shape[2]
            pinned = tools.patchifier.patchify(self.pinned.to(device=device, dtype=dtype))
            clean = torch.cat([pinned, clean[:, count:]], dim=1)
            mask[:, :count] = 0.0
        noised = (1.0 - sigma) * clean.float() + sigma * self._noise(clean).float()
        tokens = torch.where(mask == 0, clean.float(), noised).to(dtype)
        self._state = _AudioState(tokens, clean, mask, initial.positions)

    def modality(self, sigma: float) -> Any:
        import torch
        from ltx_core.model.transformer.modality import Modality

        state = self._state
        dtype, device = state.tokens.dtype, state.tokens.device
        return Modality(
            latent=state.tokens,
            sigma=torch.tensor([sigma], device=device, dtype=dtype),
            timesteps=(sigma * state.mask[..., 0]).to(dtype),
            positions=state.positions,
            context=self.context.to(device=device, dtype=dtype),
        )

    def advance(self, velocity: Any, sigmas: Any, index: int, stepper: Any, ancestral: bool) -> None:
        import torch
        from ltx_core.utils import to_denoised

        state = self._state
        denoised = to_denoised(state.tokens, velocity, sigmas[index] * state.mask)
        noise = self._noise(state.tokens) if ancestral else None
        stepped = stepper.step(
            sample=state.tokens, denoised_sample=denoised,
            sigmas=sigmas, step_index=index, noise=noise,
        )
        state.tokens = torch.where(state.mask == 0, state.clean, stepped.to(state.clean.dtype))

    def finish(self) -> None:
        tools = self._tools()
        tokens = self._state.tokens
        self.latent = tools.patchifier.unpatchify(tokens, output_shape=tools.target_shape).cpu()
        self._state = None

    def _noise(self, like: Any) -> Any:
        import torch

        noise = torch.randn(like.shape, generator=self._generator, dtype=torch.float32)
        return noise.to(device=like.device, dtype=like.dtype)

    def _tools(self) -> Any:
        from ltx_core.components.patchifiers import AudioPatchifier
        from ltx_core.tools import AudioLatentTools
        from ltx_core.types import AudioLatentShape

        shape = AudioLatentShape(1, _AUDIO_CHANNELS, self.length, _AUDIO_MEL_BINS)
        return AudioLatentTools(patchifier=AudioPatchifier(patch_size=1), target_shape=shape)


@dataclass
class StageExtras:
    """Passed through a denoise run; `generated_keyframes` is filled when slots were requested."""

    audio: AudioTrack | None = None
    generated_keyframes: Any = None
