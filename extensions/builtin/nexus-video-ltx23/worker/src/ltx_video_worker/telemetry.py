"""Structured stderr diagnostics with bounded, request-scoped run journals."""

from __future__ import annotations

import json
import math
import os
import sys
import threading
import time
from contextlib import contextmanager
from contextvars import ContextVar
from dataclasses import dataclass
from itertools import islice
from pathlib import Path
from typing import Any, Iterator

from .io_safety import sanitize_run_id, sanitize_workdir, scrub_sensitive

MAX_LOG_BYTES = 4 * 1024 * 1024
MAX_LINE_BYTES = 16 * 1024
_MAX_STRING_CHARS = 1024
_append_lock = threading.Lock()


@dataclass
class _RunLogSink:
    directory: Path
    run_id: str
    disabled: bool = False


_run_sink: ContextVar[_RunLogSink | None] = ContextVar("ltx_run_log_sink", default=None)


def _sink_from_params(params: Any) -> _RunLogSink | None:
    if not isinstance(params, dict) or not params.get("workdir"):
        return None
    run_id = sanitize_run_id(params.get("request_id", params.get("run_id")))
    if params.get("run_id", run_id) != run_id:
        raise ValueError("run_id and request_id must match")
    workdir = sanitize_workdir(params["workdir"], fallback=Path())
    if (
        not workdir.is_absolute()
        or workdir.name != "work"
        or workdir.parent.name != run_id
        or workdir.parent.parent.name != "runs"
    ):
        raise ValueError("log workdir must match absolute runs/<run_id>/work")
    directory = workdir.parent.resolve(strict=True)
    if not directory.is_dir() or directory.name != run_id:
        raise ValueError("log run directory must exist and match run_id")
    if workdir.resolve(strict=True).parent != directory:
        raise ValueError("log workdir must remain inside its run directory")
    runs_root = workdir.parent.parent.resolve(strict=True)
    if directory.parent != runs_root:
        raise ValueError("log run directory must remain inside runs")
    host_data = os.environ.get("NEXUS_HOST_DATA_DIR", "").strip()
    if host_data:
        expected = Path(host_data) / "extensions" / "nexus.video.ltx23" / "runs"
        if runs_root != expected.resolve(strict=True):
            raise ValueError("log workdir must be inside the host extension runs directory")
    return _RunLogSink(directory, run_id)


@contextmanager
def run_log_context(params: Any) -> Iterator[None]:
    """Bind only this dispatch; child asyncio tasks and to_thread inherit it."""
    try:
        sink = _sink_from_params(params)
    except (OSError, ValueError, RuntimeError) as exc:
        sink = None
        WorkerLogger().warn("worker_log.bind_failed", err=str(exc))
    token = _run_sink.set(sink)
    try:
        yield
    finally:
        _run_sink.reset(token)


def _scrub_text(value: str, max_chars: int = _MAX_STRING_CHARS) -> str:
    # Bound inspection before regex substitution, then truncate the redacted text.
    inspected = value[:max_chars + 256]
    safe = scrub_sensitive(inspected)
    if len(value) > len(inspected) or len(safe) > max_chars:
        return safe[:max_chars] + " [truncated]"
    return safe


def _bounded_field(key: str, value: Any, depth: int = 0) -> Any:
    probe = f"{key[:128]}=diagnostic_secret_probe"
    if scrub_sensitive(probe) != probe:
        return "<redacted>"
    return _bounded_value(value, depth)


def _bounded_value(value: Any, depth: int = 0) -> Any:
    if isinstance(value, str):
        return _scrub_text(value)
    if isinstance(value, int) and value.bit_length() > 128:
        return "[truncated integer]"
    if value is None or isinstance(value, (bool, int)):
        return value
    if isinstance(value, float):
        return value if math.isfinite(value) else str(value)
    if depth >= 2:
        return "[truncated collection]"
    if isinstance(value, dict):
        return {
            _scrub_text(key, 128): _bounded_field(key, item, depth + 1)
            for key, item in islice(value.items(), 16)
            if isinstance(key, str)
        }
    if isinstance(value, (list, tuple)):
        return [_bounded_value(item, depth + 1) for item in islice(value, 16)]
    return f"<{type(value).__name__}>"


def _encode_line(payload: dict[str, Any]) -> str:
    bounded = {
        _scrub_text(key, 128): _bounded_field(key, value)
        for key, value in islice(payload.items(), 48)
    }
    bounded["target"] = _scrub_text(str(bounded["target"]), 256)
    bounded["event"] = _scrub_text(str(bounded["event"]), 512)
    line = json.dumps(bounded, ensure_ascii=True, separators=(",", ":")) + "\n"
    if len(line) <= MAX_LINE_BYTES:
        return line
    minimal = {key: bounded[key] for key in ("ts", "level", "target", "event")}
    for key in ("run_id", "request_id"):
        if key in bounded:
            minimal[key] = bounded[key]
    minimal["truncated"] = True
    return json.dumps(minimal, ensure_ascii=True, separators=(",", ":")) + "\n"


def _stderr(line: str) -> None:
    try:
        sys.stderr.write(line)
        sys.stderr.flush()
    except (OSError, ValueError):
        pass


def _append(sink: _RunLogSink, line: str) -> None:
    with _append_lock:
        if sink.disabled:
            return
        try:
            if sink.directory.resolve(strict=True) != sink.directory:
                raise OSError("log directory changed after dispatch")
            path = sink.directory / "worker-log.jsonl"
            backup = path.with_name(path.name + ".1")
            if path.is_symlink() or backup.is_symlink():
                raise OSError("worker log files must not be symlinks")
            if path.exists() and path.stat().st_size + len(line) > MAX_LOG_BYTES:
                path.replace(backup)
            with path.open("a", encoding="ascii", newline="\n") as stream:
                stream.write(line)
        except (OSError, RuntimeError) as exc:
            sink.disabled = True
            _stderr(_encode_line({
                "ts": time.time(),
                "level": "warn",
                "target": "nexus.video.ltx23",
                "event": "worker_log.write_failed",
                "run_id": sink.run_id,
                "request_id": sink.run_id,
                "err": str(exc),
            }))


class WorkerLogger:
    def __init__(self, target: str = "nexus.video.ltx23") -> None:
        self._target = target

    def _emit(self, level: str, event: str, **fields: Any) -> None:
        sink = _run_sink.get()
        payload = {
            **dict(islice(fields.items(), 40)),
            "ts": time.time(),
            "level": level,
            "target": self._target,
            "event": event,
        }
        if sink is not None:
            payload.update(run_id=sink.run_id, request_id=sink.run_id)
        line = _encode_line(payload)
        _stderr(line)
        if sink is not None:
            _append(sink, line)

    def info(self, event: str, **fields: Any) -> None:
        self._emit("info", event, **fields)

    def warn(self, event: str, **fields: Any) -> None:
        self._emit("warn", event, **fields)

    def error(self, event: str, **fields: Any) -> None:
        self._emit("error", event, **fields)

    def debug(self, event: str, **fields: Any) -> None:
        self._emit("debug", event, **fields)
