"""LTX-2.5 segment chain: render `video.segments[]` tail-to-head, stitch, post.

Segment 0 is conditioned on the input image. In `handoff` mode segment k+1
starts from segment k's last frame; in `extend` mode (default) it continues
segment k's tail clip. The on-disk layout (`segments/NNN/raw.mp4` + `last_frame.png`) is the
one the host's VRAM-restart and segment-retry paths read back.
"""

from __future__ import annotations

import asyncio
import gc
import importlib
import shutil
from dataclasses import dataclass, replace
from pathlib import Path
from collections.abc import Sequence
from typing import Any, Callable

from . import ltx25_audio
from .io_safety import sanitize_workdir
from .ltx25_render import (
    ProgressFn,
    RenderRecipe,
    RenderStageError,
    SegmentAudio,
    SegmentCancelled,
    _input_image_path,
    _join_mode,
    _resolve_keep_resident,
    _sha256,
    encode_prompts,
    render_segment,
    resolve_recipe,
    resolve_render_geometry,
    run_stage,
    wire_error,
)
from .rpc import ErrorCodes, Notifications
from .vram import memory_stats

_PROFILE = "rtx50-ltx25-nvfp4"
_RENDER_SHARE_PCT = 90.0
_STITCH_PCT = 90.0
_POST_START_PCT = 92.0
_STITCH_DIR = "stitch"
_POST_DIR = "post"
_DONE_PCT = 100.0
_MAX_WINDOW_FRAMES = 505


def _post() -> Any:
    """`ltx25_post`, resolved lazily so tests can substitute it."""
    return importlib.import_module(".ltx25_post", __package__)


@dataclass(frozen=True)
class SegmentJob:
    index: int
    seed: int
    prompt: str
    geometry: dict[str, int]
    context_frames: int = 0


@dataclass(frozen=True)
class ChainLayout:
    """Every path the chain reads or writes under one run workdir."""

    workdir: Path

    def segment_dir(self, index: int) -> Path:
        return self.workdir / "segments" / f"{index:03d}"

    def raw(self, index: int) -> Path:
        return self.segment_dir(index) / "raw.mp4"

    def tail(self, index: int) -> Path:
        return self.segment_dir(index) / "last_frame.png"

    def audio(self, index: int) -> Path:
        return self.segment_dir(index) / "audio.safetensors"

    @property
    def reference(self) -> Path:
        return self.workdir / "segments" / "reference.png"

    @property
    def stitched(self) -> Path:
        return self.workdir / "stitched.mp4"

    @property
    def final(self) -> Path:
        return self.workdir / "final.mp4"


def _video(raw_params: dict[str, Any]) -> dict[str, Any]:
    video = raw_params.get("video")
    return video if isinstance(video, dict) else {}


def _advanced(raw_params: dict[str, Any]) -> dict[str, Any]:
    advanced = raw_params.get("advanced")
    return advanced if isinstance(advanced, dict) else {}


def effective_prompt(prompt_obj: Any, segment: dict[str, Any]) -> str:
    """`character + (action_prompt or prompt.action) + style`, empties skipped."""
    block = prompt_obj if isinstance(prompt_obj, dict) else {"action": prompt_obj or ""}
    action = (
        segment.get("action_prompt")
        or block.get("action")
        or block.get("prompt")
        or block.get("text")
    )
    parts = (block.get("character"), action, block.get("style"))
    return " ".join(str(p).strip() for p in parts if p is not None and str(p).strip())


