"""Profile-specific runtime + model install.

Two RPC surfaces are exposed (both registered regardless of the active
worker profile, so a fresh fake-mode worker can be used to install
real-profile assets):

  - `ltx.video.install.start` { profile, host_data_dir }
      → only the weight snapshot_download (legacy single-step flow).

  - `ltx.video.runtime.install` { profile, host_data_dir }
      → full "install everything needed to run this profile" flow:
        1. `uv sync --extra diffusers` inside the worker's own
           pyproject (resolves torch/diffusers/transformers/accelerate/
           safetensors/einops). Idempotent — uv exits in seconds when
           the lockfile already matches.
        2. After uv succeeds, the existing snapshot_download path
           downloads the LTX-2.3 FP8/NVFP4 weights.

  - `ltx.video.install.status` { profile, host_data_dir }
      → returns weight-install state (sentinel + dest).

Notifications during a render-runtime install:
  - `ltx.video.runtime.install.progress` { profile, repo, phase, output? }
      where phase ∈ {"resolving_deps", "downloading_weights"}.
  - `ltx.video.runtime.install.done`     { profile, repo, dest }
  - `ltx.video.runtime.install.error`    { profile, repo, code, message, phase }

Notifications during a weights-only install (legacy):
  - `ltx.video.install.progress` { profile, repo, phase, dest }
  - `ltx.video.install.done`     { profile, repo, dest }
  - `ltx.video.install.error`    { profile, repo, code, message }

Sentinel file (<dest>/.nexus-install-complete) is written atomically on
weight-install success. The Rust side checks for it (or the diffusers
pipeline's config.json + model_index.json) to determine installed-ness.
"""

from __future__ import annotations

import asyncio
import os
from pathlib import Path
from typing import Any, Awaitable, Callable

from .rpc import ErrorCodes


# Hugging Face repo per runtime profile.
#
PROFILE_REPO: dict[str, str] = {
    "rtx40-fp8": "dg845/LTX-2.3-Distilled-Diffusers",
    "rtx50-fp8": "dg845/LTX-2.3-Distilled-Diffusers",
    "rtx50-nvfp4": "dg845/LTX-2.3-Distilled-Diffusers",
    # rtx50-gguf installs the dg845 tree for the transformer config +
    # companion VAE / text-encoder / scheduler; its transformer weights
    "rtx50-gguf": "dg845/LTX-2.3-Distilled-Diffusers",
    # LTX-Video 0.9.7 is a SEPARATE model line. The generic install
    # flow fetches the GGUF repo (transformer Q4 ladder + companion
    "rtx50-ltxv097-gguf": "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF",
}

# Multi-repo profiles: profile → list of (repo_id, allow_patterns).
# Each repo is downloaded independently into its own _dest_dir tree.
PROFILE_MULTI_REPO: dict[str, list[tuple[str, list[str]]]] = {
    "rtx50-ltx2-gguf": [
        (
            "Kijai/LTXV2_comfy",
            [
                "diffusion_models/ltx-2-19b-distilled_Q4_K_M.gguf",
                "text_encoders/ltx-2-19b-embeddings_connector_distill_bf16.safetensors",
                "VAE/LTX2_video_vae_bf16.safetensors",
                "VAE/LTX2_audio_vae_bf16.safetensors",
            ],
        ),
        (
            "unsloth/gemma-3-12b-it-GGUF",
            [
                "gemma-3-12b-it-Q4_K_S.gguf",
                "config.json",
            ],
        ),
        (
            "rootonchair/LTX-2-19b-distilled",
            [
                "model_index.json",
                "transformer/config.json",
                "scheduler/scheduler_config.json",
                "tokenizer/*",
                "connectors/config.json",
                "audio_vae/config.json",
            ],
        ),
    ],
    # LTX-2.5 uses the upstream `ltx_core` stack (no diffusers), so it pulls
    # its own split pack. The IC-LoRA lives in a SEPARATE gated repo, which
    # is exactly why this is a multi-repo profile rather than PROFILE_REPO.
    # Weights are extracted to <host_data_dir>/models/<owner>/<name>/ by
    # `_dest_dir`, matching what the worker's `_resolve_paths` expects.
    "rtx50-ltx25-nvfp4": [
        (
            "Lightricks/LTX-2.5",
            [
                "diffusion_models/ltx-2.5-22b-distilled-transformer-nvfp4.safetensors",
                "text_encoders/gemma4-12b-with-proj-ltx-2.5-bf16.safetensors",
                "vae/ltx-2.5-video-vae-conv-bf16.safetensors",
                "vae/ltx-2.5-audio-vae-bf16.safetensors",
                "latent_upscale_models/ltx-2.5-latent-spatial-upscaler-x2-bf16-1.0.safetensors",
                "model_patches/ltx-2.5-duration-head-bf16.safetensors",
            ],
        ),
        (
            "Lightricks/LTX-2.5-22b-IC-LoRA-Ingredients",
            [
                "ltx-2.5-22b-ic-lora-ingredients-0.9.safetensors",
            ],
        ),
    ],
}

