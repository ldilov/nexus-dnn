import { afterEach, describe, expect, it, vi } from "vitest";
import { API_BASE, type RenderRun, ltxApi } from "../../src/api";
import {
  createSavedRerunController,
  prepareSavedRerun,
  savedRerunUnavailableReason,
  type SavedRerunDependencies,
} from "../../src/studio/components/saved_rerun";

function savedRun(): RenderRun {
  return {
    id: "saved-run",
    project_id: "project-original",
    status: "completed",
    runtime_profile: "nexus.video.ltx23.rtx50-ltx25-nvfp4",
    progress_percent: 100,
    segment_count: 1,
    completed_segments: 1,
    requested_duration_seconds: 5,
    width: 896,
    height: 1536,
    base_fps: 24,
    output_fps: 48,
    created_at: "2026-10-14T08:00:00Z",
    segments: [],
    restart_count: 0,
    max_restart_count: 0,
    request: {
      project_id: "project-original",
      deployment_id: "dep-original",
      prompt: "The rain settles on a window",
      negative_prompt: null,
      style_prompt: "muted colors",
      character_prompt: null,
      duration_seconds: 5,
      runtime_profile: "rtx50-ltx25-nvfp4",
      quality_preset: "high",
      width: 896,
      height: 1536,
      base_fps: 24,
      output_fps: 48,
      seed: 42,
      input_image_artifact_id: "image-original",
      scenes: [{ prompt: "A bead of water rolls down", duration_seconds: null, seed: 106 }],
      advanced: {
        sampler: "euler_ancestral",
        stage2_sampler: null,
        reference_strength: null,
        output_width: 1080,
        output_height: 1920,
        output_fps: 48,
        refine_compile: false,
        future_sampler_option: { values: [null, 0, false, "unchanged"] },
      },
      future_request_option: { nested: [null, "preserved"] },
    },
  } as unknown as RenderRun;
}

function deferred<T>() {
  let resolve: (value: T) => void = () => { throw new Error("Deferred promise not initialized"); };
  let reject: (reason: unknown) => void = () => { throw new Error("Deferred promise not initialized"); };
  const promise = new Promise<T>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, resolve, reject };
}

function workflow(overrides: Partial<SavedRerunDependencies> = {}) {
  const dependencies = {
    getRun: vi.fn().mockResolvedValue(savedRun()),
    submit: vi.fn().mockResolvedValue(true),
    blocked: vi.fn().mockReturnValue(null),
    onState: vi.fn(),
    onStarted: vi.fn(),
    thumbForRun: vi.fn().mockReturnValue("data:image/png;base64,cached"),
    ...overrides,
  };
  return { dependencies, controller: createSavedRerunController(dependencies) };
}

afterEach(() => vi.unstubAllGlobals());

