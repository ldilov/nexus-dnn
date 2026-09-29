"""Regression: child processes must never inherit the host's JSON-RPC stdin pipe."""
from __future__ import annotations

import re
import subprocess
from pathlib import Path

import pytest

from ltx_video_worker import esrgan_upscale as eu
from ltx_video_worker import ffmpeg_io
from ltx_video_worker import fps_interp as fi

PKG = Path(fi.__file__).parent
_PROBE = {"streams": [{"codec_type": "video", "r_frame_rate": "24/1"}]}
_VALUE_FLAGS = ("-i", "-m", "-n", "-s", "-t", "-f")


class _Recorder:
    def __init__(self) -> None:
        self.calls: list[tuple[list[str], object]] = []

    def factory(self):
        recorder = self

        class FakePopen:
            def __init__(self, args, *a, **kw):
                self.args = list(args)
                self.returncode = 0
                recorder.calls.append((self.args, kw.get("stdin", "<inherit>")))
                self._touch_outputs()

            def _touch_outputs(self) -> None:
                argv = self.args
                for i, tok in enumerate(argv):
                    if i and argv[i - 1] in _VALUE_FLAGS:
                        continue
                    if "%08d.png" in str(tok):
                        _write_frames(Path(str(tok)).parent)
                    elif str(tok).endswith(".mp4"):
                        Path(str(tok)).write_bytes(b"x")
                if "-o" in argv:
                    _write_frames(Path(argv[argv.index("-o") + 1]))

            def __enter__(self):
                return self

            def __exit__(self, *exc):
                return False

            def communicate(self, input=None, timeout=None):
                return b"", b""

            def poll(self):
                return 0

            def wait(self, timeout=None):
                return 0

            def kill(self):
                pass

        return FakePopen


def _write_frames(directory: Path) -> None:
    for n in range(1, 4):
        (directory / f"{n:08d}.png").write_bytes(b"x")


def _ffmpeg_calls(rec: _Recorder):
    return [c for c in rec.calls if Path(c[0][0]).stem == "ffmpeg"]


def _external_calls(rec: _Recorder):
    return [c for c in rec.calls if Path(c[0][0]).stem != "ffmpeg"]


@pytest.fixture
def rec(monkeypatch: pytest.MonkeyPatch) -> _Recorder:
    import ffmpeg

    r = _Recorder()
    monkeypatch.setattr(subprocess, "Popen", r.factory())
    monkeypatch.setattr(ffmpeg, "probe", lambda *a, **k: _PROBE)
    return r


def test_rife_path_ffmpeg_and_binary_do_not_inherit_stdin(
    rec: _Recorder, tmp_path: Path, monkeypatch: pytest.MonkeyPatch
):
    monkeypatch.setattr(
        fi, "_resolve_rife_binary", lambda logger=None: (tmp_path / "rife", tmp_path)
    )
    assert fi.try_interpolate(tmp_path / "s.mp4", tmp_path / "d.mp4", 24, 60)
    ff = _ffmpeg_calls(rec)
    assert len(ff) == 2
    assert all("-nostdin" in argv for argv, _ in ff)
    ext = _external_calls(rec)
    assert len(ext) == 1 and ext[0][1] is subprocess.DEVNULL


def test_rife_minterpolate_fallback_has_nostdin(
    rec: _Recorder, tmp_path: Path, monkeypatch: pytest.MonkeyPatch
):
    monkeypatch.setattr(fi, "_resolve_rife_binary", lambda logger=None: None)
    fi.try_interpolate(tmp_path / "s.mp4", tmp_path / "d.mp4", 24, 60)
    ff = _ffmpeg_calls(rec)
    assert ff and all("-nostdin" in argv for argv, _ in ff)


def test_esrgan_path_ffmpeg_and_binary_do_not_inherit_stdin(
    rec: _Recorder, tmp_path: Path, monkeypatch: pytest.MonkeyPatch
):
    monkeypatch.setattr(
        eu, "_resolve_binary", lambda logger=None: (tmp_path / "esrgan", tmp_path)
    )
    assert eu.try_upscale(tmp_path / "s.mp4", tmp_path / "d.mp4", 128, 72)
    ff = _ffmpeg_calls(rec)
    assert len(ff) == 2
    assert all("-nostdin" in argv for argv, _ in ff)
    ext = _external_calls(rec)
    assert len(ext) == 1 and ext[0][1] is subprocess.DEVNULL


def test_ffmpeg_io_helpers_have_nostdin(rec: _Recorder, tmp_path: Path):
    seg = tmp_path / "a.mp4"
    seg.write_bytes(b"x")
    ffmpeg_io.write_placeholder_mp4(tmp_path / "p.mp4")
    ffmpeg_io.stitch_segments([seg], tmp_path / "o.mp4")
    ffmpeg_io.trim_to_duration(seg, tmp_path / "t.mp4", duration_s=0.5)
    ff = _ffmpeg_calls(rec)
    assert len(ff) == 3
    assert all("-nostdin" in argv for argv, _ in ff)


def _chains_ending_in_run(src: str):
    for m in re.finditer(r"\.(run|run_async)\(", src):
        start = src.rfind("ffmpeg.input(", 0, m.start())
        if start != -1:
            yield src[start : m.end()], src.count("\n", 0, m.start()) + 1


def test_every_ffmpeg_python_run_chain_passes_nostdin():
    offenders: list[str] = []
    seen = 0
    for path in sorted(PKG.rglob("*.py")):
        for chain, line in _chains_ending_in_run(path.read_text(encoding="utf-8")):
            seen += 1
            if '"-nostdin"' not in chain:
                offenders.append(f"{path.name}:{line}")
    assert seen >= 10
    assert not offenders, f"ffmpeg-python chains missing -nostdin: {offenders}"


def test_every_external_subprocess_call_sets_stdin():
    offenders: list[str] = []
    for path in sorted(PKG.rglob("*.py")):
        src = path.read_text(encoding="utf-8")
        for m in re.finditer(r"\bsubprocess\.(run|Popen|check_output|check_call)\(", src):
            depth, i = 1, m.end()
            while depth and i < len(src):
                depth += {"(": 1, ")": -1}.get(src[i], 0)
                i += 1
            if "stdin=" not in src[m.start() : i]:
                offenders.append(f"{path.name}:{src.count(chr(10), 0, m.start()) + 1}")
    assert not offenders, f"subprocess calls without stdin=: {offenders}"
