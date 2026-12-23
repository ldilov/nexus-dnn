import { describe, expect, it } from "vitest";
import type { RenderRun, RenderRunSegment } from "../../src/api";
import {
  becameTerminal,
  composeAction,
  deliveredSpec,
  memoryNotice,
  pollIntervalMs,
  remainingMs,
  resumeLabel,
  resumeSegmentIndex,
  runDurationMs,
  runPosition,
  runTitle,
  studioRunKey,
} from "../../src/studio/components/run_model";

function seg(index: number, status: string): RenderRunSegment {
  return { index, status, duration_seconds: 5 };
}

function run(status: string, segments: RenderRunSegment[]): RenderRun {
  return {
    id: "r1",
    project_id: "p",
    status,
    progress_percent: 0,
    segment_count: segments.length,
    completed_segments: segments.filter((s) => s.status === "completed").length,
    requested_duration_seconds: 15,
    width: 1536,
    height: 896,
    base_fps: 24,
    output_fps: 24,
    created_at: "2026-09-28T00:00:00Z",
    segments,
    restart_count: 0,
    max_restart_count: 3,
  } as RenderRun;
}

describe("resumeSegmentIndex", () => {
  it("picks the first failed segment of a failed run", () => {
    expect(resumeSegmentIndex(run("failed", [seg(0, "completed"), seg(1, "failed"), seg(2, "queued")]))).toBe(1);
  });
  it("picks the first unfinished segment of a cancelled run", () => {
    expect(resumeSegmentIndex(run("cancelled", [seg(0, "completed"), seg(1, "rendering"), seg(2, "queued")]))).toBe(
      1,
    );
  });
  it("orders by segment index, not array position", () => {
    expect(resumeSegmentIndex(run("failed", [seg(2, "queued"), seg(0, "completed"), seg(1, "failed")]))).toBe(1);
  });
  it("is null for live or completed runs", () => {
    for (const status of ["rendering", "waiting_for_runtime", "queued", "completed"]) {
      expect(resumeSegmentIndex(run(status, [seg(0, "completed"), seg(1, "failed")]))).toBeNull();
    }
  });
  it("points past the last segment (finalize only) when every segment already completed", () => {
    expect(resumeSegmentIndex(run("failed", [seg(0, "completed"), seg(1, "completed")]))).toBe(2);
    expect(resumeSegmentIndex(run("cancelled", [seg(0, "completed")]))).toBe(1);
  });
  it("is null for a stopped run with no segments", () => {
    expect(resumeSegmentIndex(run("failed", []))).toBeNull();
  });
});

describe("resumeLabel", () => {
  it("labels a mid-chain resume by clock time and a past-the-end index as the re-stitch", () => {
    expect(resumeLabel(1, 3, "0:05")).toBe("Resume from 0:05");
    expect(resumeLabel(3, 3, "0:12")).toBe("Finish video (re-stitch)");
  });
});

describe("pollIntervalMs", () => {
  it("polls fast before the first answer, steadily while live, and stops when terminal", () => {
    expect(pollIntervalMs(undefined)).toBe(1000);
    expect(pollIntervalMs(run("waiting_for_runtime", []))).toBe(2000);
    expect(pollIntervalMs(run("rendering", []))).toBe(2000);
    for (const status of ["completed", "failed", "cancelled"]) {
      expect(pollIntervalMs(run(status, []))).toBe(0);
    }
  });
});

describe("studioRunKey", () => {
  it("changes with the resume epoch so polling restarts on a once-terminal run", () => {
    expect(studioRunKey(null, 0)).toBeNull();
    expect(studioRunKey("r1", 0)).not.toBe(studioRunKey("r1", 1));
    expect(studioRunKey("r1", 2)).toContain("r1");
  });
});

describe("composeAction", () => {
  it("offers resume from the first unfinished segment of a stopped run", () => {
    expect(composeAction(run("failed", [seg(0, "completed"), seg(1, "failed")]))).toEqual({ kind: "resume", index: 1 });
    expect(composeAction(run("cancelled", [seg(0, "rendering")]))).toEqual({ kind: "resume", index: 0 });
  });
  it("falls back to generate for no run, live or completed runs; a fully done stopped run offers finalize", () => {
    expect(composeAction(undefined)).toEqual({ kind: "generate" });
    expect(composeAction(run("rendering", [seg(0, "rendering")]))).toEqual({ kind: "generate" });
    expect(composeAction(run("completed", [seg(0, "completed")]))).toEqual({ kind: "generate" });
    expect(composeAction(run("failed", [seg(0, "completed")]))).toEqual({ kind: "resume", index: 1 });
  });
});