def plan_jobs(
    raw_params: dict[str, Any],
    recipe: RenderRecipe,
    advanced: dict[str, Any],
    layout: ChainLayout | None = None,
    logger: Any = None,
) -> tuple[list[SegmentJob], int]:
    """One job per `video.segments[]` entry (or one job when absent) + the full count.

    A trimmed (resume) payload lacks the prior segment, so its frames come from disk.
    """
    video = _video(raw_params)
    prompt_obj = raw_params.get("prompt")
    entries = [e for e in video.get("segments") or [] if isinstance(e, dict)]
    if not entries:
        job = SegmentJob(
            index=0,
            seed=recipe.seed,
            prompt=effective_prompt(prompt_obj, {}),
            geometry=resolve_render_geometry(raw_params, advanced),
        )
        return [job], 1
    fallback_frames = resolve_render_geometry(raw_params, advanced)["num_frames"]
    base = [
        resolve_render_geometry(raw_params, advanced, num_frames=entry.get("frame_count"))
        for entry in entries
    ]
    extend = recipe.join_mode == "extend"
    jobs = []
    for pos, entry in enumerate(entries):
        index = int(entry.get("index", pos))
        geometry, context = base[pos], 0
        if extend and index > 0:
            prev_frames = (
                base[pos - 1]["num_frames"]
                if pos > 0
                else _prior_frames(layout, index - 1, fallback_frames, logger)
            )
            context = min(recipe.extend_context_frames, _largest_8n_plus_1(prev_frames))
            window = context + geometry["num_frames"] - 1
            if window > _MAX_WINDOW_FRAMES:
                raise RenderStageError(
                    ErrorCodes.INVALID_PARAMS,
                    f"extend window {window} frames exceeds {_MAX_WINDOW_FRAMES}",
                )
            geometry = {**geometry, "num_frames": window}
        jobs.append(
            SegmentJob(
                index=index,
                seed=recipe.seed if entry.get("seed") is None else int(entry["seed"]),
                prompt=effective_prompt(prompt_obj, entry),
                geometry=geometry,
                context_frames=context,
            )
        )
    count = max(int(video.get("segment_count") or 0), max(j.index for j in jobs) + 1)
    return jobs, count


def _raw_frame_count(path: Path) -> int | None:
    """Frame count of `path`, or None when it cannot be read."""
    try:
        import av

        with av.open(str(path)) as container:
            stream = container.streams.video[0]
            return stream.frames or sum(1 for _ in container.decode(stream))
    except Exception:
        return None


def _prior_frames(
    layout: ChainLayout | None, index: int, fallback: int, logger: Any
) -> int:
    """F_{k-1} from the prior raw clip on disk, else `fallback`; logged either way."""
    probed = _raw_frame_count(layout.raw(index)) if layout is not None else None
    frames = probed if probed else fallback
    if logger is not None:
        logger.info(
            "ltx25.prior_frames_probed", segment=index, frames=frames, from_disk=bool(probed)
        )
    return frames


