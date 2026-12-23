import { afterEach, describe, expect, it, vi } from "vitest";
import type { RenderRun } from "../../src/api";
import { recallCancel, rememberCancel } from "../../src/studio/components/cancel_memory";
import { recallLoadNotice, rememberLoadNotice } from "../../src/studio/components/load_notice";
import {
  type RecentRun,
  adoptRecentRun,
  loadRecentRuns,
  mergeRecentRuns,
  saveRecentRuns,
} from "../../src/studio/components/recent_runs";
import { ACTIVE_RUN_KEY, loadActiveRunId, saveActiveRunId } from "../../src/studio/components/run_model";
import { isInHiddenPanel } from "../../src/studio/components/source_model";
import { loadLegacyDraft, saveLegacyDraft } from "../../src/studio/domain/legacy_draft";
import { STORAGE_KEY, loadStudioState, saveStudioState } from "../../src/studio/domain/persist";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";
import { SOURCE_PREVIEW_KEY } from "../../src/studio/domain/scoped_storage";
import { sourceSizeBlocker } from "../../src/studio/compose_model";

function memoryStorage(quota = Number.POSITIVE_INFINITY): Storage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    clear: () => values.clear(),
    getItem: (key) => values.get(key) ?? null,
    key: (index) => [...values.keys()][index] ?? null,
    removeItem: (key) => void values.delete(key),
    setItem: (key, value) => {
      const others = [...values].filter(([k]) => k !== key).reduce((sum, [, v]) => sum + v.length, 0);
      if (others + value.length > quota) throw new Error("QuotaExceededError");
      values.set(key, value);
    },
  };
}

function recent(id: string, createdAt: string): RecentRun {
  const frame = { width: 1024, height: 576 };
  return { id, createdAt, prompt: id, seconds: 5, frame, output: { ...frame, fps: 24 }, seed: 1, thumb: null };
}

afterEach(() => vi.unstubAllGlobals());

describe("drafts per deployment", () => {
  it("keeps two deployments' forms apart", () => {
    const store = memoryStorage();
    saveStudioState({ ...DEFAULT_STUDIO_STATE, prompt: "first" }, store, "dep-a");
    saveStudioState({ ...DEFAULT_STUDIO_STATE, prompt: "second" }, store, "dep-b");
    expect(loadStudioState(store, "dep-a").prompt).toBe("first");
    expect(loadStudioState(store, "dep-b").prompt).toBe("second");
  });

  it("still loads the form saved before keys were scoped", () => {
    const store = memoryStorage();
    store.setItem(STORAGE_KEY, JSON.stringify({ prompt: "old draft" }));
    expect(loadStudioState(store, "dep-a").prompt).toBe("old draft");
  });

  it("opens when the browser blocks access to storage itself", () => {
    vi.stubGlobal("localStorage", undefined);
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      get: () => {
        throw new Error("SecurityError");
      },
    });
    expect(loadStudioState()).toEqual(DEFAULT_STUDIO_STATE);
    expect(saveStudioState(DEFAULT_STUDIO_STATE)).toBe(false);
  });

  it("gives up the image preview before losing the form when space runs out", () => {
    const size = JSON.stringify(DEFAULT_STUDIO_STATE).length;
    const store = memoryStorage(size + 100);
    store.setItem(SOURCE_PREVIEW_KEY, "x".repeat(size));
    expect(saveStudioState(DEFAULT_STUDIO_STATE, store, "dep-a")).toBe(true);
    expect(store.getItem(SOURCE_PREVIEW_KEY)).toBeNull();
    expect(saveStudioState(DEFAULT_STUDIO_STATE, memoryStorage(1))).toBe(false);
  });
});

