import importlib.util
import io
import json
import pathlib
import subprocess
import sys
import tempfile
import threading
import time
import unittest
from types import SimpleNamespace
from unittest.mock import patch

ROOT = pathlib.Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("caption_worker", ROOT / "worker.py")
worker = importlib.util.module_from_spec(spec)
spec.loader.exec_module(worker)


class WorkerTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = pathlib.Path(self.temp.name)
        self.wav = self.root / "speech.wav"
        self.wav.write_bytes(b"RIFF")

    def test_start_is_prompt_and_status_returns_wav_relative_transcript(self):
        gate = threading.Event()
        transcript = {"language": "bg", "model": worker.MODEL_ID, "segments": []}

        def recognize(*_):
            gate.wait(2)
            return transcript

        service = worker.Worker(self.root, recognize)
        before = time.monotonic()
        self.assertEqual(service.start(str(self.wav), "bg")["status"], "running")
        self.assertLess(time.monotonic() - before, 0.2)
        self.assertEqual(service.status()["status"], "running")
        with self.assertRaisesRegex(ValueError, "already"):
            service.start(str(self.wav), None)
        gate.set()
        service.thread.join(2)
        self.assertEqual(service.status()["transcript"], transcript)

    def test_cancel_does_not_publish_a_late_transcript(self):
        gate = threading.Event()

        def recognize(*_):
            gate.wait(2)
            return {"language": "en", "segments": []}

        service = worker.Worker(self.root, recognize)
        service.start(str(self.wav), None)
        self.assertEqual(service.cancel()["status"], "cancelled")
        gate.set()
        service.thread.join(2)
        self.assertIsNone(service.status()["transcript"])
        self.assertEqual(service.status()["status"], "cancelled")

    def test_recognizer_is_local_cpu_int8_bounded_and_preserves_word_times(self):
        for name in worker.MODEL_FILES:
            (self.root / name).write_bytes(b"fixture")
        word = SimpleNamespace(start=0.25, end=0.8, word=" hello", probability=0.9)
        segment = SimpleNamespace(start=0.2, end=1.0, text=" hello", words=[word])
        model = SimpleNamespace(transcribe=lambda *_args, **kwargs: self.fake_transcribe(kwargs, segment))
        with patch.dict("sys.modules", {"faster_whisper": SimpleNamespace(WhisperModel=lambda *args, **kwargs: self.fake_model(args, kwargs, model))}):
            result = worker.recognize(self.root, self.wav, "bg", threading.Event())
        self.assertEqual(result["segments"][0]["words"][0]["start"], 0.25)
        self.assertEqual(result["segments"][0]["words"][0]["text"], " hello")

    def fake_model(self, args, kwargs, model):
        self.assertEqual(args, (str(self.root),))
        self.assertEqual(kwargs, {"device": "cpu", "compute_type": "int8", "cpu_threads": 4, "num_workers": 1, "local_files_only": True})
        return model

    def fake_transcribe(self, kwargs, segment):
        self.assertTrue(kwargs["word_timestamps"])
        self.assertTrue(kwargs["vad_filter"])
        self.assertEqual(kwargs["language"], "bg")
        return iter([segment]), SimpleNamespace(language="bg")

    def test_stdio_rejects_malformed_requests_and_stays_responsive(self):
        output = io.StringIO()
        requests = '\n'.join(["{", json.dumps({"id": 2, "method": "status"}), json.dumps({"id": 3, "method": "unknown"})])
        worker.serve(worker.Worker(self.root), io.StringIO(requests), output)
        replies = [json.loads(line) for line in output.getvalue().splitlines()]
        self.assertIn("error", replies[0])
        self.assertEqual(replies[1]["result"]["status"], "idle")
        self.assertIn("error", replies[2])

    def test_missing_model_fails_without_import_or_download(self):
        with self.assertRaisesRegex(worker.InitializationError, "model"):
            worker.recognize(self.root, self.wav, None, threading.Event())

    def test_model_initialization_failure_is_distinct_from_bad_input(self):
        def fail(*_):
            raise worker.InitializationError("model initialization fixture")
        service = worker.Worker(self.root, fail)
        service.start(str(self.wav), None)
        service.thread.join(2)
        self.assertEqual(service.status()["error_code"], "initialization_failed")

    def test_stdio_process_start_status_cancel_exits_during_blocked_recognition(self):
        script = "\n".join([
            "import importlib.util, os, pathlib, sys, threading",
            f"spec = importlib.util.spec_from_file_location('worker', {str(ROOT / 'worker.py')!r})",
            "m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)",
            "def blocked(*args): threading.Event().wait(60)",
            f"m.serve(m.Worker(pathlib.Path({str(self.root)!r}), blocked), sys.stdin, sys.stdout)",
            "os._exit(0)",
        ])
        process = subprocess.Popen([sys.executable, "-I", "-u", "-c", script], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        self.addCleanup(lambda: process.poll() is None and process.kill())
        requests = [
            {"id": 1, "method": "start", "params": {"wav": str(self.wav)}},
            {"id": 2, "method": "status"},
            {"id": 3, "method": "cancel"},
        ]
        output, errors = process.communicate("".join(json.dumps(r) + "\n" for r in requests), timeout=3)
        self.assertEqual(process.returncode, 0, errors)
        self.assertEqual([json.loads(line)["result"]["status"] for line in output.splitlines()], ["running", "running", "cancelled"])

    def test_failed_recognition_is_a_terminal_error(self):
        def fail(*_):
            raise RuntimeError("fixture recognizer failure")
        service = worker.Worker(self.root, fail)
        service.start(str(self.wav), None)
        service.thread.join(2)
        self.assertEqual(service.status()["status"], "failed")
        self.assertIn("fixture recognizer failure", service.status()["error"])


if __name__ == "__main__":
    unittest.main()
