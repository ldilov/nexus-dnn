import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { installStorage } from "./helpers/memory_storage";
import { ModelFamilySettings } from "../../src/views/recipe/components/model_family_settings";

beforeEach(() => { installStorage(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.useRealTimers(); });

function setup(fetchMock: ReturnType<typeof vi.fn>): void {
  vi.stubGlobal("fetch", (url: string, init: RequestInit) => url.endsWith("/families/indextts-2-5")
    ? Promise.resolve(json({ status: "available", statusDetail: null })) : fetchMock(url, init));
  render(<ModelFamilySettings deploymentId="dep-1" onFamilyChange={vi.fn()} onBusyChange={vi.fn()} />);
}

function response(modelFamily: string): Response {
  return new Response(JSON.stringify({ deploymentId: "dep-1", modelFamily }), { status: 200 });
}

describe("experimental model opt-in", () => {
  it("reads the saved model before enabling the toggle and saves an explicit opt-in", async () => {
    let resolveRead!: (value: Response) => void;
    const fetchMock = vi.fn().mockImplementationOnce(() => new Promise<Response>((resolve) => { resolveRead = resolve; }))
      .mockResolvedValueOnce(response("indextts-2-5"));
    setup(fetchMock);
    const toggle = screen.getByRole<HTMLInputElement>("checkbox", { name: "Use IndexTTS-2.5 (experimental)" });
    expect(toggle.disabled).toBe(true);
    expect(toggle.checked).toBe(false);
    resolveRead(response("indextts-2"));
    await waitFor(() => expect(toggle.disabled).toBe(false));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    fireEvent.click(toggle);
    await waitFor(() => expect(toggle.checked).toBe(true));
    expect(fetchMock.mock.calls[1]?.[0]).toContain("/deployments/dep-1/engine-settings");
    expect(JSON.parse(fetchMock.mock.calls[1]?.[1].body)).toEqual({ modelFamily: "indextts-2-5" });
    expect(fetchMock.mock.calls[1]?.[1].method).toBe("PATCH");
  });

  it("surfaces failed selection and retains the confirmed model without falling back", async () => {
    setup(vi.fn().mockResolvedValueOnce(response("indextts-2-5")).mockResolvedValueOnce(
      new Response(JSON.stringify({ category: "conflict", message: "A generation is still running" }), { status: 409 }),
    ));
    const toggle = screen.getByRole<HTMLInputElement>("checkbox");
    await waitFor(() => expect(toggle.checked).toBe(true));
    fireEvent.click(toggle);
    expect(await screen.findByRole("alert")).toHaveProperty("textContent", "A generation is still running");
    expect(toggle.checked).toBe(true);
  });

  it("keeps selection disabled when the initial model read fails", async () => {
    setup(vi.fn().mockRejectedValue(new Error("Model settings unavailable")));
    expect(await screen.findByRole("alert")).toHaveProperty("textContent", "Model settings unavailable");
    expect(screen.getByRole<HTMLInputElement>("checkbox").disabled).toBe(true);
  });

  it("rechecks the persisted model after an ambiguous save and blocks generation until confirmed", async () => {
    let resolveRead!: (value: Response) => void;
    const onFamilyChange = vi.fn();
    const onBusyChange = vi.fn();
    const fetchMock = vi.fn().mockResolvedValueOnce(response("indextts-2"))
      .mockRejectedValueOnce(new Error("Connection closed after save"))
      .mockImplementationOnce(() => new Promise<Response>((resolve) => { resolveRead = resolve; }));
    vi.stubGlobal("fetch", (url: string, init: RequestInit) => url.endsWith("/families/indextts-2-5")
    ? Promise.resolve(json({ status: "available", statusDetail: null })) : fetchMock(url, init));
    render(<ModelFamilySettings deploymentId="dep-1" onFamilyChange={onFamilyChange} onBusyChange={onBusyChange} />);
    const toggle = screen.getByRole<HTMLInputElement>("checkbox");
    await waitFor(() => expect(toggle.disabled).toBe(false));
    fireEvent.click(toggle);
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(3));
    expect(onFamilyChange).toHaveBeenLastCalledWith(null);
    expect(onBusyChange).toHaveBeenLastCalledWith(true);
    resolveRead(response("indextts-2-5"));
    await waitFor(() => expect(toggle.checked).toBe(true));
    expect(onFamilyChange).toHaveBeenLastCalledWith("indextts-2-5");
  });

  it("keeps generation blocked when an ambiguous save cannot be reconciled", async () => {
    setup(vi.fn().mockResolvedValueOnce(response("indextts-2"))
      .mockRejectedValueOnce(new Error("Connection lost"))
      .mockRejectedValueOnce(new Error("Cannot confirm selected model")));
    const toggle = screen.getByRole<HTMLInputElement>("checkbox");
    await waitFor(() => expect(toggle.disabled).toBe(false));
    fireEvent.click(toggle);
    expect(await screen.findByText(/Cannot confirm selected model/)).toBeTruthy();
    expect(toggle.disabled).toBe(true);
    expect(screen.getByRole("button", { name: "Retry model settings" })).toBeTruthy();
  });

 });

