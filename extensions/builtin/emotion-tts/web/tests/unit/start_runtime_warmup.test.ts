import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const apiFetch = vi.fn<(path: string, init?: RequestInit) => Promise<unknown>>();

vi.mock("../../src/services/http", () => ({
  apiFetch: (path: string, init?: RequestInit) => apiFetch(path, init),
}));

function bodyOf(init: RequestInit | undefined): Record<string, unknown> | null {
  if (!init || typeof init.body !== "string") return null;
  return JSON.parse(init.body) as Record<string, unknown>;
}

describe("startRuntime warmup wiring", () => {
  it.each([true, false])("the host Start action sends its deployment with warmup=%s", async (warmup) => {
    const { attachActionBridge } = await import("../../src/host_action_bridge");
    const { setDesiredWarmup, setDesiredWorkers } = await import("../../src/services/worker_pref");
    setDesiredWarmup(warmup);
    setDesiredWorkers(1);
    apiFetch.mockImplementation(async (path) => path === "/runtime/health" ? { badge: "stopped" } : undefined);
    const host = document.createElement("div");
    const bridge = attachActionBridge(host, "dep-selected-25");
    try {
      host.dispatchEvent(new CustomEvent("ext-action-invoke", { detail: { id: "emotion-tts.run" } }));
      await vi.waitFor(() => expect(apiFetch.mock.calls.some(([path]) => path === "/runtime/start")).toBe(true));
      const start = apiFetch.mock.calls.find(([path]) => path === "/runtime/start");
      expect(bodyOf(start?.[1])).toEqual({ numWorkers: 1, warmup, deploymentId: "dep-selected-25" });
    } finally {
      bridge.dispose();
      setDesiredWarmup(true);
    }
  });

  beforeEach(() => {
    apiFetch.mockReset();
    apiFetch.mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.resetModules();
  });

  it("POSTs numWorkers + warmup:false when both provided", async () => {
    const { startRuntime } = await import("../../src/services/runtime_client");
    await startRuntime(2, false);

    expect(apiFetch).toHaveBeenCalledTimes(1);
    const [path, init] = apiFetch.mock.calls[0];
    expect(path).toBe("/runtime/start");
    expect((init as RequestInit).method).toBe("POST");
    expect(bodyOf(init as RequestInit)).toEqual({ numWorkers: 2, warmup: false });
  });

  it("POSTs warmup:true when warmup enabled", async () => {
    const { startRuntime } = await import("../../src/services/runtime_client");
    await startRuntime(2, true);

    expect(bodyOf(apiFetch.mock.calls[0][1] as RequestInit)).toEqual({
      numWorkers: 2,
      warmup: true,
    });
  });

  it("includes warmup alone when numWorkers omitted", async () => {
    const { startRuntime } = await import("../../src/services/runtime_client");
    await startRuntime(undefined, true);

    expect(bodyOf(apiFetch.mock.calls[0][1] as RequestInit)).toEqual({ warmup: true });
  });

  it("sends no body when neither field is provided", async () => {
    const { startRuntime } = await import("../../src/services/runtime_client");
    await startRuntime();

    const init = apiFetch.mock.calls[0][1] as RequestInit;
    expect(init.method).toBe("POST");
    expect(bodyOf(init)).toBeNull();
  });
});
