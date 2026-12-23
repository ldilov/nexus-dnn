import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { installStorage } from "./helpers/memory_storage";
import { createMemoryRouter, RouterProvider } from "react-router";
import type { RecipeUiProps } from "../../src/views/recipe/recipe.ui";
import type { CreateRunRequest } from "../../src/services/types";
import { dispatchTriggerGenerate } from "../../src/views/recipe/lib/run_events";

// Keep the production editor, controls, model selector and submission path; omit unrelated panels.
vi.mock("../../src/views/recipe/recipe.ui", () => ({
  RecipeUi: (props: RecipeUiProps) => <>{props.hero}{props.scriptSection}{props.quickActions}{props.performanceSection}</>,
}));

import { RecipeView } from "../../src/views/recipe/recipe.view";

beforeEach(() => { installStorage(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

async function setup(budget: number, policy?: string, temperature: unknown = 0.8): Promise<CreateRunRequest[]> {
  const requests: CreateRunRequest[] = [];
  const deployment = { deploymentId: "dep-1", displayName: "Speech", defaultVoiceAssetId: "voice-1",
    defaultOutputFormat: "wav", defaultSpeedFactor: 1,
    defaultGenerationOverridesJson: JSON.stringify({ max_text_tokens_per_segment: budget, temperature,
      ...(policy ? { speech_render_policy: policy } : {}) }) };
  vi.stubGlobal("EventSource", class { addEventListener(): void {} close(): void {} });
  vi.stubGlobal("fetch", vi.fn(async (input: string, init?: RequestInit) => {
    let result: unknown = {};
    if (input.includes("/voice-assets?")) result = { voiceAssets: [{ voiceAssetId: "voice-1",
      displayName: "Danielle", kind: "speaker", isActive: true, deploymentId: "dep-1" }] };
    else if (input.includes("/presets")) result = { presets: [{ presetId: "happy-1", presetName: "Happy",
      deploymentId: "dep-1", vector: [1, 0, 0, 0, 0, 0, 0, 0] }] };
    else if (input.endsWith("/engine-settings")) result = { deploymentId: "dep-1", modelFamily: "indextts-2" };
    else if (input.endsWith("/runtime/health")) result = { badge: "ready", modelLoaded: true,
      workersActive: 1, workersCeiling: 1, vramUsedMb: 0, vramTotalMb: 0 };
    else if (input.endsWith("/runs") && init?.method === "POST") {
      requests.push(JSON.parse(String(init.body)) as CreateRunRequest);
      result = { runId: "run-1", queuePosition: 0, preflight: { unresolvedCharacters: [], predictedFilenames: [], parserWarnings: [] } };
    }
    return new Response(JSON.stringify(result));
  }));
  const loaderData = { deployment, mappings: [], runs: [] };
  const router = createMemoryRouter([{ id: "recipe", path: "/", loader: () => loaderData, element: <RecipeView /> }],
    { hydrationData: { loaderData: { recipe: loaderData } } });
  render(<RouterProvider router={router} />);
  await waitFor(() => expect(screen.getByRole<HTMLInputElement>("checkbox", { name: /Use IndexTTS/ }).disabled).toBe(false));
  return requests;
}

async function castStoryboard(emotion?: string): Promise<void> {
  fireEvent.click(screen.getByRole("radio", { name: "Storyboard" }));
  fireEvent.click(screen.getByRole("button", { name: "Edit text" }));
  fireEvent.change(screen.getByRole("textbox", { name: "Storyboard script text" }), { target: { value: "Hello." } });
  fireEvent.click(screen.getByRole("button", { name: "Done" }));
  fireEvent.click(screen.getByRole("button", { name: "Hello." }));
  if (emotion) fireEvent.click(await screen.findByRole("radio", { name: emotion }));
  fireEvent.click(await screen.findByRole("button", { name: "Cast" }));
}

describe("RecipeView generation policy", () => {
  it.each(["quick", "storyboard"])("rejects trigger-generate events with invalid %s settings", async (mode) => {
    const requests = await setup(80);
    if (mode === "storyboard") await castStoryboard("Happy");
    else fireEvent.change(screen.getByPlaceholderText(/Type or paste plain text/), { target: { value: "Hello." } });
    await waitFor(() => expect(screen.getByRole<HTMLButtonElement>("button", { name: /generate/i }).disabled).toBe(false));
    for (const value of ["0", ""]) {
      fireEvent.change(screen.getByLabelText("Temperature"), { target: { value } });
      await act(async () => { dispatchTriggerGenerate(); });
      expect(requests).toHaveLength(0);
    }
    fireEvent.change(screen.getByLabelText("Temperature"), { target: { value: "0.75" } });
    await act(async () => { dispatchTriggerGenerate(); });
    await waitFor(() => expect(requests).toHaveLength(1));
    expect(requests[0]?.generation?.temperature).toBe(0.75);
  });

  it("submits cast emotion with the intensity selected in the actual RecipeView", async () => {
    const requests = await setup(80);
    await castStoryboard("Happy");
    fireEvent.change(screen.getByRole("slider", { name: "Intensity" }), { target: { value: "0.35" } });
    const generate = screen.getByRole<HTMLButtonElement>("button", { name: /generate/i });
    await waitFor(() => expect(generate.disabled).toBe(false));
    fireEvent.click(generate);
    await waitFor(() => expect(requests).toHaveLength(1));
    expect(requests[0]?.prebuiltSegments?.[0]?.emotion).toEqual({
      mode: "emotion_vector", vector: [1, 0, 0, 0, 0, 0, 0, 0], emotionAlpha: 0.35,
    });
  });

  it.each([0, -1, null, "", "NaN", "Infinity"])("blocks saved invalid temperature %s until corrected", async (temperature) => {
    const requests = await setup(80, undefined, temperature);
    fireEvent.change(screen.getByPlaceholderText(/Type or paste plain text/), { target: { value: "Hello." } });
    const generate = screen.getByRole<HTMLButtonElement>("button", { name: /generate/i });
    expect(generate.disabled).toBe(true);
    expect(screen.getByLabelText("Temperature").getAttribute("aria-invalid")).toBe("true");
    fireEvent.click(generate);
    expect(requests).toHaveLength(0);
    fireEvent.change(screen.getByLabelText("Temperature"), { target: { value: "0.7" } });
    await waitFor(() => expect(generate.disabled).toBe(false));
    fireEvent.click(generate);
    await waitFor(() => expect(requests).toHaveLength(1));
    expect(requests[0]?.generation?.temperature).toBe(0.7);
  });

  it("keeps an empty temperature draft invalid rather than submitting zero or the previous value", async () => {
    const requests = await setup(80);
    fireEvent.change(screen.getByPlaceholderText(/Type or paste plain text/), { target: { value: "Hello." } });
    const temperature = screen.getByLabelText<HTMLInputElement>("Temperature");
    fireEvent.change(temperature, { target: { value: "" } });
    expect(temperature.value).toBe("");
    expect(screen.getByRole<HTMLButtonElement>("button", { name: /generate/i }).disabled).toBe(true);
    expect(requests).toHaveLength(0);
    fireEvent.change(temperature, { target: { value: "0" } });
    expect(screen.getByRole<HTMLButtonElement>("button", { name: /generate/i }).disabled).toBe(true);
    fireEvent.change(temperature, { target: { value: "0.85" } });
    const generate = screen.getByRole<HTMLButtonElement>("button", { name: /generate/i });
    await waitFor(() => expect(generate.disabled).toBe(false));
    fireEvent.click(generate);
    await waitFor(() => expect(requests).toHaveLength(1));
    expect(requests[0]?.generation?.temperature).toBe(0.85);
  });

  it("selects Storyboard and sends phrases-v1 through the actual outgoing HTTP request", async () => {
    const requests = await setup(80);
    await castStoryboard();
    const generate = screen.getByRole<HTMLButtonElement>("button", { name: /generate/i });
    await waitFor(() => expect(generate.disabled).toBe(false));
    fireEvent.click(generate);
    await waitFor(() => expect(requests).toHaveLength(1));
    expect(requests[0]?.generation).toMatchObject({ speech_render_policy: "phrases-v1", max_text_tokens_per_segment: 80, num_beams: 10 });
    expect(requests[0]?.prebuiltSegments).toHaveLength(1);
    expect(requests[0]?.prebuiltSegments?.[0]?.text).toBe("Hello.");
  });

  it("generates a legacy request with its saved 600-token budget", async () => {
    const requests = await setup(600);
    fireEvent.change(screen.getByPlaceholderText(/Type or paste plain text/), { target: { value: "Hello." } });
    const generate = screen.getByRole<HTMLButtonElement>("button", { name: /generate/i });
    await waitFor(() => expect(generate.disabled).toBe(false));
    expect(screen.getByLabelText("Chunk size").getAttribute("aria-invalid")).toBe("false");
    fireEvent.click(generate);
    await waitFor(() => expect(requests).toHaveLength(1));
    expect(requests[0]?.generation?.max_text_tokens_per_segment).toBe(600);
    expect(requests[0]?.generation?.speech_render_policy).not.toBe("phrases-v1");
  });

  it("blocks Storyboard with a saved 600-token budget until the user corrects it", async () => {
    const requests = await setup(600);
    await castStoryboard();
    const generate = screen.getByRole<HTMLButtonElement>("button", { name: /generate/i });
    expect(generate.disabled).toBe(true);
    expect(screen.getByText(/phrase chunk size must be 40–120/)).toBeTruthy();
    expect(screen.getByLabelText<HTMLInputElement>("Chunk size").value).toBe("600");
    fireEvent.click(generate);
    expect(requests).toHaveLength(0);
    fireEvent.change(screen.getByLabelText("Chunk size"), { target: { value: "80" } });
    await waitFor(() => expect(generate.disabled).toBe(false));
    fireEvent.click(generate);
    await waitFor(() => expect(requests).toHaveLength(1));
    expect(requests[0]?.generation?.speech_render_policy).toBe("phrases-v1");
  });

  it("also applies phrase validation when a non-Storyboard request explicitly selects phrases-v1", async () => {
    const requests = await setup(600, "phrases-v1");
    fireEvent.change(screen.getByPlaceholderText(/Type or paste plain text/), { target: { value: "Hello." } });
    expect(screen.getByRole<HTMLButtonElement>("button", { name: /generate/i }).disabled).toBe(true);
    expect(screen.getByText(/phrase chunk size must be 40–120/)).toBeTruthy();
    expect(requests).toHaveLength(0);
  });
});