# Downloaded after the required repos. A failure (e.g. a licence not yet accepted)
# is reported but never blocks or un-installs the profile.
PROFILE_OPTIONAL_REPO: dict[str, list[tuple[str, list[str]]]] = {
    "rtx50-ltx25-nvfp4": [
        (
            "Lightricks/LTX-2.5-22b-IC-LoRA-Pixel-Spatial-Upscaler",
            ["ltx-2.5-22b-ic-lora-pixel-spatial-upscaler-x2-1.0.safetensors"],
        ),
    ],
}

OPTIONAL_REPO_TIMEOUT_S = 900.0

SENTINEL_NAME = ".nexus-install-complete"

# Bounded buffer so a chatty resolver can't OOM the worker — the most
# recent N lines win; older ones drop silently. The Rust side mirrors
PROGRESS_LINE_LIMIT_BYTES = 1024


# Pluggable for tests: signature is
#   async (cwd: Path, on_line: Callable[[str, str], Awaitable[None]]) -> int
UvSyncRunner = Callable[[Path, Callable[[str, str], Awaitable[None]]], Awaitable[int]]


def register_installer_handlers(
    worker,
    *,
    uv_sync_runner: UvSyncRunner | None = None,
) -> None:
    """Register installer JSON-RPC handlers on the given worker.

    `uv_sync_runner` may be injected by tests to replace the real uv
    subprocess with a deterministic stub.
    """

    runner: UvSyncRunner = uv_sync_runner or _default_uv_sync_runner
    in_flight_snapshot: dict[str, asyncio.Task[Any]] = {}
    in_flight_runtime: dict[str, asyncio.Task[Any]] = {}

    async def install_status(params: Any) -> dict[str, Any]:
        if not isinstance(params, dict):
            raise ValueError("params must be an object")
        profile = str(params.get("profile", ""))
        host_data_dir = params.get("host_data_dir") or os.environ.get(
            "NEXUS_HOST_DATA_DIR"
        )
        if not host_data_dir:
            raise ValueError("host_data_dir not supplied and NEXUS_HOST_DATA_DIR unset")

        multi = PROFILE_MULTI_REPO.get(profile)
        if multi is not None:
            dests = [_dest_dir(host_data_dir, repo) for repo, _ in multi]
            sentinels = [d / SENTINEL_NAME for d in dests]
            installed = all(s.is_file() for s in sentinels)
            return {
                "installed": installed,
                "dest": [str(d) for d in dests],
                "has_sentinel": installed,
                "repos": [repo for repo, _ in multi],
            }

        repo = PROFILE_REPO.get(profile)
        if not repo:
            return {
                "installed": False,
                "dest": None,
                "has_sentinel": False,
                "error": f"unknown profile: {profile}",
            }
        dest = _dest_dir(host_data_dir, repo)
        sentinel = dest / SENTINEL_NAME
        return {
            "installed": sentinel.is_file(),
            "dest": str(dest),
            "has_sentinel": sentinel.is_file(),
            "repo": repo,
        }

    async def install_start(params: Any) -> dict[str, Any]:
        if not isinstance(params, dict):
            raise ValueError("params must be an object")
        profile = str(params.get("profile", ""))
        host_data_dir = params.get("host_data_dir") or os.environ.get(
            "NEXUS_HOST_DATA_DIR"
        )
        if not host_data_dir:
            raise ValueError("host_data_dir not supplied and NEXUS_HOST_DATA_DIR unset")

        multi = PROFILE_MULTI_REPO.get(profile)
        if multi is not None:
            if profile in in_flight_snapshot and not in_flight_snapshot[profile].done():
                return {
                    "status": "already_in_flight",
                    "profile": profile,
                    "repos": [r for r, _ in multi],
                }
            task = asyncio.create_task(
                _run_multi_repo_install(
                    worker,
                    profile=profile,
                    repos_patterns=multi,
                    host_data_dir=host_data_dir,
                )
            )
            in_flight_snapshot[profile] = task
            return {
                "status": "started",
                "profile": profile,
                "repos": [r for r, _ in multi],
            }

        repo = PROFILE_REPO.get(profile)
        if not repo:
            return {
                "status": "rejected",
                "error_code": ErrorCodes.INVALID_PARAMS,
                "error": f"unknown profile: {profile}",
            }

        dest = _dest_dir(host_data_dir, repo)

        if profile in in_flight_snapshot and not in_flight_snapshot[profile].done():
            return {
                "status": "already_in_flight",
                "profile": profile,
                "repo": repo,
                "dest": str(dest),
            }

        task = asyncio.create_task(
            _run_install(worker, profile=profile, repo=repo, dest=dest)
        )
        in_flight_snapshot[profile] = task
        return {
            "status": "started",
            "profile": profile,
            "repo": repo,
            "dest": str(dest),
        }

    async def runtime_install(params: Any) -> dict[str, Any]:
        if not isinstance(params, dict):
            raise ValueError("params must be an object")
        profile = str(params.get("profile", ""))
        host_data_dir = params.get("host_data_dir") or os.environ.get(
            "NEXUS_HOST_DATA_DIR"
        )
        if not host_data_dir:
            raise ValueError("host_data_dir not supplied and NEXUS_HOST_DATA_DIR unset")

        multi = PROFILE_MULTI_REPO.get(profile)
        if multi is not None:
            if profile in in_flight_runtime and not in_flight_runtime[profile].done():
                return {
                    "status": "already_in_flight",
                    "profile": profile,
                    "repos": [r for r, _ in multi],
                }
            task = asyncio.create_task(
                _run_runtime_install_multi(
                    worker,
                    profile=profile,
                    repos_patterns=multi,
                    host_data_dir=host_data_dir,
                    uv_runner=runner,
                )
            )
            in_flight_runtime[profile] = task
            return {
                "status": "started",
                "profile": profile,
                "repos": [r for r, _ in multi],
            }

        repo = PROFILE_REPO.get(profile)
        if not repo:
            return {
                "status": "rejected",
                "error_code": ErrorCodes.INVALID_PARAMS,
                "error": f"unknown profile: {profile}",
            }

        dest = _dest_dir(host_data_dir, repo)

        if profile in in_flight_runtime and not in_flight_runtime[profile].done():
            return {
                "status": "already_in_flight",
                "profile": profile,
                "repo": repo,
                "dest": str(dest),
            }

        task = asyncio.create_task(
            _run_runtime_install(
                worker, profile=profile, repo=repo, dest=dest, uv_runner=runner
            )
        )
        in_flight_runtime[profile] = task
        return {
            "status": "started",
            "profile": profile,
            "repo": repo,
            "dest": str(dest),
        }

    worker.register("ltx.video.install.start", install_start)
    worker.register("ltx.video.install.status", install_status)
    worker.register("ltx.video.runtime.install", runtime_install)


