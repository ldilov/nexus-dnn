import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { StrictMode } from "react";
import { MemoryRouter } from "react-router";
import { ExtensionApiError } from "../../src/services/http";
import type { CreateRunRequest, ProgressEvent, RunStatus } from "../../src/services/types";
import type { StoryboardJob } from "../../src/views/recipe/components/run_panel_items";
import type { RunProgress } from "../../src/views/recipe/components/storyboard/storyboard_data";
import { installStorage } from "./helpers/memory_storage";

interface FakeSegment {
  status: "queued" | "running" | "completed" | "failed";
}

interface FakeRun {
  status: RunStatus;
  kind: string;
  segments: FakeSegment[];
}

interface FakeStream {
  onEvent: (event: ProgressEvent) => void;
  onError: () => void;
}

// The part of the page that survives a reload: the server and open streams.
const server = vi.hoisted(() => ({
  runs: new Map<string, unknown>(),
  streams: new Map<string, unknown>(),
  created: 0,
  cancelled: [] as string[],
  isDown: false,
  answer: Promise.resolve(),
  createError: null as Error | null,
  cancelError: null as Error | null,
}));
const runs = server.runs as Map<string, FakeRun>;
const streams = server.streams as Map<string, FakeStream>;

vi.mock("../../src/services/runs_client", async () => {
  const actual = await vi.importActual<typeof import("../../src/services/runs_client")>(
    "../../src/services/runs_client",
  );
  const { ExtensionApiError: ApiError } = await import("../../src/services/http");
  const requireUp = (): void => {
    if (server.isDown) {
      throw new TypeError("Failed to fetch");
    }
  };
  const create = async (_id: string, body: CreateRunRequest) => {
    requireUp();
    if (server.createError) {
      throw server.createError;
    }
    server.created += 1;
    const runId = `run-${server.created}`;
    const segments = (body.prebuiltSegments ?? [null]).map(() => ({ status: "queued" }));
    server.runs.set(runId, { status: "queued", kind: "batch", segments });
    return { runId, queuePosition: 0, preflight: {} };
  };
  return {
    ...actual,
    createRun: create,
    createRuns: (id: string, bodies: CreateRunRequest[]) =>
      Promise.all(bodies.map((body) => create(id, body))),
    listRuns: async () => {
      requireUp();
      await server.answer;
      const listed = [...server.runs].map(([runId, run]) => ({ runId, ...(run as FakeRun) }));
      return { runs: listed };
    },
    getRun: async (_id: string, runId: string) => {
      requireUp();
      const run = server.runs.get(runId) as FakeRun | undefined;
      if (!run) {
        throw new ApiError(404, "not_found", `run ${runId}`);
      }
      const utterances = run.segments.map((segment, index) => ({
        utteranceId: `${runId}-u${index + 1}`,
        globalIndex: index + 1,
        characterDisplay: "Kael",
        durationMs: 500,
        ...segment,
      }));
      const exportArtifactRef = run.status === "completed" ? `export-${runId}` : null;
      return { runId, status: run.status, kind: run.kind, utterances, exportArtifactRef };
    },
    cancelRun: async (_id: string, runId: string) => {
      if (server.cancelError) {
        throw server.cancelError;
      }
      server.cancelled.push(runId);
      (server.runs.get(runId) as FakeRun).status = "cancelled";
      return { status: "cancelled" };
    },
    subscribeRunProgress: (
      _id: string,
      runId: string,
      onEvent: FakeStream["onEvent"],
      onError: FakeStream["onError"],
    ) => {
      server.streams.set(runId, { onEvent, onError });
      return () => server.streams.delete(runId);
    },
  };
});

vi.mock("../../src/services/runtime_client", () => ({
  getRuntimeHealth: async () => ({ badge: "ready", workersActive: 2, workersCeiling: 2 }),
}));

import { RunPanel } from "../../src/views/recipe/components/run_panel";
import { RECONNECT_DELAY_MS } from "../../src/views/recipe/lib/run_tracker";
import { subscribeRunCompleted } from "../../src/views/recipe/lib/run_events";

const DEPLOYMENT = "dep-1";
const JOBS: StoryboardJob[] = ["a", "b", "c", "d"].map((id, index) => ({
  jobId: id,
  lineId: `line-${id}`,
  label: `SEG-00${index + 1}`,
  segment: { text: id, voice_asset_id: "v1" },
}));

let progress: ReadonlyMap<string, RunProgress> = new Map();
let storage: Storage;

function openPage(jobs?: readonly StoryboardJob[]) {
  return render(
    <MemoryRouter>
      <RunPanel
        deploymentId={DEPLOYMENT}
        createPayload={{ script: "Hi", outputFormat: "mp3" }}
        canGenerate
        storyboardJobs={jobs}
        onJobProgressChange={(next) => {
          progress = next;
        }}
      />
    </MemoryRouter>,
    { wrapper: StrictMode },
  );
}

