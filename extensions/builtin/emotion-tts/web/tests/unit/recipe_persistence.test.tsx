import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { StrictMode } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import type { Deployment } from "../../src/services/deployments_client";
import type { CreateRunRequest } from "../../src/services/types";
import type { RecipeUiProps } from "../../src/views/recipe/recipe.ui";
import { installStorage } from "./helpers/memory_storage";

vi.mock("../../src/views/recipe/recipe.ui", () => ({
  RecipeUi: (props: RecipeUiProps) => (
    <>
      {props.hero}
      {props.scriptSection}
      {props.quickActions}
      {props.performanceSection}
    </>
  ),
}));

import { SAVE_RETRY_MS } from "../../src/views/recipe/hooks/use_recipe_draft";
import { dispatchTriggerGenerate } from "../../src/views/recipe/lib/run_events";
import { RecipeView } from "../../src/views/recipe/recipe.view";

vi.setConfig({ testTimeout: 15_000 });

const FIRST_RENDER_TIMEOUT_MS = 5000;
const DRAFT_KEY = "emotion-tts.draft.dep-1";
const PRESET = {
  presetId: "happy-1",
  presetName: "Happy",
  vector: [1, 0, 0, 0, 0, 0, 0, 0],
  updatedAt: 1,
};
const VOICE = { voiceAssetId: "voice-1", displayName: "Danielle", kind: "speaker", isActive: true };

type StoredDeployment = Pick<
  Deployment,
  "deploymentId" | "defaultOutputFormat" | "defaultSpeedFactor" | "defaultGenerationOverridesJson"
>;

let storage: Storage;
let deployments: Map<string, StoredDeployment>;
let patches: string[];
let created: CreateRunRequest[];
let isSaveBroken: boolean;
let rejectedSaves: number;

function addDeployment(deploymentId: string, meta: Record<string, unknown> = {}): void {
  deployments.set(deploymentId, {
    deploymentId,
    defaultOutputFormat: "mp3",
    defaultSpeedFactor: 1,
    defaultGenerationOverridesJson: JSON.stringify({
      __recipe: { editorMode: "quick", ...meta },
    }),
  });
}

function savedMeta(deploymentId = "dep-1"): Record<string, unknown> {
  const json = deployments.get(deploymentId)?.defaultGenerationOverridesJson ?? "{}";
  return (JSON.parse(json) as { __recipe: Record<string, unknown> }).__recipe;
}

function patchDeployment(deploymentId: string, body: string): StoredDeployment {
  const patch = JSON.parse(body) as Record<string, unknown>;
  const next = {
    ...(deployments.get(deploymentId) as StoredDeployment),
    defaultOutputFormat: patch.defaultOutputFormat as string,
    defaultSpeedFactor: patch.defaultSpeedFactor as number,
    defaultGenerationOverridesJson: JSON.stringify(patch.defaultGenerationOverrides),
  };
  deployments.set(deploymentId, next);
  patches.push(deploymentId);
  return next;
}

function respond(url: string, init?: RequestInit): unknown {
  const deploymentId = /\/deployments\/([^/?]+)$/.exec(url)?.[1];
  if (deploymentId && init?.method === "PATCH") {
    return patchDeployment(deploymentId, String(init.body));
  }
  if (deploymentId) {
    return deployments.get(deploymentId);
  }
  if (url.includes("/voice-assets?")) return { voiceAssets: [VOICE] };
  if (url.includes("/presets")) return { presets: [PRESET] };
  if (url.endsWith("/engine-settings")) return { modelFamily: "indextts-2" };
  if (url.endsWith("/runtime/health")) return { badge: "ready", workersActive: 1 };
  if (url.endsWith("/runs") && init?.method === "POST") {
    created.push(JSON.parse(String(init.body)) as CreateRunRequest);
    return { runId: "run-1" };
  }
  return { runs: [], artifacts: [] };
}

function openPage(deploymentId = "dep-1") {
  const router = createMemoryRouter(
    [
      {
        path: "/:id",
        loader: ({ params }) => ({
          deployment: { ...deployments.get(params.id as string) },
          mappings: [],
          runs: [],
        }),
        element: <RecipeView />,
      },
    ],
    { initialEntries: [`/${deploymentId}`] },
  );
  return { router, ...render(<RouterProvider router={router} />, { wrapper: StrictMode }) };
}