describe("moving data saved before scoping", () => {
  const oldDraft = JSON.stringify({ prompt: "old draft" });

  it("gives it to the first deployment that opens and to no later one", () => {
    const store = memoryStorage();
    store.setItem(STORAGE_KEY, oldDraft);
    expect(loadStudioState(store, "dep-a").prompt).toBe("old draft");
    expect(loadStudioState(store, "dep-b")).toEqual(DEFAULT_STUDIO_STATE);
    expect(loadStudioState(store, "dep-a").prompt).toBe("old draft");
  });

  it("leaves the standalone view its own copy", () => {
    const store = memoryStorage();
    store.setItem(STORAGE_KEY, oldDraft);
    loadStudioState(store, "dep-a");
    saveStudioState({ ...DEFAULT_STUDIO_STATE, prompt: "deployment edit" }, store, "dep-a");
    expect(loadStudioState(store).prompt).toBe("old draft");
  });

  it("does not hand a draft written in the standalone view to a new deployment", () => {
    const store = memoryStorage();
    loadStudioState(store);
    saveStudioState({ ...DEFAULT_STUDIO_STATE, prompt: "standalone" }, store);
    expect(loadStudioState(store, "dep-new")).toEqual(DEFAULT_STUDIO_STATE);
  });

  it("does not migrate again for a deployment that already has its own data", () => {
    const store = memoryStorage();
    store.setItem(STORAGE_KEY, oldDraft);
    saveStudioState({ ...DEFAULT_STUDIO_STATE, prompt: "mine" }, store, "dep-a");
    expect(loadStudioState(store, "dep-a").prompt).toBe("mine");
    expect(loadStudioState(store, "dep-new")).toEqual(DEFAULT_STUDIO_STATE);
  });

  it("applies to recent renders too", () => {
    const store = memoryStorage();
    saveRecentRuns([recent("old", "2026-12-24T01:00:00Z")], store);
    expect(loadRecentRuns(store, "dep-a").map((r) => r.id)).toEqual(["old"]);
    expect(loadRecentRuns(store, "dep-b")).toEqual([]);
    expect(loadRecentRuns(store).map((r) => r.id)).toEqual(["old"]);
  });

  it("retries later when the copy could not be stored", () => {
    const store = memoryStorage(oldDraft.length);
    store.setItem(STORAGE_KEY, oldDraft);
    expect(loadStudioState(store, "dep-a").prompt).toBe("old draft");
    expect(loadStudioState(store, "dep-a").prompt).toBe("old draft");
  });
});

describe("active run per deployment", () => {
  it("does not show one deployment's run in another", () => {
    const store = memoryStorage();
    saveActiveRunId("run-a", "dep-a", ACTIVE_RUN_KEY, store);
    expect(loadActiveRunId("dep-a", ACTIVE_RUN_KEY, store)).toBe("run-a");
    expect(loadActiveRunId("dep-b", ACTIVE_RUN_KEY, store)).toBeNull();
  });

  it("does not bring back the pre-scoping run once the monitor was cleared", () => {
    const store = memoryStorage();
    store.setItem(ACTIVE_RUN_KEY, "run-old");
    expect(loadActiveRunId("dep-a", ACTIVE_RUN_KEY, store)).toBe("run-old");
    saveActiveRunId(null, "dep-a", ACTIVE_RUN_KEY, store);
    expect(loadActiveRunId("dep-a", ACTIVE_RUN_KEY, store)).toBeNull();
  });
});

describe("recent renders", () => {
  it("keeps entries another tab stored in the meantime", () => {
    const store = memoryStorage();
    saveRecentRuns([recent("other-tab", "2026-12-24T02:00:00Z")], store, "dep-a");
    const merged = mergeRecentRuns([recent("mine", "2026-12-24T01:00:00Z")], loadRecentRuns(store, "dep-a"));
    expect(merged.map((r) => r.id)).toEqual(["other-tab", "mine"]);
  });

  it("restores the delivered size, prompt and seed from the host when this browser forgot the run", () => {
    const run = {
      id: "r1", created_at: "2026-12-24T01:00:00Z", requested_duration_seconds: 5,
      width: 1024, height: 576, output_fps: 48,
      request: { prompt: "A lake", seed: 9, advanced: { output_width: 2560, output_height: 1440 } },
    } as unknown as RenderRun;
    expect(adoptRecentRun(run)).toMatchObject({
      prompt: "A lake", seed: 9, output: { width: 2560, height: 1440, fps: 48 }, frame: { width: 1024, height: 576 },
    });
  });
});

