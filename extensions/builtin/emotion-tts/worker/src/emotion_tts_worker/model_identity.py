"""Content identity for inference assets, independent of paths and timestamps."""

from __future__ import annotations

import hashlib
import json
from importlib import metadata
from pathlib import Path

from .model_loader import REQUIRED_FILES, REQUIRED_FILES_2_5


ASSET_EXTENSIONS = {".pth", ".pt", ".safetensors", ".bin", ".model", ".tiktoken", ".json", ".yaml", ".yml", ".txt"}
RENDER_REVISION = "phrase-audio-v2"


def _asset_files(root: Path) -> list[Path]:
    return sorted(path for path in root.rglob("*") if path.is_file()
                  and path.suffix.lower() in ASSET_EXTENSIONS
                  and not any(part.startswith(".") for part in path.relative_to(root).parts)
                  and path.name != "manifest.json")


def _hash_asset(path: Path) -> str:
    before = path.stat()
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    after = path.stat()
    if (before.st_size, before.st_mtime_ns) != (after.st_size, after.st_mtime_ns):
        raise RuntimeError(f"Model asset changed while computing cache identity: {path.name}")
    return digest.hexdigest()


def cache_model_version(model_root: Path, qwen_root: Path, family: str) -> str | None:
    required = REQUIRED_FILES_2_5 if family == "indextts-2-5" else REQUIRED_FILES
    if any(not (model_root / name).is_file() for name in required):
        return None
    assets = [("speech/" + path.relative_to(model_root).as_posix(), _hash_asset(path))
              for path in _asset_files(model_root)]
    if qwen_root.is_dir() and not qwen_root.is_relative_to(model_root):
        assets.extend(("qwen/" + path.relative_to(qwen_root).as_posix(), _hash_asset(path))
                      for path in _asset_files(qwen_root))
    try:
        distribution = metadata.distribution("indextts")
        direct_url = distribution.read_text("direct_url.json")
        package = json.loads(direct_url or "{}")
        upstream_revision = package.get("vcs_info", {}).get("commit_id") or distribution.version
    except (metadata.PackageNotFoundError, ValueError, AttributeError):
        upstream_revision = "unavailable"
    identity = json.dumps([family, assets, upstream_revision, RENDER_REVISION], separators=(",", ":"))
    return f"{family}:sha256:{hashlib.sha256(identity.encode()).hexdigest()}"
