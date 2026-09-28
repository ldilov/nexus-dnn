import { describe, expect, it } from "vitest";
import type { RenderRun } from "../../src/api";
import {
  MAX_RECENT_RUNS,
  RECENT_RUNS_KEY,
  type RecentRun,
  adoptRecentRun,
  downloadName,
  excerpt,
  isNotFoundError,
  loadRecentRuns,
  patchRecentRun,
  pushRecentRun,
  removeRecentRun,
  saveRecentRuns,
  sanitizeRecentRuns,
} from "../../src/studio/components/recent_runs";

function entry(id: string, createdAt: string, extra: Partial<RecentRun> = {}): RecentRun {
  return {
    id,
    createdAt,
    prompt: "candle flame flickers",
    seconds: 30.25,
    frame: { width: 1536, height: 896 },
    output: { width: 1852, height: 1080, fps: 48 },
    seed: 42,
    thumb: null,
    ...extra,
  };
}

class MemoryStorage {
  data = new Map<string, string>();
  getItem(k: string): string | null {
    return this.data.get(k) ?? null;
  }
  setItem(k: string, v: string): void {
    this.data.set(k, v);
  }
}

describe("pushRecentRun", () => {
  it("keeps newest first, one entry per id, and caps at eight", () => {
    let list: RecentRun[] = [];
    for (let i = 0; i < 10; i += 1) list = pushRecentRun(list, entry(`r${i}`, `2026-09-28T0${i}:00:00Z`.replace("T010", "T10")));
    expect(list).toHaveLength(MAX_RECENT_RUNS);
    expect(list[0]?.id).toBe("r9");
    expect(list.map((r) => r.id)).not.toContain("r0");
    const again = pushRecentRun(list, entry("r5", "2026-09-28T05:00:00Z", { prompt: "edited" }));
    expect(again.filter((r) => r.id === "r5")).toHaveLength(1);
    expect(again.find((r) => r.id === "r5")?.prompt).toBe("edited");
  });
  it("orders an adopted older run by its creation time, not insertion", () => {
    const list = pushRecentRun([entry("new", "2026-09-29T00:00:00Z")], entry("old", "2026-09-27T00:00:00Z"));
    expect(list.map((r) => r.id)).toEqual(["new", "old"]);
  });
});

describe("patch / remove", () => {
  it("updates or drops one entry without touching the rest", () => {
    const list = [entry("a", "2"), entry("b", "1")];
    expect(patchRecentRun(list, "b", { thumb: "data:image/jpeg;base64,x" })[1]?.thumb).toContain("data:image");
    expect(patchRecentRun(list, "b", { thumb: "x" })[0]).toBe(list[0]);
    expect(removeRecentRun(list, "a").map((r) => r.id)).toEqual(["b"]);
  });
});

describe("sanitizeRecentRuns", () => {
  it("drops malformed entries, duplicates and non-image thumbs", () => {
    const raw = [
      entry("a", "2", { thumb: "javascript:alert(1)" }),
      entry("a", "1"),
      { id: "", frame: { width: 1, height: 1 } },
      { id: "c", frame: { width: 1536, height: 896 }, output: { width: 1536, height: 896, fps: 0 } },
      "junk",
    ];
    const out = sanitizeRecentRuns(raw);
    expect(out.map((r) => r.id)).toEqual(["a"]);
    expect(out[0]?.thumb).toBeNull();
    expect(sanitizeRecentRuns({ not: "an array" })).toEqual([]);
  });
});

describe("load / save", () => {
  it("round-trips through storage and survives corrupt JSON", () => {
    const store = new MemoryStorage();
    saveRecentRuns([entry("a", "2026-09-29T00:00:00Z")], store as unknown as Storage);
    expect(loadRecentRuns(store as unknown as Storage).map((r) => r.id)).toEqual(["a"]);
    store.setItem(RECENT_RUNS_KEY, "{not json");
    expect(loadRecentRuns(store as unknown as Storage)).toEqual([]);
    expect(loadRecentRuns(undefined)).toEqual([]);
  });
});

describe("isNotFoundError", () => {
  it("recognises the host's 404 so expired runs can be forgotten", () => {
    expect(isNotFoundError(new Error("404 Not Found: run r1"))).toBe(true);
    expect(isNotFoundError(new Error("500 Internal: boom"))).toBe(false);
    expect(isNotFoundError("404")).toBe(false);
  });
});

describe("downloadName / excerpt / adoptRecentRun", () => {
  it("builds a human filename from prompt, date and length", () => {
    expect(downloadName(entry("r1", "2026-09-29T01:40:00Z", { prompt: "Candle flame, flickers!" }), "art")).toBe(
      "candle-flame-flickers-20260929-30s.mp4",
    );
    expect(downloadName(null, "art_91c0d2")).toBe("ltx25-art_91c0d2.mp4");
    expect(downloadName(entry("r1", "", { prompt: "", seconds: 0 }), "x")).toBe("ltx25-x.mp4");
  });
  it("collapses whitespace and truncates long prompts", () => {
    expect(excerpt("  a \n  b  ")).toBe("a b");
    expect(excerpt("x".repeat(200))).toHaveLength(140);
  });
  it("adopts a run this browser did not start from its wire fields", () => {
    const run = {
      id: "r9",
      created_at: "2026-09-28T00:00:00Z",
      width: 1024,
      height: 576,
      output_fps: 48,
      requested_duration_seconds: 10,
      planned_duration_seconds: 10.08,
    } as RenderRun;
    expect(adoptRecentRun(run)).toMatchObject({ id: "r9", seconds: 10.08, frame: { width: 1024 }, seed: null });
  });
});
