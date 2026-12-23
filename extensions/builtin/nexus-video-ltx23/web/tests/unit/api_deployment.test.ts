import { afterEach, describe, expect, it, vi } from "vitest";
import { API_BASE, type CreateRenderRequest, ltxApi } from "../../src/api";

const request: CreateRenderRequest = {
  prompt: "A lake at dusk",
  duration_seconds: 5,
  runtime_profile: "rtx50-ltx25-nvfp4",
  quality_preset: "balanced_16gb",
};

afterEach(() => vi.unstubAllGlobals());

function captureRender(): ReturnType<typeof vi.fn> {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "render", status: "queued" })));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("render deployment ownership", () => {
  it("links an embedded render to its deployment without changing the recipe", async () => {
    const fetchMock = captureRender();
    await ltxApi.createRender(request, "dep-studio");
    expect(fetchMock).toHaveBeenCalledWith(`${API_BASE}/renders`, expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ ...request, deployment_id: "dep-studio" }),
    }));
    expect(request).not.toHaveProperty("deployment_id");
  });

  it("keeps standalone submissions backwards compatible", async () => {
    const fetchMock = captureRender();
    await ltxApi.createRender(request, null);
    expect(fetchMock).toHaveBeenCalledWith(`${API_BASE}/renders`, expect.objectContaining({
      body: JSON.stringify(request),
    }));
  });

  it("uses the current mount instead of ownership copied from an old request", async () => {
    const fetchMock = captureRender();
    await ltxApi.createRender({ ...request, deployment_id: "dep-old" }, "dep-current");
    expect(fetchMock).toHaveBeenCalledWith(`${API_BASE}/renders`, expect.objectContaining({
      body: JSON.stringify({ ...request, deployment_id: "dep-current" }),
    }));
  });
});
