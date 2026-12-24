import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import type { Take } from "../../src/services/takes_client";
import type { CreateRunRequest, PrebuiltSegment } from "../../src/services/types";
import type { RecipeUiProps } from "../../src/views/recipe/recipe.ui";
import { installStorage } from "./helpers/memory_storage";

vi.mock("../../src/views/recipe/recipe.ui", () => ({
  RecipeUi: (props: RecipeUiProps) => (
    <>
      {props.scriptSection}
      {props.quickActions}
      {props.performanceSection}
      {props.hero}
    </>
  ),
}));

import {
  dispatchAudioDeleted,
  dispatchTriggerGenerate,
} from "../../src/views/recipe/lib/run_events";
import { RecipeView } from "../../src/views/recipe/recipe.view";

vi.setConfig({ testTimeout: 15_000 });

const STORY = "One is calm.\n\nTwo is tense.\n\nThree is loud.";
const PHRASES = ["One is calm.", "Two is tense.", "Three is loud."];
const VOICE = {
  voiceAssetId: "voice-1",
  displayName: "Danielle",
  kind: "speaker",
  isActive: true,
  audioArtifactRef: "blob/danielle",
};

interface ServerRun {
  segments: PrebuiltSegment[];
  finished: number;
}

/** Stores takes the way the back end does: one per finished segment with a line id. */
class FakeServer {
  readonly requests: CreateRunRequest[] = [];
  readonly exports: string[][] = [];
  readonly runs = new Map<string, ServerRun>();
  readonly streams = new Map<string, (name: string, data: unknown) => void>();
  takes: Take[] = [];
  areTakesDown = false;
  overrides: string;

  constructor(meta: Record<string, unknown>) {
    this.overrides = JSON.stringify({ __recipe: { editorMode: "storyboard", ...meta } });
  }

  answer(url: string, init?: RequestInit): unknown {
    if (url.includes("/voice-assets?")) return { voiceAssets: [VOICE] };
    if (url.includes("/presets")) return { presets: [] };
    if (url.endsWith("/engine-settings")) return { modelFamily: "indextts-2" };
    if (url.endsWith("/runtime/health")) return { badge: "ready", workersActive: 1 };
    if (url.endsWith("/takes")) return { takes: this.takes };
    if (url.endsWith("/scene-exports")) return this.exportScene(String(init?.body));
    if (url.endsWith("/runs") && init?.method === "POST") return this.createRun(String(init.body));
    if (/\/deployments\/dep-1$/.test(url)) return this.deployment(init);
    return { runs: [], artifacts: [] };
  }

  deployment(init?: RequestInit): unknown {
    if (init?.method === "PATCH") {
      const patch = JSON.parse(String(init.body)) as { defaultGenerationOverrides: unknown };
      this.overrides = JSON.stringify(patch.defaultGenerationOverrides);
    }
    return {
      deploymentId: "dep-1",
      defaultOutputFormat: "mp3",
      defaultSpeedFactor: 1,
      defaultGenerationOverridesJson: this.overrides,
    };
  }

  private createRun(body: string): unknown {
    const request = JSON.parse(body) as CreateRunRequest;
    this.requests.push(request);
    const runId = `run-${this.requests.length}`;
    this.runs.set(runId, { segments: request.prebuiltSegments ?? [], finished: 0 });
    return { runId, queuePosition: 0 };
  }

  private exportScene(body: string): unknown {
    const { utteranceIds } = JSON.parse(body) as { utteranceIds: string[] };
    this.exports.push(utteranceIds);
    return { exportId: `scene-${this.exports.length}`, lineCount: utteranceIds.length };
  }

  /** Finishes the next segment of a run and reports it like the progress stream. */
  finishSegment(runId: string): void {
    const run = this.runs.get(runId) as ServerRun;
    const segment = run.segments[run.finished] as PrebuiltSegment;
    run.finished += 1;
    const utteranceId = `${runId}-u${run.finished}`;
    this.takes = [
      {
        utteranceId,
        lineId: segment.line_id as string,
        text: segment.text,
        seed: segment.seed ?? null,
        inputs: segment.inputs ?? null,
        durationMs: 500,
        finishedAt: this.takes.length,
        edited: false,
      },
      ...this.takes,
    ];
    this.streams.get(runId)?.("segment_completed", {
      type: "segment_completed",
      runId,
      utteranceId,
      globalIndex: run.finished,
      durationMs: 500,
    });
  }
}

let server: FakeServer;

function castAll(): unknown[] {
  return PHRASES.map((phrase, index) => ({
    id: `line-${index + 1}`,
    anchor: {
      kind: "placed",
      start: STORY.indexOf(phrase),
      end: STORY.indexOf(phrase) + phrase.length,
    },
    voiceId: "voice-1",
    emotion: "",
    seed: index + 1,
    keptTakeId: null,
  }));
}

function openPage(): { unmount: () => void } {
  const router = createMemoryRouter(
    [
      {
        path: "/",
        loader: () => ({ deployment: server.deployment(), mappings: [], runs: [] }),
        element: <RecipeView />,
      },
    ],
    { initialEntries: ["/"] },
  );
  return render(<RouterProvider router={router} />);
}

