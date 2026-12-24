import { describe, expect, it, vi, beforeEach } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { installStorage } from "./helpers/memory_storage";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { ExtensionApiError } from "../../src/services/http";
import type { ProgressEvent } from "../../src/services/types";
import { withStoryboardIntensity, type StoryboardJob } from "../../src/views/recipe/components/run_panel_items";
import { GenerationSettingsPanel } from "../../src/views/recipe/components/generation_settings_panel";

const createRunMock = vi.fn();
const createRunsMock = vi.fn();
const cancelRunMock = vi.fn();
const getRunMock = vi.fn();
const listRunsMock = vi.fn();
const getRuntimeHealthMock = vi.fn();
const dispatchRunCompletedMock = vi.fn();

// Per-run SSE callback registry so the test can drive events into each stream.
// `streams.delete` runs on unsubscribe, so `streams.size` doubles as a
// teardown probe (0 == all SSE connections closed).
const streams = new Map<string, (event: ProgressEvent) => void>();

vi.mock("../../src/services/runs_client", async () => {
  const actual = await vi.importActual<typeof import("../../src/services/runs_client")>(
    "../../src/services/runs_client",
  );
  return {
    ...actual,
    createRun: (...args: unknown[]) => createRunMock(...args),
    createRuns: (...args: unknown[]) => createRunsMock(...args),
    cancelRun: (...args: unknown[]) => cancelRunMock(...args),
    getRun: (...args: unknown[]) => getRunMock(...args),
    listRuns: (...args: unknown[]) => listRunsMock(...args),
    subscribeRunProgress: (
      _deploymentId: string,
      runId: string,
      onEvent: (event: ProgressEvent) => void,
    ) => {
      streams.set(runId, onEvent);
      return () => streams.delete(runId);
    },
  };
});

vi.mock("../../src/services/runtime_client", () => ({
  getRuntimeHealth: (...args: unknown[]) => getRuntimeHealthMock(...args),
}));

vi.mock("../../src/views/recipe/lib/run_events", async () => {
  const actual = await vi.importActual<typeof import("../../src/views/recipe/lib/run_events")>(
    "../../src/views/recipe/lib/run_events",
  );
  return {
    ...actual,
    dispatchRunCompleted: () => dispatchRunCompletedMock(),
  };
});

// Import AFTER the mocks are registered.
import { RunPanel } from "../../src/views/recipe/components/run_panel";
import { dispatchTriggerGenerate } from "../../src/views/recipe/lib/run_events";

function job(jobId: string, label: string): StoryboardJob {
  return { jobId, lineId: jobId, label, segment: { text: label, voice_asset_id: "v1" } };
}

const sixJobs: StoryboardJob[] = [
  job("j0", "SEG-001"),
  job("j1", "SEG-002"),
  job("j2", "SEG-003"),
  job("j3", "SEG-004"),
  job("j4", "SEG-005"),
  job("j5", "SEG-006"),
];

const payload = { script: "", outputFormat: "mp3" as const };

function renderPanel(extra?: {
  onJobProgressChange?: (m: Map<string, unknown>) => void;
}): void {
  render(
    <MemoryRouter>
      <RunPanel
        deploymentId="dep_x"
        createPayload={payload}
        canGenerate
        storyboardJobs={sixJobs}
        onJobProgressChange={extra?.onJobProgressChange as never}
      />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  streams.clear();
  installStorage();
  listRunsMock.mockResolvedValue({ runs: [] });
  getRunMock.mockRejectedValue(new Error("not used"));
  getRuntimeHealthMock.mockResolvedValue({
    badge: "ready",
    modelLoaded: true,
    uptimeSeconds: 1,
    vramUsedMb: 0,
    vramTotalMb: 0,
    lastErrorCategory: null,
    workersCeiling: 4,
    workersActive: 3,
  });
});