function json(value: unknown): Response { return new Response(JSON.stringify(value)); }

function deferred<T>(): { promise: Promise<T>; resolve: (value: T) => void } {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => { resolve = done; });
  return { promise, resolve };
}

function installSetup(options: { readiness?: () => Promise<Response>; job?: () => Promise<Response>; install?: () => Promise<Response> } = {}) {
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url.includes("engine-settings")) return response(init?.method === "PATCH" ? JSON.parse(init.body as string).modelFamily : "indextts-2-5");
    if (url.endsWith("/families/indextts-2-5")) return options.readiness?.() ?? json({ status: "not_installed", statusDetail: null });
    if (url.endsWith("/install-hint")) return json({ hostEndpoint: "/api/v1/extensions/nexus.audio.emotiontts/families/indextts-2-5/install", installRequest: {} });
    if (url.endsWith("/install")) return options.install?.() ?? json({ jobId: "download-25" });
    if (url.includes("/model-store/downloads/")) return options.job?.() ?? json({ data: { state: "downloading" } });
    throw new Error(`Unexpected request ${url}`);
  });
  vi.stubGlobal("fetch", fetchMock);
  const callbacks = { onFamilyChange: vi.fn(), onBusyChange: vi.fn() };
  const rendered = render(<ModelFamilySettings deploymentId="dep-1" {...callbacks} />);
  return { fetchMock, callbacks, ...rendered };
}

function posts(fetchMock: ReturnType<typeof vi.fn>) { return fetchMock.mock.calls.filter((call) => call[1]?.method === "POST"); }

async function tick(ms = 2000) { await act(async () => { await vi.advanceTimersByTimeAsync(ms); }); }

