import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { SWRConfig } from "swr";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RunsView } from "./runs.view";
import { isRunActive, normalizeRuns } from "./runs.data";
import { RunLogs } from "./run_logs";
import { formatLogText, normalizeLogs } from "./run_logs.data";

const run = {
  id: "run/one",
  label: "Garden",
  status: "succeeded",
  startedAt: 1791864000000,
  finishedAt: 1791864010000,
  durationMs: 10000,
  detail: "Video ready",
  logsAvailable: true,
};
const runsPath = "/api/v1/extensions/ext%2Fone/deployments/deployment%20two/runs";
const logs = {
  entries: [
    { timestamp: 1791864010000, level: "info", message: "Video ready" },
    { timestamp: 1791864000000, level: "debug", message: "Render started" },
  ],
  truncated: false,
  historical: false,
};

function renderRuns() {
  return render(
    <SWRConfig
      value={{
        provider: () => new Map(),
        dedupingInterval: 0,
        shouldRetryOnError: false,
      }}
    >
      <RunsView extensionId="ext/one" deploymentId="deployment two" />
    </SWRConfig>,
  );
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("run contracts", () => {
  it("converts legacy seconds and derives completed audio run duration", () => {
    const response = normalizeRuns({
      runs: [
        {
          runId: "audio_1",
          kind: "batch",
          status: "completed",
          startedAt: 1791864000,
          finishedAt: 1791864010,
        },
      ],
      total: 1,
    });
    expect(response.runs[0]).toMatchObject({
      id: "audio_1",
      label: "batch",
      startedAt: 1791864000000,
      finishedAt: 1791864010000,
      durationMs: 10000,
      logsAvailable: false,
    });
  });

  it("preserves canonical milliseconds, durations, and log availability", () => {
    expect(normalizeRuns({ runs: [run], total: 1 }).runs[0]).toEqual(run);
  });

  it("keeps queued runs without start/finish timestamps usable", () => {
    expect(
      normalizeRuns({
        runs: [
          {
            runId: "audio_2",
            kind: "line",
            status: "queued",
            startedAt: null,
            finishedAt: null,
          },
        ],
        total: 1,
      }).runs[0],
    ).toMatchObject({ startedAt: null, finishedAt: null, durationMs: null });
  });

  it("supports missing optional legacy timestamps and a missing total", () => {
    const response = normalizeRuns({
      runs: [{ runId: "audio_2", kind: "line", status: "queued" }],
    });
    expect(response.total).toBe(1);
    expect(response.runs[0]).toMatchObject({
      id: "audio_2",
      label: "line",
      startedAt: null,
      finishedAt: null,
      durationMs: null,
      logsAvailable: false,
    });
  });

  it.each([null, {}, { runs: null }, { runs: {} }, { runs: [null] }])(
    "rejects a malformed run envelope: %j",
    (payload) => {
      expect(() => normalizeRuns(payload)).toThrow("run response is invalid");
    },
  );

  it.each([
    { id: 7 },
    { runId: 7 },
    { label: {} },
    { kind: {} },
    { status: 7 },
    { detail: {} },
    { errorDetail: {} },
    { startedAt: "invalid" },
    { finishedAt: false },
    { queuedAt: Number.NaN },
    { durationMs: -1 },
    { durationMs: Number.POSITIVE_INFINITY },
    { logsAvailable: "true" },
  ])("rejects malformed run metadata: %j", (override) => {
    expect(() => normalizeRuns({ runs: [{ ...run, ...override }] })).toThrow(
      "run response is invalid",
    );
  });

  it("rejects timestamps outside the legal Date range after legacy unit conversion", () => {
    expect(() => normalizeRuns({ runs: [{ ...run, startedAt: 1e20 }] })).toThrow(
      "invalid timestamp",
    );
    expect(() =>
      normalizeRuns({ runs: [{ runId: "audio_2", status: "queued", queuedAt: 1e15 }] }),
    ).toThrow("invalid timestamp");
  });

  it("rejects an invalid total instead of hiding it behind a fallback", () => {
    expect(() => normalizeRuns({ runs: [run], total: "one" })).toThrow("run response is invalid");
  });

  it.each(["queued", "waiting_for_runtime", "rendering", "joining", "encoding"])(
    "recognizes an active progress state: %s",
    (status) => {
      expect(isRunActive(status)).toBe(true);
    },
  );

  it("orders and bounds the tail while preserving equal-timestamp order", () => {
    const response = normalizeLogs({
      entries: Array.from({ length: 302 }, (_, index) => ({
        timestamp: index,
        level: "info",
        message: `Line ${index}`,
      })).reverse(),
      truncated: false,
      historical: false,
    });
    expect(response.entries).toHaveLength(300);
    expect(response.entries[0]).toHaveProperty("timestamp", 2);
    expect(response.entries[299]).toHaveProperty("timestamp", 301);
    expect(response.truncated).toBe(true);
    expect(
      normalizeLogs({
        ...logs,
        entries: [
          { timestamp: 0, level: "info", message: "first" },
          { timestamp: 0, level: "info", message: "second" },
        ],
      }).entries.map((entry) => entry.message),
    ).toEqual(["first", "second"]);
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY, 1e20, "yesterday"])(
    "rejects malformed log timestamps: %s",
    (timestamp) => {
      expect(() =>
        normalizeLogs({
          ...logs,
          entries: [{ timestamp, level: "info", message: "Invalid" }],
        }),
      ).toThrow("invalid entry");
    },
  );

  it("rejects malformed log text and response envelopes", () => {
    expect(() =>
      normalizeLogs({
        ...logs,
        entries: [{ timestamp: 0, level: {}, message: "Invalid" }],
      }),
    ).toThrow("invalid entry");
    expect(() =>
      normalizeLogs({
        ...logs,
        entries: [{ timestamp: 0, level: "info", message: null }],
      }),
    ).toThrow("invalid entry");
    expect(() => normalizeLogs({ entries: [] })).toThrow("response is invalid");
  });
});

describe("Runs & Traces logs", () => {
  it("searches log text, filters warnings/errors, clears filters, and handles no matches", async () => {
    const entries = [
      { timestamp: 0, level: "info", message: "Started" },
      { timestamp: 1, level: "WARNING", message: "Native warning" },
      { timestamp: 2, level: "error", message: "Native failed" },
    ];
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ ...logs, entries })));
    render(
      <RunLogs runsPath={runsPath} runId="filters" status="completed" panelId="logs-filters" />,
    );
    await screen.findByText("Started");
    fireEvent.click(screen.getByRole("button", { name: "Warnings & errors" }));
    expect(screen.queryByText("Started")).not.toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    fireEvent.change(screen.getByRole("searchbox", { name: "Search run logs" }), {
      target: { value: "failed" },
    });
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    fireEvent.change(screen.getByRole("searchbox", { name: "Search run logs" }), {
      target: { value: "absent" },
    });
    expect(screen.getByText("No log entries match these filters.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy visible logs" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Download visible logs" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Clear log filters" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("copies only the visible log subset without making another request", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const fetcher = vi.fn().mockResolvedValue(Response.json(logs));
    vi.stubGlobal("fetch", fetcher);
    render(<RunLogs runsPath={runsPath} runId="copy" status="completed" panelId="logs-copy" />);
    await screen.findByText("Render started");
    fireEvent.change(screen.getByRole("searchbox", { name: "Search run logs" }), {
      target: { value: "Video ready" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Copy visible logs" }));
    expect(await screen.findByText("Copied 1 visible log entries.")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(
      formatLogText([logs.entries[0] as (typeof logs.entries)[number]]),
    );
    expect(writeText.mock.calls[0]?.[0]).not.toContain("Render started");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("reports clipboard failure and keeps the download action available", async () => {
    vi.stubGlobal("navigator", {
      clipboard: { writeText: vi.fn().mockRejectedValue(new Error("Permission denied")) },
    });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(logs)));
    render(
      <RunLogs runsPath={runsPath} runId="clipboard" status="completed" panelId="logs-clipboard" />,
    );
    await screen.findByText("Render started");
    fireEvent.click(screen.getByRole("button", { name: "Copy visible logs" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not copy logs");
    expect(screen.getByRole("button", { name: "Download visible logs" })).toBeEnabled();
  });

  it("downloads only visible logs as a local text file and releases its object URL", async () => {
    const createObjectURL = vi.fn().mockReturnValue("blob:visible-logs");
    const revokeObjectURL = vi.fn();
    vi.stubGlobal("URL", { createObjectURL, revokeObjectURL });
    let downloadName = "";
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      downloadName = this.download;
    });
    const fetcher = vi.fn().mockResolvedValue(Response.json(logs));
    vi.stubGlobal("fetch", fetcher);
    render(
      <RunLogs runsPath={runsPath} runId="run/one" status="completed" panelId="logs-download" />,
    );
    await screen.findByText("Render started");
    fireEvent.change(screen.getByRole("searchbox", { name: "Search run logs" }), {
      target: { value: "Video ready" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Download visible logs" }));
    expect(screen.getByText("Download started for 1 visible log entries.")).toBeInTheDocument();
    expect(downloadName).toBe("run_one-visible-logs.txt");
    const blob = createObjectURL.mock.calls[0]?.[0] as Blob;
    expect(blob.type).toBe("text/plain;charset=utf-8");
    const content = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.readAsText(blob);
    });
    expect(content).toContain("Video ready");
    expect(content).not.toContain("Render started");
    await waitFor(() => expect(revokeObjectURL).toHaveBeenCalledWith("blob:visible-logs"));
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("reports local download failure", async () => {
    vi.stubGlobal("URL", {
      createObjectURL: vi.fn().mockImplementation(() => {
        throw new Error("Unavailable");
      }),
    });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(logs)));
    render(
      <RunLogs
        runsPath={runsPath}
        runId="download-failed"
        status="completed"
        panelId="logs-download-failed"
      />,
    );
    await screen.findByText("Render started");
    fireEvent.click(screen.getByRole("button", { name: "Download visible logs" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Could not download logs");
  });

  it("labels a retained log snapshot after failed refresh", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(Response.json(logs))
      .mockResolvedValueOnce(new Response(null, { status: 503 }));
    vi.stubGlobal("fetch", fetcher);
    render(<RunLogs runsPath={runsPath} runId="stale" status="completed" panelId="logs-stale" />);
    await screen.findByText("Render started");
    fireEvent.click(screen.getByRole("button", { name: "Refresh logs" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("last loaded log snapshot");
    expect(screen.getByText("Render started")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Download visible logs" })).toBeEnabled();
  });

  it("keeps the expanded logs when manually refreshing the run list fails", async () => {
    let runRequests = 0;
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockImplementation((path: string) =>
          Promise.resolve(
            path.includes("/logs?")
              ? Response.json(logs)
              : ++runRequests === 1
                ? Response.json({ runs: [run] })
                : new Response(null, { status: 503 }),
          ),
        ),
    );
    renderRuns();
    fireEvent.click(await screen.findByRole("button", { name: "Show logs for Garden" }));
    await screen.findByText("Render started");
    const panel = screen.getByRole("region", { name: "Logs for run/one" });
    fireEvent.click(screen.getByRole("button", { name: "Refresh runs" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("last loaded run list");
    expect(screen.getByRole("region", { name: "Logs for run/one" })).toBe(panel);
  });

  it("reports malformed run responses as a load error instead of rendering invalid metadata", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ runs: [{ ...run, label: {} }] })),
    );
    renderRuns();
    expect(await screen.findByText("The run response is invalid.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Show logs/ })).not.toBeInTheDocument();
  });

  it("fetches logs only after accessible expansion and renders ordered lines", async () => {
    const fetcher = vi
      .fn()
      .mockImplementation((path: string) =>
        Promise.resolve(Response.json(path.includes("/logs?") ? logs : { runs: [run], total: 1 })),
      );
    vi.stubGlobal("fetch", fetcher);
    renderRuns();
    const button = await screen.findByRole("button", {
      name: "Show logs for Garden",
    });
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    await screen.findByText("Render started");
    expect(fetcher).toHaveBeenCalledWith(
      `${runsPath}/run%2Fone/logs?limit=300`,
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("listitem").map((row) => row.textContent)).toEqual([
      expect.stringContaining("Render started"),
      expect.stringContaining("Video ready"),
    ]);
    fireEvent.click(button);
    expect(screen.queryByRole("region", { name: "Logs for run/one" })).not.toBeInTheDocument();
  });

  it("does not expose logs on legacy runs without a log capability", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        Response.json({
          runs: [
            {
              runId: "audio_1",
              kind: "batch",
              status: "completed",
              startedAt: 1791864000,
              finishedAt: 1791864010,
            },
          ],
          total: 1,
        }),
      ),
    );
    renderRuns();
    await screen.findByText("batch");
    expect(screen.getByText("10s")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /logs/i })).not.toBeInTheDocument();
  });

  it("shows historical, truncated, and empty states without suggesting saved diagnostic output exists", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ entries: [], truncated: true, historical: true })),
    );
    render(<RunLogs runsPath={runsPath} runId="old" status="succeeded" panelId="logs-old" />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading logs");
    await screen.findByText("No log entries yet.");
    expect(screen.getByText(/saved run state only/)).toBeInTheDocument();
    expect(screen.getByText(/Earlier entries are omitted/)).toBeInTheDocument();
  });

  it("shows fetch errors and lets a terminal run retry manually", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValue(Response.json(logs));
    vi.stubGlobal("fetch", fetcher);
    render(<RunLogs runsPath={runsPath} runId="failed" status="failed" panelId="logs-failed" />);
    expect(await screen.findByRole("alert")).toHaveTextContent("HTTP 503");
    fireEvent.click(screen.getByRole("button", { name: "Refresh logs" }));
    await screen.findByText("Render started");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("reports malformed logs instead of crashing the panel", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        Response.json({
          ...logs,
          entries: [{ timestamp: 1e20, level: "info", message: "Invalid" }],
        }),
      ),
    );
    render(<RunLogs runsPath={runsPath} runId="invalid" status="failed" panelId="logs-invalid" />);
    expect(await screen.findByRole("alert")).toHaveTextContent("invalid entry");
  });

  it("polls only the expanded active run and fetches a final tail once on completion", async () => {
    vi.useFakeTimers();
    const fetcher = vi.fn().mockImplementation(() => Promise.resolve(Response.json(logs)));
    vi.stubGlobal("fetch", fetcher);
    let view: ReturnType<typeof render> | undefined;
    await act(async () => {
      view = render(
        <RunLogs runsPath={runsPath} runId="active" status="rendering" panelId="logs-active" />,
      );
    });
    expect(fetcher).toHaveBeenCalledTimes(1);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });
    expect(fetcher).toHaveBeenCalledTimes(2);
    await act(async () => {
      view?.rerender(
        <RunLogs runsPath={runsPath} runId="active" status="completed" panelId="logs-active" />,
      );
    });
    expect(fetcher).toHaveBeenCalledTimes(3);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10000);
    });
    expect(fetcher).toHaveBeenCalledTimes(3);
  });

  it("aborts outstanding requests when collapsed and never polls a terminal run", async () => {
    vi.useFakeTimers();
    const fetcher = vi.fn().mockResolvedValue(Response.json(logs));
    vi.stubGlobal("fetch", fetcher);
    let view: ReturnType<typeof render> | undefined;
    await act(async () => {
      view = render(
        <RunLogs runsPath={runsPath} runId="complete" status="succeeded" panelId="logs-complete" />,
      );
    });
    const options = fetcher.mock.calls[0]?.[1] as RequestInit;
    const signal = options.signal as AbortSignal;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10000);
    });
    expect(fetcher).toHaveBeenCalledTimes(1);
    view?.unmount();
    expect(signal.aborted).toBe(true);
  });

  it("switches the selected log tail without retaining the prior panel", async () => {
    const second = { ...run, id: "run_two", label: "Ocean", status: "running" };
    const fetcher = vi
      .fn()
      .mockImplementation((path: string) =>
        Promise.resolve(
          Response.json(path.includes("/logs?") ? logs : { runs: [run, second], total: 2 }),
        ),
      );
    vi.stubGlobal("fetch", fetcher);
    renderRuns();
    fireEvent.click(await screen.findByRole("button", { name: "Show logs for Garden" }));
    await screen.findByRole("region", { name: "Logs for run/one" });
    fireEvent.click(screen.getByRole("button", { name: "Show logs for Ocean" }));
    await screen.findByRole("region", { name: "Logs for run_two" });
    expect(screen.queryByRole("region", { name: "Logs for run/one" })).not.toBeInTheDocument();
    await waitFor(() =>
      expect(fetcher).toHaveBeenCalledWith(
        `${runsPath}/run_two/logs?limit=300`,
        expect.any(Object),
      ),
    );
  });
});
