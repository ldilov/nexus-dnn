import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  EXTENSION_UI_BEFORE_RELOAD,
  fetchExtensionComponents,
  loadAndRegister,
  resetExtensionUiCachesForTest,
} from "../extension_ui";
import type { ExtensionComponentSummary } from "../ui_catalog";

const revisionA = "a".repeat(64);
const revisionB = "b".repeat(64);
const summary = (revision = revisionA): ExtensionComponentSummary => ({
  extension_id: "nexus.test.freshness",
  tag: "ext-freshness",
  asset_href: `/api/v1/extensions/nexus.test.freshness/ui/_rev/${revision}/app.js`,
  entry: "register",
});

function response(components: ExtensionComponentSummary[]): Response {
  return new Response(JSON.stringify({ schema_version: "1", components }), {
    headers: { "content-type": "application/json" },
  });
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

describe("extension UI freshness", () => {
  let fetchMock: ReturnType<typeof vi.fn>;
  let reload: ReturnType<typeof vi.fn>;
  let surface: EventTarget;
  let visible: DocumentVisibilityState;

  beforeEach(() => {
    resetExtensionUiCachesForTest();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-10-13T00:00:00Z"));
    reload = vi.fn();
    surface = new EventTarget();
    vi.stubGlobal(
      "window",
      Object.assign(surface, {
        location: { reload },
        setInterval: globalThis.setInterval,
        clearInterval: globalThis.clearInterval,
      }),
    );
    visible = "visible";
    vi.spyOn(document, "visibilityState", "get").mockImplementation(() => visible);
    fetchMock = vi.fn(async () => response([summary()]));
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    resetExtensionUiCachesForTest();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  async function focus(): Promise<void> {
    surface.dispatchEvent(new Event("focus"));
    await vi.advanceTimersByTimeAsync(0);
  }

  it("coalesces catalog requests and bypasses HTTP caches", async () => {
    const pending = deferred<Response>();
    fetchMock.mockReturnValueOnce(pending.promise);
    const first = fetchExtensionComponents();
    const second = fetchExtensionComponents({ force: true });
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledWith("/api/v1/ui/extension-components", {
      headers: { accept: "application/json" },
      cache: "no-store",
      signal: expect.any(AbortSignal),
    });
    pending.resolve(response([summary()]));
    expect(await first).toBe(await second);
  });

  it("expires the in-memory catalog and retries failed fetches", async () => {
    await fetchExtensionComponents();
    await fetchExtensionComponents();
    expect(fetchMock).toHaveBeenCalledOnce();
    await vi.advanceTimersByTimeAsync(31_000);
    fetchMock.mockRejectedValueOnce(new Error("offline"));
    await expect(fetchExtensionComponents()).rejects.toThrow("offline");
    fetchMock.mockResolvedValueOnce(response([summary(revisionB)]));
    expect((await fetchExtensionComponents()).get("ext-freshness")?.asset_href).toContain(
      revisionB,
    );
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("aborts a stalled catalog request and allows a fresh request afterward", async () => {
    let signal: AbortSignal | undefined;
    fetchMock.mockImplementationOnce((_url: string, options: RequestInit) => {
      signal = options.signal as AbortSignal;
      return new Promise<Response>((_resolve, reject) => {
        signal?.addEventListener("abort", () => reject(signal?.reason), { once: true });
      });
    });
    const failed = expect(fetchExtensionComponents()).rejects.toThrow("timed out");
    await vi.advanceTimersByTimeAsync(15_000);
    await failed;
    expect(signal?.aborted).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
    fetchMock.mockResolvedValueOnce(response([summary(revisionB)]));
    expect((await fetchExtensionComponents({ force: true })).get("ext-freshness")?.asset_href)
      .toContain(revisionB);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("clears the catalog deadline after a successful response", async () => {
    await fetchExtensionComponents();
    const signal = (fetchMock.mock.calls[0]?.[1] as RequestInit).signal;
    expect(vi.getTimerCount()).toBe(0);
    await vi.advanceTimersByTimeAsync(15_000);
    expect(signal?.aborted).toBe(false);
  });

  it("deduplicates registration and preserves the content-versioned module path", async () => {
    const register = vi.fn();
    const importer = vi.fn(async () => ({ register }));
    await Promise.all([
      loadAndRegister("ext-freshness", importer),
      loadAndRegister("ext-freshness", importer),
    ]);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(importer).toHaveBeenCalledExactlyOnceWith(summary().asset_href);
    expect(register).toHaveBeenCalledOnce();
    const moduleUrl = new URL(summary().asset_href, "https://nexus.test");
    expect(new URL("./app.css", moduleUrl).pathname).toBe(
      `/api/v1/extensions/nexus.test.freshness/ui/_rev/${revisionA}/app.css`,
    );
    expect(new URL("./chunks/helper.js", moduleUrl).pathname).toBe(
      `/api/v1/extensions/nexus.test.freshness/ui/_rev/${revisionA}/chunks/helper.js`,
    );
    expect(reload).not.toHaveBeenCalled();
  });

  it("retries registration after an import failure", async () => {
    const importer = vi
      .fn()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce({ register: vi.fn() });
    await expect(loadAndRegister("ext-freshness", importer)).rejects.toThrow("offline");
    await loadAndRegister("ext-freshness", importer);
    expect(importer).toHaveBeenCalledTimes(2);
    expect(reload).not.toHaveBeenCalled();
  });

  it("does not watch or reload unsuccessful registrations", async () => {
    await expect(
      loadAndRegister("ext-freshness", async () => ({
        register: () => {
          throw new Error("registration failed");
        },
      })),
    ).rejects.toThrow("registration failed");
    expect(vi.getTimerCount()).toBe(0);
    fetchMock.mockResolvedValueOnce(response([summary(revisionB)]));
    await fetchExtensionComponents({ force: true });
    expect(reload).not.toHaveBeenCalled();
    const importer = vi.fn(async () => ({ register: vi.fn() }));
    await loadAndRegister("ext-freshness", importer);
    expect(importer).toHaveBeenCalledExactlyOnceWith(summary(revisionB).asset_href);
    expect(reload).not.toHaveBeenCalled();
  });

  it("reloads once when a loaded module changes", async () => {
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    fetchMock.mockImplementation(async () => response([summary(revisionB)]));
    await focus();
    await focus();
    document.dispatchEvent(new Event("visibilitychange"));
    await vi.advanceTimersByTimeAsync(60_000);
    expect(reload).toHaveBeenCalledOnce();
  });

  it("reloads when the loaded registration entry changes", async () => {
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    fetchMock.mockResolvedValueOnce(response([{ ...summary(), entry: "registerNew" }]));
    await focus();
    expect(reload).toHaveBeenCalledOnce();
  });

  it("does not reload for unchanged or unloaded components", async () => {
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    fetchMock.mockResolvedValueOnce(
      response([summary(), { ...summary(revisionB), tag: "ext-unloaded" }]),
    );
    await focus();
    await focus();
    expect(reload).not.toHaveBeenCalled();
  });

  it("reloads once when a loaded component is removed", async () => {
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    fetchMock.mockImplementation(async () => response([]));
    await focus();
    await focus();
    expect(reload).toHaveBeenCalledOnce();
  });

  it("does not reload when only an unloaded component is removed", async () => {
    fetchMock.mockResolvedValueOnce(response([
      summary(),
      { ...summary(revisionB), tag: "ext-unloaded" },
    ]));
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    await focus();
    expect(reload).not.toHaveBeenCalled();
  });

  it("lets a reload guard defer the update and retries after the guard is removed", async () => {
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    const guard = vi.fn((event: Event) => event.preventDefault());
    surface.addEventListener(EXTENSION_UI_BEFORE_RELOAD, guard);
    fetchMock.mockImplementation(async () => response([summary(revisionB)]));
    await focus();
    expect(guard).toHaveBeenCalledOnce();
    expect(reload).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(45_000);
    expect(guard).toHaveBeenCalledTimes(2);
    expect(reload).not.toHaveBeenCalled();
    surface.removeEventListener(EXTENSION_UI_BEFORE_RELOAD, guard);
    await focus();
    await focus();
    expect(reload).toHaveBeenCalledOnce();
  });

  it("reports offline refreshes and retries on the next focus", async () => {
    const warning = vi.spyOn(console, "warn").mockImplementation(() => {});
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    fetchMock.mockRejectedValueOnce(new Error("offline"));
    await focus();
    expect(warning).toHaveBeenCalledOnce();
    expect(reload).not.toHaveBeenCalled();
    fetchMock.mockResolvedValueOnce(response([summary(revisionB)]));
    await focus();
    expect(reload).toHaveBeenCalledOnce();
  });

  it("reports a stalled refresh and checks for loaded updates on the next focus", async () => {
    const warning = vi.spyOn(console, "warn").mockImplementation(() => {});
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    let signal: AbortSignal | undefined;
    fetchMock.mockImplementationOnce((_url: string, options: RequestInit) => {
      signal = options.signal as AbortSignal;
      return new Promise<Response>((_resolve, reject) => {
        signal?.addEventListener("abort", () => reject(signal?.reason), { once: true });
      });
    });
    await focus();
    expect(warning).not.toHaveBeenCalled();
    expect(signal?.aborted).toBe(false);
    await vi.advanceTimersByTimeAsync(15_000);
    expect(signal?.aborted).toBe(true);
    expect(warning).toHaveBeenCalledOnce();
    expect(reload).not.toHaveBeenCalled();
    fetchMock.mockResolvedValueOnce(response([summary(revisionB)]));
    await focus();
    expect(reload).toHaveBeenCalledOnce();
  });

  it("checks only visible tabs on interval and checks when they become visible", async () => {
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    visible = "hidden";
    await vi.advanceTimersByTimeAsync(60_000);
    expect(fetchMock).toHaveBeenCalledOnce();
    document.dispatchEvent(new Event("visibilitychange"));
    await vi.advanceTimersByTimeAsync(0);
    expect(fetchMock).toHaveBeenCalledOnce();
    visible = "visible";
    fetchMock.mockResolvedValueOnce(response([summary(revisionB)]));
    document.dispatchEvent(new Event("visibilitychange"));
    await vi.advanceTimersByTimeAsync(0);
    expect(reload).toHaveBeenCalledOnce();
  });

  it("coalesces focus, visibility and polling refreshes", async () => {
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    await vi.advanceTimersByTimeAsync(44_000);
    const pending = deferred<Response>();
    fetchMock.mockReturnValueOnce(pending.promise);
    await focus();
    document.dispatchEvent(new Event("visibilitychange"));
    await vi.advanceTimersByTimeAsync(1_000);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    pending.resolve(response([summary(revisionB)]));
    await vi.advanceTimersByTimeAsync(0);
    expect(reload).toHaveBeenCalledOnce();
  });

  it("detects loaded changes during visible polling without a focus event", async () => {
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    fetchMock.mockResolvedValueOnce(response([summary(revisionB)]));
    await vi.advanceTimersByTimeAsync(45_000);
    expect(reload).toHaveBeenCalledOnce();
  });

  it("detects a refresh that completed while the old module was importing", async () => {
    const importing = deferred<Record<string, unknown>>();
    const importer = vi.fn(() => importing.promise);
    const registration = loadAndRegister("ext-freshness", importer);
    await vi.advanceTimersByTimeAsync(0);
    expect(importer).toHaveBeenCalledOnce();
    fetchMock.mockResolvedValueOnce(response([summary(revisionB)]));
    await fetchExtensionComponents({ force: true });
    expect(reload).not.toHaveBeenCalled();
    importing.resolve({ register: vi.fn() });
    await registration;
    expect(reload).toHaveBeenCalledOnce();
  });

  it("cleans up watcher listeners and timers on reset", async () => {
    await loadAndRegister("ext-freshness", async () => ({ register: vi.fn() }));
    expect(vi.getTimerCount()).toBe(1);
    resetExtensionUiCachesForTest();
    expect(vi.getTimerCount()).toBe(0);
    await focus();
    document.dispatchEvent(new Event("visibilitychange"));
    await vi.advanceTimersByTimeAsync(60_000);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(reload).not.toHaveBeenCalled();
  });

  it("does not let a request from before reset replace the new catalog", async () => {
    const pending = deferred<Response>();
    fetchMock.mockReturnValueOnce(pending.promise);
    const previous = fetchExtensionComponents();
    resetExtensionUiCachesForTest();
    fetchMock.mockResolvedValueOnce(response([summary(revisionB)]));
    await fetchExtensionComponents();
    pending.resolve(response([summary()]));
    await previous;
    expect((await fetchExtensionComponents()).get("ext-freshness")?.asset_href).toContain(
      revisionB,
    );
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(reload).not.toHaveBeenCalled();
  });
});
