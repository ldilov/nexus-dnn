"""Cooperative cancellation (R-04).

A shared ``threading.Event`` polled between segments by the synthesis
service. If IndexTTS2 exposes ``set_cancel_callback`` or an ``on_step`` hook
on ``infer()``, the adapter threads the same event into upstream sampling —
when that hook fires, a cancelled check raises ``CancelledError`` at the
next token boundary. On upstream builds that expose neither hook the cancel
is honoured only *between* segments, not mid-utterance; the active segment
runs to completion before the next one is skipped. Mid-segment preemption
is NOT part of the v1 contract (FR-020).
"""

from __future__ import annotations

import threading
from typing import Callable


class CancelledError(Exception):
    pass


class CancelToken:
    def __init__(self) -> None:
        self._event = threading.Event()
        self._lock = threading.Lock()
        self._request_id: str | None = None
        self._reserved = False
        self._final_segment = True
        self._finished = False

    def reserve(self, request_id: str) -> None:
        """Reserve the single synthesis slot before its execution thread starts."""
        with self._lock:
            self._request_id = request_id
            self._reserved = True
            self._event.clear()
            self._finished = False

    def bind(self, request_id: str) -> None:
        with self._lock:
            if not self._reserved or self._request_id != request_id:
                self._request_id = request_id
                self._event.clear()
                self._finished = False

    def clear(self) -> None:
        with self._lock:
            self._event.clear()
            self._request_id = None
            self._reserved = False
            self._finished = False
            self._final_segment = True

    def cancel(self, request_id: str) -> bool:
        with self._lock:
            if self._request_id is None or self._request_id != request_id or self._finished:
                return False
            self._event.set()
            return True

    def begin_segment(self, *, final: bool) -> None:
        with self._lock:
            self._final_segment = final

    def commit(self, publish: Callable[[], None]) -> None:
        """Serialize final publication against acceptance of cancellation."""
        with self._lock:
            self.check()
            publish()
            self._finished = self._final_segment

    def is_cancelled(self) -> bool:
        return self._event.is_set()

    def check(self) -> None:
        if self._event.is_set():
            raise CancelledError("cancelled by client")

    def as_on_step(self) -> Callable[[], None]:
        def _hook() -> None:
            self.check()

        return _hook


GLOBAL_TOKEN = CancelToken()