describe("undo of loaded settings", () => {
  it("survives a refresh and is forgotten once dismissed", () => {
    const store = memoryStorage();
    const previous = { state: { ...DEFAULT_STUDIO_STATE, prompt: "mine" }, dims: { width: 800, height: 600 } };
    const notice = { runId: "r1", prompt: "theirs", previous, failure: null };
    rememberLoadNotice(notice, "dep-a", store);
    expect(recallLoadNotice("dep-a", store)).toEqual(notice);
    expect(recallLoadNotice("dep-b", store)).toBeNull();
    rememberLoadNotice(null, "dep-a", store);
    expect(recallLoadNotice("dep-a", store)).toBeNull();
  });

  it("ignores corrupt data", () => {
    const store = memoryStorage();
    store.setItem("nexus.ltx23.studio.undoLoad", "{broken");
    expect(recallLoadNotice(null, store)).toBeNull();
  });
});

describe("cancel in progress", () => {
  it("still shows as stopping after a refresh, for that run only", () => {
    const store = memoryStorage();
    rememberCancel("r1", { phase: "stopping", since: 100 }, store);
    expect(recallCancel("r1", store)).toEqual({ phase: "stopping", since: 100 });
    expect(recallCancel("r2", store)).toEqual({ phase: "idle" });
    rememberCancel("r1", { phase: "idle" }, store);
    expect(recallCancel("r1", store)).toEqual({ phase: "idle" });
  });
});

describe("legacy form", () => {
  const defaults = {
    prompt: "default", duration_seconds: 6, runtime_profile: "auto", quality_preset: "balanced_16gb",
  } as const;

  it("round-trips per deployment", () => {
    const store = memoryStorage();
    const draft = {
      ...defaults, prompt: "mine", seed: 3, input_image_artifact_id: "img",
      scenes: [{ prompt: "one", duration_seconds: 2 }], advanced: { guidance_scale: 2, component_placement: { vae: "cpu" as const } },
    };
    saveLegacyDraft(draft, "dep-a", store);
    expect(loadLegacyDraft(defaults, "dep-a", store)).toEqual(draft);
    expect(loadLegacyDraft(defaults, "dep-b", store)).toEqual(defaults);
  });

  it("replaces invalid stored fields with defaults", () => {
    const store = memoryStorage();
    store.setItem("nexus.ltx23.legacy.draft.v1", JSON.stringify({ prompt: 4, runtime_profile: "gone", scenes: [null], advanced: [] }));
    expect(loadLegacyDraft(defaults, null, store)).toEqual(defaults);
    store.setItem("nexus.ltx23.legacy.draft.v1", "{broken");
    expect(loadLegacyDraft(defaults, null, store)).toEqual(defaults);
  });
});

describe("source image", () => {
  it("blocks Match source until the image size is known instead of rendering 16:9", () => {
    const state = { ...DEFAULT_STUDIO_STATE, aspect: "auto" as const, imageArtifactId: "img" };
    expect(sourceSizeBlocker(state, null)).toContain("source image size");
    expect(sourceSizeBlocker(state, { width: 10, height: 20 })).toBeNull();
    expect(sourceSizeBlocker({ ...state, aspect: "16:9" }, null)).toBeNull();
    expect(sourceSizeBlocker({ ...state, imageArtifactId: null }, null)).toBeNull();
  });

  it("ignores pastes while its workspace tab is hidden", () => {
    expect(isInHiddenPanel({ closest: () => ({}) as Element })).toBe(true);
    expect(isInHiddenPanel({ closest: () => null })).toBe(false);
  });
});