def _dest_dir(host_data_dir: str, repo: str) -> Path:
    """Convention path: <host_data_dir>/models/<owner>/<name>/."""
    return Path(host_data_dir) / "models" / Path(*repo.split("/"))


def _worker_dir() -> Path:
    """Resolve <extension_dir>/worker/ from this module's location.

    Layout: <worker_dir>/src/ltx_video_worker/installer.py
    parents[0]=ltx_video_worker, parents[1]=src, parents[2]=worker.
    """
    return Path(__file__).resolve().parents[2]


def _runtime_venv_dir() -> Path | None:
    """Return the host-managed runtime venv path the worker actually runs from.

    Convention (set by the host's `pkgs` dependency-installer step):
        <NEXUS_HOST_DATA_DIR>/extensions/nexus.video.ltx23/runtime/packages/.venv/

    Returns None when `NEXUS_HOST_DATA_DIR` isn't set — the unified
    install flow still works against the dev `worker/.venv/` in that
    case (test mode).
    """
    host_data = os.environ.get("NEXUS_HOST_DATA_DIR")
    if not host_data:
        return None
    return (
        Path(host_data)
        / "extensions"
        / "nexus.video.ltx23"
        / "runtime"
        / "packages"
        / ".venv"
    )


async def _default_uv_sync_runner(
    cwd: Path, on_line: Callable[[str, str], Awaitable[None]]
) -> int:
    """Spawn `uv sync --extra diffusers` and stream its output.

    The host runs the worker from `<host_data_dir>/extensions/<ext_id>/
    runtime/packages/.venv/`, not from the in-repo `worker/.venv/`.
    uv's default project-env resolution would target the latter — point
    it at the runtime venv via `UV_PROJECT_ENVIRONMENT` so the install
    actually lands where the worker subprocess imports from.

    Returns the process exit code. The on_line callback receives
    ("stdout"|"stderr", text) for each line as it lands. uv writes
    its resolution progress on stderr.
    """
    # Project the host env down to an allowlist before handing it to
    # `uv sync` — otherwise HF_TOKEN / AWS_* / GITHUB_TOKEN leak via
    from .io_safety import safe_subprocess_env

    env = safe_subprocess_env(os.environ.copy())
    runtime_venv = _runtime_venv_dir()
    if runtime_venv is not None:
        env["UV_PROJECT_ENVIRONMENT"] = str(runtime_venv)
        await on_line(
            "info",
            f"uv targeting runtime venv: {runtime_venv}",
        )

    # RIFE FPS interpolation is not a pip dependency — it auto-stages the
    # nihui/rife-ncnn-vulkan prebuilt binary at runtime (see fps_interp).
    cmd = ["uv", "sync", "--extra", "diffusers"]

    proc = await asyncio.create_subprocess_exec(
        *cmd,
        cwd=str(cwd),
        env=env,
        stdin=asyncio.subprocess.DEVNULL,
        stdout=asyncio.subprocess.PIPE,
        stderr=asyncio.subprocess.PIPE,
    )

    from .io_safety import scrub_sensitive

    async def _drain(stream: asyncio.StreamReader | None, channel: str) -> None:
        if stream is None:
            return
        while True:
            raw = await stream.readline()
            if not raw:
                break
            text = raw.decode("utf-8", errors="replace").rstrip()
            if text:
                # Scrub before forwarding — uv may echo Authorization
                # headers or env-style token assignments in its
                await on_line(channel, scrub_sensitive(text))

    await asyncio.gather(
        _drain(proc.stdout, "stdout"),
        _drain(proc.stderr, "stderr"),
    )
    return await proc.wait()


