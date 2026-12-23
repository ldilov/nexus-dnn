import { afterEach, describe, expect, it, vi } from "vitest";
import { loadView, saveView } from "../../src/studio/components/workspace_view";

afterEach(() => vi.unstubAllGlobals());

describe("LTX workspaces", () => {
  it("restores the dedicated editor without changing existing studio and legacy choices", () => {
    const values = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    });
    expect(loadView()).toBe("studio");
    for (const view of ["editor", "legacy", "studio"] as const) {
      saveView(view);
      expect(loadView()).toBe(view);
    }
    values.set("nexus.ltx23.view", "unknown");
    expect(loadView()).toBe("studio");
  });

  it("can open with unavailable browser storage", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => { throw new Error("Storage unavailable"); },
      setItem: () => { throw new Error("Storage unavailable"); },
    });
    expect(loadView()).toBe("studio");
    expect(() => saveView("editor")).not.toThrow();
  });
});