describe("persisted IndexTTS-2.5 installation", () => {
  it("shows Installed without a download action or POST for an available model", async () => {
    const { fetchMock } = installSetup({ readiness: async () => json({ status: "available", statusDetail: null }) });
    expect(await screen.findByText("IndexTTS-2.5 installed.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /download/i })).toBeNull();
    expect(posts(fetchMock)).toHaveLength(0);
  });

  it("does not advertise Download while readiness is unknown, and lets a failed read be retried", async () => {
    const pending = deferred<Response>();
    const readiness = vi.fn().mockImplementationOnce(() => pending.promise).mockRejectedValueOnce(new Error("Status unavailable"));
    const { fetchMock } = installSetup({ readiness });
    expect(await screen.findByText("Checking IndexTTS-2.5 installation…")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /download/i })).toBeNull();
    await act(async () => pending.resolve(json({ status: "unsupported" })));
    expect(await screen.findByRole("button", { name: "Check installation again" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: /download/i })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Check installation again" }));
    expect(await screen.findByText("Status unavailable")).toBeTruthy();
    expect(posts(fetchMock)).toHaveLength(0);
  });

  it("queues only after explicit Download, polls one request at a time, and hides the action when ready", async () => {
    vi.useFakeTimers();
    let available = false;
    const pendingJob = deferred<Response>();
    const job = vi.fn().mockImplementationOnce(() => pendingJob.promise);
    const { fetchMock } = installSetup({ readiness: async () => json({ status: available ? "available" : "not_installed" }), job });
    await tick(0);
    expect(posts(fetchMock)).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Download IndexTTS-2.5" }));
    await tick(0);
    expect(posts(fetchMock)).toHaveLength(1);
    expect(JSON.parse(posts(fetchMock)[0]?.[1].body)).toEqual({});
    expect(screen.queryByRole("button", { name: /download/i })).toBeNull();
    await tick(4000);
    fireEvent.focus(window);
    await tick(0);
    expect(job).toHaveBeenCalledTimes(1);
    await act(async () => pendingJob.resolve(json({ data: { state: "downloading" } })));
    expect(screen.getByText(/download in progress/)).toBeTruthy();
    available = true;
    await tick();
    expect(screen.getByText("IndexTTS-2.5 installed.")).toBeTruthy();
    const count = fetchMock.mock.calls.length;
    await tick(6000);
    expect(fetchMock).toHaveBeenCalledTimes(count);
    expect(posts(fetchMock)).toHaveLength(1);
  });

  it.each(["failed", "not_downloaded", "auth_required"])("offers explicit retry for %s without restarting a job automatically", async (state) => {
    vi.useFakeTimers();
    const { fetchMock } = installSetup({ job: async () => json({ data: { state } }) });
    await tick(0);
    fireEvent.click(screen.getByRole("button", { name: "Download IndexTTS-2.5" }));
    await tick(0);
    expect(screen.getByRole("button", { name: "Retry IndexTTS-2.5 download" })).toBeTruthy();
    await tick(6000);
    expect(posts(fetchMock)).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Retry IndexTTS-2.5 download" }));
    await tick(0);
    expect(posts(fetchMock)).toHaveLength(2);
  });

  it("retains a queue failure and retries only on explicit request", async () => {
    const install = vi.fn().mockRejectedValueOnce(new Error("Download unavailable")).mockResolvedValueOnce(json({ jobId: "retry" }));
    const { fetchMock } = installSetup({ install });
    fireEvent.click(await screen.findByRole("button", { name: "Download IndexTTS-2.5" }));
    expect(await screen.findByText("Download unavailable")).toBeTruthy();
    expect(posts(fetchMock)).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Retry IndexTTS-2.5 download" }));
    expect(await screen.findByText(/download in progress/)).toBeTruthy();
    expect(posts(fetchMock)).toHaveLength(2);
  });

  it("retries a status read after a queue failure and subsequent focus read failure", async () => {
    const readiness = vi.fn().mockResolvedValueOnce(json({ status: "not_installed" }))
      .mockRejectedValueOnce(new Error("Focus read failed"))
      .mockResolvedValueOnce(json({ status: "available" }));
    const { fetchMock } = installSetup({ readiness, install: async () => { throw new Error("Queue failed"); } });
    fireEvent.click(await screen.findByRole("button", { name: "Download IndexTTS-2.5" }));
    expect(await screen.findByText("Queue failed")).toBeTruthy();
    fireEvent.focus(window);
    expect(await screen.findByText("Focus read failed")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Check installation again" }));
    expect(await screen.findByText("IndexTTS-2.5 installed.")).toBeTruthy();
    expect(posts(fetchMock)).toHaveLength(1);
  });

  it("bounds an ambiguous install request and requires a status recheck before retrying", async () => {
    vi.useFakeTimers();
    const { fetchMock } = installSetup();
    const original = fetchMock.getMockImplementation();
    if (!original) throw new Error("Missing fetch fixture");
    fetchMock.mockImplementation((url, init) => {
      if (!url.endsWith("/install")) return original(url, init);
      return new Promise<Response>((_resolve, reject) => init?.signal?.addEventListener("abort", () => reject(new Error("Aborted"))));
    });
    await tick(0);
    fireEvent.click(screen.getByRole("button", { name: "Download IndexTTS-2.5" }));
    await tick(15_000);
    expect(screen.getByText(/Download request timed out/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /download/i })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Check installation again" }));
    await tick(0);
    expect(screen.getByRole("button", { name: "Download IndexTTS-2.5" })).toBeTruthy();
    expect(posts(fetchMock)).toHaveLength(1);
  });

  it("rechecks installation on focus without installing anything", async () => {
    let available = false;
    const { fetchMock } = installSetup({ readiness: async () => json({ status: available ? "available" : "not_installed" }) });
    await screen.findByRole("button", { name: "Download IndexTTS-2.5" });
    available = true;
    fireEvent.focus(window);
    expect(await screen.findByText("IndexTTS-2.5 installed.")).toBeTruthy();
    expect(posts(fetchMock)).toHaveLength(0);
  });

  it("ignores a stale readiness result after changing deployments", async () => {
    const oldRead = deferred<Response>();
    const readiness = vi.fn().mockImplementationOnce(() => oldRead.promise).mockImplementation(async () => json({ status: "available" }));
    const { rerender, callbacks, fetchMock } = installSetup({ readiness });
    await waitFor(() => expect(readiness).toHaveBeenCalledTimes(1));
    const oldSignal = fetchMock.mock.calls.find((call) => call[0].endsWith("/families/indextts-2-5"))?.[1]?.signal;
    rerender(<ModelFamilySettings deploymentId="dep-2" {...callbacks} />);
    expect(await screen.findByText("IndexTTS-2.5 installed.")).toBeTruthy();
    await act(async () => oldRead.resolve(json({ status: "not_installed" })));
    expect(oldSignal?.aborted).toBe(true);
    expect(screen.queryByRole("button", { name: /download/i })).toBeNull();
  });

  it("ignores a stale readiness result after switching model families", async () => {
    const oldRead = deferred<Response>();
    const readiness = vi.fn().mockImplementationOnce(() => oldRead.promise).mockImplementation(async () => json({ status: "available" }));
    installSetup({ readiness });
    const toggle = screen.getByRole<HTMLInputElement>("checkbox");
    await waitFor(() => expect(readiness).toHaveBeenCalledTimes(1));
    fireEvent.click(toggle);
    await waitFor(() => expect(toggle.checked).toBe(false));
    await act(async () => oldRead.resolve(json({ status: "not_installed" })));
    expect(screen.queryByRole("button", { name: /download/i })).toBeNull();
    fireEvent.click(toggle);
    expect(await screen.findByText("IndexTTS-2.5 installed.")).toBeTruthy();
  });

  it("aborts an active job read and stops polling on unmount", async () => {
    vi.useFakeTimers();
    const pendingJob = deferred<Response>();
    const { fetchMock, unmount } = installSetup({ job: () => pendingJob.promise });
    await tick(0);
    fireEvent.click(screen.getByRole("button", { name: "Download IndexTTS-2.5" }));
    await tick(0);
    const jobSignal = fetchMock.mock.calls.find((call) => call[0].includes("/model-store/downloads/"))?.[1]?.signal;
    unmount();
    expect(jobSignal?.aborted).toBe(true);
    const count = fetchMock.mock.calls.length;
    await act(async () => pendingJob.resolve(json({ data: { state: "downloaded" } })));
    await tick(6000);
    expect(fetchMock).toHaveBeenCalledTimes(count);
  });
});