async def _run_runtime_install(
    worker,
    *,
    profile: str,
    repo: str,
    dest: Path,
    uv_runner: UvSyncRunner,
) -> None:
    """Run uv sync, then weight snapshot_download. Emit runtime.install.* notes."""

    worker_dir = _worker_dir()

    await worker.emit_notification(
        "ltx.video.runtime.install.progress",
        {
            "profile": profile,
            "repo": repo,
            "phase": "resolving_deps",
            "output": f"running uv sync --extra diffusers in {worker_dir}",
        },
    )

    async def _forward_uv_line(channel: str, text: str) -> None:
        truncated = text if len(text) <= PROGRESS_LINE_LIMIT_BYTES else (
            text[:PROGRESS_LINE_LIMIT_BYTES] + "…"
        )
        await worker.emit_notification(
            "ltx.video.runtime.install.progress",
            {
                "profile": profile,
                "repo": repo,
                "phase": "resolving_deps",
                "stream": channel,
                "output": truncated,
            },
        )

    try:
        exit_code = await uv_runner(worker_dir, _forward_uv_line)
    except FileNotFoundError as e:
        await worker.emit_notification(
            "ltx.video.runtime.install.error",
            {
                "profile": profile,
                "repo": repo,
                "phase": "resolving_deps",
                "code": ErrorCodes.INTERNAL_ERROR,
                "message": f"uv executable not found on PATH: {e}",
            },
        )
        return
    except Exception as e:  # noqa: BLE001 — surface anything uv launcher throws
        await worker.emit_notification(
            "ltx.video.runtime.install.error",
            {
                "profile": profile,
                "repo": repo,
                "phase": "resolving_deps",
                "code": ErrorCodes.INTERNAL_ERROR,
                "message": f"uv launch failed: {e}",
            },
        )
        return

    if exit_code != 0:
        await worker.emit_notification(
            "ltx.video.runtime.install.error",
            {
                "profile": profile,
                "repo": repo,
                "phase": "resolving_deps",
                "code": ErrorCodes.INTERNAL_ERROR,
                "message": f"uv sync exited with code {exit_code}",
            },
        )
        return

    await worker.emit_notification(
        "ltx.video.runtime.install.progress",
        {
            "profile": profile,
            "repo": repo,
            "phase": "downloading_weights",
            "output": f"downloading {repo} to {dest}",
        },
    )

    weights_result = await _do_snapshot_download(profile=profile, repo=repo, dest=dest)
    if isinstance(weights_result, _DownloadFailure):
        await worker.emit_notification(
            "ltx.video.runtime.install.error",
            {
                "profile": profile,
                "repo": repo,
                "phase": "downloading_weights",
                "code": weights_result.code,
                "message": weights_result.message,
            },
        )
        return

    if not _write_sentinel(weights_result.resolved, profile=profile, repo=repo):
        await worker.emit_notification(
            "ltx.video.runtime.install.error",
            {
                "profile": profile,
                "repo": repo,
                "phase": "downloading_weights",
                "code": ErrorCodes.INTERNAL_ERROR,
                "message": "failed to write install sentinel",
            },
        )
        return

    await worker.emit_notification(
        "ltx.video.runtime.install.done",
        {"profile": profile, "repo": repo, "dest": weights_result.resolved},
    )


