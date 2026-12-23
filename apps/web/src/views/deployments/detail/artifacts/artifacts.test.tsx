import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SWRConfig } from "swr";
import { type ArtifactsUIProps, ArtifactsUI } from "./artifacts.ui";
import { ArtifactsView } from "./artifacts.view";
import { normalizeArtifacts } from "./artifacts.data";

const legacy = {
  utteranceId: "utterance_1",
  runId: "run_1",
  globalIndex: 1,
  characterDisplay: "Narrator",
  text: "A line of dialogue.",
  outputFormat: "wav",
  durationMs: 2300,
  finishedAt: 1791864000,
  filename: "0001_Narrator.wav",
  edited: true,
};
const video = {
  id: "video/1",
  runId: "run_2",
  label: "Garden",
  description: "A garden in the wind.",
  mediaType: "video/mp4",
  outputFormat: "mp4",
  durationMs: 5000,
  finishedAt: 1791864000,
  filename: "garden.mp4",
  edited: false,
};

function uiProps(overrides: Partial<ArtifactsUIProps> = {}): ArtifactsUIProps {
  return {
    artifacts: normalizeArtifacts({ artifacts: [video], total: 1 }).artifacts,
    loading: false,
    error: null,
    playingId: null,
    selected: new Set(),
    onPlayToggle: vi.fn(),
    onDelete: vi.fn(),
    onDeleteAll: vi.fn(),
    onDownloadZip: vi.fn(),
    onToggleSelect: vi.fn(),
    onSelectAll: vi.fn(),
    onClearSelection: vi.fn(),
    onDeleteSelected: vi.fn(),
    onDownloadSelected: vi.fn(),
    buildDownloadUrl: (id) => `/outputs/${encodeURIComponent(id)}/download`,
    ...overrides,
  };
}