function scriptBox(): Promise<HTMLTextAreaElement> {
  return screen.findByPlaceholderText<HTMLTextAreaElement>(
    /Type or paste plain text/,
    {},
    { timeout: FIRST_RENDER_TIMEOUT_MS },
  );
}

async function type(text: string): Promise<void> {
  fireEvent.change(await scriptBox(), { target: { value: text } });
}

async function waitForSave(expected: Record<string, unknown>): Promise<void> {
  await waitFor(() => expect(savedMeta()).toMatchObject(expected), { timeout: 3000 });
}

/** A tab close: nothing the page does afterwards reaches the server. */
async function killPage(page: { unmount: () => void }): Promise<void> {
  isSaveBroken = true;
  const before = rejectedSaves;
  page.unmount();
  await waitFor(() => expect(rejectedSaves).toBe(before + 1));
}

beforeEach(() => {
  storage = installStorage();
  deployments = new Map();
  addDeployment("dep-1");
  patches = [];
  created = [];
  isSaveBroken = false;
  rejectedSaves = 0;
  vi.stubGlobal(
    "EventSource",
    class {
      addEventListener(): void {}
      close(): void {}
    },
  );
  // Node's Request rejects jsdom's AbortSignal, which would block route loaders.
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
      if (isSaveBroken && init?.method === "PATCH") {
        rejectedSaves += 1;
        return new Response(JSON.stringify({ message: "disk full" }), { status: 500 });
      }
      return new Response(JSON.stringify(respond(url, init) ?? {}));
    }),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("recipe drafts", () => {
  it("restores an edit made just before the page closed and then saves it", async () => {
    const page = openPage();
    await type("The last words");
    await killPage(page);
    expect(savedMeta().script).toBeUndefined();

    isSaveBroken = false;
    openPage();
    expect((await scriptBox()).value).toBe("The last words");
    expect(await screen.findByText("Unsaved edits restored")).toBeTruthy();
    await waitForSave({ script: "The last words" });
    await waitFor(() => expect(storage.getItem(DRAFT_KEY)).toBeNull());
  });

  it("saves script and performance to the server and reloads them without a cue", async () => {
    const page = openPage();
    await type("Hello.");
    fireEvent.change(screen.getByRole("slider", { name: "Intensity" }), {
      target: { value: "0.35" },
    });
    await waitForSave({ script: "Hello.", performance: { intensity: 0.35 } });
    page.unmount();
    storage.clear();

    openPage();
    expect((await scriptBox()).value).toBe("Hello.");
    expect(screen.getByRole<HTMLInputElement>("slider", { name: "Intensity" }).value).toBe("0.35");
    expect(screen.queryByText("Unsaved edits restored")).toBeNull();
  });

  it("saves the pending edit at once when the user navigates away", async () => {
    const page = openPage();
    await type("Quick exit");
    page.unmount();
    await waitForSave({ script: "Quick exit" });
  });

  it("shows an edit whose save lands while the user is already coming back", async () => {
    const page = openPage();
    await type("In flight");
    const staleCopy = { ...deployments.get("dep-1") } as StoredDeployment;
    page.unmount();
    await waitForSave({ script: "In flight" });
    const latest = deployments.get("dep-1") as StoredDeployment;
    deployments.set("dep-1", staleCopy);
    openPage();
    await scriptBox();
    deployments.set("dep-1", latest);
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await waitFor(async () => expect((await scriptBox()).value).toBe("In flight"));
  });

  it("prefers a server copy that is newer than the draft", async () => {
    const page = openPage();
    await type("Old draft");
    await killPage(page);
    addDeployment("dep-1", { script: "Newer from another tab", revision: Date.now() + 1000 });

    isSaveBroken = false;
    openPage();
    expect((await scriptBox()).value).toBe("Newer from another tab");
    expect(storage.getItem(DRAFT_KEY)).toBeNull();
    expect(patches).toEqual([]);
  });

  it("ignores a draft whose recipe was replaced on the server", async () => {
    addDeployment("dep-1", { script: "First", revision: 50 });
    const page = openPage();
    await type("Edited");
    await killPage(page);
    addDeployment("dep-1", { script: "Imported" });

    openPage();
    expect((await scriptBox()).value).toBe("Imported");
  });

  it.each(["{not json", "[]", '{"version":99}', '{"version":1,"revision":9,"baseRevision":0,"body":{}}'])(
    "ignores corrupt storage %s",
    async (stored) => {
      addDeployment("dep-1", { script: "From server" });
      storage.setItem(DRAFT_KEY, stored);
      openPage();
      expect((await scriptBox()).value).toBe("From server");
    },
  );

  it("falls back to defaults for damaged fields inside a readable recipe", async () => {
    addDeployment("dep-1", {
      script: 7,
      rows: [null, { text: 3 }],
      castJobs: [{ id: "x", segIds: [1] }],
      performance: { intensity: "loud" },
      globalEmotion: { mode: "bogus", vector: [1] },
    });
    openPage();
    expect((await scriptBox()).value).toBe("");
    expect(screen.getByRole<HTMLInputElement>("slider", { name: "Intensity" }).value).toBe("0.6");
  });

  it("works when browser storage is unavailable", async () => {
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      get: () => {
        throw new DOMException("denied", "SecurityError");
      },
    });
    openPage();
    await type("No storage");
    await waitForSave({ script: "No storage" });
  });

  it("keeps the draft and offers a retry when saving fails", async () => {
    isSaveBroken = true;
    openPage();
    await type("Precious");
    expect(await screen.findByText("Changes are not saved", {}, { timeout: 3000 })).toBeTruthy();
    expect(storage.getItem(DRAFT_KEY)).toContain("Precious");

    isSaveBroken = false;
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    await waitForSave({ script: "Precious" });
    await waitFor(() => expect(storage.getItem(DRAFT_KEY)).toBeNull());
  });

  it("does not keep retrying a failed save after the page is left", async () => {
    isSaveBroken = true;
    const page = openPage();
    await type("Left behind");
    const timers = vi.spyOn(window, "setTimeout");
    const before = rejectedSaves;
    page.unmount();
    await waitFor(() => expect(rejectedSaves).toBe(before + 1));
    await act(async () => undefined);
    const delays = timers.mock.calls.map(([, delay]) => delay);
    timers.mockRestore();
    expect(delays).not.toContain(SAVE_RETRY_MS);
  });

  it("does not overwrite a newer save from another tab until the user decides", async () => {
    addDeployment("dep-1", { script: "Shared", revision: 100 });
    openPage();
    await scriptBox();
    addDeployment("dep-1", { script: "Other tab", revision: Date.now() });
    await type("Mine");
    expect(await screen.findByText(/A newer version was saved/, {}, { timeout: 3000 })).toBeTruthy();
    expect(savedMeta().script).toBe("Other tab");

    fireEvent.click(screen.getByRole("button", { name: "Load newer" }));
    await waitFor(async () => expect((await scriptBox()).value).toBe("Other tab"));
    expect(patches).toEqual([]);
  });

  it("keeps this tab's version when the user asks for it", async () => {
    addDeployment("dep-1", { script: "Shared", revision: 100 });
    openPage();
    await scriptBox();
    addDeployment("dep-1", { script: "Other tab", revision: Date.now() });
    await type("Mine");
    fireEvent.click(await screen.findByRole("button", { name: "Keep mine" }, { timeout: 3000 }));
    await waitForSave({ script: "Mine" });
  });

  it("picks up another tab's save when this tab regains focus without edits", async () => {
    openPage();
    await scriptBox();
    addDeployment("dep-1", { script: "Other tab", revision: Date.now() });
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await waitFor(async () => expect((await scriptBox()).value).toBe("Other tab"));
    expect(patches).toEqual([]);
  });

  it("never sends the sidecar as a generation setting", async () => {
    openPage();
    await type("Hello.");
    const generate = await screen.findByRole<HTMLButtonElement>("button", { name: /Generate$/ });
    await waitFor(() => expect(generate.disabled).toBe(false));
    fireEvent.click(generate);
    await waitFor(() => expect(created).toHaveLength(1));
    expect(created[0]?.generation).not.toHaveProperty("__recipe");
  });
});