async def _run_install(worker, profile: str, repo: str, dest: Path) -> None:
    """Legacy weights-only install path. Kept for the old install.start RPC."""

    await worker.emit_notification(
        "ltx.video.install.progress",
        {"profile": profile, "repo": repo, "phase": "starting", "dest": str(dest)},
    )

    weights_result = await _do_snapshot_download(profile=profile, repo=repo, dest=dest)
    if isinstance(weights_result, _DownloadFailure):
        await worker.emit_notification(
            "ltx.video.install.error",
            {
                "profile": profile,
                "repo": repo,
                "code": weights_result.code,
                "message": weights_result.message,
            },
        )
        return

    if not _write_sentinel(weights_result.resolved, profile=profile, repo=repo):
        await worker.emit_notification(
            "ltx.video.install.error",
            {
                "profile": profile,
                "repo": repo,
                "code": ErrorCodes.INTERNAL_ERROR,
                "message": "failed to write install sentinel",
            },
        )
        return

    await worker.emit_notification(
        "ltx.video.install.done",
        {"profile": profile, "repo": repo, "dest": weights_result.resolved},
    )


class _DownloadSuccess:
    __slots__ = ("resolved",)

    def __init__(self, resolved: str) -> None:
        self.resolved = resolved


class _DownloadFailure:
    __slots__ = ("code", "message")

    def __init__(self, code: str, message: str) -> None:
        self.code = code
        self.message = message