describe("saved request replay", () => {
  it("preserves the serialized recipe including unknown fields, nested nulls and scene seeds", () => {
    const run = savedRun();
    const original = JSON.stringify(run.request);
    const { deployment_id: _ownership, ...expected } = JSON.parse(original);
    const prepared = prepareSavedRerun(run);
    expect(JSON.stringify(prepared.request)).toBe(JSON.stringify(expected));
    expect(JSON.stringify(run.request)).toBe(original);
    expect(prepared.request).not.toBe(run.request);
    expect(prepared.request.advanced).not.toBe(run.request?.advanced);
    expect(prepared.request.scenes).not.toBe(run.request?.scenes);
  });

  it("records metadata from the original request and existing cached source", () => {
    const prepared = prepareSavedRerun(savedRun(), "data:image/png;base64,cached");
    expect(prepared.meta).toEqual({
      prompt: "The rain settles on a window",
      seconds: 5,
      frame: { width: 896, height: 1536 },
      output: { width: 1080, height: 1920, fps: 48 },
      seed: 42,
      thumbSource: "data:image/png;base64,cached",
    });
    expect(prepareSavedRerun(savedRun(), "/api/source.png").meta.thumbSource).toBeNull();
  });

  it("retains recorded null and omitted fields instead of filling current defaults", () => {
    const run = savedRun();
    const request = run.request as unknown as Record<string, unknown>;
    request.advanced = null;
    request.scenes = null;
    const { style_prompt: _style, ...withoutStyle } = request;
    run.request = withoutStyle as unknown as RenderRun["request"];
    const prepared = prepareSavedRerun(run);
    expect(prepared.request.advanced).toBeNull();
    expect(prepared.request.scenes).toBeNull();
    expect(prepared.request).not.toHaveProperty("style_prompt");
  });

  it.each([null, undefined, -1, 1.5, Number.MAX_SAFE_INTEGER + 1])("refuses unavailable or unsafe saved seed %s", (seed) => {
    const run = savedRun();
    Object.assign(run.request ?? {}, { seed });
    expect(savedRerunUnavailableReason(run)).toMatch(/saved seed is unavailable/i);
    expect(() => prepareSavedRerun(run)).toThrow(/saved seed is unavailable/i);
  });

  it("accepts seed zero without deriving a fresh seed", () => {
    const run = savedRun();
    if (run.request) run.request.seed = 0;
    expect(prepareSavedRerun(run).request.seed).toBe(0);
  });

  it("refuses old runs without saved requests", () => {
    const run = { ...savedRun(), request: null };
    expect(savedRerunUnavailableReason(run)).toMatch(/did not record its settings/i);
  });

  it("refuses legacy runs even if a request claims the current profile", () => {
    const run = { ...savedRun(), runtime_profile: "nexus.video.ltx23.rtx50-fp8" };
    expect(savedRerunUnavailableReason(run)).toMatch(/view only/i);
  });

  it("refuses ambiguous Auto instead of silently changing the model path", () => {
    const run = savedRun();
    if (run.request) run.request.runtime_profile = "auto";
    expect(savedRerunUnavailableReason(run)).toMatch(/runtime is ambiguous/i);
  });

  it.each(["queued", "waiting_for_runtime", "rendering", "encoding"])("refuses source runs still %s", (status) => {
    expect(savedRerunUnavailableReason({ ...savedRun(), status })).toMatch(/wait for the original render/i);
  });

  it("submits standalone without the old deployment and rebinds an embedded replay to the current deployment", async () => {
    const fetchMock = vi.fn().mockImplementation(() => Promise.resolve(new Response(JSON.stringify({ id: "new-run", status: "queued" }))));
    vi.stubGlobal("fetch", fetchMock);
    const prepared = prepareSavedRerun(savedRun());
    await ltxApi.createRender(prepared.request, null);
    const standalone = JSON.parse(fetchMock.mock.calls[0]?.[1].body);
    expect(standalone).not.toHaveProperty("deployment_id");
    expect(standalone.project_id).toBe("project-original");
    await ltxApi.createRender(prepared.request, "dep-current");
    const embedded = JSON.parse(fetchMock.mock.calls[1]?.[1].body);
    expect(embedded).toEqual({ ...standalone, deployment_id: "dep-current" });
    expect(prepared.request).not.toHaveProperty("deployment_id");
  });
});