function card(label: string): HTMLElement {
  return screen.getByRole("button", { name: new RegExp(`Danielle ${label} `) });
}

function generateButton(name: RegExp | string): Promise<HTMLButtonElement> {
  return screen.findByRole<HTMLButtonElement>("button", { name }, { timeout: 5000 });
}

async function press(button: HTMLElement): Promise<void> {
  await act(async () => button.click());
}

async function finishRun(runId: string): Promise<void> {
  await waitFor(() => expect(server.streams.has(runId)).toBe(true));
  const count = server.runs.get(runId)?.segments.length ?? 0;
  for (let index = 0; index < count; index += 1) {
    await act(async () => server.finishSegment(runId));
  }
}

function editStory(next: string): void {
  fireEvent.click(screen.getByRole("button", { name: "Edit text" }));
  const box = screen.getByRole("textbox", { name: "Storyboard script text" });
  fireEvent.change(box, { target: { value: next } });
  fireEvent.click(screen.getByRole("button", { name: "Done" }));
}

function sentText(request: number): string[] {
  return (server.requests[request]?.prebuiltSegments ?? []).map((segment) => segment.text);
}

async function renderEverything(): Promise<void> {
  openPage();
  await press(await generateButton(/Generate 3 lines/));
  await finishRun("run-1");
  await generateButton(/Every line is up to date/);
}

beforeEach(() => {
  installStorage();
  server = new FakeServer({ storyText: STORY, lines: castAll() });
  vi.stubGlobal(
    "EventSource",
    class {
      private readonly runId: string;
      private readonly listeners = new Map<string, (event: { data: string }) => void>();
      constructor(url: string) {
        this.runId = /\/runs\/([^/]+)\/progress/.exec(url)?.[1] ?? "";
        server.streams.set(this.runId, (name, data) =>
          this.listeners.get(name)?.({ data: JSON.stringify(data) }),
        );
      }
      addEventListener(name: string, listener: (event: { data: string }) => void): void {
        this.listeners.set(name, listener);
      }
      close(): void {
        server.streams.delete(this.runId);
      }
    },
  );
  vi.stubGlobal(
    "Request",
    class {
      method = "GET";
      headers = new Headers();
      constructor(
        readonly url: string,
        readonly init: { signal: AbortSignal },
      ) {}
      get signal(): AbortSignal {
        return this.init.signal;
      }
    },
  );
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      if (server.areTakesDown && url.endsWith("/takes")) {
        return new Response(JSON.stringify({ message: "down" }), { status: 503 });
      }
      return new Response(JSON.stringify(server.answer(url, init) ?? {}));
    }),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("rendering only what changed", () => {
  it("keeps finished lines on the board and has nothing left to generate", async () => {
    await renderEverything();
    expect(sentText(0)).toEqual(PHRASES);
    for (const label of ["SEG-001", "SEG-002", "SEG-003"]) {
      expect(within(card(label)).getByText("Ready")).toBeTruthy();
    }
    expect((await generateButton(/Every line is up to date/)).disabled).toBe(true);
  });

  it("sends only the edited line, and nothing once the edit is undone", async () => {
    await renderEverything();
    editStory(STORY.replace("tense", "furious"));
    expect(within(card("SEG-002")).getByText("Changed")).toBeTruthy();
    await generateButton(/Generate 1 line$/);
    editStory(STORY);
    await generateButton(/Every line is up to date/);

    editStory(STORY.replace("tense", "furious"));
    await press(await generateButton(/Generate 1 line$/));
    await finishRun("run-2");
    expect(sentText(1)).toEqual(["Two is furious."]);
    await generateButton(/Every line is up to date/);
  });

  it("marks every line changed when a setting that affects sound changes", async () => {
    await renderEverything();
    fireEvent.change(screen.getByLabelText("Temperature"), { target: { value: "0.5" } });
    await generateButton(/Generate 3 lines/);
  });

  it("keeps a render whose line was edited meanwhile, but still calls the line changed", async () => {
    openPage();
    await press(await generateButton(/Generate 3 lines/));
    await waitFor(() => expect(server.streams.has("run-1")).toBe(true));
    editStory(STORY.replace("calm", "quiet"));
    await finishRun("run-1");
    await generateButton(/Generate 1 line$/);
    const edited = card("SEG-001");
    expect(within(edited).getByText("Changed")).toBeTruthy();
    expect(within(edited).getByText(/Take 1 of 1 · outdated/)).toBeTruthy();
  });

  it("remembers finished lines after a reload", async () => {
    await renderEverything();
    await waitFor(() => expect(server.overrides).toContain("line-1"));
    cleanup();
    openPage();
    await generateButton(/Every line is up to date/);
  });

  it("does not offer to render while finished lines are unknown", async () => {
    server.areTakesDown = true;
    openPage();
    const button = await generateButton(/Checking finished lines/);
    expect(button.disabled).toBe(true);
    expect(within(card("SEG-001")).getByText("Checking")).toBeTruthy();
  });
});

