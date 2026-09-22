"""Streaming format, lifetime and cancellation regressions."""

from __future__ import annotations

import shutil
import weakref

import numpy as np
import pytest
import soundfile as sf

from emotion_tts_worker.cancellation import CancelToken, CancelledError
from emotion_tts_worker.phrase_audio import PhraseAudioWriter


def test_normal_wav_keeps_riff_container_and_float_samples(tmp_path):
    target = tmp_path / "speech.wav"
    source = np.array([0.0, 0.1, -0.1], dtype=np.float32)
    with PhraseAudioWriter(target, 1, CancelToken()) as writer:
        writer.append(source, 22050, 0, fade=False)
        writer.finish()
    assert target.read_bytes()[:4] == b"RIFF"
    assert sf.info(target).subtype == "FLOAT"
    actual, rate = sf.read(target, dtype="float32")
    assert rate == 22050
    np.testing.assert_array_equal(actual, source)


def test_writer_does_not_retain_previous_phrase_arrays(tmp_path):
    token = CancelToken()
    target = tmp_path / "long.wav"
    with PhraseAudioWriter(target, 1, token) as writer:
        references = []
        for _ in range(100):
            wave = np.ones(1000, dtype=np.float32)
            references.append(weakref.ref(wave))
            writer.append(wave, 24000, 0, fade=False)
            del wave
        assert all(ref() is None for ref in references)
        assert writer.frames == 100000
        writer.finish()
    assert sf.info(target).frames == 100000


@pytest.mark.skipif(not shutil.which("ffmpeg"), reason="Optional compressed encoder unavailable")
@pytest.mark.parametrize("extension", ["mp3", "flac", "ogg", "opus", "aac", "m4a"])
def test_compressed_formats_finalize_from_disk_pcm(tmp_path, extension):
    from emotion_tts_worker.audio_edit.codecs import decode_source

    target = tmp_path / f"speech.{extension}"
    with PhraseAudioWriter(target, 2, CancelToken()) as writer:
        writer.append(np.zeros(2400, np.float32), 24000, 0, fade=False)
        writer.finish()
    assert target.stat().st_size > 0
    wave, rate = decode_source(target)
    assert wave.ndim == 2 and wave.shape[1] == 2 and rate > 0
    assert list(tmp_path.iterdir()) == [target]


def test_encoding_cancel_kills_process_and_cleans_intermediate(tmp_path, monkeypatch):
    from emotion_tts_worker import phrase_audio

    token = CancelToken()
    token.bind("req")
    killed = []
    monkeypatch.setattr(phrase_audio.shutil, "which", lambda _: "ffmpeg")

    class Encoder:
        returncode = None

        def __init__(self, *_args, **_kwargs):
            token.cancel("req")

        def poll(self):
            return self.returncode

        def kill(self):
            killed.append(True)
            self.returncode = -1

        def wait(self, **_kwargs):
            return self.returncode

    monkeypatch.setattr(phrase_audio.subprocess, "Popen", Encoder)
    with pytest.raises(CancelledError), PhraseAudioWriter(tmp_path / "speech.mp3", 1, token) as writer:
        writer.append(np.zeros(100, np.float32), 24000, 0, fade=False)
        writer.finish()
    assert killed == [True] and not list(tmp_path.iterdir())
