"""Exercise the stdin dispatcher with a blocking, CPU-only synthesis service."""

from __future__ import annotations

import asyncio
import json
import queue
import threading
import time
from types import SimpleNamespace
from typing import Any

import pytest

from emotion_tts_worker import handlers, main
from emotion_tts_worker.cancellation import GLOBAL_TOKEN
from emotion_tts_worker.main import RELEASE_MEMORY, Worker
from emotion_tts_worker.rpc import ErrorCodes, Methods


class InputPipe:
    def __init__(self) -> None:
        self.lines: queue.Queue[bytes] = queue.Queue()

    def readline(self) -> bytes:
        return self.lines.get(timeout=10)

    def send(self, request_id: int, method: str, params: Any = None) -> None:
        self.lines.put(json.dumps({
            "jsonrpc": "2.0", "id": request_id, "method": method, "params": params,
        }).encode() + b"\n")


class CapturingWorker(Worker):
    def __init__(self) -> None:
        super().__init__()
        self.outbound: list[dict[str, Any]] = []

    async def _emit(self, payload: dict[str, Any]) -> None:
        self.outbound.append(payload)

    def _emit_sync(self, payload: dict[str, Any]) -> None:
        self.outbound.append(payload)


class BlockingSynthesis:
    def __init__(self) -> None:
        self.started = threading.Event()
        self.bind_gate = threading.Event()
        self.bind_gate.set()
        self.release = threading.Event()
        self.cancel_seen = threading.Event()
        self.finished = threading.Event()
        self.calls = 0

    def handle_synthesize(self, params: Any) -> dict[str, Any]:
        self.calls += 1
        self.started.set()
        assert self.bind_gate.wait(timeout=5)
        GLOBAL_TOKEN.bind(params["request_id"])
        deadline = time.monotonic() + 5
        try:
            while not self.release.wait(timeout=0.01):
                if GLOBAL_TOKEN.is_cancelled():
                    self.cancel_seen.set()
                if time.monotonic() > deadline:
                    raise TimeoutError("fake synthesis was not released")
            return {"status": "cancelled" if GLOBAL_TOKEN.is_cancelled() else "completed"}
        finally:
            GLOBAL_TOKEN.clear()
            self.finished.set()

    handle_synthesize_batch = handle_synthesize


async def eventually(predicate: Any) -> None:
    async with asyncio.timeout(2):
        while not predicate():  # noqa: ASYNC110 — observe thread-owned events and captured RPC replies.
            await asyncio.sleep(0.005)


async def reply(worker: CapturingWorker, request_id: int) -> dict[str, Any]:
    await eventually(lambda: any(frame.get("id") == request_id for frame in worker.outbound))
    return next(frame for frame in worker.outbound if frame.get("id") == request_id)


@pytest.fixture
async def runtime(monkeypatch: pytest.MonkeyPatch):
    stdin = InputPipe()
    service = BlockingSynthesis()
    worker = CapturingWorker()
    monkeypatch.setattr(main.sys, "stdin", SimpleNamespace(buffer=stdin))
    monkeypatch.setattr(main, "drop_page_cache", lambda _: {"files": 0, "bytes": 0})
    monkeypatch.setattr(main, "default_cache_paths", lambda: [])
    monkeypatch.setattr(handlers, "_vram_usage", lambda: (0, 0))
    monkeypatch.setattr(handlers, "_optional_import_version", lambda _: "")
    monkeypatch.setattr(handlers, "_cuda_available", lambda: False)
    monkeypatch.setattr(handlers, "_active_device", lambda: "cpu")
    handlers.register_phase4_handlers(worker, synthesis=service)
    task = asyncio.create_task(worker.run())
    try:
        yield stdin, worker, service, task
    finally:
        service.bind_gate.set()
        service.release.set()
        stdin.lines.put(b"")
        await asyncio.wait_for(task, timeout=3)
        GLOBAL_TOKEN.clear()


@pytest.mark.parametrize("method", [Methods.SYNTHESIZE, Methods.SYNTHESIZE_BATCH])
async def test_health_and_cancel_respond_before_synthesis_finishes(runtime: Any, method: str) -> None:
    stdin, worker, service, _ = runtime
    stdin.send(1, method, {"request_id": "render"})
    await eventually(service.started.is_set)
    stdin.send(2, Methods.HEALTH)
    stdin.send(3, Methods.CANCEL, {"request_id": "render"})
    assert (await reply(worker, 2))["result"]["state"] == "starting"
    assert (await reply(worker, 3))["result"]["cancel_acked"] is True
    await eventually(service.cancel_seen.is_set)
    assert not service.finished.is_set()
    assert not any(frame.get("id") == 1 for frame in worker.outbound)
    service.release.set()
    assert (await reply(worker, 1))["result"]["status"] == "cancelled"


