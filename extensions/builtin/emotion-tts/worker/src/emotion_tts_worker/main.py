"""stdio NDJSON JSON-RPC 2.0 event loop entry point.

Phase 2 ships the loop + dispatcher + three intrinsic methods
(``handshake``, ``health``, ``shutdown``). Synthesis handlers
(``synthesize``, ``synthesize.batch``, ``voice.probe``, ``cancel``) land in
Phase 3 under user-story tasks.
"""

from __future__ import annotations

import asyncio
import concurrent.futures
import gc
import json
import sys
import threading
from typing import Any, Awaitable, Callable

from . import __version__
from .cancellation import GLOBAL_TOKEN
from .page_cache import default_cache_paths, drop_page_cache
from .rpc import ErrorCodes, Methods, error_response, ok_response
from .telemetry import WorkerLogger

Handler = Callable[[dict[str, Any] | list[Any] | None], Awaitable[Any]]
ProtocolVersion = "1.0"

# REQUIRED: every nexus worker implements runtime.release_memory.
RELEASE_MEMORY = "runtime.release_memory"
CONTROL_METHODS = frozenset({Methods.HANDSHAKE, Methods.HEALTH, Methods.CANCEL, Methods.SHUTDOWN})


def _cuda_memory_mb() -> tuple[int, int]:
    """Return (allocated_mb, total_mb). Zeros when torch/CUDA is absent."""
    try:
        import torch

        if torch.cuda.is_available():
            used = torch.cuda.memory_allocated() // (1024 * 1024)
            total = torch.cuda.get_device_properties(0).total_memory // (1024 * 1024)
            return int(used), int(total)
    except (ImportError, RuntimeError):
        pass
    return 0, 0


def base_release_memory() -> dict[str, int]:
    """Generic VRAM reclaim: gc + empty_cache, measuring freed allocation.

    Torch-absent-safe (returns zeros, never raises). Safe when nothing is
    loaded (freed_mb == 0). Extensions with a resident model override this
    method to unload the model first, then call this for the final sweep.
    """
    before, _ = _cuda_memory_mb()
    gc.collect()
    try:
        import torch

        if torch.cuda.is_available():
            torch.cuda.empty_cache()
    except (ImportError, RuntimeError):
        pass
    after, total = _cuda_memory_mb()
    freed = before - after if before > after else 0
    return {"vram_used_mb": after, "vram_total_mb": total, "freed_mb": freed}


def _jsonrpc_stdout() -> Any:
    """Return the stdout stream the host's JSON-RPC framer expects.

    `__main__.py` swaps `sys.stdout` to point at stderr so rogue `print()`
    statements from torch / transformers / huggingface_hub / scipy / etc.
    can't corrupt the wire protocol. The original stdout is stashed as
    `sys.__nexus_jsonrpc_stdout__` before the swap. Fall back to
    `sys.stdout` if the stash isn't present (e.g. importing this module
    standalone from a test).
    """
    return getattr(sys, "__nexus_jsonrpc_stdout__", sys.stdout)


