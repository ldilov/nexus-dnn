"""Worker process entrypoint.

Swaps `sys.stdout` to point at `stderr` BEFORE importing the rest of the
worker so any rogue `print()` from torch / huggingface_hub / numpy can't
corrupt the wire protocol. The original stdout is stashed on `sys` for the
JSON-RPC framer to fetch.

Pattern copied from emotion-tts (battle-tested).
"""

from __future__ import annotations

import asyncio
import os
import sys


def _hijack_stdout() -> None:
    sys.__nexus_jsonrpc_stdout__ = sys.stdout
    sys.stdout = sys.stderr
    # PYTHONUNBUFFERED=1 from the host only unbuffers the C-level FILE*; it
    # does not touch Python's TextIOWrapper. Without this reconfigure, log
    if hasattr(sys.stderr, "reconfigure"):
        sys.stderr.reconfigure(line_buffering=True)
    if hasattr(sys.__nexus_jsonrpc_stdout__, "reconfigure"):
        sys.__nexus_jsonrpc_stdout__.reconfigure(line_buffering=True)


def cli() -> int:
    _hijack_stdout()

    from .installer import register_installer_handlers
    from .main import Worker
    from .pipeline_fake import register_fake_handlers
    from .telemetry import WorkerLogger

    profile = os.environ.get("NEXUS_VIDEO_LTX23_RUNTIME", "fake")

    if profile != "fake":
        try:
            import numpy  # noqa: F401 — pre-import side-effect
            import torch  # noqa: F401 — pre-import side-effect

            try:
                import modelopt.torch.quantization  # noqa: F401
            except ImportError:
                pass
            try:
                import scipy.linalg  # noqa: F401 — pre-import side-effect
                import scipy.optimize  # noqa: F401 — pre-import side-effect
                import scipy.interpolate  # noqa: F401 — pre-import side-effect
            except ImportError:
                pass

            try:
                import bitsandbytes  # noqa: F401 — pre-import side-effect
            except ImportError:
                pass
        except ImportError as e:
            print(
                '{"level":"warn","target":"nexus.video.ltx23",'
                '"event":"pre_import_failed","error":"' + str(e) + '"}',
                file=sys.stderr,
                flush=True,
            )

    worker = Worker(profile=profile)

    # Installer handlers are registered regardless of profile so any fresh
    # worker can drive a model download for ANY profile. The recipe UI's
    register_installer_handlers(worker)

    if profile == "fake":
        register_fake_handlers(worker)
    elif "ltxv097" in profile:
        # LTX-Video 0.9.7 13B is a SEPARATE model line (T5 encoder, own
        # VAE, diffusers-native LTXConditionPipeline + from_single_file
        try:
            from .pipeline_ltxv097 import register_ltxv097_handlers
        except ImportError as e:
            worker.logger.error(
            "ltxv097 profile requested but pipeline_ltxv097 is not "
            "importable (diffusers extras missing?).",
            profile=profile,
            error=str(e),
            )
            return 2
        register_ltxv097_handlers(worker)
    elif "ltx25" in profile:
        # LTX-2.5 must be tested BEFORE the `ltx2` branch below: the
        # substring "ltx25" CONTAINS "ltx2", so ordering the other way
        # would make this branch dead code and silently route the profile
        # to the LTX-2.3 diffusers pipeline.
        # LTX-2.5 is its own model line: the 22B distilled NVFP4
        # transformer via `ltx_core.quantization.nvfp4` (no diffusers).
        try:
            from .pipeline_ltx25 import register_ltx25_handlers
        except ImportError as e:
            worker.logger.error(
            "ltx25 profile requested but pipeline_ltx25 is not "
            "importable (nvfp4 extras missing?).",
            profile=profile,
            error=str(e),
            )
            return 2
        register_ltx25_handlers(worker)
    elif "ltx2" in profile:
        # LTX-2 19B (Kijai distilled GGUF stack) is a THIRD model line —
        # diffusers LTX2Pipeline family, Gemma-3-12B encoder + embeddings
        try:
            from .pipeline_ltx2 import register_ltx2_handlers
        except ImportError as e:
            worker.logger.error(
            "ltx2 profile requested but pipeline_ltx2 is not "
            "importable (diffusers extras missing?).",
            profile=profile,
            error=str(e),
            )
            return 2
        register_ltx2_handlers(worker)
    else:
        try:
            from .pipeline_diffusers import register_diffusers_handlers
        except ImportError:
            worker.logger.error(
            "diffusers profile requested but pipeline_diffusers is not "
            "importable. This is expected during P1 scaffolding; "
            "pipeline_diffusers lands in P2.",
            profile=profile,
            )
            return 2
        register_diffusers_handlers(worker)

    return asyncio.run(worker.run())


if __name__ == "__main__":
    raise SystemExit(cli())