describe("RunPanel storyboard fan-out", () => {
  it("sends the selected beams, phrase budget, language and intensity through Generate", async () => {
    createRunsMock.mockResolvedValue([{ runId: "runA", queuePosition: 0, preflight: {} }]);
    const rawJob: StoryboardJob = { jobId: "stable-job", lineId: "stable-job", label: "SEG-001", segment: {
      text: "A full paragraph stays together.", voice_asset_id: "v1",
      emotion: { mode: "emotion_vector", vector: [1, 0, 0, 0, 0, 0, 0, 0] },
    } };
    function Controls(): JSX.Element {
      const [generation, setGeneration] = useState<Record<string, unknown>>({
        num_beams: 10, max_text_tokens_per_segment: 80, lang: "EN", speech_render_policy: "phrases-v1",
      });
      const jobs = withStoryboardIntensity([rawJob], 0.35);
      return <MemoryRouter>
        <GenerationSettingsPanel outputFormat="mp3" onOutputFormatChange={vi.fn()} speedFactor={1}
          onSpeedFactorChange={vi.fn()} cachePolicy="use_cache" onCachePolicyChange={vi.fn()}
          generation={generation} onGenerationChange={setGeneration} experimentalModel />
        <RunPanel deploymentId="dep_x" canGenerate storyboardJobs={jobs}
          createPayload={{ script: "", outputFormat: "mp3", generation, prebuiltSegments: jobs.map((job) => job.segment) }} />
      </MemoryRouter>;
    }
    render(<Controls />);
    expect(screen.getByLabelText<HTMLSelectElement>("Beams").value).toBe("10");
    expect(screen.getByLabelText<HTMLInputElement>("Chunk size").value).toBe("80");
    fireEvent.change(screen.getByLabelText("Beams"), { target: { value: "5" } });
    fireEvent.change(screen.getByLabelText("Chunk size"), { target: { value: "120" } });
    fireEvent.change(screen.getByLabelText("Language"), { target: { value: "ZH" } });
    const generate = await screen.findByRole("button", { name: /Generate/i });
    await act(async () => { generate.click(); });
    await waitFor(() => expect(createRunsMock).toHaveBeenCalledTimes(1));
    const sent = createRunsMock.mock.calls[0]?.[1][0];
    expect(sent.generation).toMatchObject({ num_beams: 5, max_text_tokens_per_segment: 120, lang: "ZH", speech_render_policy: "phrases-v1" });
    expect(sent.prebuiltSegments).toHaveLength(1);
    expect(sent.prebuiltSegments[0].emotion.emotionAlpha).toBe(0.35);
    expect(sent.prebuiltSegments[0].text).toBe(rawJob.segment.text);
    expect(rawJob.segment.emotion?.emotionAlpha).toBeUndefined();
  });

  it("issues 3 createRun calls (one per chunk) when workersActive=3 and 6 jobs", async () => {
    createRunsMock.mockResolvedValue([
      { runId: "runA", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
      { runId: "runB", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
      { runId: "runC", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
    ]);

    renderPanel();
    const button = await screen.findByRole("button", { name: /Generate/i });

    await act(async () => {
      button.click();
    });

    await waitFor(() => {
      expect(createRunsMock).toHaveBeenCalledTimes(1);
    });
    const [, payloads] = createRunsMock.mock.calls[0] as [string, Array<{ prebuiltSegments: unknown[] }>];
    expect(payloads).toHaveLength(3);
    // 6 jobs / 3 workers → balanced [2,2,2].
    expect(payloads.map((p) => p.prebuiltSegments.length)).toEqual([2, 2, 2]);
  });

  it("maps each chunk's SSE events to the right items and re-enables Generate when all terminal", async () => {
    createRunsMock.mockResolvedValue([
      { runId: "runA", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
      { runId: "runB", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
      { runId: "runC", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
    ]);

    const progressSnapshots: Array<Map<string, { status: string }>> = [];
    renderPanel({
      onJobProgressChange: (m) => progressSnapshots.push(m as Map<string, { status: string }>),
    });

    const button = await screen.findByRole("button", { name: /Generate/i });
    await act(async () => {
      button.click();
    });

    await waitFor(() => {
      expect(streams.size).toBe(3);
    });

    // Backend emits 1-BASED global_index per run. Chunk B = [j2, j3], so
    // run B's index 1 → FIRST job j2 and index 2 → LAST job j3.
    await act(async () => {
      streams.get("runB")?.({ type: "segment_started", runId: "runB", globalIndex: 1 });
      streams.get("runB")?.({ type: "segment_started", runId: "runB", globalIndex: 2 });
    });
    await waitFor(() => {
      const last = progressSnapshots[progressSnapshots.length - 1]!;
      expect(last.get("j2")?.status).toBe("generating");
      expect(last.get("j3")?.status).toBe("generating");
    });

    // While running, Generate is disabled and a Cancel control is present.
    const generating = screen.getByRole("button", { name: /Generating/i }) as HTMLButtonElement;
    expect(generating.disabled).toBe(true);
    expect(screen.getByRole("button", { name: /Cancel all running segments/i })).toBeTruthy();

    // Complete every job across all three runs (1-based indices 1 and 2 per
    // run) → every item terminal → phase becomes terminal.
    await act(async () => {
      const done = (runId: string, idx: number): ProgressEvent => ({
        type: "segment_completed",
        runId,
        globalIndex: idx,
        durationMs: 100,
        cacheHit: false,
        audioArtifactRef: "ref",
      });
      streams.get("runA")?.(done("runA", 1));
      streams.get("runA")?.(done("runA", 2));
      streams.get("runB")?.(done("runB", 1));
      streams.get("runB")?.(done("runB", 2));
      streams.get("runC")?.(done("runC", 1));
      streams.get("runC")?.(done("runC", 2));
    });

    await waitFor(() => {
      const regen = screen.getByRole("button", { name: /^Generate$/i }) as HTMLButtonElement;
      expect(regen.disabled).toBe(false);
    });
    const last = progressSnapshots[progressSnapshots.length - 1]!;
    expect([...last.values()].every((v) => v.status === "done")).toBe(true);
    // Terminal must tear down every SSE connection (no leak) and broadcast
    // run-completed exactly once despite N runs each crossing the threshold.
    expect(streams.size).toBe(0);
    expect(dispatchRunCompletedMock).toHaveBeenCalledTimes(1);
  });

  it("cancel cancels every run id (ignoring conflicts), settles items to cancelled + terminal, tears down streams", async () => {
    createRunsMock.mockResolvedValue([
      { runId: "runA", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
      { runId: "runB", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
      { runId: "runC", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
    ]);
    cancelRunMock.mockRejectedValue(new ExtensionApiError(409, "conflict", "run is already completed"));

    const progressSnapshots: Array<Map<string, { status: string }>> = [];
    renderPanel({
      onJobProgressChange: (m) => progressSnapshots.push(m as Map<string, { status: string }>),
    });
    const button = await screen.findByRole("button", { name: /Generate/i });
    await act(async () => {
      button.click();
    });
    await waitFor(() => expect(streams.size).toBe(3));

    // One job already started, one already finished — cancel must settle the
    // rest to cancelled, NOT touch the terminal ones.
    await act(async () => {
      streams.get("runA")?.({ type: "segment_started", runId: "runA", globalIndex: 1 });
      streams.get("runB")?.({
        type: "segment_completed",
        runId: "runB",
        globalIndex: 1,
        durationMs: 50,
        cacheHit: false,
        audioArtifactRef: "ref",
      });
    });

    const cancel = screen.getByRole("button", { name: /Cancel all running segments/i });
    await act(async () => {
      cancel.click();
    });

    await waitFor(() => {
      expect(cancelRunMock).toHaveBeenCalledTimes(3);
    });
    const cancelled = cancelRunMock.mock.calls.map((c) => c[1]);
    expect(cancelled.sort()).toEqual(["runA", "runB", "runC"]);

    // Phase is terminal (Generate re-enabled), streams torn down, and every
    // non-terminal item flipped to cancelled while the done one stayed done.
    await waitFor(() => {
      const regen = screen.getByRole("button", { name: /^Generate$/i }) as HTMLButtonElement;
      expect(regen.disabled).toBe(false);
    });
    expect(streams.size).toBe(0);
    const last = progressSnapshots[progressSnapshots.length - 1]!;
    expect(last.get("j2")?.status).toBe("done");
    expect([...last.values()].filter((v) => v.status === "cancelled")).toHaveLength(5);
  });

  it("does not broadcast run-completed more than once when N runs all cross terminal", async () => {
    createRunsMock.mockResolvedValue([
      { runId: "runA", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
      { runId: "runB", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
      { runId: "runC", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
    ]);

    renderPanel();
    const button = await screen.findByRole("button", { name: /Generate/i });
    await act(async () => {
      button.click();
    });
    await waitFor(() => expect(streams.size).toBe(3));

    const done = (runId: string, idx: number): ProgressEvent => ({
      type: "segment_completed",
      runId,
      globalIndex: idx,
      durationMs: 10,
      cacheHit: false,
      audioArtifactRef: "ref",
    });
    await act(async () => {
      streams.get("runA")?.(done("runA", 1));
      streams.get("runA")?.(done("runA", 2));
      streams.get("runB")?.(done("runB", 1));
      streams.get("runB")?.(done("runB", 2));
      streams.get("runC")?.(done("runC", 1));
      streams.get("runC")?.(done("runC", 2));
    });

    await waitFor(() => {
      expect(dispatchRunCompletedMock).toHaveBeenCalledTimes(1);
    });
  });

  it("with workersActive=1 issues a single chunk containing all jobs (single-batch mode)", async () => {
    getRuntimeHealthMock.mockResolvedValue({
      badge: "running",
      modelLoaded: true,
      uptimeSeconds: 1,
      vramUsedMb: 0,
      vramTotalMb: 0,
      lastErrorCategory: null,
      workersCeiling: 4,
      workersActive: 1,
    });
    createRunsMock.mockResolvedValue([
      { runId: "runA", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } },
    ]);

    renderPanel();
    const button = await screen.findByRole("button", { name: /Generate/i });
    await act(async () => {
      button.click();
    });

    await waitFor(() => expect(createRunsMock).toHaveBeenCalledTimes(1));
    const [, payloads] = createRunsMock.mock.calls[0] as [string, Array<{ prebuiltSegments: unknown[] }>];
    expect(payloads).toHaveLength(1);
    expect(payloads[0]!.prebuiltSegments).toHaveLength(6);
  });
});

describe("RunPanel seeds", () => {
  async function seedOf(baseSeed?: number): Promise<number> {
    createRunMock.mockResolvedValue({ runId: "runS" });
    const { unmount } = render(
      <MemoryRouter>
        <RunPanel
          deploymentId="dep_x"
          createPayload={{ ...payload, script: "Hi", ...(baseSeed === undefined ? {} : { baseSeed }) }}
          canGenerate
        />
      </MemoryRouter>,
    );
    const generate = await screen.findByRole("button", { name: /^▶?Generate$/ });
    await act(async () => generate.click());
    await waitFor(() => expect(createRunMock).toHaveBeenCalled());
    unmount();
    const sent = createRunMock.mock.lastCall?.[1] as { baseSeed: number };
    createRunMock.mockClear();
    streams.clear();
    installStorage();
    return sent.baseSeed;
  }

  it("sends a fixed seed as it is", async () => {
    expect(await seedOf(1234)).toBe(1234);
  });

  it("draws a new seed for every run without a fixed one", async () => {
    const seeds = [await seedOf(), await seedOf()];
    expect(seeds.every((seed) => Number.isInteger(seed) && seed >= 0)).toBe(true);
    expect(seeds[0]).not.toBe(seeds[1]);
  });
});

describe("RunPanel requested renders", () => {
  function renderIdlePanel(canRetake: boolean): void {
    render(
      <MemoryRouter>
        <RunPanel
          deploymentId="dep_x"
          createPayload={payload}
          canGenerate={false}
          storyboardJobs={[]}
          canRetake={canRetake}
          idleReason="Every line is up to date"
        />
      </MemoryRouter>,
    );
  }

  beforeEach(() => {
    createRunsMock.mockResolvedValue([{ runId: "runR" }]);
  });

  it("renders the requested jobs even when nothing is pending", async () => {
    renderIdlePanel(true);
    await screen.findByRole("button", { name: /Every line is up to date/ });
    await act(async () => dispatchTriggerGenerate([job("a~1", "SEG-001")]));
    await waitFor(() => expect(createRunsMock).toHaveBeenCalledTimes(1));
    expect(createRunsMock.mock.calls[0]?.[1][0].prebuiltSegments).toHaveLength(1);
  });

  it("ignores requests while rendering is not allowed", async () => {
    renderIdlePanel(false);
    await screen.findByRole("button", { name: /Every line is up to date/ });
    await act(async () => dispatchTriggerGenerate([job("a~1", "SEG-001")]));
    await act(async () => dispatchTriggerGenerate());
    expect(createRunsMock).not.toHaveBeenCalled();
    expect(createRunMock).not.toHaveBeenCalled();
  });
});
