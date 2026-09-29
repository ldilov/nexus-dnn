"""GPU-free tests for the LTX-2.5 segment chain (`ltx25_chain`)."""

from __future__ import annotations

import asyncio
from pathlib import Path
from types import SimpleNamespace
from typing import Any

import pytest

from ltx_video_worker import ltx25_chain as C
from ltx_video_worker import ltx25_render as R
from ltx_video_worker.pipeline_ltx25 import Ltx25RunState
from ltx_video_worker.rpc import ErrorCodes, Notifications


class _Log:
    def __init__(self):
        self.events: list = []

    def info(self, event, **k):
        self.events.append((event, k))

    warning = error = info


class _Worker:
    def __init__(self):
        self.notes: list = []

    async def emit_notification(self, name, payload):
        self.notes.append((name, payload))

    def named(self, name):
        return [p for n, p in self.notes if n == name]


class _Harness:
    """Fakes for the heavy render, Gemma and `ltx25_post`, with call records."""

    def __init__(self, monkeypatch, *, fail_index=None, cancel_after=None):
        self.renders: list[dict[str, Any]] = []
        self.encodes: list[list[str]] = []
        self.stitches: list[tuple[list[Path], dict[str, Any]]] = []
        self.posts: list[tuple[Path, Path, dict[str, Any]]] = []
        self.errors: list[tuple[Any, str]] = []
        self.error_data: list[Any] = []
        self.bridge_fallbacks: list[str] = []
        self.render_fallbacks: list[str] = []
        self.cancel_in_stitch = False
        self.cancel_in_post = False
        self.fail_index = fail_index
        self.cancel_after = cancel_after
        self.worker = _Worker()
        self.logger = _Log()
        monkeypatch.setattr(C, "render_segment", self._render)
        monkeypatch.setattr(C, "encode_prompts", self._encode)
        monkeypatch.setattr(C, "_post", lambda: self._post_module())

    async def _render(self, worker, rs, **kw):
        if kw["segment_index"] == self.fail_index:
            raise R.RenderStageError("denoise_failed", "boom")
        self.renders.append(kw)
        if kw.get("fallbacks") is not None:
            kw["fallbacks"].extend(self.render_fallbacks)
        await kw["on_progress"]("denoising", 0.5)
        kw["out_mp4"].parent.mkdir(parents=True, exist_ok=True)
        kw["out_mp4"].write_bytes(f"seg{kw['segment_index']}".encode())
        await kw["on_progress"]("written", 1.0)
        if kw["segment_index"] == self.cancel_after:
            rs.cancel.set()
        return kw["out_mp4"]

    def _encode(self, *, paths, prompts, negative, device, logger):
        self.encodes.append(list(prompts))
        return {p: {"embeds_for": p} for p in prompts}

    def _post_module(self):
        def extract_tail_frame(mp4, out_png):
            out_png.write_bytes(b"tail:" + Path(mp4).read_bytes())
            return out_png

        def stitch_segments(segments, out, **kw):
            self.stitches.append((list(segments), kw))
            if kw.get("fallbacks") is not None:
                kw["fallbacks"].extend(self.bridge_fallbacks)
            if self.cancel_in_stitch:
                self.rs.cancel.set()
                kw["cancel_check"]()
            out.write_bytes(b"stitched")
            return out

        def apply_post(src, out, **kw):
            self.posts.append((src, out, kw))
            kw["on_progress"]("rife", 0.5)
            if self.cancel_in_post:
                self.rs.cancel.set()
                kw["cancel_check"]()
            out.write_bytes(b"final")
            return SimpleNamespace(
                path=out, fps=48, width=1920, height=1080,
                applied=("rife",), fallbacks=("realesrgan_missing",),
            )

        return SimpleNamespace(
            extract_tail_frame=extract_tail_frame,
            stitch_segments=stitch_segments,
            apply_post=apply_post,
        )

    async def emit_error(self, worker, run_id, code, message, data=None):
        self.errors.append((code, message))
        self.error_data.append(data)
        await worker.emit_notification(
            Notifications.ERROR,
            {"run_id": run_id, "code": code, "message": message, "data": data},
        )

    def run(self, params, rs=None):
        rs = rs or Ltx25RunState(run_id="r1")
        self.rs = rs
        asyncio.run(
            C.run_chain(
                self.worker, rs, params, {}, paths=object(),
                logger=self.logger, emit_error=self.emit_error,
            )
        )
        return rs

    def retry(self, params, index):
        rs = Ltx25RunState(run_id="r1")
        asyncio.run(
            C.run_segment_retry(
                self.worker, rs, params, {}, paths=object(), logger=self.logger,
                emit_error=self.emit_error, segment_index=index,
            )
        )
        return rs