describe("saved rerun preparation lifecycle", () => {
  it("fetches a fresh saved request and submits without any draft or monitor selection mutation", async () => {
    const { controller, dependencies } = workflow();
    expect(await controller.rerun("saved-run")).toBe(true);
    expect(dependencies.getRun).toHaveBeenCalledWith("saved-run", expect.any(AbortSignal));
    expect(dependencies.submit).toHaveBeenCalledWith(
      prepareSavedRerun(savedRun()).request,
      prepareSavedRerun(savedRun(), "data:image/png;base64,cached").meta,
    );
    expect(dependencies.onStarted).toHaveBeenCalledOnce();
    expect(dependencies.onState).toHaveBeenLastCalledWith({ pendingId: null, error: null });
    expect(controller.isPending()).toBe(false);
  });

  it("does not fetch or post while a render/runtime blocker is present", async () => {
    const { controller, dependencies } = workflow({ blocked: () => "The runtime is not ready." });
    expect(await controller.rerun("saved-run")).toBe(false);
    expect(dependencies.getRun).not.toHaveBeenCalled();
    expect(dependencies.submit).not.toHaveBeenCalled();
    expect(dependencies.onState).toHaveBeenCalledWith({ pendingId: null, error: "The runtime is not ready." });
  });

  it("rechecks shared busy/readiness state after fetching and before POST", async () => {
    const pending = deferred<RenderRun>();
    let blocker: string | null = null;
    const { controller, dependencies } = workflow({ getRun: () => pending.promise, blocked: () => blocker });
    const first = controller.rerun("saved-run");
    blocker = "Another render has started.";
    pending.resolve(savedRun());
    expect(await first).toBe(false);
    expect(dependencies.submit).not.toHaveBeenCalled();
    expect(dependencies.onState).toHaveBeenLastCalledWith({ pendingId: null, error: expect.stringContaining(blocker) });
  });

  it("rejects overlapping preparation immediately and keeps the lock throughout POST", async () => {
    const loading = deferred<RenderRun>();
    const starting = deferred<boolean>();
    const { controller, dependencies } = workflow({ getRun: () => loading.promise, submit: vi.fn(() => starting.promise) });
    const first = controller.rerun("saved-run");
    expect(controller.isPending()).toBe(true);
    expect(await controller.rerun("another-run")).toBe(false);
    loading.resolve(savedRun());
    await Promise.resolve();
    expect(dependencies.submit).toHaveBeenCalledOnce();
    expect(controller.isPending()).toBe(true);
    expect(await controller.rerun("another-run")).toBe(false);
    starting.resolve(true);
    expect(await first).toBe(true);
    expect(controller.isPending()).toBe(false);
  });

  it("aborts preparation on unmount and never posts even when fetch ignores cancellation", async () => {
    const pending = deferred<RenderRun>();
    let signal: AbortSignal | undefined;
    const { controller, dependencies } = workflow({ getRun: (_id, current) => { signal = current; return pending.promise; } });
    const first = controller.rerun("saved-run");
    controller.cancel();
    expect(signal?.aborted).toBe(true);
    pending.resolve(savedRun());
    expect(await first).toBe(false);
    expect(dependencies.submit).not.toHaveBeenCalled();
    expect(dependencies.onStarted).not.toHaveBeenCalled();
    expect(dependencies.onState).toHaveBeenCalledTimes(1);
  });

  it("shows fetch failure without POST or a monitor-selection callback", async () => {
    const { controller, dependencies } = workflow({ getRun: vi.fn().mockRejectedValue(new Error("404 Not Found")) });
    expect(await controller.rerun("saved-run")).toBe(false);
    expect(dependencies.submit).not.toHaveBeenCalled();
    expect(dependencies.onStarted).not.toHaveBeenCalled();
    expect(dependencies.onState).toHaveBeenLastCalledWith({ pendingId: null, error: expect.stringContaining("404 Not Found") });
  });

  it("shows invalid historical settings without POST", async () => {
    const { controller, dependencies } = workflow({ getRun: async () => ({ ...savedRun(), request: null }) });
    expect(await controller.rerun("saved-run")).toBe(false);
    expect(dependencies.submit).not.toHaveBeenCalled();
    expect(dependencies.onState).toHaveBeenLastCalledWith({ pendingId: null, error: expect.stringContaining("did not record its settings") });
  });

  it("does not post when a previously completed source has resumed by the fresh GET", async () => {
    const { controller, dependencies } = workflow({ getRun: async () => ({ ...savedRun(), status: "rendering" }) });
    expect(await controller.rerun("saved-run")).toBe(false);
    expect(dependencies.submit).not.toHaveBeenCalled();
    expect(dependencies.onStarted).not.toHaveBeenCalled();
    expect(dependencies.onState).toHaveBeenLastCalledWith({ pendingId: null, error: expect.stringMatching(/wait for the original render/i) });
  });

  it("does not submit settings returned for another run", async () => {
    const { controller, dependencies } = workflow({ getRun: async () => ({ ...savedRun(), id: "different-run" }) });
    expect(await controller.rerun("saved-run")).toBe(false);
    expect(dependencies.submit).not.toHaveBeenCalled();
    expect(dependencies.onState).toHaveBeenLastCalledWith({ pendingId: null, error: expect.stringContaining("selected run") });
  });

  it("releases the lock after POST failure and keeps the failure visible", async () => {
    const { controller, dependencies } = workflow({ submit: vi.fn().mockResolvedValue(false) });
    expect(await controller.rerun("saved-run")).toBe(false);
    expect(controller.isPending()).toBe(false);
    expect(dependencies.onStarted).not.toHaveBeenCalled();
    expect(dependencies.onState).toHaveBeenLastCalledWith({ pendingId: null, error: expect.stringContaining("monitor for details") });
  });

  it("passes cancellation to the encoded saved-run GET route", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(savedRun())));
    vi.stubGlobal("fetch", fetchMock);
    const cancellation = new AbortController();
    await ltxApi.getRender("run/id", cancellation.signal);
    expect(fetchMock).toHaveBeenCalledWith(`${API_BASE}/renders/run%2Fid`, expect.objectContaining({ signal: cancellation.signal }));
  });
});
