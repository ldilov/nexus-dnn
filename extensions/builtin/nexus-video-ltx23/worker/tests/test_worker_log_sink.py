"""Run journal scoping, persistence bounds, and dispatch protocol protection."""

from __future__ import annotations

import asyncio
import json
import shutil
from pathlib import Path
from typing import Any

import pytest

from ltx_video_worker import telemetry
from ltx_video_worker.main import Worker
from ltx_video_worker.rpc import ErrorCodes, JsonRpcRequest, Methods
from ltx_video_worker.telemetry import WorkerLogger, run_log_context


@pytest.fixture(autouse=True)
def unset_host_root(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("NEXUS_HOST_DATA_DIR", raising=False)


def params(root: Path, run_id: str = "run_test_001") -> dict[str, str]:
    workdir = root / "runs" / run_id / "work"
    workdir.mkdir(parents=True, exist_ok=True)
    return {"request_id": run_id, "workdir": str(workdir)}


def journal(payload: dict[str, str]) -> Path:
    return Path(payload["workdir"]).parent / "worker-log.jsonl"


def rows(path: Path) -> list[dict[str, Any]]:
    return [json.loads(line) for line in path.read_text(encoding="ascii").splitlines()]


def test_unbound_logger_keeps_stderr_shape_and_has_no_sink(tmp_path, capsys) -> None:
    WorkerLogger().info("worker.start", profile="fake")
    logged = json.loads(capsys.readouterr().err)
    assert logged["event"] == "worker.start"
    assert logged["profile"] == "fake"
    assert isinstance(logged["ts"], float)
    assert set(logged) == {"ts", "level", "target", "event", "profile"}
    assert not list(tmp_path.rglob("worker-log.jsonl"))


def test_sink_preserves_stderr_json_line_and_survives_work_cleanup(tmp_path, capsys) -> None:
    payload = params(tmp_path)
    with run_log_context(payload):
        WorkerLogger("ltx.native").info("render.step", step=4, total=8)
    stderr = capsys.readouterr().err
    assert journal(payload).read_text(encoding="ascii") == stderr
    logged = rows(journal(payload))[0]
    assert logged["run_id"] == logged["request_id"] == payload["request_id"]
    assert logged["target"] == "ltx.native"
    shutil.rmtree(payload["workdir"])
    assert journal(payload).is_file()


@pytest.mark.parametrize("method", [Methods.RENDER_START, Methods.SEGMENT_RETRY])
async def test_dispatch_binds_render_and_retry_only(method, tmp_path, capsys) -> None:
    worker = Worker("fake")
    responses = []
    worker._write = responses.append
    payload = params(tmp_path)

    async def handler(_params):
        worker.logger.info("handler.start")
        return {"status": "accepted"}

    worker.register(method, handler)
    await worker._dispatch_request(JsonRpcRequest(7, method, payload))
    worker.logger.info("outside.dispatch")
    assert [row["event"] for row in rows(journal(payload))] == ["handler.start"]
    assert json.loads(responses[0]) == {
        "jsonrpc": "2.0", "id": 7, "result": {"status": "accepted"}
    }
    stderr = [json.loads(line) for line in capsys.readouterr().err.splitlines()]
    assert "run_id" not in stderr[-1]


async def test_other_rpc_methods_cannot_bind_a_log_destination(tmp_path) -> None:
    worker = Worker("fake")
    worker._write = lambda _line: None
    payload = params(tmp_path)

    async def handler(_params):
        worker.logger.info("runtime.health")
        return {}

    worker.register("custom.health", handler)
    await worker._dispatch_request(JsonRpcRequest(1, "custom.health", payload))
    assert not journal(payload).exists()


@pytest.mark.parametrize("mutation", ["id", "both_ids", "traversal", "relative", "suffix", "runs_root", "missing"])
def test_invalid_sink_shapes_preserve_stderr_without_writing(mutation, tmp_path, capsys) -> None:
    payload = params(tmp_path)
    if mutation == "id":
        payload["request_id"] = "../escape"
    elif mutation == "both_ids":
        payload["run_id"] = "different"
    elif mutation == "traversal":
        payload["workdir"] = str(Path(payload["workdir"]) / ".." / "work")
    elif mutation == "relative":
        payload["workdir"] = "runs/run_test_001/work"
    elif mutation == "suffix":
        payload["workdir"] = str(Path(payload["workdir"]).parent / "other")
    elif mutation == "runs_root":
        payload["workdir"] = str(tmp_path / payload["request_id"] / "work")
    else:
        payload["workdir"] = str(tmp_path / "runs" / "different" / "work")
    with run_log_context(payload):
        WorkerLogger().info("render.continues")
    assert not list(tmp_path.rglob("worker-log.jsonl"))
    logged = [json.loads(line) for line in capsys.readouterr().err.splitlines()]
    assert [row["event"] for row in logged] == ["worker_log.bind_failed", "render.continues"]


def test_host_root_limits_shape_valid_absolute_workdir(tmp_path, monkeypatch, capsys) -> None:
    host = tmp_path / "host"
    extension = host / "extensions" / "nexus.video.ltx23"
    valid = params(extension)
    invalid = params(tmp_path / "outside")
    monkeypatch.setenv("NEXUS_HOST_DATA_DIR", str(host))
    with run_log_context(valid):
        WorkerLogger().info("valid")
    with run_log_context(invalid):
        WorkerLogger().info("invalid")
    assert [row["event"] for row in rows(journal(valid))] == ["valid"]
    assert not journal(invalid).exists()
    assert "worker_log.bind_failed" in capsys.readouterr().err


async def test_concurrent_dispatch_and_to_thread_keep_logs_isolated(tmp_path) -> None:
    worker = Worker("fake")
    worker._write = lambda _line: None
    payloads = [params(tmp_path, "runA"), params(tmp_path, "runB")]
    entered = 0
    barrier = asyncio.Event()

    async def handler(payload):
        nonlocal entered
        entered += 1
        if entered == 2:
            barrier.set()
        await barrier.wait()
        worker.logger.info("async.step", marker=payload["request_id"])
        await asyncio.to_thread(worker.logger.info, "thread.step", marker=payload["request_id"])
        return {}

    worker.register(Methods.RENDER_START, handler)
    await asyncio.wait_for(asyncio.gather(*[
        worker._dispatch_request(JsonRpcRequest(i, Methods.RENDER_START, payload))
        for i, payload in enumerate(payloads)
    ]), timeout=2)
    for payload in payloads:
        logged = rows(journal(payload))
        assert [row["event"] for row in logged] == ["async.step", "thread.step"]
        assert all(row["marker"] == row["run_id"] == payload["request_id"] for row in logged)


async def test_background_task_keeps_binding_after_rpc_reply(tmp_path, capsys) -> None:
    worker = Worker("fake")
    worker._write = lambda _line: None
    payload = params(tmp_path)
    release = asyncio.Event()
    tasks = []

    async def background():
        await release.wait()
        await asyncio.to_thread(worker.logger.info, "render.finished")

    async def handler(_payload):
        tasks.append(asyncio.create_task(background()))
        return {"status": "rendering"}

    worker.register(Methods.RENDER_START, handler)
    await worker._dispatch_request(JsonRpcRequest(1, Methods.RENDER_START, payload))
    worker.logger.info("rpc.next")
    release.set()
    await asyncio.wait_for(asyncio.gather(*tasks), timeout=2)
    assert [row["event"] for row in rows(journal(payload))] == ["render.finished"]
    first = json.loads(capsys.readouterr().err.splitlines()[0])
    assert first["event"] == "rpc.next" and "run_id" not in first


@pytest.mark.parametrize("error", [ValueError("bad params"), RuntimeError("failed")])
async def test_handler_error_is_persisted_and_context_resets(error, tmp_path, capsys) -> None:
    worker = Worker("fake")
    responses = []
    worker._write = responses.append
    payload = params(tmp_path)

    async def handler(_payload):
        raise error

    worker.register(Methods.RENDER_START, handler)
    await worker._dispatch_request(JsonRpcRequest(1, Methods.RENDER_START, payload))
    worker.logger.info("outside")
    expected = ErrorCodes.INVALID_PARAMS if isinstance(error, ValueError) else ErrorCodes.INTERNAL_ERROR
    assert json.loads(responses[0])["error"]["code"] == expected
    assert len(rows(journal(payload))) == 1
    assert "run_id" not in json.loads(capsys.readouterr().err.splitlines()[-1])


def test_rotation_retains_only_one_bounded_backup(tmp_path, monkeypatch) -> None:
    monkeypatch.setattr(telemetry, "MAX_LOG_BYTES", 450)
    payload = params(tmp_path)
    with run_log_context(payload):
        for index in range(12):
            WorkerLogger().info("step", index=index)
    files = list(journal(payload).parent.glob("worker-log.jsonl*"))
    assert {path.name for path in files} == {"worker-log.jsonl", "worker-log.jsonl.1"}
    assert all(path.stat().st_size <= 450 for path in files)
    assert rows(journal(payload))[-1]["index"] == 11
    assert rows(journal(payload).with_name("worker-log.jsonl.1"))[-1]["index"] < 11


def test_large_payloads_are_bounded_valid_json_with_run_identity(tmp_path, capsys) -> None:
    payload = params(tmp_path)
    with run_log_context(payload):
        WorkerLogger().error("render.error", err="💥" * 100_000)
        WorkerLogger().debug("tensor.dump", **{f"field{i}": "💥" * 100_000 for i in range(30)})
        WorkerLogger().debug("huge.integer", value=10 ** 100_000)
    lines = journal(payload).read_bytes().splitlines(keepends=True)
    assert all(len(line) <= telemetry.MAX_LINE_BYTES for line in lines)
    logged = [json.loads(line) for line in lines]
    assert "[truncated]" in logged[0]["err"]
    assert logged[1]["truncated"] is True
    assert logged[2]["value"] == "[truncated integer]"
    assert all(row["run_id"] == payload["request_id"] for row in logged)
    assert journal(payload).read_text(encoding="ascii") == capsys.readouterr().err


def test_secrets_are_redacted_in_stderr_current_and_rotated_journal(tmp_path, monkeypatch, capsys) -> None:
    monkeypatch.setattr(telemetry, "MAX_LOG_BYTES", 1024)
    payload = params(tmp_path)
    secret = "hf_example123456789"
    with run_log_context(payload):
        for index in range(6):
            WorkerLogger().error(
                "render.failed",
                err=f"model download failed: HF_TOKEN={secret}; HTTP 401",
                traceback=f"Traceback: request failed\nAuthorization: Bearer {secret}\nHTTP 401",
                diagnostics={"detail": f"Retry Bearer {secret}", "HF_TOKEN": secret},
                retries=index,
            )
    stderr = capsys.readouterr().err
    files = [journal(payload), journal(payload).with_name("worker-log.jsonl.1")]
    assert all(path.is_file() for path in files)
    for output in [stderr, *[path.read_text(encoding="ascii") for path in files]]:
        assert secret not in output
        assert "<redacted>" in output
        assert "model download failed" in output
        assert "HTTP 401" in output
        assert all(len(line) <= telemetry.MAX_LINE_BYTES for line in output.splitlines())
    for path in files:
        assert all(row["diagnostics"]["HF_TOKEN"] == "<redacted>" for row in rows(path))


def test_secrets_are_redacted_in_event_target_nested_lists_and_keys(tmp_path, capsys) -> None:
    payload = params(tmp_path)
    secret = "hf_example123456789"
    with run_log_context(payload):
        WorkerLogger(f"loader HF_TOKEN={secret}").warn(
            f"download Bearer {secret}",
            detail=[f"api_key={secret}", {"message": f"password={secret}"}],
            **{f"context HF_TOKEN={secret}": "diagnostic"},
        )
    stderr = capsys.readouterr().err
    assert secret not in stderr
    assert secret not in journal(payload).read_text(encoding="ascii")
    row = rows(journal(payload))[0]
    assert "<redacted>" in row["event"] and "<redacted>" in row["target"]
    assert row["detail"][0] == "api_key=<redacted>"
    assert row["detail"][1]["message"] == "password=<redacted>"


@pytest.mark.parametrize("scheme", ["Bearer", "Token", "Basic", ""])
@pytest.mark.parametrize("quote", ["", "'", '"'])
def test_authorization_scheme_redaction_preserves_inline_error_context(scheme, quote, tmp_path, capsys) -> None:
    payload = params(tmp_path)
    secret = "hf_example123456789"
    with run_log_context(payload):
        WorkerLogger().error("render.failed", err=f"model request: Authorization: {scheme} {quote}{secret}{quote}; HTTP 401")
    output = capsys.readouterr().err
    assert secret not in output and "<redacted>" in output
    assert "model request" in output and "HTTP 401" in output
    assert journal(payload).read_text(encoding="ascii") == output


@pytest.mark.parametrize("scheme", ["Bearer", "Token", "Basic"])
@pytest.mark.parametrize("quote", ["'", '"'])
@pytest.mark.parametrize("quoted_name", [False, True])
def test_whole_quoted_authorization_is_redacted_in_stderr_and_sink(scheme, quote, quoted_name, tmp_path, capsys) -> None:
    payload = params(tmp_path)
    secret = "hf_example123456789"
    name = f"{quote}Authorization{quote}" if quoted_name else "Authorization"
    with run_log_context(payload):
        WorkerLogger().error(
            "render.failed", err=f"model request: {name}: {quote}{scheme} {secret}{quote}; HTTP 401"
        )
    output = capsys.readouterr().err
    assert secret not in output and "<redacted>" in output
    assert "model request" in output and "HTTP 401" in output
    assert journal(payload).read_text(encoding="ascii") == output


def test_large_secret_diagnostics_only_scrub_a_bounded_prefix(tmp_path, monkeypatch, capsys) -> None:
    payload = params(tmp_path)
    original = telemetry.scrub_sensitive
    inspected_lengths = []

    def record_scrub(message):
        inspected_lengths.append(len(message))
        return original(message)

    monkeypatch.setattr(telemetry, "scrub_sensitive", record_scrub)
    secret = "hf_example123456789"
    with run_log_context(payload):
        WorkerLogger().error("render.failed", err=f"HTTP 401 HF_TOKEN={secret}; " + "x" * 2_000_000)
    output = capsys.readouterr().err
    assert max(inspected_lengths) <= telemetry._MAX_STRING_CHARS + 256
    assert secret not in output and "<redacted>" in output
    assert "HTTP 401" in output and "[truncated]" in output
    assert journal(payload).read_text(encoding="ascii") == output


def test_write_failure_warns_once_without_stopping_stderr(tmp_path, monkeypatch, capsys) -> None:
    payload = params(tmp_path)
    original = Path.open

    def fail_log_open(path, *args, **kwargs):
        if path.name == "worker-log.jsonl":
            raise PermissionError("denied")
        return original(path, *args, **kwargs)

    monkeypatch.setattr(Path, "open", fail_log_open)
    with run_log_context(payload):
        WorkerLogger().info("first")
        WorkerLogger().info("second")
    logged = [json.loads(line) for line in capsys.readouterr().err.splitlines()]
    assert [row["event"] for row in logged] == ["first", "worker_log.write_failed", "second"]
    assert logged[1]["err"] == "denied"


def test_sink_write_survives_stderr_failure(tmp_path, monkeypatch) -> None:
    payload = params(tmp_path)

    class FailedStderr:
        def write(self, _line):
            raise OSError("closed stderr")

    monkeypatch.setattr(telemetry.sys, "stderr", FailedStderr())
    with run_log_context(payload):
        WorkerLogger().info("persisted")
    assert rows(journal(payload))[0]["event"] == "persisted"


def test_crafted_log_fields_cannot_override_bound_run(tmp_path) -> None:
    payload = params(tmp_path)
    with run_log_context(payload):
        WorkerLogger().info("step", run_id="other", request_id="other", ts="bad")
    logged = rows(journal(payload))[0]
    assert logged["run_id"] == logged["request_id"] == payload["request_id"]
    assert isinstance(logged["ts"], float)


def test_directory_resolution_failure_does_not_break_generation(tmp_path, monkeypatch, capsys) -> None:
    payload = params(tmp_path)
    original = Path.resolve
    directory = journal(payload).parent
    with run_log_context(payload):
        def fail_resolve(path, *args, **kwargs):
            if path == directory:
                raise RuntimeError("symlink loop")
            return original(path, *args, **kwargs)

        monkeypatch.setattr(Path, "resolve", fail_resolve)
        WorkerLogger().info("continues")
        WorkerLogger().info("also.continues")
    logged = [json.loads(line) for line in capsys.readouterr().err.splitlines()]
    assert [row["event"] for row in logged] == [
        "continues", "worker_log.write_failed", "also.continues"
    ]


@pytest.mark.parametrize("name", ["worker-log.jsonl", "worker-log.jsonl.1"])
def test_symlink_log_cannot_escape_run_directory(name, tmp_path, capsys) -> None:
    payload = params(tmp_path)
    outside = tmp_path / "outside.txt"
    outside.write_text("preserved", encoding="ascii")
    try:
        (journal(payload).parent / name).symlink_to(outside)
    except OSError:
        pytest.skip("symlinks unavailable on this host")
    with run_log_context(payload):
        WorkerLogger().info("safe")
    assert outside.read_text(encoding="ascii") == "preserved"
    assert "worker_log.write_failed" in capsys.readouterr().err
