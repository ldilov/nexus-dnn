"""One-job stdio worker; only the explicit setup helper can download artifacts."""

import argparse
import json
import os
from pathlib import Path
import sys
import threading

MODEL_ID = "Systran/faster-whisper-small"
MODEL_REVISION = "536b0662742c02347bc0e980a01041f333bce120"
MODEL_FILES = ("config.json", "model.bin", "tokenizer.json", "vocabulary.txt")
MAX_REQUEST_BYTES = 32768
MAX_SEGMENTS = 10000
MAX_WORDS = 100000


class InitializationError(RuntimeError):
    pass


def recognize(model_dir, wav, language, cancelled):
    try:
        model_dir = Path(model_dir).resolve(strict=True)
        if not all((model_dir / name).is_file() for name in MODEL_FILES):
            raise ValueError("Caption model is not installed; use Install captions first")
        from faster_whisper import WhisperModel
        model = WhisperModel(str(model_dir), device="cpu", compute_type="int8", cpu_threads=4, num_workers=1, local_files_only=True)
    except Exception as error:
        raise InitializationError(f"Caption model initialization failed: {error}") from error
    segments, info = model.transcribe(str(wav), language=language, word_timestamps=True, vad_filter=True, beam_size=5)
    result = []
    word_count = 0
    for segment in segments:
        if cancelled.is_set():
            raise InterruptedError("Transcription cancelled")
        words = [{"start": word.start, "end": word.end, "text": word.word, "probability": word.probability} for word in (segment.words or [])]
        word_count += len(words)
        if len(result) >= MAX_SEGMENTS or word_count > MAX_WORDS:
            raise ValueError("Transcript exceeds editor limits")
        result.append({"start": segment.start, "end": segment.end, "text": segment.text, "words": words})
    return {"language": info.language, "model": MODEL_ID, "segments": result}


class Worker:
    def __init__(self, model_dir, recognizer=recognize):
        self.model_dir = Path(model_dir)
        self.recognizer = recognizer
        self.lock = threading.Lock()
        self.cancelled = threading.Event()
        self.thread = None
        self.value = {"status": "idle", "error": None, "error_code": None, "transcript": None}

    def start(self, wav, language):
        wav = Path(wav).resolve(strict=True)
        if not wav.is_file() or wav.suffix.lower() != ".wav":
            raise ValueError("Transcription requires an extracted WAV file")
        if language is not None and (not isinstance(language, str) or not language.isascii() or not language.isalpha() or not 2 <= len(language) <= 3):
            raise ValueError("Language must be a two or three letter language code")
        with self.lock:
            if self.thread is not None:
                raise ValueError("A transcription was already started in this worker")
            self.value["status"] = "running"
            self.thread = threading.Thread(target=self._run, args=(wav, language), daemon=True)
            self.thread.start()
            return dict(self.value)

    def _run(self, wav, language):
        try:
            transcript = self.recognizer(self.model_dir, wav, language, self.cancelled)
            json.dumps(transcript, allow_nan=False)
            with self.lock:
                if not self.cancelled.is_set():
                    self.value.update(status="completed", transcript=transcript)
        except Exception as error:
            with self.lock:
                if not self.cancelled.is_set():
                    code = "initialization_failed" if isinstance(error, InitializationError) else "recognition_failed"
                    self.value.update(status="failed", error=str(error)[:2000], error_code=code)

    def status(self):
        with self.lock:
            return dict(self.value)

    def cancel(self):
        self.cancelled.set()
        with self.lock:
            self.value.update(status="cancelled", transcript=None, error="Transcription cancelled")
            return dict(self.value)


def serve(worker, source, output):
    while True:
        line = source.readline(MAX_REQUEST_BYTES + 1)
        if not line:
            worker.cancel()
            return
        request_id = None
        try:
            if len(line) > MAX_REQUEST_BYTES or not line.endswith("\n"):
                raise ValueError("Invalid or oversized caption request")
            request = json.loads(line)
            request_id = request["id"]
            params = request.get("params") or {}
            method = request["method"]
            if method == "start":
                result = worker.start(params["wav"], params.get("language"))
            elif method == "status":
                result = worker.status()
            elif method == "cancel":
                result = worker.cancel()
            else:
                raise ValueError("Unknown caption method")
            reply = {"id": request_id, "result": result}
        except Exception as error:
            reply = {"id": request_id, "error": str(error)[:2000]}
        output.write(json.dumps(reply, ensure_ascii=True, allow_nan=False) + "\n")
        output.flush()
        if worker.cancelled.is_set():
            return


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--model-dir", type=Path, required=True)
    args = parser.parse_args()
    sys.stdin.reconfigure(encoding="utf-8")
    sys.stdout.reconfigure(encoding="utf-8")
    for name in ("OMP_NUM_THREADS", "OPENBLAS_NUM_THREADS", "MKL_NUM_THREADS", "NUMEXPR_NUM_THREADS"):
        os.environ[name] = "4"
    os.environ["HF_HUB_OFFLINE"] = "1"
    os.environ["HF_HUB_DISABLE_TELEMETRY"] = "1"
    worker = Worker(args.model_dir)
    try:
        serve(worker, sys.stdin, sys.stdout)
    finally:
        # Each bridge owns this process; exit also interrupts native code on cancel or stdin loss.
        os._exit(0)


if __name__ == "__main__":
    main()
