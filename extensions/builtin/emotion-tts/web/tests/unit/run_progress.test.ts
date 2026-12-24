import { describe, expect, it } from "vitest";
import {
  cardStatus,
  liveStatusByLine,
  type RunProgress,
} from "../../src/views/recipe/components/storyboard/storyboard_data";

function progress(...entries: [string, RunProgress["status"], string?][]): Map<string, RunProgress> {
  return new Map(
    entries.map(([jobId, status, lineId]) => [jobId, { jobId, lineId, runId: "run-1", status }]),
  );
}

describe("liveStatusByLine", () => {
  it.each([
    ["generating", "rendering"],
    ["queued", "queued"],
    ["failed", "failed"],
    ["done", undefined],
    ["cancelled", undefined],
  ] as const)("shows a %s job as %s", (status, expected) => {
    expect(liveStatusByLine(progress(["job", status, "line"])).get("line")).toBe(expected);
  });

  it("shows the busiest of several takes of one line", () => {
    const shown = liveStatusByLine(
      progress(["a~1", "failed", "a"], ["a~2", "generating", "a"], ["a~3", "queued", "a"]),
    );
    expect([...shown]).toEqual([["a", "rendering"]]);
  });

  it("falls back to the job id for runs without a line", () => {
    expect(liveStatusByLine(progress(["run-1#1", "queued"])).get("run-1#1")).toBe("queued");
  });
});

describe("cardStatus", () => {
  it("shows what the run is doing before the state of the audio", () => {
    expect(cardStatus("ready", "rendering")).toBe("rendering");
    expect(cardStatus("changed", "failed")).toBe("failed");
    expect(cardStatus("changed", undefined)).toBe("changed");
  });

  it("keeps a line ready when only a retake failed", () => {
    expect(cardStatus("ready", "failed")).toBe("ready");
  });
});
