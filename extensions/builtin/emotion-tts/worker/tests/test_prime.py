"""Warmup synthesis: runs the real inference path once and leaves nothing behind."""

from __future__ import annotations

import json
from pathlib import Path
from types import SimpleNamespace
from typing import Any

import numpy as np
import pytest
import soundfile as sf

from emotion_tts_worker.handlers import register_phase4_handlers
from emotion_tts_worker.indextts_adapter import AdapterSettings, IndexTtsAdapter
from emotion_tts_worker.main import Worker


class CapturingWorker(Worker):
    def __init__(self) -> None:
        self.outbound: list[dict[str, Any]] = []
        super().__init__()

    async def _emit(self, payload: dict[str, Any]) -> None:
        self.outbound.append(payload)

    def _emit_sync(self, payload: dict[str, Any]) -> None:
        self.outbound.append(payload)


def _adapter(tmp_path: Path, calls: list[dict[str, Any]], family: str) -> IndexTtsAdapter:
    adapter = IndexTtsAdapter(AdapterSettings(str(tmp_path)), model_family=family)

    def infer(**kwargs: Any) -> tuple[int, Any]:
        wave, rate = sf.read(kwargs["spk_audio_prompt"])
        calls.append({**kwargs, "voice_seconds": len(wave) / rate})
        return 22_050, np.zeros((100, 1), dtype=np.int16)

    def infer_generator(**kwargs: Any) -> Any:
        yield infer(**kwargs)

    adapter._model = SimpleNamespace(infer=infer, infer_generator=infer_generator)
    return adapter


@pytest.mark.parametrize("family", ["indextts-2", "indextts-2-5"])
def test_prime_runs_one_short_inference_and_removes_its_voice(tmp_path: Path, family: str) -> None:
    calls: list[dict[str, Any]] = []
    adapter = _adapter(tmp_path, calls, family)

    adapter.prime()

    assert len(calls) == 1
    assert calls[0]["output_path"] is None
    assert calls[0]["voice_seconds"] == pytest.approx(3)
    assert calls[0]["max_mel_tokens"] <= 40
    assert not Path(calls[0]["spk_audio_prompt"]).exists()


@pytest.mark.asyncio
async def test_prime_rpc_reports_duration(tmp_path: Path) -> None:
    worker = CapturingWorker()
    register_phase4_handlers(worker, adapter=_adapter(tmp_path, [], "indextts-2-5"))
    request = {"jsonrpc": "2.0", "id": 1, "method": "model.prime", "params": {}}

    await worker._dispatch_line(json.dumps(request).encode() + b"\n")

    result = worker.outbound[-1]["result"]
    assert result["primed"] is True
    assert result["seconds"] >= 0
