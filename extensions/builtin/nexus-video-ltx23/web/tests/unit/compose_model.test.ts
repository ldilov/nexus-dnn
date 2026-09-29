import { describe, expect, it } from "vitest";
import type { RenderRun, RenderRunSegment } from "../../src/api";
import { blockersFor, composePlan, resumeOffer, runEstimate, runtimeWarning } from "../../src/studio/compose_model";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";

function seg(index: number, status: string): RenderRunSegment {
  return { index, status, duration_seconds: 5 };
}

function run(status: string, segments: RenderRunSegment[]): RenderRun {
  return {
    id: "r1",
    status,
    segment_count: segments.length,
    completed_segments: segments.filter((s) => s.status === "completed").length,
    width: 1536,
    height: 896,
    base_fps: 24,
    output_fps: 24,
    segments,
  } as RenderRun;
}

const ready = { ...DEFAULT_STUDIO_STATE, imageArtifactId: "img", prompt: "candle" };

describe("resumeOffer", () => {
  const stopped = run("failed", [seg(0, "completed"), seg(1, "completed"), seg(2, "failed")]);
  it("offers resume from a clock time while the monitored run is stopped", () => {
    expect(resumeOffer(stopped, false, "ready", null)).toEqual({
      index: 2,
      finalize: false,
      finished: 2,
      from: "0:10",
      range: "0:10–0:15",
      pending: false,
      blocked: null,
    });
  });
  it("counts a short final range in the resume clock", () => {
    const short = run("failed", [seg(0, "completed"), seg(1, "completed"), { ...seg(2, "failed"), duration_seconds: 2 }]);
    expect(resumeOffer(short, false, "ready", null)).toMatchObject({ from: "0:10", range: "0:10–0:12" });
    const finish = run("failed", [seg(0, "completed"), { ...seg(1, "completed"), duration_seconds: 2 }]);
    expect(resumeOffer(finish, false, "ready", null)).toMatchObject({ finalize: true, from: "0:07" });
  });
  it("offers a finalize-only resume when every segment finished but the run stopped", () => {
    const done = run("failed", [seg(0, "completed"), seg(1, "completed")]);
    expect(resumeOffer(done, false, "ready", null)).toMatchObject({ index: 2, finalize: true, finished: 2 });
  });
  it("marks a resume in flight as pending so it cannot be clicked twice", () => {
    expect(resumeOffer(stopped, false, "ready", 2)?.pending).toBe(true);
  });
  it("blocks resume while the runtime is missing or installing", () => {
    expect(resumeOffer(stopped, false, "missing", null)?.blocked).toMatch(/Install/);
    expect(resumeOffer(stopped, false, "installing", null)?.blocked).toMatch(/installing/);
  });
  it("offers nothing while busy, idle or completed", () => {
    expect(resumeOffer(stopped, true, "ready", null)).toBeNull();
    expect(resumeOffer(undefined, false, "ready", null)).toBeNull();
    expect(resumeOffer(run("completed", [seg(0, "completed")]), false, "ready", null)).toBeNull();
  });
});

describe("blockersFor / runtimeWarning", () => {
  it("lists what is missing, and only the busy note while a render runs", () => {
    expect(blockersFor(DEFAULT_STUDIO_STATE, "ready", false)).toEqual(["Add a source image to generate", "Write a prompt"]);
    expect(blockersFor(ready, "missing", false)).toEqual(["Install the runtime"]);
    expect(blockersFor(ready, "ready", true)).toEqual(["Rendering · edits here apply to the next render"]);
    expect(blockersFor(ready, "degraded", false)).toEqual([]);
  });
  it("warns without blocking when the runtime is unhealthy or unknown", () => {
    expect(runtimeWarning("degraded", "CUDA OOM on warmup")).toContain("CUDA OOM on warmup");
    expect(runtimeWarning("unknown", undefined)).toMatch(/unavailable/);
    expect(runtimeWarning("ready", "fine")).toBeNull();
  });
});

describe("composePlan", () => {
  it("charges no upscale time when the frame already meets the target", () => {
    const skipped = composePlan({ ...ready, rife: false, aspect: "1:1", upscale: true, upscaleTarget: "1080p" }, null);
    expect(skipped.upscaleOn).toBe(false);
    expect(skipped.phases.finishing).toEqual({ low: 0, high: 0 });
  });
  it("makes Draft cheaper than Standard and names the finishing pass", () => {
    const std = composePlan({ ...ready, durationSeconds: 60, upscale: true, upscaleTarget: "1440p" }, null);
    const dft = composePlan({ ...ready, durationSeconds: 60, upscale: true, upscaleTarget: "1440p", tier: "draft" }, null);
    expect(dft.eta.high).toBeLessThan(std.eta.high);
    expect(std.phases.finishing.low).toBeGreaterThanOrEqual(43);
    expect(std.summary).toContain("60 s");
    expect(std.summary).not.toMatch(/seg|frame/i);
  });
});

describe("composePlan length", () => {
  it("states seconds and delivered size only, with the exact length", () => {
    const plan = composePlan({ ...ready, durationSeconds: 12 }, null);
    expect(plan.plan.actualSeconds).toBe(12);
    expect(plan.summary.startsWith("12 s · ")).toBe(true);
    expect(plan.summary).toMatch(/\d+×\d+ @ \d+ fps/);
  });
  it("prices a short final range below a full one", () => {
    const at = (s: number) => composePlan({ ...ready, durationSeconds: s }, null).eta.high;
    expect(at(12)).toBeGreaterThan(at(10));
    expect(at(12)).toBeLessThan(at(15));
  });
});

describe("runEstimate", () => {
  it("derives the monitored run's estimate from its recorded spec, not the form", () => {
    const r = run("rendering", Array.from({ length: 12 }, (_, i) => seg(i, "queued")));
    const recent = {
      id: "r1",
      createdAt: "",
      prompt: "",
      seconds: 60.5,
      frame: { width: 1536, height: 896 },
      output: { width: 2468, height: 1440, fps: 24 },
      seed: 1,
      thumb: null,
    };
    const est = runEstimate(r, recent);
    expect(est.segmentMs).toBeGreaterThan(1.7 * 60_000);
    expect(est.segmentMs).toBeLessThan(2.5 * 60_000);
    expect(est.finishingMs).toBeGreaterThan(40 * 60_000);
    expect(runEstimate(r, null).finishingMs).toBe(0);
  });
});