describe("finished lines that are not listed yet", () => {
  it("cannot be rendered again while their takes fail to load", async () => {
    openPage();
    await press(await generateButton(/Generate 3 lines/));
    await waitFor(() => expect(server.streams.has("run-1")).toBe(true));
    server.areTakesDown = true;
    await finishRun("run-1");
    const button = await generateButton(/Checking finished lines/);
    expect(button.disabled).toBe(true);
    await act(async () => dispatchTriggerGenerate());
    expect(server.requests).toHaveLength(1);
    server.areTakesDown = false;
    await generateButton(/Every line is up to date/);
  });

  it("need rendering again once their audio is deleted", async () => {
    await renderEverything();
    server.takes = server.takes.filter((take) => take.lineId !== "line-2");
    await act(async () => dispatchAudioDeleted());
    await generateButton(/Generate 1 line$/);
    expect(within(card("SEG-002")).getByText("Not rendered")).toBeTruthy();
  });
});

describe("takes", () => {
  it("renders three readings of one line with three seeds and keeps the pinned one", async () => {
    await renderEverything();
    const first = () => within(card("SEG-001"));
    await press(first().getByRole("button", { name: "3 takes of SEG-001" }));
    await finishRun("run-2");
    const segments = server.requests[1]?.prebuiltSegments ?? [];
    expect(sentText(1)).toEqual([PHRASES[0], PHRASES[0], PHRASES[0]]);
    expect(segments.every((segment) => segment.line_id === "line-1")).toBe(true);
    expect(new Set(segments.map((segment) => segment.seed)).size).toBe(3);
    expect(await first().findByText("Take 4 of 4")).toBeTruthy();

    fireEvent.click(first().getByRole("button", { name: "Previous take" }));
    expect(first().getByText("Take 3 of 4")).toBeTruthy();
    fireEvent.click(first().getByRole("button", { name: "Keep" }));
    expect(first().getByRole("button", { name: "Kept" })).toBeTruthy();
    await waitFor(() => expect(server.overrides).toContain('"keptTakeId":"run-2-u2"'), {
      timeout: 3000,
    });

    await press(first().getByRole("button", { name: "Retake SEG-001" }));
    await finishRun("run-3");
    expect(await first().findByText("Take 3 of 5")).toBeTruthy();
    await generateButton(/Every line is up to date/);
  });

  it("plays the take being tried without keeping it", async () => {
    const play = vi.spyOn(window.HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    await renderEverything();
    await press(within(card("SEG-002")).getByRole("button", { name: "Retake SEG-002" }));
    await finishRun("run-2");
    const second = () => within(card("SEG-002"));
    await second().findByText("Take 2 of 2");
    fireEvent.click(second().getByRole("button", { name: "Previous take" }));
    fireEvent.click(second().getByRole("button", { name: "Preview audio" }));
    expect(document.querySelector("audio")?.getAttribute("src")).toContain("/artifacts/run-1-u2/");
    expect(server.overrides).not.toContain("run-1-u2");
    play.mockRestore();
  });

  it("goes back to the chosen take once a newer one replaces it", async () => {
    await renderEverything();
    const first = () => within(card("SEG-001"));
    await press(first().getByRole("button", { name: "Retake SEG-001" }));
    await finishRun("run-2");
    await first().findByText("Take 2 of 2");
    fireEvent.click(first().getByRole("button", { name: "Previous take" }));
    editStory(STORY.replace("calm", "quiet"));
    await press(await generateButton(/Generate 1 line$/));
    await finishRun("run-3");
    expect(await first().findByText("Take 3 of 3")).toBeTruthy();
  });

  it("makes a new export once the takes were read again", async () => {
    await renderEverything();
    const offer = () => press(screen.getByRole("button", { name: "Use as video narration" }));
    await offer();
    await offer();
    expect(server.exports).toHaveLength(1);
    await act(async () => dispatchAudioDeleted());
    await offer();
    await waitFor(() => expect(server.exports).toHaveLength(2));
  });

  it("exports the chosen take of every line in script order, across runs", async () => {
    await renderEverything();
    await press(within(card("SEG-001")).getByRole("button", { name: "Retake SEG-001" }));
    await finishRun("run-2");
    await within(card("SEG-001")).findByText("Take 2 of 2");
    await press(screen.getByRole("button", { name: "Use as video narration" }));
    await waitFor(() => expect(server.exports).toEqual([["run-2-u1", "run-1-u2", "run-1-u3"]]));
    const handoff = localStorage.getItem("nexus:handoff:narration-bundle.v1") ?? "{}";
    expect((JSON.parse(handoff) as { url: string }).url).toContain("/exports/scene-1/download");
    expect(await screen.findByText(/Ready. Open the video editor/)).toBeTruthy();
  });

  it("cannot export a scene while a line has no audio", async () => {
    openPage();
    await press(await generateButton(/Generate 3 lines/));
    await waitFor(() => expect(server.streams.has("run-1")).toBe(true));
    await act(async () => server.finishSegment("run-1"));
    expect(await screen.findByText("2 lines without audio yet")).toBeTruthy();
    const download = screen.getByRole<HTMLButtonElement>("button", { name: "Download scene" });
    expect(download.disabled).toBe(true);
  });
});