def _segments(n, **extra):
    return [
        {"index": i, "frame_count": 121, "seed": 100 + i, "action_prompt": "", **extra}
        for i in range(n)
    ]


def _params(tmp_path, n=3, **over):
    image = tmp_path / "input.png"
    image.write_bytes(b"input")
    params = {
        "request_id": "r1",
        "workdir": str(tmp_path / "work"),
        "prompt": {"action": "walks", "character": "a fox", "style": "film", "negative": ""},
        "video": {
            "width": 1536, "height": 896, "base_fps": 24, "output_fps": 24,
            "segment_count": n, "frames_per_segment": 121, "segments": _segments(n),
        },
        "input_image": {"path": str(image)},
        "advanced": {},
    }
    params.update(over)
    return params


def _seg(tmp_path, idx, name="raw.mp4"):
    return tmp_path / "work" / "segments" / f"{idx:03d}" / name


# --------------------------------------------------------------------------


def test_effective_prompt_joins_character_action_style_and_skips_empties():
    prompt = {"action": "walks", "character": "a fox", "style": "  "}
    assert C.effective_prompt(prompt, {}) == "a fox walks"
    assert C.effective_prompt(prompt, {"action_prompt": "runs"}) == "a fox runs"
    assert C.effective_prompt("just text", {"action_prompt": None}) == "just text"
    assert C.effective_prompt({}, {}) == ""