async def _do_snapshot_download(
    *, profile: str, repo: str, dest: Path, allow_patterns: list[str] | None = None
) -> _DownloadSuccess | _DownloadFailure:
    try:
        from huggingface_hub import snapshot_download  # type: ignore
    except ImportError as e:
        return _DownloadFailure(
            ErrorCodes.INTERNAL_ERROR,
            f"huggingface_hub not importable: {e}",
        )

    dest.parent.mkdir(parents=True, exist_ok=True)

    def _download_sync() -> str:
        return snapshot_download(
            repo_id=repo,
            local_dir=str(dest),
            local_dir_use_symlinks=False,
            allow_patterns=allow_patterns,
        )

    try:
        resolved = await asyncio.to_thread(_download_sync)
    except Exception as e:  # noqa: BLE001 — surface anything HF throws
        return _DownloadFailure(
            ErrorCodes.MODEL_LOAD_FAILED,
            f"snapshot_download failed for {profile}/{repo}: {e}",
        )
    return _DownloadSuccess(resolved=resolved)


async def _run_multi_repo_install(
    worker,
    *,
    profile: str,
    repos_patterns: list[tuple[str, list[str]]],
    host_data_dir: str,
) -> None:
    """Legacy weights-only install path for multi-repo profiles."""
    installed: list[tuple[str, str]] = []
    for repo, patterns in repos_patterns:
        dest = _dest_dir(host_data_dir, repo)
        await worker.emit_notification(
            "ltx.video.install.progress",
            {"profile": profile, "repo": repo, "phase": "starting", "dest": str(dest)},
        )
        result = await _do_snapshot_download(
            profile=profile, repo=repo, dest=dest, allow_patterns=patterns
        )
        if isinstance(result, _DownloadFailure):
            await worker.emit_notification(
                "ltx.video.install.error",
                {
                    "profile": profile,
                    "repo": repo,
                    "code": result.code,
                    "message": result.message,
                },
            )
            return
        if not _write_sentinel(result.resolved, profile=profile, repo=repo):
            await worker.emit_notification(
                "ltx.video.install.error",
                {
                    "profile": profile,
                    "repo": repo,
                    "code": ErrorCodes.INTERNAL_ERROR,
                    "message": "failed to write install sentinel",
                },
            )
            return
        installed.append((repo, result.resolved))
    await _install_optional_repos(
        worker, profile=profile, host_data_dir=host_data_dir, event="ltx.video.install.progress"
    )
    await _emit_install_done(worker, "ltx.video.install.done", profile, installed)


async def _emit_install_done(
    worker, event: str, profile: str, installed: list[tuple[str, str]]
) -> None:
    """One terminal event: the host shuts the worker down as soon as it sees `done`."""
    repo, dest = installed[0]
    await worker.emit_notification(event, {"profile": profile, "repo": repo, "dest": dest})


async def _install_optional_repos(
    worker, *, profile: str, host_data_dir: str, event: str
) -> None:
    for repo, patterns in PROFILE_OPTIONAL_REPO.get(profile, []):
        dest = _dest_dir(host_data_dir, repo)
        download = _do_snapshot_download(
            profile=profile, repo=repo, dest=dest, allow_patterns=patterns
        )
        try:
            result = await asyncio.wait_for(download, OPTIONAL_REPO_TIMEOUT_S)
        except asyncio.TimeoutError:
            result = _DownloadFailure(ErrorCodes.INTERNAL_ERROR, "download timed out")
        output = f"installed optional {repo}"
        if isinstance(result, _DownloadFailure):
            output = f"skipped optional {repo}: {result.message}"
        payload = {"profile": profile, "repo": repo, "phase": "optional_weights", "output": output}
        await worker.emit_notification(event, payload)