describe("storyboard casting", () => {
  async function castFirstWord(): Promise<void> {
    fireEvent.click(await screen.findByRole("radio", { name: "Storyboard" }));
    fireEvent.click(screen.getByRole("button", { name: "Edit text" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Storyboard script text" }), {
      target: { value: "Hello there." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    fireEvent.click(screen.getByRole("button", { name: "Hello" }));
    fireEvent.click(await screen.findByRole("radio", { name: "Happy" }));
    fireEvent.click(screen.getByRole("button", { name: "Cast" }));
  }

  it("keeps cards with voice and emotion after a reload", async () => {
    const page = openPage();
    await castFirstWord();
    expect(screen.getByRole("button", { name: /Danielle SEG-001 — Happy/ })).toBeTruthy();
    await killPage(page);

    openPage();
    expect(await screen.findByRole("button", { name: /Danielle SEG-001 — Happy/ })).toBeTruthy();
  });

  it("keeps cards when the user switches to another editor mode and back", async () => {
    openPage();
    await castFirstWord();
    fireEvent.click(screen.getByRole("radio", { name: "Story" }));
    fireEvent.click(screen.getByRole("radio", { name: "Storyboard" }));
    expect(screen.getByRole("button", { name: /Danielle SEG-001 — Happy/ })).toBeTruthy();
  });
});

describe("storyboard lines", () => {
  const STORY = "Night fell.\n\nKael looked up slowly.";
  const OLD_CAST = {
    id: "job-old",
    segIds: ["p1s0", "p1s1"],
    voiceId: "voice-1",
    emotion: "happy",
    status: "queued",
  };

  function openStoryboard(meta: Record<string, unknown>): void {
    addDeployment("dep-1", { editorMode: "storyboard", storyText: STORY, ...meta });
    openPage();
  }

  it("opens a recipe saved with the old casts and keeps words, voice and emotion", async () => {
    openStoryboard({ castJobs: [OLD_CAST] });
    const card = await screen.findByRole("button", { name: /Danielle SEG-001 — Happy/ });
    expect(within(card).getByText("Kael looked")).toBeTruthy();
    expect(patches).toEqual([]);
  });

  it("keeps a cast on its words when the text is edited in Story mode", async () => {
    openStoryboard({ castJobs: [OLD_CAST] });
    await screen.findByRole("button", { name: /Danielle SEG-001/ });
    fireEvent.click(screen.getByRole("radio", { name: "Story" }));
    fireEvent.change(screen.getByDisplayValue(/Night fell/), {
      target: { value: `Much later. ${STORY}` },
    });
    fireEvent.click(screen.getByRole("radio", { name: "Storyboard" }));
    const card = screen.getByRole("button", { name: /Danielle SEG-001/ });
    expect(within(card).getByText("Kael looked")).toBeTruthy();
    await waitForSave({ lines: [{ id: "job-old", anchor: { kind: "placed", start: 25, end: 36 } }] });
  });

  it("does not generate the Quick script while nothing is cast", async () => {
    openStoryboard({ script: "A leftover quick script." });
    const generate = await screen.findByRole<HTMLButtonElement>("button", { name: /generate/i });
    await waitFor(() => expect(generate.textContent).toContain("Cast a line to generate"));
    expect(generate.disabled).toBe(true);
    await act(async () => dispatchTriggerGenerate());
    expect(created).toEqual([]);
  });
});

describe("switching deployment", () => {
  it("does not carry one deployment's script into another", async () => {
    addDeployment("dep-2", { script: "Second" });
    const { router } = openPage("dep-1");
    await type("First");
    await act(async () => {
      await router.navigate("/dep-2");
    });
    await waitFor(async () => expect((await scriptBox()).value).toBe("Second"));
    await waitForSave({ script: "First" });
    expect(savedMeta("dep-2").script).toBe("Second");
    expect(patches).toEqual(["dep-1"]);
  });
});