def test_three_segments_chain_each_tail_into_the_next(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    params = _params(tmp_path)
    params["video"]["segments"][1]["action_prompt"] = "turns"

    h.run(params)

    assert [r["segment_index"] for r in h.renders] == [0, 1, 2]
    assert h.renders[0]["image_path"] == params["input_image"]["path"]
    assert Path(h.renders[1]["image_path"]) == _seg(tmp_path, 0, "last_frame.png")
    assert Path(h.renders[2]["image_path"]) == _seg(tmp_path, 1, "last_frame.png")
    assert _seg(tmp_path, 1, "last_frame.png").read_bytes() == b"tail:seg1"
    assert [r["seed"] for r in h.renders] == [100, 101, 102]
    assert [r["out_mp4"] for r in h.renders] == [_seg(tmp_path, i) for i in range(3)]
    assert h.renders[0]["embeds"] == {"embeds_for": "a fox walks film"}
    assert h.renders[1]["embeds"] == {"embeds_for": "a fox turns film"}
    assert len(h.encodes) == 1
    assert set(h.encodes[0]) == {"a fox walks film", "a fox turns film"}
    assert h.errors == []


def test_segment_notifications_carry_real_index_and_count(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    h.run(_params(tmp_path))

    started = h.worker.named(Notifications.SEGMENT_STARTED)
    completed = h.worker.named(Notifications.SEGMENT_COMPLETED)
    assert [(p["segment_index"], p["segment_count"]) for p in started] == [(0, 3), (1, 3), (2, 3)]
    assert [p["segment_index"] for p in completed] == [0, 1, 2]
    assert all(p["run_id"] == "r1" for p in started + completed)
    assert started[0]["effective_prompt"] == "a fox walks film"
    assert Path(completed[2]["path"]) == _seg(tmp_path, 2)
    tails = [p for p in h.worker.named(Notifications.ARTIFACT_CREATED) if p["kind"] == "last_frame"]
    assert [p["segment_index"] for p in tails] == [0, 1, 2]


def test_overall_progress_is_monotonic_and_ends_at_100(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    h.run(_params(tmp_path))

    pcts = [p["pct"] for p in h.worker.named(Notifications.PROGRESS)]
    assert pcts == sorted(pcts)
    assert pcts[-1] == 100.0
    assert any(30.0 < p < 60.0 for p in pcts), "segment 1 progress must map mid-range"


def test_stitch_and_post_run_once_with_the_mapped_arguments(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    params = _params(tmp_path, advanced={
        "seam_mode": "rife_bridge", "color_lock": True, "output_fps": 60,
        "join_mode": "handoff",
        "upscale_engine": "realesrgan", "upscale_target": "1440p",
    })
    params["video"]["output_fps"] = 48

    h.run(params)

    assert len(h.stitches) == 1 and len(h.posts) == 1
    segs, kw = h.stitches[0]
    assert segs == [_seg(tmp_path, i) for i in range(3)]
    assert kw["fps"] == 24 and kw["seam_mode"] == "rife_bridge" and kw["color_lock"] is True
    assert kw["reference_png"].read_bytes() == b"input"
    src, out, pkw = h.posts[0]
    assert src == tmp_path / "work" / "stitched.mp4"
    assert out == tmp_path / "work" / "final.mp4"
    assert (pkw["base_fps"], pkw["output_fps"]) == (24, 60)
    assert (pkw["upscale_engine"], pkw["upscale_target"]) == ("realesrgan", "1440p")


def test_post_defaults_and_output_fps_precedence(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    params = _params(tmp_path)
    params["video"]["output_fps"] = 48
    h.run(params)
    _, kw = h.stitches[0]
    assert (kw["seam_mode"], kw["color_lock"], kw["reference_png"]) == ("cut", False, None)
    pkw = h.posts[0][2]
    assert pkw["output_fps"] == 48
    assert (pkw["upscale_engine"], pkw["upscale_target"]) == ("off", "1080p")

    h2 = _Harness(monkeypatch)
    (tmp_path / "b").mkdir()
    params2 = _params(tmp_path / "b")
    del params2["video"]["output_fps"]
    h2.run(params2)
    assert h2.posts[0][2]["output_fps"] == 24


def test_done_carries_the_final_path_under_workdir_and_the_fallbacks(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    rs = h.run(_params(tmp_path))

    (done,) = h.worker.named(Notifications.DONE)
    assert Path(done["final_path"]) == tmp_path / "work" / "final.mp4"
    assert done["fallbacks"] == ["realesrgan_missing"]
    assert done["applied"] == ["rife"]
    assert (done["width"], done["height"], done["frame_rate"]) == (1920, 1080, 48)
    assert done["segment_count"] == 3
    video = [p for p in h.worker.named(Notifications.ARTIFACT_CREATED) if p["kind"] == "video"]
    assert len(video) == 1 and video[0]["sha256"] == done["sha256"]
    assert any(e == "ltx25.post_fallbacks" for e, _ in h.logger.events)
    assert rs.active is False


def test_stitch_fallbacks_reach_done_alongside_the_post_fallbacks(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    h.bridge_fallbacks = ["bridge:linear"]
    h.run(_params(tmp_path))

    (done,) = h.worker.named(Notifications.DONE)
    assert done["fallbacks"] == ["bridge:linear", "realesrgan_missing"]


def test_attention_fallback_from_the_render_reaches_done(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    h.render_fallbacks = ["attention:native"]
    h.run(_params(tmp_path, n=1))

    (done,) = h.worker.named(Notifications.DONE)
    assert done["fallbacks"] == ["attention:native", "realesrgan_missing"]


def test_stitch_and_post_work_under_the_run_workdir(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    h.run(_params(tmp_path))

    assert h.stitches[0][1]["work_dir"] == tmp_path / "work" / "stitch"
    assert h.posts[0][2]["work_dir"] == tmp_path / "work" / "post"


@pytest.mark.parametrize("where", ["cancel_in_stitch", "cancel_in_post"])
def test_cancel_during_stitch_or_post_aborts_with_the_cancel_code(monkeypatch, tmp_path, where):
    h = _Harness(monkeypatch)
    setattr(h, where, True)
    h.run(_params(tmp_path))

    assert [c for c, _ in h.errors] == [ErrorCodes.RENDER_CANCELLED]
    assert h.worker.named(Notifications.DONE) == []


def test_payload_without_segments_renders_one_clip_of_the_resolved_geometry(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    params = _params(tmp_path)
    params["video"] = {"width": 1024, "height": 576, "base_fps": 24, "frames_per_segment": 97}
    params["seed"] = 5

    h.run(params)

    (only,) = h.renders
    assert only["segment_index"] == 0 and only["segment_count"] == 1
    assert only["seed"] == 5
    assert only["geometry"] == {"width": 1024, "height": 576, "num_frames": 97, "frame_rate": 24}
    assert len(h.worker.named(Notifications.DONE)) == 1


def test_per_segment_frame_count_reaches_the_render(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    params = _params(tmp_path, n=2, advanced={"join_mode": "handoff"})
    params["video"]["segments"][1]["frame_count"] = 73
    h.run(params)
    assert [r["geometry"]["num_frames"] for r in h.renders] == [121, 73]


def test_cancel_between_segments_stops_the_chain(monkeypatch, tmp_path):
    h = _Harness(monkeypatch, cancel_after=0)
    h.run(_params(tmp_path))

    assert [r["segment_index"] for r in h.renders] == [0]
    assert [c for c, _ in h.errors] == [ErrorCodes.RENDER_CANCELLED]
    assert h.stitches == [] and h.posts == []
    assert h.worker.named(Notifications.DONE) == []


def test_a_failed_segment_emits_its_code_and_no_done(monkeypatch, tmp_path):
    h = _Harness(monkeypatch, fail_index=1)
    h.run(_params(tmp_path))

    assert [c for c, _ in h.errors] == [ErrorCodes.DENOISE_FAILED]
    assert h.error_data == [{"reason": "denoise_failed"}]
    assert h.stitches == []
    assert h.worker.named(Notifications.DONE) == []


def test_empty_prompt_is_rejected_before_any_work(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    h.run(_params(tmp_path, prompt={"action": ""}))
    assert [c for c, _ in h.errors] == [ErrorCodes.INVALID_PARAMS]
    assert h.encodes == [] and h.renders == []


def test_resume_renders_only_the_remaining_segments_and_stitches_all(monkeypatch, tmp_path):
    for i in range(2):
        _seg(tmp_path, i).parent.mkdir(parents=True)
        _seg(tmp_path, i).write_bytes(f"old{i}".encode())
        _seg(tmp_path, i, "last_frame.png").write_bytes(f"tail{i}".encode())
    h = _Harness(monkeypatch)
    params = _params(tmp_path, n=4, resumed_from_segment=2)
    params["video"]["segments"] = params["video"]["segments"][2:]
    params["input_image"] = {"path": str(_seg(tmp_path, 1, "last_frame.png"))}

    h.run(params)

    assert [r["segment_index"] for r in h.renders] == [2, 3]
    assert Path(h.renders[0]["image_path"]) == _seg(tmp_path, 1, "last_frame.png")
    assert h.renders[0]["segment_count"] == 4
    assert h.stitches[0][0] == [_seg(tmp_path, i) for i in range(4)]


def test_resume_skips_untrimmed_segments_that_are_already_on_disk(monkeypatch, tmp_path):
    _seg(tmp_path, 0).parent.mkdir(parents=True)
    _seg(tmp_path, 0).write_bytes(b"old0")
    _seg(tmp_path, 0, "last_frame.png").write_bytes(b"tail0")
    h = _Harness(monkeypatch)

    h.run(_params(tmp_path, n=2, resumed_from_segment=1))

    assert [r["segment_index"] for r in h.renders] == [1]
    assert Path(h.renders[0]["image_path"]) == _seg(tmp_path, 0, "last_frame.png")


def test_resume_rerenders_stale_outputs_from_the_resume_point_and_stitches_all(
    monkeypatch, tmp_path
):
    for i in range(4):
        _seg(tmp_path, i).parent.mkdir(parents=True)
        _seg(tmp_path, i).write_bytes(f"old{i}".encode())
        _seg(tmp_path, i, "last_frame.png").write_bytes(f"tail{i}".encode())
    stale_extra = _seg(tmp_path, 3, "partial.bin")
    stale_extra.write_bytes(b"junk")
    h = _Harness(monkeypatch, fail_index=3)
    params = _params(tmp_path, n=4, resumed_from_segment=2)
    params["video"]["segments"] = params["video"]["segments"][2:]
    params["input_image"] = {"path": str(_seg(tmp_path, 1, "last_frame.png"))}

    h.run(params)

    assert [r["segment_index"] for r in h.renders] == [2]
    assert _seg(tmp_path, 2).read_bytes() == b"seg2"
    assert _seg(tmp_path, 2, "last_frame.png").read_bytes() == b"tail:seg2"
    assert not _seg(tmp_path, 3).exists() and not stale_extra.exists()
    assert _seg(tmp_path, 1).read_bytes() == b"old1"
    assert h.stitches == [] and h.worker.named(Notifications.DONE) == []

    h2 = _Harness(monkeypatch)
    h2.run(params)

    assert [r["segment_index"] for r in h2.renders] == [2, 3]
    assert h2.stitches[0][0] == [_seg(tmp_path, i) for i in range(4)]
    assert len(h2.worker.named(Notifications.DONE)) == 1


def test_finalize_only_resume_never_renders_even_if_a_tail_frame_is_gone(monkeypatch, tmp_path):
    for i in range(3):
        _seg(tmp_path, i).parent.mkdir(parents=True)
        _seg(tmp_path, i).write_bytes(f"old{i}".encode())
        _seg(tmp_path, i, "last_frame.png").write_bytes(f"tail{i}".encode())
    _seg(tmp_path, 1, "last_frame.png").unlink()
    h = _Harness(monkeypatch)

    async def _boom(*_a, **_k):
        raise AssertionError("_render_job must not run on a finalize-only resume")

    monkeypatch.setattr(C, "_render_job", _boom)
    params = _params(tmp_path, n=3, resumed_from_segment=3)
    del params["input_image"]

    h.run(params)

    assert h.errors == [] and h.renders == [] and h.encodes == []
    assert h.stitches[0][0] == [_seg(tmp_path, i) for i in range(3)]
    assert len(h.worker.named(Notifications.DONE)) == 1


def test_a_missing_segment_on_disk_fails_the_stitch(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    params = _params(tmp_path, n=3, resumed_from_segment=2)
    params["video"]["segments"] = params["video"]["segments"][2:]
    h.run(params)
    assert [c for c, _ in h.errors] == [ErrorCodes.SEGMENT_MISSING]
    assert h.error_data == [{"reason": "segment_missing"}]
    assert h.worker.named(Notifications.DONE) == []


def test_retry_conditions_on_the_prior_tail_and_does_not_stitch(monkeypatch, tmp_path):
    _seg(tmp_path, 0).parent.mkdir(parents=True)
    _seg(tmp_path, 0, "last_frame.png").write_bytes(b"tail0")
    h = _Harness(monkeypatch)
    params = _params(tmp_path, advanced={"join_mode": "handoff"})
    del params["input_image"]

    rs = h.retry(params, 1)

    (only,) = h.renders
    assert only["segment_index"] == 1 and only["seed"] == 101
    assert Path(only["image_path"]) == _seg(tmp_path, 0, "last_frame.png")
    (done_seg,) = h.worker.named(Notifications.SEGMENT_COMPLETED)
    assert done_seg["segment_index"] == 1
    assert _seg(tmp_path, 1, "last_frame.png").is_file()
    assert h.stitches == [] and h.worker.named(Notifications.DONE) == []
    assert rs.active is False


def test_retry_of_segment_zero_uses_the_input_image(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    params = _params(tmp_path)
    h.retry(params, 0)
    assert h.renders[0]["image_path"] == params["input_image"]["path"]


def test_retry_without_the_prior_tail_reports_segment_missing(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    h.retry(_params(tmp_path), 2)
    assert [c for c, _ in h.errors] == [ErrorCodes.SEGMENT_MISSING]
    assert h.renders == []


def test_retry_of_an_unknown_index_is_invalid(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    h.retry(_params(tmp_path), 9)
    assert [c for c, _ in h.errors] == [ErrorCodes.INVALID_PARAMS]


def _put_prior(tmp_path, idx):
    _seg(tmp_path, idx).parent.mkdir(parents=True, exist_ok=True)
    _seg(tmp_path, idx).write_bytes(f"old{idx}".encode())
    _seg(tmp_path, idx, "last_frame.png").write_bytes(f"tail{idx}".encode())


def test_extend_is_the_default_and_passes_the_prior_raw_with_a_193_window(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)

    h.run(_params(tmp_path))

    first, second, third = h.renders
    assert first["context_video"] is None and first["context_frames"] == 0
    assert first["image_path"] == str(tmp_path / "input.png")
    assert first["geometry"]["num_frames"] == 121
    assert second["context_video"] == _seg(tmp_path, 0)
    assert third["context_video"] == _seg(tmp_path, 1)
    assert (second["context_frames"], second["geometry"]["num_frames"]) == (73, 193)


def test_extend_context_frames_knob_sets_the_window(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)

    h.run(_params(tmp_path, n=2, advanced={"extend_context_frames": 25}))

    assert (h.renders[1]["context_frames"], h.renders[1]["geometry"]["num_frames"]) == (25, 145)


def test_handoff_mode_is_unchanged(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)

    h.run(_params(tmp_path, advanced={"join_mode": "handoff"}))

    assert all(r["context_video"] is None and r["context_frames"] == 0 for r in h.renders)
    assert [r["geometry"]["num_frames"] for r in h.renders] == [121, 121, 121]
    assert Path(h.renders[1]["image_path"]) == _seg(tmp_path, 0, "last_frame.png")


def test_extend_resume_uses_the_raw_already_on_disk(monkeypatch, tmp_path):
    for i in range(2):
        _put_prior(tmp_path, i)
    h = _Harness(monkeypatch)
    params = _params(tmp_path, n=4, resumed_from_segment=2)
    params["video"]["segments"] = params["video"]["segments"][2:]

    h.run(params)

    assert [r["segment_index"] for r in h.renders] == [2, 3]
    assert h.renders[0]["context_video"] == _seg(tmp_path, 1)
    assert h.renders[0]["geometry"]["num_frames"] == 193
    assert h.renders[1]["context_video"] == _seg(tmp_path, 2)


def test_extend_retry_uses_the_prior_raw(monkeypatch, tmp_path):
    _put_prior(tmp_path, 0)
    h = _Harness(monkeypatch)

    h.retry(_params(tmp_path), 1)

    assert h.renders[0]["context_video"] == _seg(tmp_path, 0)


def test_extend_retry_without_the_prior_raw_reports_segment_missing(monkeypatch, tmp_path):
    _seg(tmp_path, 0).parent.mkdir(parents=True)
    _seg(tmp_path, 0, "last_frame.png").write_bytes(b"tail0")
    h = _Harness(monkeypatch)

    h.retry(_params(tmp_path), 1)

    assert [c for c, _ in h.errors] == [ErrorCodes.SEGMENT_MISSING]
    assert h.renders == []


def test_extend_forces_cut_and_logs_the_override(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)

    h.run(_params(tmp_path, advanced={"seam_mode": "rife_bridge"}))

    assert h.stitches[0][1]["seam_mode"] == "cut"
    assert "ltx25.seam_mode_overridden" in [e for e, _ in h.logger.events]


def test_extend_with_cut_does_not_log_an_override(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)

    h.run(_params(tmp_path))

    assert "ltx25.seam_mode_overridden" not in [e for e, _ in h.logger.events]


def test_context_is_clamped_to_the_largest_8n_plus_1_of_a_short_prior(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    params = _params(tmp_path, n=2)
    params["video"]["segments"][0]["frame_count"] = 41

    h.run(params)

    assert (h.renders[1]["context_frames"], h.renders[1]["geometry"]["num_frames"]) == (41, 161)


def test_a_window_over_505_frames_is_rejected(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    params = _params(tmp_path, n=2, advanced={"extend_context_frames": 97})
    for seg in params["video"]["segments"]:
        seg["frame_count"] = 425

    h.run(params)

    assert [c for c, _ in h.errors] == [ErrorCodes.INVALID_PARAMS]
    assert h.renders == []


def _probe_frames(monkeypatch, frames):
    monkeypatch.setattr(C, "_raw_frame_count", lambda path: frames.get(path.parent.name))


@pytest.mark.parametrize(("prior", "expected"), [(97, 73), (65, 65)])
def test_resume_derives_the_context_from_the_prior_raw_on_disk(
    monkeypatch, tmp_path, prior, expected
):
    _put_prior(tmp_path, 0)
    _probe_frames(monkeypatch, {"000": prior})
    h = _Harness(monkeypatch)
    params = _params(tmp_path, n=2, resumed_from_segment=1, advanced={"extend_context_frames": 73})
    params["video"]["segments"] = params["video"]["segments"][1:]

    h.run(params)

    assert h.renders[0]["context_frames"] == expected
    assert "ltx25.prior_frames_probed" in [e for e, _ in h.logger.events]


@pytest.mark.parametrize(("prior", "expected"), [(97, 73), (65, 65)])
def test_retry_context_matches_the_resume_context(monkeypatch, tmp_path, prior, expected):
    _put_prior(tmp_path, 0)
    h = _Harness(monkeypatch)
    params = _params(tmp_path, n=2, advanced={"extend_context_frames": 73})
    params["video"]["segments"][0]["frame_count"] = prior

    h.retry(params, 1)

    assert h.renders[0]["context_frames"] == expected


def test_resume_falls_back_to_frames_per_segment_when_the_raw_is_unreadable(
    monkeypatch, tmp_path
):
    _put_prior(tmp_path, 0)
    _probe_frames(monkeypatch, {})
    h = _Harness(monkeypatch)
    params = _params(tmp_path, n=2, resumed_from_segment=1, advanced={"extend_context_frames": 73})
    params["video"]["segments"] = params["video"]["segments"][1:]

    h.run(params)

    assert h.renders[0]["context_frames"] == 73


@pytest.mark.parametrize(("limit", "expected"), [(70, 65), (73, 73), (9, 9), (8, 1), (1, 1), (0, 1)])
def test_largest_8n_plus_1_rounds_down(limit, expected):
    assert C._largest_8n_plus_1(limit) == expected


@pytest.mark.parametrize("mod", ["ltx25_chain"])
def test_module_imports(mod):
    import importlib

    assert importlib.import_module(f"ltx_video_worker.{mod}") is not None


def test_total_frames_becomes_keep_frames_and_absent_means_no_trim(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    params = _params(tmp_path)
    params["video"]["total_frames"] = 288
    h.run(params)
    assert h.stitches[0][1]["keep_frames"] == 288

    h2 = _Harness(monkeypatch)
    (tmp_path / "b").mkdir()
    h2.run(_params(tmp_path / "b"))
    assert h2.stitches[0][1]["keep_frames"] is None


def test_delivered_size_and_fit_are_forwarded_and_absent_means_native(monkeypatch, tmp_path):
    h = _Harness(monkeypatch)
    h.run(_params(tmp_path, advanced={
        "output_width": 1920, "output_height": 1080, "fit_mode": "pad",
    }))
    pkw = h.posts[0][2]
    assert (pkw["output_width"], pkw["output_height"], pkw["fit_mode"]) == (1920, 1080, "pad")

    h2 = _Harness(monkeypatch)
    (tmp_path / "b").mkdir()
    h2.run(_params(tmp_path / "b"))
    assert "output_width" not in h2.posts[0][2] and "fit_mode" not in h2.posts[0][2]
