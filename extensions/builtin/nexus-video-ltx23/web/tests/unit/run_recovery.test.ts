import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CreateRenderRequest, RenderRun, RenderRunSummary } from "../../src/api";
import { ltxApi } from "../../src/api";
import { POLL_RETRY_MS, retryPoll } from "../../src/studio/components/poll_retry";
import { type RunSource, findLiveRun, isRunGone, restoreVerdict } from "../../src/studio/components/run_recovery";
import { beginSubmit, isRejectedSubmit, submitMayBeLanding, submitRender } from "../../src/studio/components/submit_guard";

const NOW = Date.parse("2026-12-24T12:00:00Z");
const CREATED = "2026-12-24T11:00:00Z";

function row(id: string, status: string, createdAt = CREATED): RenderRunSummary {
  return { id, status, created_at: createdAt } as RenderRunSummary;
}

function owned(id: string, status: string, owner: string | null): RenderRun {
  return { id, status, request: { deployment_id: owner } } as unknown as RenderRun;
}

function source(rows: RenderRunSummary[], runs: RenderRun[]): RunSource {
  return {
    listRenders: async () => ({ runs: rows, next_before: null }),
    getRender: async (id) => {
      const run = runs.find((r) => r.id === id);
      if (!run) throw new Error("404 Not Found");
      return run;
    },
  };
}

const anyRun = (): boolean => true;

describe("findLiveRun", () => {
  it("finds this deployment's running render and skips other owners and finished runs", async () => {
    const rows = [row("other", "rendering"), row("done", "completed"), row("mine", "rendering")];
    const runs = [owned("other", "rendering", "dep-b"), owned("mine", "rendering", "dep-a")];
    expect((await findLiveRun(source(rows, runs), "dep-a", anyRun, NOW))?.id).toBe("mine");
    expect(await findLiveRun(source(rows, runs), "dep-c", anyRun, NOW)).toBeNull();
    expect(await findLiveRun(source(rows, runs), null, anyRun, NOW)).toBeNull();
  });

  it("ignores a run that finished between the two answers and rows abandoned days ago", async () => {
    const rows = [row("ended", "rendering"), row("stuck", "rendering", "2026-12-01T00:00:00Z")];
    const runs = [owned("ended", "completed", "dep-a"), owned("stuck", "rendering", "dep-a")];
    expect(await findLiveRun(source(rows, runs), "dep-a", anyRun, NOW)).toBeNull();
  });
});

describe("restoreVerdict", () => {
  it("keeps an own or unassigned run and drops another deployment's", () => {
    expect(restoreVerdict(owned("r", "rendering", "dep-a"), undefined, "dep-a")).toBe("keep");
    expect(restoreVerdict(owned("r", "completed", null), undefined, "dep-a")).toBe("keep");
    expect(restoreVerdict(owned("r", "rendering", "dep-b"), undefined, "dep-a")).toBe("drop");
  });

  it("drops a missing run but waits through a network failure or host restart", () => {
    expect(restoreVerdict(undefined, new Error("404 Not Found: x"), "dep-a")).toBe("drop");
    expect(restoreVerdict(undefined, new TypeError("Failed to fetch"), "dep-a")).toBe("wait");
    expect(restoreVerdict(undefined, new Error("502 Bad Gateway: "), "dep-a")).toBe("wait");
    expect(isRunGone(new Error("503 Service Unavailable"))).toBe(false);
  });
});

describe("retryPoll", () => {
  it("keeps a steady pace however long the host is away and stops on 404", () => {
    vi.useFakeTimers();
    const revalidate = vi.fn();
    const config = {} as Parameters<typeof retryPoll>[2];
    retryPoll(new TypeError("Failed to fetch"), "k", config, revalidate, { retryCount: 50, dedupe: true });
    vi.advanceTimersByTime(POLL_RETRY_MS);
    expect(revalidate).toHaveBeenCalledTimes(1);
    retryPoll(new Error("404 Not Found"), "k", config, revalidate, { retryCount: 1, dedupe: true });
    vi.advanceTimersByTime(POLL_RETRY_MS);
    expect(revalidate).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});

describe("submitting once", () => {
  const request = { prompt: "A lake", duration_seconds: 5 } as CreateRenderRequest;
  const keys: (string | null)[] = [];
  let answer: () => Promise<Response>;

  beforeEach(() => {
    const values = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
      removeItem: (key: string) => values.delete(key),
    });
    keys.length = 0;
    vi.stubGlobal("fetch", (_url: string, init: RequestInit) => {
      const headers = new Headers(init.headers);
      keys.push(headers.get("Idempotency-Key"));
      expect(headers.get("Content-Type")).toBe("application/json");
      expect(init.keepalive).toBe(true);
      return answer();
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("repeats the key after a lost answer and uses a new one after a real answer", async () => {
    answer = () => Promise.reject(new TypeError("Failed to fetch"));
    await expect(submitRender(request, "dep-a")).rejects.toThrow();
    expect(submitMayBeLanding("dep-a", Date.now())).toBe(true);
    answer = async () => new Response(JSON.stringify({ id: "r1" }));
    await submitRender(request, "dep-a");
    expect(submitMayBeLanding("dep-a", Date.now())).toBe(false);
    await submitRender(request, "dep-a");
    expect(keys[0]).toBeTruthy();
    expect(keys[1]).toBe(keys[0]);
    expect(keys[2]).not.toBe(keys[0]);
  });

  it("forgets the attempt when the host refused it", async () => {
    answer = async () => new Response("bad", { status: 400 });
    await expect(submitRender(request, "dep-a")).rejects.toThrow();
    expect(submitMayBeLanding("dep-a", Date.now())).toBe(false);
    expect(isRejectedSubmit(new Error("504 Gateway Timeout: "))).toBe(false);
  });

  it("never reuses a key for a different render or past the host's memory", () => {
    const first = beginSubmit("a", "dep-a", 0);
    expect(beginSubmit("a", "dep-a", 1)).toBe(first);
    expect(beginSubmit("a", "dep-b", 1)).not.toBe(first);
    expect(beginSubmit("a", "dep-a", 10 * 60_000)).not.toBe(first);
    expect(beginSubmit("b", "dep-a", 10 * 60_000)).not.toBe(first);
  });
});

describe("history request", () => {
  it("asks for the current deployment's renders", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ runs: [], next_before: null })));
    vi.stubGlobal("fetch", fetchMock);
    await ltxApi.listRenders(8, "2026-12-24T01:00:00Z~r1", "dep-a");
    const url = new URL(String(fetchMock.mock.calls[0]?.[0]), "http://localhost");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      limit: "8", before: "2026-12-24T01:00:00Z~r1", deployment_id: "dep-a",
    });
    vi.unstubAllGlobals();
  });
});
