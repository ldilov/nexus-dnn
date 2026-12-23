import { afterEach, describe, expect, it, vi } from "vitest";
import {
  NARRATION_HANDOFF_KEY,
  type NarrationHandoff,
  clearHandoff,
  downloadBundle,
  isBundleUrl,
  parseHandoff,
  readHandoff,
} from "../../src/editor/handoff";
import { parsePendingAsset, readSession, writeSession } from "../../src/editor/session_state";
import { MemoryStorage } from "./editor-memory-storage";

const URL_PATH = "/api/v1/extensions/some.extension/exports/exp_01/download";
const record = (changes: Record<string, unknown> = {}) =>
  JSON.stringify({
    version: 1,
    url: URL_PATH,
    title: "Scene one",
    createdAt: "2026-12-24T10:00:00.000Z",
    ...changes,
  });
const signal = () => new AbortController().signal;
afterEach(() => vi.unstubAllGlobals());

describe("handoff validation", () => {
  it("accepts only plain same-origin extension paths", () => {
    expect(isBundleUrl(URL_PATH)).toBe(true);
    expect(isBundleUrl(`${URL_PATH}?deployment_id=one`)).toBe(true);
    for (const url of [
      "https://evil.test/api/v1/extensions/a/b",
      "//evil.test/api/v1/extensions/a/b",
      "javascript:alert(1)",
      "/api/v1/hosts/a/b",
      "/api/v1/extensions/",
      "/api/v1/extensions/only-an-id",
      "/api/v1/extensions/a/../../../admin",
      "/api/v1/extensions/a/./b",
      "/api/v1/extensions/a/..",
      "/api/v1/extensions/a//b",
      "/api/v1/extensions/a/%2e%2e/b",
      "/api/v1/extensions/a%2fb/c",
      "/api/v1/extensions/a/%252e/b",
      "/api/v1/extensions/a\\b/c",
      "/api/v1/extensions/a/b#fragment",
      "/api/v1/extensions/a/b\n",
      " /api/v1/extensions/a/b",
      "/api/v1/extensions/a/b?next=//evil.test",
      `/api/v1/extensions/a/${"b".repeat(3000)}`,
      null,
      7,
    ])
      expect(isBundleUrl(url), String(url)).toBe(false);
  });
  it("rejects unknown versions and malformed records and cleans the title", () => {
    expect(parseHandoff(record({ title: " A\u0000B " }))?.title).toBe("A B");
    for (const raw of [
      null,
      "",
      "{",
      "null",
      "[]",
      record({ version: 2 }),
      record({ version: "1" }),
      record({ url: "https://evil.test" }),
      record({ title: "  " }),
      record({ title: 4 }),
      record({ createdAt: "yesterday-ish" }),
      record({ createdAt: 12 }),
    ])
      expect(parseHandoff(raw), String(raw)).toBeNull();
  });
  it("survives refresh and only clears the record it was asked to clear", () => {
    const storage = new MemoryStorage();
    vi.stubGlobal("localStorage", storage);
    storage.setItem(NARRATION_HANDOFF_KEY, record());
    expect(readHandoff()?.title).toBe("Scene one");
    expect(readHandoff()?.title).toBe("Scene one");
    const newer = record({ title: "Scene two" });
    storage.setItem(NARRATION_HANDOFF_KEY, newer);
    clearHandoff(record());
    expect(readHandoff()?.title).toBe("Scene two");
    clearHandoff(newer);
    expect(readHandoff()).toBeNull();
  });
});

describe("bundle download", () => {
  const handoff = parseHandoff(record({ title: "Scene: 1/2" })) as NarrationHandoff;
  it("returns a file whose identity is stable so a retry resumes the upload", async () => {
    const fetching = vi.fn(async () => new Response("PK-bundle"));
    vi.stubGlobal("fetch", fetching);
    const first = await downloadBundle(handoff, 100, signal());
    const second = await downloadBundle(handoff, 100, signal());
    expect(first.name).toBe("Scene  1 2.zip");
    expect([second.name, second.size, second.lastModified]).toEqual([
      first.name,
      first.size,
      first.lastModified,
    ]);
    expect(fetching).toHaveBeenCalledWith(URL_PATH, expect.objectContaining({ redirect: "error" }));
  });
  it("rejects failed, oversized and non-ZIP downloads", async () => {
    vi.stubGlobal("fetch", async () => new Response("gone", { status: 404 }));
    await expect(downloadBundle(handoff, 100, signal())).rejects.toThrow("404");
    vi.stubGlobal("fetch", async () => new Response("PK-too-long"));
    await expect(downloadBundle(handoff, 4, signal())).rejects.toThrow("limit");
    vi.stubGlobal("fetch", async () => new Response("<html>"));
    await expect(downloadBundle(handoff, 100, signal())).rejects.toThrow("not a ZIP");
  });
});

describe("tab state across refresh", () => {
  it("restores a source that was still being prepared and ignores damaged state", () => {
    vi.stubGlobal("sessionStorage", new MemoryStorage());
    const pending = { assetId: "a", uploadId: "u", handoff: record() };
    writeSession("pending", pending);
    expect(readSession("pending", parsePendingAsset)).toEqual(pending);
    writeSession("pending", { assetId: 4 });
    expect(readSession("pending", parsePendingAsset)).toBeNull();
    writeSession("pending", null);
    expect(sessionStorage.length).toBe(0);
  });
});