class Worker:
    def __init__(self) -> None:
        self._handlers: dict[str, Handler] = {}
        self._shutdown = asyncio.Event()
        self._stdout_lock = asyncio.Lock()
        self._stdout_sync_lock = threading.Lock()
        self._operation: asyncio.Task[None] | None = None
        self._operation_request_id: str | None = None
        self.logger = WorkerLogger(self._emit_sync)
        self._register_intrinsic()

    def register(self, method: str, handler: Handler, *, replace: bool = False) -> None:
        if method in self._handlers and not replace:
            raise ValueError(f"duplicate handler for {method}")
        self._handlers[method] = handler

    async def run(self) -> int:
        self.logger.info("worker.start", version=__version__)
        loop = asyncio.get_running_loop()

        # Bridge blocking stdin to asyncio; connect_read_pipe is unreliable on Windows.
        line_queue: asyncio.Queue[bytes | None] = asyncio.Queue(maxsize=32)
        stop_pump = threading.Event()

        def enqueue(chunk: bytes | None) -> bool:
            if stop_pump.is_set():
                return False
            pending = asyncio.run_coroutine_threadsafe(line_queue.put(chunk), loop)
            while not stop_pump.is_set():
                try:
                    pending.result(timeout=0.1)
                    return True
                except concurrent.futures.TimeoutError:
                    continue
            pending.cancel()
            return False

        def _stdin_pump() -> None:
            try:
                stream = sys.stdin.buffer
                while not stop_pump.is_set():
                    chunk = stream.readline()
                    if not enqueue(chunk) or not chunk:
                        break
            except Exception:  # noqa: BLE001 — last-resort: signal EOF
                if not stop_pump.is_set():
                    enqueue(None)

        threading.Thread(target=_stdin_pump, daemon=True, name="emotion_tts_worker.stdin").start()

        try:
            while not self._shutdown.is_set():
                line = await line_queue.get()
                if not line:
                    break
                await self._dispatch_line(line, background=True)
        except (asyncio.CancelledError, KeyboardInterrupt):
            pass
        finally:
            stop_pump.set()
            await self._drain_operation()

        self.logger.info("worker.stop")
        return 0

    async def _dispatch_line(self, line: bytes, *, background: bool = False) -> None:
        try:
            request = json.loads(line)
        except json.JSONDecodeError as exc:
            await self._emit(error_response(None, ErrorCodes.PARSE_ERROR, f"parse error: {exc}"))
            return

        if not isinstance(request, dict) or request.get("jsonrpc") != "2.0":
            await self._emit(error_response(
                request.get("id") if isinstance(request, dict) else None,
                ErrorCodes.INVALID_REQUEST,
                "invalid request",
            ))
            return

        method = request.get("method")
        request_id = request.get("id")
        params = request.get("params")

        if not isinstance(method, str):
            await self._emit(error_response(request_id, ErrorCodes.INVALID_REQUEST, "method must be a string"))
            return

        handler = self._handlers.get(method)
        if handler is None:
            await self._emit(error_response(request_id, ErrorCodes.METHOD_NOT_FOUND, f"method not found: {method}"))
            return

        if method in CONTROL_METHODS:
            await self._invoke(handler, method, request_id, params)
            return
        if self._operation is not None and not self._operation.done():
            if request_id is not None:
                await self._emit(error_response(
                    request_id, ErrorCodes.RUNTIME_UNAVAILABLE,
                    "worker is busy; retry after the active operation completes",
                    {"category": "worker_busy"},
                ))
            return

        self._operation_request_id = (
            str(params.get("request_id", ""))
            if method in {Methods.SYNTHESIZE, Methods.SYNTHESIZE_BATCH} and isinstance(params, dict)
            else None
        )
        if self._operation_request_id:
            GLOBAL_TOKEN.reserve(self._operation_request_id)
        self._operation = asyncio.create_task(self._run_operation(handler, method, request_id, params))
        if not background:
            await asyncio.shield(self._operation)

    def request_cancel(self, request_id: str) -> bool:
        """Request cooperative stop, including before synthesis binds its token."""
        return GLOBAL_TOKEN.cancel(request_id)

    async def _drain_operation(self) -> None:
        if self._operation_request_id:
            self.request_cancel(self._operation_request_id)
        if self._operation is not None:
            await asyncio.shield(self._operation)

    async def _run_operation(self, handler: Handler, method: str, request_id: Any, params: Any) -> None:
        try:
            await self._invoke(handler, method, request_id, params)
        finally:
            if self._operation_request_id:
                GLOBAL_TOKEN.clear()

    async def _invoke(self, handler: Handler, method: str, request_id: Any, params: Any) -> None:
        try:
            result = await handler(params)
        except ValueError as exc:
            await self._emit(error_response(request_id, ErrorCodes.VALIDATION_FAILED, str(exc)))
            return
        except Exception as exc:
            rpc_payload = getattr(exc, "rpc_error", None)
            if isinstance(rpc_payload, dict) and "code" in rpc_payload:
                await self._emit(
                    error_response(
                        request_id,
                        int(rpc_payload["code"]),
                        str(rpc_payload.get("message", str(exc))),
                        rpc_payload.get("data"),
                    )
                )
                return
            self.logger.error("handler.exception", method=method, error=str(exc))
            await self._emit(error_response(request_id, ErrorCodes.INTERNAL_ERROR, str(exc)))
            return

        if request_id is not None:
            await self._emit(ok_response(request_id, result))

    async def _emit(self, payload: dict[str, Any]) -> None:
        line = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
        async with self._stdout_lock:
            with self._stdout_sync_lock:
                _stdout = _jsonrpc_stdout()
                _stdout.write(line + "\n")
                _stdout.flush()

    def emit(self, payload: dict[str, Any]) -> None:
        """Public synchronous NDJSON emitter; safe to call from any thread.

        Holds the same ``threading.Lock`` as :meth:`_emit` so interleaving
        with the async dispatch stays frame-atomic. Use this from handlers
        that push notifications from inside blocking code (e.g.
        ``model.load.progress`` during a 20 s torch load).
        """
        line = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
        with self._stdout_sync_lock:
            _stdout = _jsonrpc_stdout()
            _stdout.write(line + "\n")
            _stdout.flush()

    def _emit_sync(self, payload: dict[str, Any]) -> None:
        self.emit(payload)

    def _register_intrinsic(self) -> None:
        async def handshake(_: Any) -> dict[str, Any]:
            return {
                "protocol_version": ProtocolVersion,
                "worker_version": __version__,
                "accepts_methods": list(sorted(self._handlers.keys())) + [
                    Methods.HANDSHAKE,
                    Methods.HEALTH,
                    Methods.SHUTDOWN,
                    RELEASE_MEMORY,
                ],
                "notification_methods": [
                    "progress",
                    "segment_started",
                    "segment_completed",
                    "segment_failed",
                    "warning",
                    "log",
                    "model.load.progress",
                ],
            }

        async def health(_: Any) -> dict[str, Any]:
            return {"status": "ok", "version": __version__}

        async def shutdown(_: Any) -> dict[str, Any]:
            await self._drain_operation()
            evicted = await asyncio.to_thread(drop_page_cache, default_cache_paths())
            self.logger.info("page_cache.dropped", **evicted)
            self._shutdown.set()
            return {"status": "shutting_down"}

        async def release_memory(_: Any) -> dict[str, int]:
            stats = await asyncio.to_thread(base_release_memory)
            evicted = await asyncio.to_thread(drop_page_cache, default_cache_paths())
            self.logger.info("page_cache.dropped", **evicted)
            return {**stats, "page_cache_files": evicted["files"], "page_cache_bytes": evicted["bytes"]}

        self._handlers[Methods.HANDSHAKE] = handshake
        self._handlers[Methods.HEALTH] = health
        self._handlers[Methods.SHUTDOWN] = shutdown
        self._handlers[RELEASE_MEMORY] = release_memory


def main() -> int:
    worker = Worker()
    try:
        return asyncio.run(worker.run())
    except KeyboardInterrupt:
        return 0


if __name__ == "__main__":
    raise SystemExit(main())
