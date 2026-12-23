import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { type RenderRun, type RenderRunSummary, ltxApi } from "../../src/api";
import { type RunRecovery, useRunRecovery } from "../../src/studio/components/useRunRecovery";

type Cleanup = () => void;
interface EffectSlot {
  deps: readonly unknown[];
  cleanup: Cleanup | undefined;
}

/** Just enough of React's hooks to run one hook, with effects, without a DOM. */
const hooks = vi.hoisted(() => {
  const slots: unknown[] = [];
  let cursor = 0;
  return {
    slots,
    begin: () => {
      cursor = 0;
    },
    next: () => cursor++,
  };
});

vi.mock("react", () => ({
  useState: (initial: unknown) => {
    const index = hooks.next();
    if (!(index in hooks.slots)) {
      hooks.slots[index] = initial;
    }
    const set = (value: unknown): void => {
      hooks.slots[index] = value;
    };
    return [hooks.slots[index], set];
  },
  useCallback: (callback: unknown) => {
    const index = hooks.next();
    hooks.slots[index] ??= callback;
    return hooks.slots[index];
  },
  useEffect: (effect: () => Cleanup | undefined, deps: readonly unknown[]) => {
    const index = hooks.next();
    const slot = hooks.slots[index] as EffectSlot | undefined;
    const unchanged = slot?.deps.every((dep, i) => Object.is(dep, deps[i]));
    if (unchanged) {
      return;
    }
    slot?.cleanup?.();
    hooks.slots[index] = { deps, cleanup: effect() };
  },
}));

const SCOPE = "dep-a";
const RETRY_WINDOW_MS = 15_000;
const anyRun = (_row: RenderRunSummary): boolean => true;
let watched: string | null;
const watch = (id: string | null): void => {
  watched = id;
};

function render(): RunRecovery {
  hooks.begin();
  return useRunRecovery({
    scope: SCOPE,
    runId: watched,
    run: undefined,
    pollError: undefined,
    paused: false,
    accepts: anyRun,
    watch,
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("window", globalThis);
  hooks.slots.length = 0;
  watched = null;
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("useRunRecovery", () => {
  it("keeps Generate locked through a failed lookup, then attaches the live run", async () => {
    const live = { id: "live", status: "rendering", request: { deployment_id: SCOPE } } as unknown as RenderRun;
    const row = { ...live, created_at: new Date().toISOString() } as unknown as RenderRunSummary;
    vi.spyOn(ltxApi, "getRender").mockResolvedValue(live);
    vi.spyOn(ltxApi, "listRenders")
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValue({ runs: [row], next_before: null });
    expect(render().checking).toBe(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(render().checking).toBe(true);
    await vi.advanceTimersByTimeAsync(RETRY_WINDOW_MS);
    expect(watched).toBe("live");
  });

  it("unlocks once the host answers that nothing is running", async () => {
    vi.spyOn(ltxApi, "listRenders").mockResolvedValue({ runs: [], next_before: null });
    expect(render().checking).toBe(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(render().checking).toBe(false);
  });

  it("unlocks on a host that has no history route", async () => {
    vi.spyOn(ltxApi, "listRenders").mockRejectedValue(new Error("404 Not Found: "));
    render();
    await vi.advanceTimersByTimeAsync(0);
    expect(render().checking).toBe(false);
  });
});
