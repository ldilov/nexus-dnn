import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  NARRATION_HANDOFF_KEY,
  buildNarrationHandoff,
  isNarrationOffered,
  offerNarration,
} from "./narration_handoff";

const CONSUMER_URL_RULE = /^\/api\/v1\/extensions\/[A-Za-z0-9._~-]+(?:\/[A-Za-z0-9._~-]+)+$/;

function memoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    key: (index) => [...values.keys()][index] ?? null,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
    removeItem: (key) => void values.delete(key),
    clear: () => values.clear(),
  };
}

beforeEach(() => vi.stubGlobal("localStorage", memoryStorage()));
afterEach(() => vi.unstubAllGlobals());

describe("narration handoff", () => {
  it("writes a versioned record with a plain extension path", () => {
    const record = buildNarrationHandoff("exp_01HX", "  Scene one ", new Date(0));
    expect(record).toEqual({
      version: 1,
      url: "/api/v1/extensions/nexus.audio.emotiontts/exports/exp_01HX/download",
      title: "Scene one",
      createdAt: "1970-01-01T00:00:00.000Z",
    });
    expect(record.url).toMatch(CONSUMER_URL_RULE);
  });

  it("falls back to a title and limits its length", () => {
    expect(buildNarrationHandoff("exp_1", "  ").title).toBe("Narration");
    expect(buildNarrationHandoff("exp_1", "x".repeat(500)).title).toHaveLength(200);
  });

  it("reports only the export that is currently offered", () => {
    expect(isNarrationOffered("exp_1")).toBe(false);
    offerNarration("exp_1", "One");
    expect(isNarrationOffered("exp_1")).toBe(true);
    expect(isNarrationOffered("exp_2")).toBe(false);
    localStorage.setItem(NARRATION_HANDOFF_KEY, "{");
    expect(isNarrationOffered("exp_1")).toBe(false);
  });
});