function renderView() {
  return render(
    <SWRConfig
      value={{
        provider: () => new Map(),
        dedupingInterval: 0,
        shouldRetryOnError: false,
      }}
    >
      <ArtifactsView extensionId="ext/one" deploymentId="deployment two" />
    </SWRConfig>,
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("artifact contracts", () => {
  it("normalizes legacy audio metadata and keeps existing operations enabled", () => {
    const response = normalizeArtifacts({ artifacts: [legacy], total: 1 });
    expect(response).toMatchObject({ canDelete: true, canExportZip: true });
    expect(response.artifacts[0]).toMatchObject({
      id: "utterance_1",
      index: 1,
      label: "Narrator",
      description: legacy.text,
      mediaType: "audio/wav",
      edited: true,
    });
  });

  it("preserves generic video metadata and explicit read-only capabilities", () => {
    const response = normalizeArtifacts({
      artifacts: [video],
      total: 1,
      canDelete: false,
      canExportZip: false,
    });
    expect(response).toMatchObject({ canDelete: false, canExportZip: false });
    expect(response.artifacts[0]).toMatchObject({ ...video, index: null });
  });

  it("rejects outputs without an ID", () => {
    expect(() =>
      normalizeArtifacts({
        artifacts: [{ ...legacy, utteranceId: undefined }],
        total: 1,
      }),
    ).toThrow("missing its ID");
  });

  it.each([null, {}, { artifacts: null }, { artifacts: {} }, { artifacts: [null] }])(
    "rejects a malformed artifact envelope: %j",
    (payload) => {
      expect(() => normalizeArtifacts(payload)).toThrow("artifact response is invalid");
    },
  );

  it.each([
    { id: 7 },
    { runId: 7 },
    { mediaType: 7 },
    { mediaType: "invalid" },
    { label: {} },
    { description: {} },
    { filename: 7 },
    { outputFormat: {} },
    { durationMs: -1 },
    { durationMs: Number.POSITIVE_INFINITY },
    { finishedAt: 1e20 },
    { finishedAt: "2026-10-13" },
    { edited: "true" },
  ])("rejects malformed artifact metadata: %j", (override) => {
    expect(() => normalizeArtifacts({ artifacts: [{ ...video, ...override }] })).toThrow(
      "artifact response is invalid",
    );
  });

  it.each([{ canDelete: "false" }, { canExportZip: 1 }, { total: -1 }])(
    "rejects malformed artifact capabilities or counts: %j",
    (override) => {
      expect(() => normalizeArtifacts({ artifacts: [video], ...override })).toThrow(
        "artifact response is invalid",
      );
    },
  );

  it("keeps optional legacy metadata absent and falls back to the available row count", () => {
    const response = normalizeArtifacts({
      artifacts: [
        {
          utteranceId: "legacy_minimal",
          runId: "run_1",
          filename: "audio.wav",
          outputFormat: "wav",
        },
      ],
    });
    expect(response.total).toBe(1);
    expect(response.artifacts[0]).toMatchObject({
      label: "audio.wav",
      description: "",
      durationMs: null,
      finishedAt: null,
      edited: false,
    });
  });
});

describe("artifact controls", () => {
  it.each(["garden.mp4", "GARDEN", "in the wind", "run_2"])(
    "searches artifact metadata: %s",
    (query) => {
      const other = {
        ...video,
        id: "ocean",
        label: "Ocean",
        filename: "ocean.mp4",
        description: "Blue waves",
        runId: "run_ocean",
      };
      render(
        <ArtifactsUI
          {...uiProps({ artifacts: normalizeArtifacts({ artifacts: [video, other] }).artifacts })}
        />,
      );
      fireEvent.change(screen.getByRole("searchbox", { name: "Search artifacts" }), {
        target: { value: query },
      });
      expect(screen.getByText("Garden")).toBeInTheDocument();
      expect(screen.queryByText("Ocean")).not.toBeInTheDocument();
      expect(screen.getByText("1 of 2 shown")).toBeInTheDocument();
    },
  );

  it("shows a no-match state and clears the artifact search", () => {
    render(<ArtifactsUI {...uiProps({ canDelete: false, canExportZip: false })} />);
    fireEvent.change(screen.getByRole("searchbox", { name: "Search artifacts" }), {
      target: { value: "absent" },
    });
    expect(screen.getByText(/No artifacts match this search/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Delete|ZIP/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear artifact search" }));
    expect(screen.getByText("Garden")).toBeInTheDocument();
  });

  it("keeps selection across hidden rows and selects the unfiltered list", async () => {
    const other = {
      ...legacy,
      utteranceId: "utterance_2",
      characterDisplay: "Ocean",
      filename: "ocean.wav",
      text: "Blue waves",
    };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ artifacts: [legacy, other] })),
    );
    renderView();
    await screen.findByText("Narrator");
    fireEvent.change(screen.getByRole("searchbox", { name: "Search artifacts" }), {
      target: { value: "Narrator" },
    });
    fireEvent.click(screen.getByRole("checkbox", { name: "Select all artifacts" }));
    expect(
      screen.getByText("Bulk actions include artifacts outside this search."),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear artifact search" }));
    expect(
      screen.getByRole("checkbox", { name: `Select artifact ${legacy.filename}` }),
    ).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Select artifact ocean.wav" })).toBeChecked();
  });

  it("restores the mixed select-all state when a no-match search remounts the table", async () => {
    const other = {
      ...legacy,
      utteranceId: "utterance_2",
      characterDisplay: "Ocean",
      filename: "ocean.wav",
    };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ artifacts: [legacy, other] })),
    );
    renderView();
    await screen.findByText("Narrator");
    fireEvent.click(screen.getByRole("checkbox", { name: `Select artifact ${legacy.filename}` }));
    const original = screen.getByRole("checkbox", { name: "Clear partial selection" });
    expect(original).toHaveProperty("indeterminate", true);
    fireEvent.change(screen.getByRole("searchbox", { name: "Search artifacts" }), {
      target: { value: "absent" },
    });
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear artifact search" }));
    const restored = screen.getByRole("checkbox", { name: "Clear partial selection" });
    expect(restored).not.toBe(original);
    expect(restored).toHaveProperty("indeterminate", true);
    expect(
      screen.getByRole("checkbox", { name: `Select artifact ${legacy.filename}` }),
    ).toBeChecked();
    fireEvent.click(restored);
    expect(screen.getByRole("checkbox", { name: "Select all artifacts" })).toHaveProperty(
      "indeterminate",
      false,
    );
  });

  it("retains the selected artifact and player on failed refresh, then retries", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(Response.json({ artifacts: [legacy] }))
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(Response.json({ artifacts: [legacy] }));
    vi.stubGlobal("fetch", fetcher);
    renderView();
    await screen.findByText("Narrator");
    fireEvent.click(screen.getByRole("button", { name: "Play artifact" }));
    const player = screen.getByLabelText("Audio Narrator");
    fireEvent.click(screen.getByRole("checkbox", { name: `Select artifact ${legacy.filename}` }));
    fireEvent.click(screen.getByRole("button", { name: "Refresh artifacts" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("HTTP 503");
    expect(screen.getByText(/last loaded artifact list/)).toBeInTheDocument();
    expect(screen.getByLabelText("Audio Narrator")).toBe(player);
    expect(
      screen.getByRole("checkbox", { name: `Select artifact ${legacy.filename}` }),
    ).toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "Refresh artifacts" }));
    await waitFor(() => expect(screen.queryByRole("alert")).not.toBeInTheDocument());
    expect(screen.getByLabelText("Audio Narrator")).toBe(player);
    expect(fetcher).toHaveBeenCalledTimes(3);
  });

  it("offers a working manual retry after an initial artifact fetch error", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(
        Response.json({ artifacts: [video], canDelete: false, canExportZip: false }),
      );
    vi.stubGlobal("fetch", fetcher);
    renderView();
    await screen.findByRole("alert");
    expect(screen.queryByText(/last loaded artifact list/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Refresh artifacts" }));
    await screen.findByText("Garden");
    expect(screen.queryByRole("button", { name: /Delete|ZIP/ })).not.toBeInTheDocument();
  });

  it("reports malformed responses as a load error instead of rendering invalid metadata", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ artifacts: [{ ...video, label: {} }] })),
    );
    renderView();
    expect(await screen.findByText("The artifact response is invalid.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Play artifact" })).not.toBeInTheDocument();
  });

  it("plays and downloads scoped videos without unsupported bulk or delete controls", async () => {
    const fetcher = vi.fn().mockResolvedValue(
      Response.json({
        artifacts: [video],
        total: 1,
        canDelete: false,
        canExportZip: false,
      }),
    );
    vi.stubGlobal("fetch", fetcher);
    renderView();
    await screen.findByText("Garden");
    expect(fetcher).toHaveBeenCalledWith(
      "/api/v1/extensions/ext%2Fone/deployments/deployment%20two/artifacts",
      expect.any(Object),
    );
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /delete/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /zip/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Play artifact" }));
    const player = screen.getByLabelText("Video Garden");
    expect(player.tagName).toBe("VIDEO");
    expect(player).toHaveAttribute("controls");
    expect(player).toHaveAttribute(
      "src",
      "/api/v1/extensions/ext%2Fone/deployments/deployment%20two/artifacts/video%2F1/download",
    );
    expect(screen.getByRole("link", { name: "Download artifact" })).toHaveAttribute(
      "download",
      "garden.mp4",
    );
    fireEvent.click(screen.getByRole("button", { name: "Hide player" }));
    expect(screen.queryByLabelText("Video Garden")).not.toBeInTheDocument();
  });

  it("keeps legacy audio playback, selection, and deletion working", async () => {
    const fetcher = vi
      .fn()
      .mockImplementation((_path: string, options?: RequestInit) =>
        Promise.resolve(
          options?.method === "DELETE"
            ? new Response(null, { status: 204 })
            : Response.json({ artifacts: [legacy], total: 1 }),
        ),
      );
    vi.stubGlobal("fetch", fetcher);
    renderView();
    await screen.findByText("Narrator");
    fireEvent.click(screen.getByRole("button", { name: "Play artifact" }));
    expect(screen.getByLabelText("Audio Narrator").tagName).toBe("AUDIO");
    fireEvent.click(screen.getByLabelText(`Select artifact ${legacy.filename}`));
    expect(screen.getByRole("button", { name: "Download selected" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Delete selected" })).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Delete artifact" }));
    await waitFor(() =>
      expect(fetcher).toHaveBeenCalledWith(
        "/api/v1/extensions/ext%2Fone/deployments/deployment%20two/artifacts/utterance_1",
        { method: "DELETE" },
      ),
    );
  });

  it("renders audio-only capabilities independently", () => {
    render(<ArtifactsUI {...uiProps({ canDelete: false, canExportZip: true })} />);
    expect(screen.getByRole("button", { name: "Download as ZIP" })).toBeEnabled();
    expect(screen.getAllByRole("checkbox")).toHaveLength(2);
    expect(screen.queryByRole("button", { name: /delete/i })).not.toBeInTheDocument();
  });

  it("refreshes the artifact list after newly completed output arrives", async () => {
    vi.useFakeTimers();
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(
        Response.json({
          artifacts: [],
          total: 0,
          canDelete: false,
          canExportZip: false,
        }),
      )
      .mockResolvedValue(
        Response.json({
          artifacts: [video],
          total: 1,
          canDelete: false,
          canExportZip: false,
        }),
      );
    vi.stubGlobal("fetch", fetcher);
    await act(async () => {
      renderView();
    });
    expect(screen.getByText(/No artifacts yet/)).toBeInTheDocument();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000);
    });
    expect(screen.getByText("Garden")).toBeInTheDocument();
  });
});