describe("deliveredSpec", () => {
  const requested = { width: 1852, height: 1080, fps: 48 };
  it("reports the requested spec when nothing fell back", () => {
    expect(deliveredSpec(run("completed", []), requested)).toEqual(requested);
  });
  it("drops to the base fps when RIFE was unavailable", () => {
    const r = { ...run("completed", []), post_fallbacks: ["rife:unavailable"] };
    expect(deliveredSpec(r, requested)).toEqual({ width: 1852, height: 1080, fps: 24 });
  });
  it("keeps the upscaled size on an ESRGAN-to-Lanczos fallback but not on a failed resize", () => {
    const esrgan = { ...run("completed", []), post_fallbacks: ["esrgan:unavailable"] };
    expect(deliveredSpec(esrgan, requested).width).toBe(1852);
    const failed = { ...run("completed", []), post_fallbacks: ["lanczos:failed", "rife:unavailable"] };
    expect(deliveredSpec(failed, requested)).toEqual({ width: 1536, height: 896, fps: 24 });
  });
  it("uses the run's own dims and fps when the request was not recorded here", () => {
    expect(deliveredSpec({ ...run("completed", []), output_fps: 48 })).toEqual({ width: 1536, height: 896, fps: 48 });
  });
});

describe("runPosition / runTitle / becameTerminal", () => {
  const live = run("rendering", [seg(0, "completed"), seg(1, "completed"), seg(2, "rendering"), seg(3, "queued")]);
  it("counts the in-flight segment while live and finished ones once terminal", () => {
    expect(runPosition(live)).toBe(3);
    expect(runPosition(run("failed", [seg(0, "completed"), seg(1, "failed")]))).toBe(1);
  });
  it("puts progress or the outcome in the tab title", () => {
    expect(runTitle(live, "LTX studio")).toBe("[0:10–0:15] LTX studio");
    expect(runTitle(run("rendering", []), "LTX studio")).toBe("Rendering · LTX studio");
    expect(runTitle(run("completed", []), "LTX studio")).toBe("Done · LTX studio");
    expect(runTitle(run("failed", []), "LTX studio")).toBe("Failed · LTX studio");
  });
  it("fires only on a watched live-to-terminal transition", () => {
    expect(becameTerminal("rendering", "completed")).toBe(true);
    expect(becameTerminal(undefined, "completed")).toBe(false);
    expect(becameTerminal("failed", "failed")).toBe(false);
    expect(becameTerminal("queued", "rendering")).toBe(false);
  });
});

describe("remainingMs with a finishing pass", () => {
  const t0 = Date.parse("2026-09-28T00:00:00Z");
  const done = (index: number, start: number, end: number): RenderRunSegment => ({
    ...seg(index, "completed"),
    started_at: new Date(t0 + start).toISOString(),
    completed_at: new Date(t0 + end).toISOString(),
  });
  it("adds the finishing estimate while segments remain", () => {
    const r = run("rendering", [done(0, 0, 60_000), seg(1, "queued")]);
    expect(remainingMs(r, t0 + 60_000, 90_000)).toBe(60_000);
    expect(remainingMs(r, t0 + 60_000, 90_000, 30_000)).toBe(90_000);
  });
  it("counts down the finishing pass once every segment is done", () => {
    const r = run("post_processing", [done(0, 0, 60_000)]);
    expect(remainingMs(r, t0 + 70_000, 60_000, 30_000)).toBe(20_000);
    expect(remainingMs(r, t0 + 200_000, 60_000, 30_000)).toBe(0);
    expect(remainingMs(r, t0 + 70_000, 60_000)).toBeNull();
  });
});

describe("runDurationMs", () => {
  it("measures start to completion, null when either end is missing", () => {
    const r = { ...run("completed", []), started_at: "2026-09-28T00:00:00Z", completed_at: "2026-09-28T01:38:00Z" };
    expect(runDurationMs(r)).toBe(98 * 60_000);
    expect(runDurationMs(run("rendering", []))).toBeNull();
  });
});

describe("memoryNotice", () => {
  it("warns only while a render that started short of GPU memory is live", () => {
    const run = { status: "rendering", gpu_memory_low: true } as RenderRun;
    expect(memoryNotice(run)).toContain("GPU memory was short");
    expect(memoryNotice({ ...run, status: "completed" })).toBeNull();
    expect(memoryNotice({ ...run, gpu_memory_low: false })).toBeNull();
  });
});