def _largest_8n_plus_1(limit: int) -> int:
    return 8 * ((max(1, limit) - 1) // 8) + 1


def _context_source(job: SegmentJob, layout: ChainLayout) -> Path | None:
    """The previous segment's raw clip when `job` extends it, else None."""
    if not job.context_frames:
        return None
    prior = layout.raw(job.index - 1)
    if not prior.is_file():
        raise RenderStageError("segment_missing", f"prior raw clip missing: {prior}")
    return prior


def _output_fps(raw_params: dict[str, Any], advanced: dict[str, Any], base_fps: int) -> int:
    for raw in (advanced.get("output_fps"), _video(raw_params).get("output_fps")):
        try:
            value = int(raw)
        except (TypeError, ValueError):
            continue
        if value > 0:
            return value
    return base_fps


def _positive_int(raw: Any) -> int | None:
    try:
        value = int(raw)
    except (TypeError, ValueError):
        return None
    return value if value > 0 else None


def _delivered_size(advanced: dict[str, Any]) -> dict[str, Any]:
    width = _positive_int(advanced.get("output_width"))
    height = _positive_int(advanced.get("output_height"))
    if width is None or height is None:
        return {}
    fit = "pad" if advanced.get("fit_mode") == "pad" else "trim"
    return {"output_width": width, "output_height": height, "fit_mode": fit}


def _resumed_from(raw_params: dict[str, Any]) -> int | None:
    raw = raw_params.get("resumed_from_segment")
    try:
        return None if raw is None else max(0, int(raw))
    except (TypeError, ValueError):
        return None


def _layout(raw_params: dict[str, Any], rs: Any) -> ChainLayout:
    workdir = getattr(rs, "workdir", None) or sanitize_workdir(
        raw_params.get("workdir"), fallback=Path.cwd() / "ltx25_workdir" / rs.run_id
    )
    workdir = Path(workdir)
    workdir.mkdir(parents=True, exist_ok=True)
    return ChainLayout(workdir)


class _Progress:
    """Overall PROGRESS, clamped monotonic across segments and post."""

    def __init__(self, worker: Any, run_id: str) -> None:
        self._worker = worker
        self._run_id = run_id
        self._pct = 0.0

    async def emit(self, phase: str, pct: float) -> None:
        self._pct = round(max(self._pct, min(_DONE_PCT, pct)), 2)
        await self._worker.emit_notification(
            Notifications.PROGRESS,
            {"run_id": self._run_id, "phase": phase, "pct": self._pct},
        )

    def for_segment(self, position: int, total: int) -> ProgressFn:
        async def on_progress(phase: str, frac: float) -> None:
            await self.emit(phase, _RENDER_SHARE_PCT * (position + frac) / max(1, total))

        return on_progress

    def threadsafe(
        self, loop: asyncio.AbstractEventLoop, start: float, span: float
    ) -> Callable[[str, float], None]:
        def on_progress(stage: str, frac: float) -> None:
            try:
                asyncio.run_coroutine_threadsafe(self.emit(stage, start + span * frac), loop)
            except Exception:  # noqa: BLE001 — progress is telemetry
                pass

        return on_progress


def _raise_if_cancelled(rs: Any) -> None:
    if rs.cancel.is_set():
        raise SegmentCancelled()


async def _encode_for(
    jobs: list[SegmentJob], recipe: RenderRecipe, *, paths: Any, logger: Any
) -> dict[str, dict[str, Any]]:
    import torch

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    offload = (
        {}
        if recipe.gemma_resident_layers is None
        else {"resident_layers": recipe.gemma_resident_layers}
    )
    if recipe.generate_audio:
        offload["with_audio"] = True
    return await run_stage(
        "text_encode_failed",
        encode_prompts,
        paths=paths,
        prompts=[j.prompt for j in jobs],
        negative=recipe.negative if recipe.guided else "",
        device=device,
        logger=logger,
        **offload,
    )


def _seam_overlap(advanced: dict[str, Any], logger: Any) -> int:
    """Frames each later segment repeats: a cut drops one, a bridge replaces what it drops."""
    if _seam_mode(advanced, logger) == "rife_bridge":
        return 0
    return 1


def _segment_audio(
    job: SegmentJob,
    layout: ChainLayout,
    recipe: RenderRecipe,
    fallbacks: list[str] | None,
    logger: Any,
    seam_overlap: int = 1,
) -> SegmentAudio | None:
    """The soundtrack slot of `job`, or None when audio is off or an earlier part has none."""
    if not recipe.generate_audio:
        return None
    path = layout.audio(job.index)
    if job.index == 0:
        return SegmentAudio(path, start=0)
    try:
        timeline = ltx25_audio.load_timeline([layout.audio(i) for i in range(job.index)])
        frames_before = _stitched_frames(layout, job.index, seam_overlap)
    except Exception as exc:  # noqa: BLE001 — a silent video beats a failed render
        ltx25_audio.record_unavailable(logger, fallbacks, exc)
        return None
    shared = job.context_frames or seam_overlap
    start = ltx25_audio.window_start(frames_before, shared, job.geometry["frame_rate"])
    pinned = timeline[:, :, start:] if job.context_frames else None
    return SegmentAudio(path, start=start, pinned=pinned)


def _stitched_frames(layout: ChainLayout, count: int, seam_overlap: int) -> int:
    counts = [_raw_frame_count(layout.raw(i)) for i in range(count)]
    if not all(counts):
        raise RuntimeError(f"unreadable segment clip among {counts}")
    return sum(counts) - seam_overlap * (count - 1)


async def _render_job(
    worker: Any,
    rs: Any,
    *,
    job: SegmentJob,
    count: int,
    layout: ChainLayout,
    recipe: RenderRecipe,
    advanced: dict[str, Any],
    paths: Any,
    embeds: dict[str, dict[str, Any]],
    image_path: str | None,
    logger: Any,
    on_progress: ProgressFn,
    generation: int,
    context_video: Path | None = None,
    fallbacks: list[str] | None = None,
) -> Path:
    """Render one job, extract its tail frame, emit its lifecycle; returns the tail."""
    run_id = rs.run_id
    await worker.emit_notification(
        Notifications.SEGMENT_STARTED,
        {
            "run_id": run_id,
            "segment_index": job.index,
            "segment_count": count,
            "effective_prompt": job.prompt,
        },
    )
    slot = _segment_audio(
        job, layout, recipe, fallbacks, logger, _seam_overlap(advanced, logger)
    )
    audio = {} if slot is None else {"audio": slot}
    raw = await render_segment(
        worker,
        rs,
        run_id=run_id,
        paths=paths,
        recipe=recipe,
        geometry=job.geometry,
        advanced=advanced,
        image_path=image_path,
        embeds=embeds[job.prompt],
        seed=job.seed,
        out_mp4=layout.raw(job.index),
        segment_index=job.index,
        segment_count=count,
        logger=logger,
        on_progress=on_progress,
        context_video=context_video,
        context_frames=job.context_frames,
        fallbacks=fallbacks,
        **audio,
    )
    tail = await run_stage(
        "tail_extract_failed", _post().extract_tail_frame, raw, layout.tail(job.index)
    )
    for kind, path, mime in (("raw_video", raw, "video/mp4"), ("last_frame", tail, "image/png")):
        await worker.emit_notification(
            Notifications.ARTIFACT_CREATED,
            {
                "run_id": run_id,
                "artifact_id": f"{run_id}-seg{job.index:03d}-{kind}",
                "segment_index": job.index,
                "kind": kind,
                "path": str(path),
                "mime": mime,
            },
        )
    await worker.emit_notification(
        Notifications.SEGMENT_COMPLETED,
        {
            "run_id": run_id,
            "segment_index": job.index,
            "segment_count": count,
            "path": str(raw),
            "last_frame_path": str(tail),
            **memory_stats(generation),
        },
    )
    return Path(tail)


def _seam_mode(advanced: dict[str, Any], logger: Any) -> str:
    """Requested seam, forced to `cut` in extend mode (the join is already continuous)."""
    requested = str(advanced.get("seam_mode") or "cut")
    if _join_mode(advanced) != "extend":
        return requested
    if requested != "cut":
        logger.info("ltx25.seam_mode_overridden", requested=requested, applied="cut")
    return "cut"


async def _stitch_and_post(
    *,
    rs: Any,
    raw_params: dict[str, Any],
    advanced: dict[str, Any],
    layout: ChainLayout,
    count: int,
    base_fps: int,
    progress: _Progress,
    logger: Any,
    render_fallbacks: Sequence[str] = (),
) -> tuple[Any, list[str]]:
    missing = [i for i in range(count) if not layout.raw(i).is_file()]
    if missing:
        raise RenderStageError("segment_missing", f"segments missing on disk: {missing}")
    post = _post()
    color_lock = bool(advanced.get("color_lock"))
    await progress.emit("stitching", _STITCH_PCT)
    stitch_fallbacks: list[str] = []
    stitched = await run_stage(
        "stitch_failed",
        post.stitch_segments,
        [layout.raw(i) for i in range(count)],
        layout.stitched,
        fps=base_fps,
        seam_mode=_seam_mode(advanced, logger),
        color_lock=color_lock,
        reference_png=layout.reference if color_lock and layout.reference.is_file() else None,
        logger=logger,
        work_dir=layout.workdir / _STITCH_DIR,
        cancel_check=lambda: _raise_if_cancelled(rs),
        fallbacks=stitch_fallbacks,
        keep_frames=_positive_int(_video(raw_params).get("total_frames")),
    )
    _raise_if_cancelled(rs)
    result = await run_stage(
        "post_failed",
        post.apply_post,
        Path(stitched),
        layout.final,
        base_fps=base_fps,
        output_fps=_output_fps(raw_params, advanced, base_fps),
        upscale_engine=str(advanced.get("upscale_engine") or "off"),
        upscale_target=str(advanced.get("upscale_target") or "1080p"),
        logger=logger,
        on_progress=progress.threadsafe(
            asyncio.get_running_loop(), _POST_START_PCT, _DONE_PCT - _POST_START_PCT
        ),
        work_dir=layout.workdir / _POST_DIR,
        cancel_check=lambda: _raise_if_cancelled(rs),
        **_delivered_size(advanced),
    )
    fallbacks = [*render_fallbacks, *stitch_fallbacks, *result.fallbacks]
    if fallbacks:
        logger.info("ltx25.post_fallbacks", fallbacks=fallbacks)
    return result, fallbacks


async def _with_soundtrack(
    result: Any, fallbacks: list[str], *, layout: ChainLayout, count: int,
    base_fps: int, vae_path: Path, logger: Any,
) -> tuple[Any, list[str]]:
    """Mux the joined soundtrack into the final video; a failure keeps the silent video."""
    import torch

    segments = [layout.audio(i) for i in range(count)]
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    try:
        seconds = (_raw_frame_count(layout.stitched) or 0) / base_fps
        await asyncio.to_thread(
            ltx25_audio.add_soundtrack, Path(result.path), segments, vae_path, device, seconds
        )
    except Exception as exc:  # noqa: BLE001 — the rendered video is still good without sound
        reported = list(fallbacks)
        ltx25_audio.record_unavailable(logger, reported, exc)
        return result, reported
    return replace(result, applied=(*result.applied, "audio")), fallbacks


async def _emit_final(
    worker: Any,
    run_id: str,
    *,
    result: Any,
    fallbacks: list[str],
    raw_params: dict[str, Any],
    advanced: dict[str, Any],
    count: int,
    num_frames: int,
) -> None:
    path = Path(result.path)
    sha = _sha256(path)
    shape = {"frame_rate": result.fps, "width": result.width, "height": result.height}
    await worker.emit_notification(
        Notifications.ARTIFACT_CREATED,
        {
            "run_id": run_id,
            "artifact_id": f"{run_id}-video",
            "kind": "video",
            "path": str(path),
            "sha256": sha,
            **shape,
        },
    )
    await worker.emit_notification(
        Notifications.DONE,
        {
            "run_id": run_id,
            "final_path": str(path),
            "path": str(path),
            "sha256": sha,
            "quantization": "nvfp4",
            "keep_resident_blocks": _resolve_keep_resident(advanced, num_frames),
            "mode": "i2v" if _input_image_path(raw_params) else "t2v",
            "profile": _PROFILE,
            "segment_count": count,
            "applied": list(result.applied),
            "fallbacks": fallbacks,
            **shape,
        },
    )


def _is_done_on_disk(job: SegmentJob, layout: ChainLayout, resumed: int | None) -> bool:
    if resumed is None or job.index >= resumed:
        return False
    return layout.raw(job.index).is_file() and layout.tail(job.index).is_file()


def _clear_from(layout: ChainLayout, resumed: int | None, count: int) -> None:
    """Drop every segment dir the resume re-renders so no stale output is stitched."""
    if resumed is None:
        return
    for index in range(resumed, count):
        shutil.rmtree(layout.segment_dir(index), ignore_errors=True)


def _keep_reference(image_path: str | None, layout: ChainLayout) -> None:
    if image_path and Path(image_path).is_file():
        layout.reference.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(image_path, layout.reference)


async def _chain(
    worker: Any, rs: Any, raw_params: dict[str, Any], *, paths: Any, logger: Any
) -> None:
    advanced = _advanced(raw_params)
    recipe = resolve_recipe(raw_params, advanced)
    layout = _layout(raw_params, rs)
    jobs, count = plan_jobs(raw_params, recipe, advanced, layout, logger)
    if any(not job.prompt for job in jobs):
        raise RenderStageError(ErrorCodes.INVALID_PARAMS, "empty prompt")
    resumed = _resumed_from(raw_params)
    _clear_from(layout, resumed, count)
    finalize_only = resumed is not None and resumed >= count
    pending = [
        j for j in jobs if not finalize_only and not _is_done_on_disk(j, layout, resumed)
    ]
    pending_indices = {j.index for j in pending}
    progress = _Progress(worker, rs.run_id)

    embeds: dict[str, dict[str, Any]] = {}
    if pending:
        await progress.emit("encoding", 0.0)
        embeds = await _encode_for(pending, recipe, paths=paths, logger=logger)

    condition = _input_image_path(raw_params)
    render_fallbacks: list[str] = []
    position = 0
    for job in jobs:
        if job.index not in pending_indices:
            condition = str(layout.tail(job.index))
            continue
        _raise_if_cancelled(rs)
        if job.index == 0:
            _keep_reference(condition, layout)
        tail = await _render_job(
            worker, rs, job=job, count=count, layout=layout, recipe=recipe,
            advanced=advanced, paths=paths, embeds=embeds, image_path=condition,
            logger=logger, on_progress=progress.for_segment(position, len(pending)),
            generation=position + 1, context_video=_context_source(job, layout),
            fallbacks=render_fallbacks,
        )
        condition = str(tail)
        position += 1

    _raise_if_cancelled(rs)
    result, fallbacks = await _stitch_and_post(
        rs=rs, raw_params=raw_params, advanced=advanced, layout=layout, count=count,
        base_fps=jobs[0].geometry["frame_rate"], progress=progress, logger=logger,
        render_fallbacks=render_fallbacks,
    )
    if recipe.generate_audio:
        result, fallbacks = await _with_soundtrack(
            result, fallbacks, layout=layout, count=count,
            base_fps=jobs[0].geometry["frame_rate"], vae_path=paths.audio_vae, logger=logger,
        )
    await _emit_final(
        worker, rs.run_id, result=result, fallbacks=fallbacks, raw_params=raw_params,
        advanced=advanced, count=count, num_frames=jobs[0].geometry["num_frames"],
    )
    await progress.emit("done", _DONE_PCT)


async def _retry(
    worker: Any, rs: Any, raw_params: dict[str, Any], *, paths: Any, logger: Any, segment_index: int
) -> None:
    advanced = _advanced(raw_params)
    recipe = resolve_recipe(raw_params, advanced)
    layout = _layout(raw_params, rs)
    jobs, count = plan_jobs(raw_params, recipe, advanced, layout, logger)
    job = next((j for j in jobs if j.index == segment_index), None)
    if job is None:
        raise RenderStageError(ErrorCodes.INVALID_PARAMS, f"no segment {segment_index} in plan")
    if not job.prompt:
        raise RenderStageError(ErrorCodes.INVALID_PARAMS, "empty prompt")
    condition = _input_image_path(raw_params)
    context_video = _context_source(job, layout)
    if segment_index > 0:
        prior = layout.tail(segment_index - 1)
        if not prior.is_file():
            raise RenderStageError("segment_missing", f"prior tail frame missing: {prior}")
        condition = str(prior)
    _raise_if_cancelled(rs)
    progress = _Progress(worker, rs.run_id)
    embeds = await _encode_for([job], recipe, paths=paths, logger=logger)
    await _render_job(
        worker, rs, job=job, count=count, layout=layout, recipe=recipe,
        advanced=advanced, paths=paths, embeds=embeds, image_path=condition,
        logger=logger, on_progress=progress.for_segment(0, 1), generation=1,
        context_video=context_video,
    )


async def _guarded(worker: Any, rs: Any, emit_error: Callable[..., Any], body: Any) -> None:
    """Map chain exceptions to host error notifications; always release the run."""
    try:
        await body
    except SegmentCancelled:
        await emit_error(worker, rs.run_id, ErrorCodes.RENDER_CANCELLED, "render cancelled by user")
    except RenderStageError as exc:
        code, reason = wire_error(exc.code)
        data = None if reason is None else {"reason": reason}
        await emit_error(worker, rs.run_id, code, exc.message, data=data)
    finally:
        rs.active = False
        gc.collect()
        try:
            import torch

            if torch.cuda.is_available():
                torch.cuda.empty_cache()
        except Exception:  # noqa: BLE001 — cleanup must never mask the outcome
            pass


async def run_chain(
    worker: Any,
    rs: Any,
    raw_params: dict[str, Any],
    cache: dict[str, Any],
    *,
    paths: Any,
    logger: Any,
    emit_error: Callable[..., Any],
) -> None:
    """Render every segment, stitch (C3 seam), post-process, emit artifact + done.

    `cache` is accepted for interface parity with the other pipelines.
    """
    await _guarded(worker, rs, emit_error, _chain(worker, rs, raw_params, paths=paths, logger=logger))


async def run_segment_retry(
    worker: Any,
    rs: Any,
    raw_params: dict[str, Any],
    cache: dict[str, Any],
    *,
    paths: Any,
    logger: Any,
    emit_error: Callable[..., Any],
    segment_index: int,
) -> None:
    """Re-render one segment from its predecessor's tail; does not re-stitch."""
    await _guarded(
        worker,
        rs,
        emit_error,
        _retry(worker, rs, raw_params, paths=paths, logger=logger, segment_index=segment_index),
    )
