"""Bounded-memory assembly of independently generated mono phrases."""

from __future__ import annotations

import shutil
import subprocess
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

from .audio_edit.codecs import ENCODE_CODEC_BY_EXT
from .cancellation import CancelToken

_SFC_RF64_AUTO_DOWNGRADE = 0x1210


class PhraseAudioWriter:
    def __init__(self, target: Path, channels: int, token: CancelToken) -> None:
        self.target = target
        self.channels = channels
        self.token = token
        self.frames = 0
        self.sample_rate: int | None = None
        self._stream: sf.SoundFile | None = None
        self._scratch: Path | None = None

    def __enter__(self) -> PhraseAudioWriter:
        return self

    def __exit__(self, *_: object) -> None:
        if self._stream is not None:
            self._stream.close()
        if self._scratch is not None:
            self._scratch.unlink(missing_ok=True)

    def append(self, wave: np.ndarray, sample_rate: int, pause_ms: int, *, fade: bool) -> None:
        self.token.check()
        if self.sample_rate is not None and sample_rate != self.sample_rate:
            raise ValueError("Speech phrases returned different sample rates")
        if self._stream is None:
            self._open(sample_rate)
        if fade:
            width = min(round(sample_rate * 0.005), len(wave) // 2)
            if width:
                ramp = np.linspace(0.0, 1.0, width, dtype=np.float32)
                wave[:width] *= ramp
                wave[-width:] *= ramp[::-1]
        self._write(wave)
        remaining = round(sample_rate * pause_ms / 1000)
        while remaining > 0:
            self.token.check()
            count = min(remaining, 65536)
            self._write(np.zeros(count, dtype=np.float32))
            remaining -= count

    def _write(self, mono: np.ndarray) -> None:
        assert self._stream is not None
        samples = mono if self.channels == 1 else np.column_stack((mono, mono))
        self._stream.write(samples)
        self.frames += len(mono)

    def _open(self, sample_rate: int) -> None:
        if not isinstance(sample_rate, (int, np.integer)) or sample_rate <= 0:
            raise ValueError("Speech phrase returned an invalid sample rate")
        self.target.parent.mkdir(parents=True, exist_ok=True)
        ext = self.target.suffix.lower()
        output = self.target
        if ext not in ("", ".wav", ".flac"):
            if ext not in ENCODE_CODEC_BY_EXT:
                raise ValueError(f"unsupported output format: {ext!r}")
            if not shutil.which("ffmpeg"):
                raise RuntimeError(f"ffmpeg required to encode {ext} but not on PATH")
            with tempfile.NamedTemporaryFile(suffix=".wav", dir=self.target.parent, delete=False) as scratch:
                self._scratch = Path(scratch.name)
            output = self._scratch
        self.sample_rate = int(sample_rate)
        self._stream = sf.SoundFile(
            str(output), mode="w", samplerate=int(sample_rate), channels=self.channels,
            format="FLAC" if ext == ".flac" else "RF64",
            subtype="PCM_24" if ext == ".flac" else "FLOAT",
        )
        if ext != ".flac":
            # libsndfile finalizes files below 4 GiB as ordinary RIFF/WAV for player compatibility.
            enabled = sf._snd.sf_command(self._stream._file, _SFC_RF64_AUTO_DOWNGRADE, sf._ffi.NULL, sf._snd.SF_TRUE)
            if not enabled:
                raise RuntimeError("Audio library cannot finalize compatible WAV headers")

    def finish(self) -> None:
        self.token.check()
        if self._stream is None:
            raise ValueError("No speech audio was generated")
        self._stream.close()
        self._stream = None
        if self._scratch is None:
            return
        codec, extra = ENCODE_CODEC_BY_EXT[self.target.suffix.lower()]
        command = ["ffmpeg", "-y", "-loglevel", "error", "-i", str(self._scratch),
                   "-c:a", codec, *extra, str(self.target)]
        with tempfile.TemporaryFile() as errors:
            process = subprocess.Popen(command, stdout=subprocess.DEVNULL, stderr=errors)
            try:
                while True:
                    self.token.check()
                    try:
                        code = process.wait(timeout=0.1)
                        break
                    except subprocess.TimeoutExpired:
                        continue
                if code:
                    errors.seek(max(0, errors.tell() - 8192))
                    raise RuntimeError(f"ffmpeg encode failed: {errors.read().decode('utf-8', errors='replace')}")
            finally:
                if process.poll() is None:
                    process.kill()
                process.wait()
