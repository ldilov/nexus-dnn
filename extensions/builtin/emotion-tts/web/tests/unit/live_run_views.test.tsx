import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useState } from "react";
import type { Run, RunSummary } from "../../src/services/types";

const getRun = vi.hoisted(() => vi.fn());
const listRuns = vi.hoisted(() => vi.fn());
vi.mock("../../src/services/runs_client", () => ({ getRun, listRuns }));

import { useRecentRuns } from "../../src/views/recipe/hooks/use_recent_runs";
import { dispatchRunState } from "../../src/views/recipe/lib/run_events";
import { useLiveRun } from "../../src/views/run_detail/use_live_run";

function runWith(status: Run["status"], derivedArtifactRef?: string): Run {
  const utterance = { utteranceId: "u1", globalIndex: 1, status: "completed", derivedArtifactRef };
  return { runId: "r1", deploymentId: "dep-1", status, utterances: [utterance] } as unknown as Run;
}

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  getRun.mockReset();
  listRuns.mockReset();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("run detail", () => {
  it("follows a live run to its end and keeps an edit applied meanwhile", async () => {
    getRun.mockResolvedValue(runWith("completed"));
    const { result } = renderHook(() => {
      const [run, setRun] = useState(runWith("running", "edited-ref"));
      useLiveRun(run, setRun);
      return run;
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3000);
    });
    expect(result.current.status).toBe("completed");
    expect(result.current.utterances[0]?.derivedArtifactRef).toBe("edited-ref");
    await vi.advanceTimersByTimeAsync(9000);
    expect(getRun).toHaveBeenCalledTimes(1);
  });
});

describe("recent runs", () => {
  it("refreshes the list when a generation starts and ends", async () => {
    const started = [{ runId: "r1", status: "running" }] as RunSummary[];
    const ended = [{ runId: "r1", status: "completed" }] as RunSummary[];
    listRuns.mockResolvedValueOnce({ runs: started }).mockResolvedValueOnce({ runs: ended });
    const { result } = renderHook(() => useRecentRuns("dep-1", []));
    act(() => dispatchRunState({ busy: true }));
    await waitFor(() => expect(result.current).toEqual(started));
    act(() => dispatchRunState({ busy: false }));
    await waitFor(() => expect(result.current).toEqual(ended));
  });
});
