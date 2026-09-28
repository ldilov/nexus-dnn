import { describe, expect, it } from "vitest";
import type { RenderRun, RenderRunSummary } from "../../src/api";
import {
  historyStatusText,
  localToRow,
  summaryToRow,
  withLiveRun,
} from "../../src/studio/components/history_model";
import type { RecentRun } from "../../src/studio/components/recent_runs";
import { loadFailure } from "../../src/studio/components/useRunSettingsLoader";

function summary(extra: Partial<RenderRunSummary> = {}): RenderRunSummary {
  return {
    id: "r1",
    status: "failed",
    runtime_profile: "nexus.video.ltx23.rtx50-ltx25-nvfp4",
    created_at: "2026-09-28T23:00:00Z",
    started_at: null,
    completed_at: null,
    cancelled_at: null,
    requested_duration_seconds: 60,
    width: 1536,
    height: 896,
    output_fps: 48,
    segment_count: 12,
    completed_segments: 3,
    prompt_excerpt: "candle",
    input_image_artifact_id: "ltx23-input-9",
    final_artifact_id: null,
    error_code: "segment_failed",
    ...extra,
  };
}

const local: RecentRun = {
  id: "r1",
  createdAt: "2026-09-28T23:00:00Z",
  prompt: "local prompt",
  seconds: 60.5,
  frame: { width: 1536, height: 896 },
  output: { width: 1536, height: 896, fps: 48 },
  seed: 3,
  thumb: "data:image/jpeg;base64,AAA",
};

describe("summaryToRow", () => {
  it("marks a stopped run with finished work as resumable and prefers the local thumbnail", () => {
    const row = summaryToRow(summary(), local);
    expect(row).toMatchObject({ resumable: true, live: false, legacy: false, thumb: local.thumb, prompt: "candle" });
    expect(historyStatusText(row)).toBe("failed at 3/12 · resumable");
  });
  it("falls back to the served input image and flags legacy runs view only", () => {
    const row = summaryToRow(summary({ runtime_profile: "rtx50-nvfp4", status: "completed" }), undefined);
    expect(row.thumb).toContain("/input-images/ltx23-input-9");
    expect(row.legacy).toBe(true);
    expect(historyStatusText(row)).toBe("completed · 3/12 · view only");
  });
  it("classifies the host-stored full id and the short id as LTX-2.5, other profiles as legacy", () => {
    expect(summaryToRow(summary({ runtime_profile: "rtx50-ltx25-nvfp4" }), undefined).legacy).toBe(false);
    expect(summaryToRow(summary({ runtime_profile: "nexus.video.ltx23.rtx50-ltx25-nvfp4" }), undefined).legacy).toBe(false);
    expect(summaryToRow(summary({ runtime_profile: "nexus.video.ltx23.rtx50-nvfp4" }), undefined).legacy).toBe(true);
  });
  it("keeps a stopped run with every segment done resumable so it can be finished", () => {
    expect(summaryToRow(summary({ completed_segments: 12 }), undefined).resumable).toBe(true);
  });
  it("treats non-terminal statuses as live", () => {
    expect(summaryToRow(summary({ status: "rendering" }), undefined)).toMatchObject({ live: true, resumable: false });
  });
});

describe("localToRow / withLiveRun", () => {
  it("reports checking, expired and unreachable entries distinctly", () => {
    expect(historyStatusText(localToRow(local, undefined))).toBe("checking…");
    expect(historyStatusText(localToRow(local, { kind: "missing" }))).toMatch(/expired/);
    expect(historyStatusText(localToRow(local, { kind: "error" }))).toBe("status unavailable");
  });
  it("lets the monitored run's live poll override the snapshot", () => {
    const live = {
      id: "r1",
      status: "rendering",
      segment_count: 12,
      completed_segments: 5,
      segments: [],
    } as unknown as RenderRun;
    expect(withLiveRun(summaryToRow(summary(), local), live)).toMatchObject({ status: "rendering", completed: 5, live: true });
    expect(withLiveRun(summaryToRow(summary(), local), { ...live, id: "other" }).status).toBe("failed");
  });
});

describe("loadFailure", () => {
  const base = { id: "r1", runtime_profile: "nexus.video.ltx23.rtx50-ltx25-nvfp4" } as RenderRun;
  it("allows loading only LTX-2.5 runs that recorded their request", () => {
    expect(loadFailure({ ...base, request: { prompt: "p", duration_seconds: 5, runtime_profile: "rtx50-ltx25-nvfp4", quality_preset: "high" } })).toBeNull();
    expect(loadFailure({ ...base, request: null })).toMatch(/did not record/);
    expect(loadFailure({ ...base, runtime_profile: "rtx50-ltx25-nvfp4", request: null })).toMatch(/did not record/);
    expect(loadFailure({ ...base, runtime_profile: "nexus.video.ltx23.rtx50-nvfp4", request: null })).toMatch(/legacy/);
  });
});