async def test_cancel_before_token_binding_is_not_lost(runtime: Any) -> None:
    stdin, worker, service, _ = runtime
    service.bind_gate.clear()
    stdin.send(1, Methods.SYNTHESIZE_BATCH, {"request_id": "render"})
    await eventually(service.started.is_set)
    stdin.send(2, Methods.CANCEL, {"request_id": "other"})
    assert (await reply(worker, 2))["result"]["cancel_acked"] is False
    stdin.send(3, Methods.CANCEL, {"request_id": "render"})
    assert (await reply(worker, 3))["result"]["cancel_acked"] is True
    service.bind_gate.set()
    await eventually(service.cancel_seen.is_set)
    assert not service.finished.is_set()


async def test_cancel_before_immediate_completion_stays_scoped_to_request(runtime: Any) -> None:
    stdin, worker, service, _ = runtime
    service.bind_gate.clear()
    stdin.send(1, Methods.SYNTHESIZE_BATCH, {"request_id": "render"})
    await eventually(service.started.is_set)
    stdin.send(2, Methods.CANCEL, {"request_id": "render"})
    assert (await reply(worker, 2))["result"]["cancel_acked"] is True
    service.release.set()
    service.bind_gate.set()
    assert (await reply(worker, 1))["result"]["status"] == "cancelled"
    stdin.send(3, Methods.SYNTHESIZE_BATCH, {"request_id": "next"})
    assert (await reply(worker, 3))["result"]["status"] == "completed"
    assert service.calls == 2


async def test_mutations_rejected_while_synthesis_owns_model(runtime: Any) -> None:
    stdin, worker, service, _ = runtime
    mutation_calls: list[Any] = []

    async def mutation(params: Any) -> None:
        mutation_calls.append(params)

    methods = [Methods.MODEL_LOAD, Methods.MODEL_UNLOAD, RELEASE_MEMORY,
               Methods.AUDIO_EDIT, Methods.AUDIO_EDIT_PREVIEW, Methods.SETTINGS_APPLY]
    for method in methods:
        worker.register(method, mutation, replace=True)
    stdin.send(1, Methods.SYNTHESIZE_BATCH, {"request_id": "render"})
    await eventually(service.started.is_set)
    for request_id, method in enumerate([*methods, Methods.SYNTHESIZE, Methods.SYNTHESIZE_BATCH], 2):
        stdin.send(request_id, method, {"request_id": "second"})
        error = (await reply(worker, request_id))["error"]
        assert error["code"] == ErrorCodes.RUNTIME_UNAVAILABLE
        assert error["data"]["category"] == "worker_busy"
    assert mutation_calls == []
    assert service.calls == 1
    service.release.set()
    await reply(worker, 1)
    stdin.send(20, Methods.MODEL_UNLOAD, {"released": True})
    assert (await reply(worker, 20))["result"] is None
    assert mutation_calls == [{"released": True}]


@pytest.mark.parametrize("stop", ["eof", "shutdown", "cancel_run"])
async def test_stop_requests_cooperative_cancel_and_drains_operation(runtime: Any, stop: str) -> None:
    stdin, worker, service, task = runtime
    stdin.send(1, Methods.SYNTHESIZE_BATCH, {"request_id": "render"})
    await eventually(service.started.is_set)
    if stop == "eof":
        stdin.lines.put(b"")
    elif stop == "cancel_run":
        task.cancel()
    else:
        stdin.send(2, Methods.SHUTDOWN)
    await eventually(service.cancel_seen.is_set)
    assert not task.done()
    assert not service.finished.is_set()
    service.release.set()
    assert await asyncio.wait_for(task, timeout=2) == 0
    assert service.finished.is_set()
    assert (await reply(worker, 1))["result"]["status"] == "cancelled"
    if stop == "shutdown":
        assert (await reply(worker, 2))["result"]["status"] == "shutting_down"


async def test_model_load_does_not_block_control_lane(runtime: Any, monkeypatch: pytest.MonkeyPatch) -> None:
    stdin, worker, service, _ = runtime
    adapter = SimpleNamespace(_settings=SimpleNamespace(model_dir_abs="unused"), ensure_model=lambda: None)
    monkeypatch.setattr(handlers, "probe_model_dir", lambda *_: SimpleNamespace(present=True))

    def load(**_: Any) -> dict[str, Any]:
        service.started.set()
        assert service.release.wait(timeout=5)
        service.finished.set()
        return {"loaded": True}

    monkeypatch.setattr(handlers, "orchestrate_load", load)
    worker._handlers = {}
    worker._register_intrinsic()
    handlers.register_phase4_handlers(worker, adapter=adapter)
    stdin.send(1, Methods.MODEL_LOAD)
    await eventually(service.started.is_set)
    stdin.send(2, Methods.HEALTH)
    stdin.send(3, Methods.HANDSHAKE)
    assert "result" in await reply(worker, 2)
    assert "result" in await reply(worker, 3)
    assert not service.finished.is_set()
    service.release.set()
    assert (await reply(worker, 1))["result"]["loaded"] is True