async def _run_runtime_install_multi(
    worker,
    *,
    profile: str,
    repos_patterns: list[tuple[str, list[str]]],
    host_data_dir: str,
    uv_runner: UvSyncRunner,
) -> None:
    """uv sync then per-repo snapshot_download for multi-repo profiles."""
    worker_dir = _worker_dir()
    primary_repo = repos_patterns[0][0] if repos_patterns else profile

    await worker.emit_notification(
        "ltx.video.runtime.install.progress",
        {
            "profile": profile,
            "repo": primary_repo,
            "phase": "resolving_deps",
            "output": f"running uv sync --extra diffusers in {worker_dir}",
        },
    )

    async def _forward_uv_line(channel: str, text: str) -> None:
        truncated = text if len(text) <= PROGRESS_LINE_LIMIT_BYTES else (
            text[:PROGRESS_LINE_LIMIT_BYTES] + "…"
        )
        await worker.emit_notification(
            "ltx.video.runtime.install.progress",
            {
                "profile": profile,
                "repo": primary_repo,
                "phase": "resolving_deps",
                "stream": channel,
                "output": truncated,
            },
        )

    try:
        exit_code = await uv_runner(worker_dir, _forward_uv_line)
    except FileNotFoundError as e:
        await worker.emit_notification(
            "ltx.video.runtime.install.error",
            {
                "profile": profile,
                "repo": primary_repo,
                "phase": "resolving_deps",
                "code": ErrorCodes.INTERNAL_ERROR,
                "message": f"uv executable not found on PATH: {e}",
            },
        )
        return
    except Exception as e:  # noqa: BLE001
        await worker.emit_notification(
            "ltx.video.runtime.install.error",
            {
                "profile": profile,
                "repo": primary_repo,
                "phase": "resolving_deps",
                "code": ErrorCodes.INTERNAL_ERROR,
                "message": f"uv launch failed: {e}",
            },
        )
        return

    if exit_code != 0:
        await worker.emit_notification(
            "ltx.video.runtime.install.error",
            {
                "profile": profile,
                "repo": primary_repo,
                "phase": "resolving_deps",
                "code": ErrorCodes.INTERNAL_ERROR,
                "message": f"uv sync exited with code {exit_code}",
            },
        )
        return

    installed: list[tuple[str, str]] = []
    for repo, patterns in repos_patterns:
        dest = _dest_dir(host_data_dir, repo)
        await worker.emit_notification(
            "ltx.video.runtime.install.progress",
            {
                "profile": profile,
                "repo": repo,
                "phase": "downloading_weights",
                "output": f"downloading {repo} to {dest}",
            },
        )
        result = await _do_snapshot_download(
            profile=profile, repo=repo, dest=dest, allow_patterns=patterns
        )
        if isinstance(result, _DownloadFailure):
            await worker.emit_notification(
                "ltx.video.runtime.install.error",
                {
                    "profile": profile,
                    "repo": repo,
                    "phase": "downloading_weights",
                    "code": result.code,
                    "message": result.message,
                },
            )
            return
        if not _write_sentinel(result.resolved, profile=profile, repo=repo):
            await worker.emit_notification(
                "ltx.video.runtime.install.error",
                {
                    "profile": profile,
                    "repo": repo,
                    "phase": "downloading_weights",
                    "code": ErrorCodes.INTERNAL_ERROR,
                    "message": "failed to write install sentinel",
                },
            )
            return
        installed.append((repo, result.resolved))
    await _install_optional_repos(
        worker, profile=profile, host_data_dir=host_data_dir,
        event="ltx.video.runtime.install.progress",
    )
    await _emit_install_done(worker, "ltx.video.runtime.install.done", profile, installed)


def _write_sentinel(resolved_dir: str, *, profile: str, repo: str) -> bool:
    sentinel = Path(resolved_dir) / SENTINEL_NAME
    try:
        sentinel.write_text(
            "installed_by=nexus.video.ltx23.installer\n"
            f"profile={profile}\n"
            f"repo={repo}\n",
            encoding="utf-8",
        )
        return True
    except OSError:
        return False


__all__ = [
    "register_installer_handlers",
    "PROFILE_REPO",
    "PROFILE_MULTI_REPO",
    "SENTINEL_NAME",
    "PROGRESS_LINE_LIMIT_BYTES",
    "UvSyncRunner",
]
