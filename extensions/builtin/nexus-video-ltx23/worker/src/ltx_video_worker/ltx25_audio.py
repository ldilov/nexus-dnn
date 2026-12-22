"""LTX-2.5 soundtrack: per-segment latents on disk, one decode for the whole timeline."""

from __future__ import annotations

import gc
import os
import wave
from collections.abc import Sequence
from pathlib import Path
from typing import Any

from .ltx25_joint import audio_latent_count
from .ltx25_post import _run

AUDIO_UNAVAILABLE = "audio:unavailable"
_AAC_BITRATE = "192k"
_MUX_TIMEOUT_S = 600.0
# Independent rounding of window starts and lengths can leave a one-latent hole.
_ROUNDING_GAP = 1
_SAMPLE_BYTES = 2
_PCM_PEAK = 32767


def record_unavailable(logger: Any, fallbacks: list[str] | None, reason: object) -> None:
    logger.warning("ltx25.soundtrack_unavailable", error=str(reason))
    if fallbacks is not None and AUDIO_UNAVAILABLE not in fallbacks:
        fallbacks.append(AUDIO_UNAVAILABLE)


def save_window(path: Path, latent: Any, start: int) -> None:
    """Store a segment's whole audio window and where it begins on the timeline."""
    from safetensors.torch import save_file

    path.parent.mkdir(parents=True, exist_ok=True)
    save_file({"latent": latent.float().contiguous()}, str(path), metadata={"start": str(start)})


def load_timeline(paths: Sequence[Path]) -> Any:
    """Join segment windows; each overwrites the timeline from its own absolute start."""
    import torch
    from safetensors import safe_open

    timeline = None
    for path in paths:
        with safe_open(str(path), framework="pt") as stored:
            latent = stored.get_tensor("latent")
            start = int(stored.metadata()["start"])
        if timeline is None:
            timeline = latent
            continue
        if start > timeline.shape[2] + _ROUNDING_GAP:
            raise RuntimeError(f"audio gap before {path}: {timeline.shape[2]} < {start}")
        hole = max(0, start - timeline.shape[2])
        held = timeline[:, :, -1:].expand(-1, -1, hole, -1)
        timeline = torch.cat([timeline[:, :, :start], held, latent], dim=2)
    return timeline


def window_start(frames_before: int, shared_frames: int, fps: float) -> int:
    """Timeline latent where a window sharing `shared_frames` with the past begins."""
    return audio_latent_count(frames_before - shared_frames, fps)


def _load_component(path: Path, configurator: Any, sd_ops: Any, device: Any) -> Any:
    import torch
    from ltx_core.loader.helpers import create_meta_model
    from ltx_core.loader.sft_loader import SafetensorsModelStateDictLoader

    loader = SafetensorsModelStateDictLoader()
    model = create_meta_model(configurator, loader.metadata(str(path)))
    weights = loader.load([str(path)], sd_ops=sd_ops, device=device)
    model.load_state_dict(weights.sd, strict=True, assign=True)
    return model.to(device=device, dtype=torch.bfloat16).eval()


def decode_timeline(vae_path: Path, latent: Any, device: Any) -> tuple[Any, int]:
    """`(channels, samples)` waveform and its sampling rate."""
    import torch
    from ltx_core.model import audio_vae

    decoder = _load_component(
        vae_path, audio_vae.AudioDecoderConfigurator,
        audio_vae.AUDIO_VAE_DECODER_COMFY_KEYS_FILTER, device,
    )
    vocoder = _load_component(
        vae_path, audio_vae.VocoderConfigurator, audio_vae.VOCODER_COMFY_KEYS_FILTER, device
    )
    with torch.inference_mode():
        audio = audio_vae.decode_audio(
            latent.to(device=device, dtype=torch.bfloat16), decoder, vocoder
        )
    waveform, rate = audio.waveform.cpu(), audio.sampling_rate
    del decoder, vocoder, audio
    gc.collect()
    if torch.cuda.is_available():
        torch.cuda.empty_cache()
    return waveform, rate


def write_wav(path: Path, waveform: Any, rate: int) -> None:
    pcm = (waveform.float().clamp(-1.0, 1.0) * _PCM_PEAK).round().short()
    with wave.open(str(path), "wb") as out:
        out.setnchannels(pcm.shape[0])
        out.setsampwidth(_SAMPLE_BYTES)
        out.setframerate(rate)
        out.writeframes(pcm.t().contiguous().numpy().tobytes())


def mux(video: Path, wav: Path, seconds: float) -> None:
    """Add `wav` to `video` in place, trimmed or padded with silence to `seconds`."""
    if seconds <= 0:
        raise ValueError(f"unknown video length: {seconds}")
    muxed = video.with_name(f"{video.stem}.muxed.mp4")
    try:
        _run(
            "-i", str(video), "-i", str(wav), "-map", "0:v:0", "-map", "1:a:0",
            "-c:v", "copy", "-c:a", "aac", "-b:a", _AAC_BITRATE,
            "-af", "apad", "-t", f"{seconds:.6f}", "-movflags", "+faststart", str(muxed),
            timeout=_MUX_TIMEOUT_S,
        )
        os.replace(muxed, video)
    finally:
        muxed.unlink(missing_ok=True)


def add_soundtrack(
    video: Path, segments: Sequence[Path], vae_path: Path, device: Any, seconds: float
) -> None:
    """Decode the joined segment audio and mux it into `video`."""
    waveform, rate = decode_timeline(vae_path, load_timeline(segments), device)
    wav = video.with_name(f"{video.stem}.soundtrack.wav")
    try:
        write_wav(wav, waveform, rate)
        mux(video, wav, seconds)
    finally:
        wav.unlink(missing_ok=True)
