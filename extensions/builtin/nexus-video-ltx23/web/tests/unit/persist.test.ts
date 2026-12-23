import { beforeEach, describe, expect, it } from "vitest";
import { STORAGE_KEY, loadStudioState, saveStudioState } from "../../src/studio/domain/persist";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";

function memoryStorage(): Storage {
  const m = new Map<string, string>();
  return {
    get length() {
      return m.size;
    },
    clear: () => m.clear(),
    getItem: (k) => m.get(k) ?? null,
    key: (i) => [...m.keys()][i] ?? null,
    removeItem: (k) => void m.delete(k),
    setItem: (k, v) => void m.set(k, v),
  };
}

let storage: Storage;
beforeEach(() => {
  storage = memoryStorage();
});

describe("persist", () => {
  it("uses the versioned key", () => {
    expect(STORAGE_KEY).toBe("ltx25.studio.v1");
  });
  it("returns defaults when nothing is stored", () => {
    expect(loadStudioState(storage)).toEqual(DEFAULT_STUDIO_STATE);
  });
  it("round-trips a saved state", () => {
    const s = { ...DEFAULT_STUDIO_STATE, prompt: "p", seed: 7, rife: true };
    saveStudioState(s, storage);
    expect(loadStudioState(storage)).toEqual(s);
  });
  it("falls back to defaults on corrupt JSON", () => {
    storage.setItem(STORAGE_KEY, "{not json");
    expect(loadStudioState(storage)).toEqual(DEFAULT_STUDIO_STATE);
  });
  it("falls back to defaults on non-object JSON", () => {
    storage.setItem(STORAGE_KEY, "[1,2]");
    expect(loadStudioState(storage)).toEqual(DEFAULT_STUDIO_STATE);
    storage.setItem(STORAGE_KEY, "null");
    expect(loadStudioState(storage)).toEqual(DEFAULT_STUDIO_STATE);
  });
  it("merges partial state over defaults including nested knobs", () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ prompt: "x", knobs: { eta: 0.5 } }));
    const s = loadStudioState(storage);
    expect(s.prompt).toBe("x");
    expect(s.knobs.eta).toBe(0.5);
    expect(s.knobs.sampler).toBe("euler_ancestral");
    expect(s.seed).toBe(42);
  });
  it("drops fields with the wrong type", () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ seed: "abc", rife: "yes", overrides: 3 }));
    expect(loadStudioState(storage)).toEqual({ ...DEFAULT_STUDIO_STATE, attentionBackend: "native" });
  });
  it("falls back to rife on when missing but keeps a stored explicit false", () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ seed: 7 }));
    expect(loadStudioState(storage).rife).toBe(true);
    storage.setItem(STORAGE_KEY, JSON.stringify({ rife: false }));
    expect(loadStudioState(storage).rife).toBe(false);
  });
  it("keeps valid aspect and tier and drops unknown ones", () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ aspect: "9:16", tier: "draft" }));
    expect(loadStudioState(storage)).toMatchObject({ aspect: "9:16", tier: "draft" });
    storage.setItem(STORAGE_KEY, JSON.stringify({ aspect: "2:1", tier: "ultra" }));
    expect(loadStudioState(storage)).toMatchObject({ aspect: "auto", tier: "standard" });
  });
  it("does not throw when storage throws", () => {
    const bad = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => {
        throw new Error("quota");
      },
    } as unknown as Storage;
    expect(loadStudioState(bad)).toEqual(DEFAULT_STUDIO_STATE);
    expect(() => saveStudioState(DEFAULT_STUDIO_STATE, bad)).not.toThrow();
  });
});