function liveRun(...segments: FakeSegment["status"][]): FakeRun {
  return { status: "running", kind: "batch", segments: segments.map((status) => ({ status })) };
}

async function clickGenerate(): Promise<void> {
  const button = await screen.findByRole("button", { name: /^▶?Generate$/ });
  await act(async () => button.click());
}

async function clickCancel(): Promise<void> {
  const button = await screen.findByRole("button", { name: /Cancel/ });
  await act(async () => button.click());
}

function isGenerateEnabled(): boolean {
  const button = screen.queryByRole<HTMLButtonElement>("button", { name: /^▶?Generate$/ });
  return button !== null && !button.disabled;
}

beforeEach(() => {
  storage = installStorage();
  runs.clear();
  streams.clear();
  Object.assign(server, {
    created: 0,
    cancelled: [],
    isDown: false,
    answer: Promise.resolve(),
    createError: null,
    cancelError: null,
  });
  progress = new Map();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("RunPanel after a page reload", () => {
  it("re-attaches to a live single run, shows its lines and can cancel it", async () => {
    const page = openPage();
    await clickGenerate();
    await waitFor(() => expect(streams.size).toBe(1));
    page.unmount();
    expect(streams.size).toBe(0);
    runs.set("run-1", liveRun("completed", "running"));

    openPage();
    expect(await screen.findByText("completed")).toBeTruthy();
    expect(screen.getByText("running")).toBeTruthy();
    expect(streams.has("run-1")).toBe(true);
    await clickCancel();
    expect(server.cancelled).toEqual(["run-1"]);
    await waitFor(() => expect(isGenerateEnabled()).toBe(true));
  });

  it("offers a finished script run as narration", async () => {
    openPage();
    await clickGenerate();
    await waitFor(() => expect(streams.size).toBe(1));
    expect(screen.queryByRole("button", { name: "Use as video narration" })).toBeNull();
    runs.set("run-1", { ...liveRun("completed"), status: "completed" });
    await act(async () => {
      streams.get("run-1")?.onEvent({ type: "run_terminal", runId: "run-1", status: "completed" });
    });

    const offer = await screen.findByRole("button", { name: "Use as video narration" });
    await act(async () => offer.click());
    const record = JSON.parse(storage.getItem("nexus:handoff:narration-bundle.v1") ?? "{}");
    expect(record.url).toMatch(/\/exports\/export-run-1\/download$/);
  });

  it("does not offer one storyboard run as narration, since it may hold only some lines", async () => {
    openPage(JOBS.slice(0, 1));
    await clickGenerate();
    await waitFor(() => expect(streams.size).toBe(1));
    runs.set("run-1", { ...liveRun("completed"), status: "completed" });
    await act(async () => {
      streams.get("run-1")?.onEvent({ type: "run_terminal", runId: "run-1", status: "completed" });
    });
    await waitFor(() => expect(isGenerateEnabled()).toBe(true));
    expect(screen.queryByRole("button", { name: "Use as video narration" })).toBeNull();
  });

  it("re-attaches every storyboard run to its own cards and cancels all of them", async () => {
    const page = openPage(JOBS);
    await clickGenerate();
    await waitFor(() => expect(streams.size).toBe(2));
    page.unmount();
    runs.set("run-1", liveRun("completed", "running"));
    runs.set("run-2", liveRun("queued", "queued"));

    openPage(JOBS);
    await waitFor(() => expect(streams.size).toBe(2));
    expect(progress.get("a")).toMatchObject({
      status: "done",
      utteranceId: "run-1-u1",
      lineId: "line-a",
    });
    expect(progress.get("b")?.status).toBe("generating");
    expect(progress.get("c")?.status).toBe("queued");
    await act(async () => {
      streams.get("run-2")?.onEvent({ type: "segment_started", runId: "run-2", globalIndex: 2 });
    });
    expect(progress.get("d")?.status).toBe("generating");

    await clickCancel();
    expect([...server.cancelled].sort()).toEqual(["run-1", "run-2"]);
    expect(progress.get("a")?.status).toBe("done");
    expect(progress.get("d")?.status).toBe("cancelled");
  });

  it("still shows and cancels live runs when the card mapping is gone", async () => {
    runs.set("run-8", liveRun("completed", "running"));
    runs.set("run-9", liveRun("queued"));
    openPage();
    expect(await screen.findByText("Generating 3 segments…")).toBeTruthy();
    await clickCancel();
    expect([...server.cancelled].sort()).toEqual(["run-8", "run-9"]);
  });

  it("shows the final state of a storyboard that finished while the page was closed", async () => {
    const page = openPage(JOBS);
    await clickGenerate();
    await waitFor(() => expect(streams.size).toBe(2));
    page.unmount();
    runs.set("run-1", { ...liveRun("completed", "completed"), status: "completed" });
    runs.set("run-2", { ...liveRun("completed", "failed"), status: "partial" });
    const produced: string[] = [];
    const stop = subscribeRunCompleted((detail) => produced.push(...detail.producedJobIds));

    openPage(JOBS);
    expect(await screen.findByText(/1 of 4 segments/)).toBeTruthy();
    expect(produced).toEqual(["a", "b", "c"]);
    expect(streams.size).toBe(0);
    expect(isGenerateEnabled()).toBe(true);
    stop();
  });

  it("drops a run the server no longer knows", async () => {
    const page = openPage();
    await clickGenerate();
    await waitFor(() => expect(streams.size).toBe(1));
    page.unmount();
    runs.clear();

    openPage();
    await waitFor(() => expect(isGenerateEnabled()).toBe(true));
    expect(screen.queryByRole("button", { name: /Cancel/ })).toBeNull();
    expect(storage.length).toBe(0);
  });

  it("ignores a corrupt run record", async () => {
    storage.setItem(`emotion-tts.runs.${DEPLOYMENT}`, '{"version":1,"kind":"single","runs":[7]}');
    openPage();
    await waitFor(() => expect(isGenerateEnabled()).toBe(true));
  });

  it("does not treat a voice test line as the deployment's generation", async () => {
    runs.set("run-t", { ...liveRun("running"), kind: "test_line" });
    openPage();
    await waitFor(() => expect(isGenerateEnabled()).toBe(true));
  });
});

describe("RunPanel duplicate protection", () => {
  it("does not cancel another tab's run because of an old cancel", async () => {
    openPage();
    const button = await screen.findByRole("button", { name: /^▶?Generate$/ });
    let answer = (): void => {};
    server.answer = new Promise((resolve) => {
      answer = resolve;
    });
    await act(async () => button.click());
    await clickCancel();
    await act(async () => answer());
    await waitFor(() => expect(isGenerateEnabled()).toBe(true));
    expect(server.created).toBe(0);

    runs.set("run-other", liveRun("running"));
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await waitFor(() => expect(streams.has("run-other")).toBe(true));
    expect(server.cancelled).toEqual([]);
  });

  it("attaches instead of starting a second run when another tab already started one", async () => {
    openPage();
    await waitFor(() => expect(isGenerateEnabled()).toBe(true));
    runs.set("run-other", liveRun("running"));
    await clickGenerate();
    await waitFor(() => expect(streams.has("run-other")).toBe(true));
    expect(server.created).toBe(0);
  });

  it("does not start a run when it cannot tell whether one is live", async () => {
    openPage();
    await waitFor(() => expect(isGenerateEnabled()).toBe(true));
    server.isDown = true;
    await clickGenerate();
    expect(await screen.findByText("Could not check for a running generation")).toBeTruthy();
    expect(server.created).toBe(0);
  });
});

describe("RunPanel connection loss", () => {
  it("keeps a live run running after a stream error and resubscribes", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    openPage();
    await clickGenerate();
    await waitFor(() => expect(streams.size).toBe(1));
    runs.set("run-1", liveRun("running"));
    await act(async () => streams.get("run-1")?.onError());
    expect(screen.getByRole("button", { name: /Generating/ })).toBeTruthy();
    expect(streams.size).toBe(0);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(RECONNECT_DELAY_MS);
    });
    expect(streams.has("run-1")).toBe(true);
  });

  it("keeps polling while the server is unreachable, then shows the result", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    openPage();
    await clickGenerate();
    await waitFor(() => expect(streams.size).toBe(1));
    server.isDown = true;
    await act(async () => streams.get("run-1")?.onError());
    expect(screen.getByRole("button", { name: /Generating/ })).toBeTruthy();
    server.isDown = false;
    runs.set("run-1", { ...liveRun("completed"), status: "completed" });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(RECONNECT_DELAY_MS);
    });
    expect(screen.getByText("completed")).toBeTruthy();
    expect(isGenerateEnabled()).toBe(true);
  });

  it("does not believe a terminal frame for a run that is still queued", async () => {
    openPage();
    await clickGenerate();
    await waitFor(() => expect(streams.size).toBe(1));
    await act(async () => {
      streams.get("run-1")?.onEvent({ type: "run_terminal", runId: "run-1", status: "failed" });
    });
    expect(screen.getByRole("button", { name: /Generating/ })).toBeTruthy();
  });

  it("stays attached and says so when cancelling fails", async () => {
    openPage();
    await clickGenerate();
    await waitFor(() => expect(streams.size).toBe(1));
    server.cancelError = new ExtensionApiError(500, "internal", "boom");
    await clickCancel();
    expect(await screen.findByText("Could not cancel")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Generating/ })).toBeTruthy();
  });
});
