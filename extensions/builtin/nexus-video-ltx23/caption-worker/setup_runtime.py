"""Explicit caption setup; never imports or modifies the generation runtime."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import urllib.request
import venv

MODEL_ID = "Systran/faster-whisper-small"
MODEL_REVISION = "536b0662742c02347bc0e980a01041f333bce120"
MODEL_HASHES = {
    "config.json": "b55496ac7940a7ae47d2c01eab40edfd8701feec1229d9cce3b40014383fb828",
    "model.bin": "3e305921506d8872816023e4c273e75d2419fb89b24da97b4fe7bce14170d671",
    "tokenizer.json": "fb7b63191e9bb045082c79fd742a3106a12c99513ab30df4a0d47fa6cb6fd0ab",
    "vocabulary.txt": "34ce3fe1c5041027b3f8d42912270993f986dbc4bb34cf27f951e34a1e453913",
}
PACKAGE_ROOT = Path(__file__).resolve().parent


def venv_python(path):
    return path / ("Scripts/python.exe" if os.name == "nt" else "bin/python")


def lock_digest():
    return hashlib.sha256((PACKAGE_ROOT / "requirements.lock").read_bytes()).hexdigest()


def run(args):
    env = os.environ.copy()
    for name in ("VIRTUAL_ENV", "PYTHONPATH", "PYTHONHOME", "PIP_TARGET", "PIP_PREFIX", "PIP_USER"):
        env.pop(name, None)
    env["PIP_CONFIG_FILE"] = os.devnull
    subprocess.run(args, check=True, env=env, timeout=1800)


def create_venv(path):
    venv.EnvBuilder(with_pip=True).create(path)


def download_file(name, directory, expected_hash):
    target = directory / name
    if target.is_file():
        with target.open("rb") as source:
            if hashlib.file_digest(source, "sha256").hexdigest() == expected_hash:
                return
    partial = directory / (name + ".part")
    url = f"https://huggingface.co/{MODEL_ID}/resolve/{MODEL_REVISION}/{name}"
    digest = hashlib.sha256()
    size = 0
    try:
        with urllib.request.urlopen(url, timeout=60) as response, partial.open("wb") as output:
            while chunk := response.read(1024 * 1024):
                size += len(chunk)
                if size > 512 * 1024 * 1024:
                    raise ValueError("Caption model download exceeds its size limit")
                digest.update(chunk)
                output.write(chunk)
        if digest.hexdigest() != expected_hash:
            raise ValueError(f"Caption model integrity check failed for {name}")
        partial.replace(target)
    finally:
        partial.unlink(missing_ok=True)


def download_models(directory):
    directory.mkdir(parents=True, exist_ok=True)
    for name, digest in MODEL_HASHES.items():
        download_file(name, directory, digest)


def install(root):
    root = Path(root).resolve()
    root.mkdir(parents=True, exist_ok=True)
    marker = root / "ready.json"
    marker.unlink(missing_ok=True)
    create_venv(root / "venv")
    python = str(venv_python(root / "venv"))
    run([python, "-I", "-m", "pip", "--isolated", "install", "--disable-pip-version-check", "--force-reinstall", "--require-hashes", "--only-binary=:all:", "--index-url", "https://pypi.org/simple", "-r", str(PACKAGE_ROOT / "requirements.lock")])
    download_models(root / "model")
    run([python, "-I", "-c", "import faster_whisper, ctranslate2, onnxruntime; from importlib.metadata import version; assert version('faster-whisper') == '1.2.1'"])
    value = {"schema_version": 1, "model": MODEL_ID, "model_revision": MODEL_REVISION, "package_lock_sha256": lock_digest()}
    temporary = root / "ready.json.part"
    temporary.write_text(json.dumps(value), encoding="utf-8")
    temporary.replace(marker)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--runtime-root", type=Path, required=True)
    args = parser.parse_args()
    if not (3, 11) <= sys.version_info[:2] < (3, 13):
        parser.error("Caption setup requires Python 3.11 or 3.12")
    install(args.runtime_root)


if __name__ == "__main__":
    main()
