"""Regression test: the worker must actually START for the LTX-2.5 profile.

This is the check that caught a real startup crash: `pipeline_ltx25` registered
`Methods.HEALTH` even though `Worker._register_intrinsic` already does, and
`Worker.register` raises `ValueError: duplicate handler` on a repeat — so the
worker died instantly with the profile selected. Import-only tests missed it
because registration happens in `cli()`, not at import.

Spawns the real worker over stdio exactly as the host does.
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
import threading
import time
from pathlib import Path

import pytest

WORKER = Path(__file__).resolve().parents[1]
PY = WORKER / ".venv" / "Scripts" / "python.exe"
REPO = WORKER.parents[2]


def _spawn(profile: str):
    env = dict(os.environ)
    env["NEXUS_VIDEO_LTX23_RUNTIME"] = profile
    env["NEXUS_HOST_DATA_DIR"] = str(REPO / ".nexus-data")
    env["PYTHONPATH"] = str(WORKER / "src")
    env["PYTHONIOENCODING"] = "utf-8"
    return subprocess.Popen(
        [str(PY), "-m", "ltx_video_worker"],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        env=env,
        text=True,
        bufsize=1,
    )


def _drive(profile: str, calls: list[tuple[str, dict]], per_call_wait: float = 1.5):
    """Spawn, run each call, return (exit_status, responses, stderr)."""
    proc = _spawn(profile)
    out: list[str] = []
    threading.Thread(
        target=lambda: [out.append(l) for l in proc.stdout], daemon=True
    ).start()
    time.sleep(4)
    if proc.poll() is not None:
        return proc.returncode, [], proc.stderr.read()

    for i, (method, params) in enumerate(calls, start=1):
        proc.stdin.write(
            json.dumps({"jsonrpc": "2.0", "id": i, "method": method, "params": params})
            + "\n"
        )
        proc.stdin.flush()
        time.sleep(per_call_wait)

    proc.kill()
    responses = []
    for ln in out:
        try:
            d = json.loads(ln)
        except Exception:
            continue
        if "id" in d:
            responses.append(d)
    return 0, responses, proc.stderr.read()


@pytest.mark.skipif(not PY.is_file(), reason="worker venv absent")
def test_worker_starts_for_ltx25_profile_without_duplicate_handler():
    """The startup crash regression: must not exit before answering."""
    rc, responses, stderr = _drive("rtx50-ltx25-nvfp4", [("ltx.video.models.list", {})])
    assert rc == 0, f"worker exited at startup:\n{stderr[-2000:]}"
    assert "duplicate handler" not in (stderr or ""), stderr[-2000:]
    assert responses, "worker produced no response — it died before serving"


@pytest.mark.skipif(not PY.is_file(), reason="worker venv absent")
def test_worker_advertises_the_ltx25_runtime_id():
    """The handshake/health must report the profile the host selected."""
    rc, responses, stderr = _drive("rtx50-ltx25-nvfp4", [("ltx.runtime.health", {})])
    assert rc == 0, stderr[-2000:]
    ok = [
        r
        for r in responses
        if isinstance(r.get("result"), dict)
        and r["result"].get("runtime_id") == "nexus.video.ltx23.rtx50-ltx25-nvfp4"
    ]
    assert ok, f"no health response with the ltx25 runtime_id: {responses}"


@pytest.mark.skipif(not PY.is_file(), reason="worker venv absent")
def test_worker_reports_the_nvfp4_pack_as_available():
    """models.list must see the on-disk pack (paths + sentinels in place)."""
    rc, responses, _ = _drive("rtx50-ltx25-nvfp4", [("ltx.video.models.list", {})])
    assert rc == 0
    payload = next(
        (r["result"] for r in responses if isinstance(r.get("result"), dict)), None
    )
    assert payload is not None, "no models.list result"
    ids = {m["id"] for m in payload.get("models", [])}
    assert "ltx-2.5-22b-distilled-transformer-nvfp4" in ids