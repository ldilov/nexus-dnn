import { describe, expect, it } from "vitest";
import { gpuWarning } from "../../src/services/gpu_warning";
import type { RuntimeHealth } from "../../src/services/runtime_client";
import { utteranceAudioUrl } from "../../src/services/utterance_audio";
import { narrationTitle } from "../../src/services/narration_handoff";

const HEALTH: RuntimeHealth = {
  badge: "ready",
  modelLoaded: true,
  uptimeSeconds: 1,
  vramUsedMb: 0,
  vramTotalMb: 0,
  lastErrorCategory: null,
};

describe("gpuWarning", () => {
  it("names the free memory when the card is short", () => {
    const gpu = { freeMib: 5886, totalMib: 16303, isLow: true };
    expect(gpuWarning({ ...HEALTH, gpu })).toContain("Only 5.7 of 15.9 GB");
  });

  it("stays silent with room to spare or no readable card", () => {
    const gpu = { freeMib: 13_000, totalMib: 16_303, isLow: false };
    expect(gpuWarning({ ...HEALTH, gpu })).toBeNull();
    expect(gpuWarning({ ...HEALTH, gpu: null })).toBeNull();
    expect(gpuWarning(null)).toBeNull();
  });
});

describe("utteranceAudioUrl", () => {
  const BASE = "/api/v1/extensions/nexus.audio.emotiontts/deployments/d1/artifacts/u1/download";

  it("serves a line through the extension and refreshes after an edit", () => {
    const line = { utteranceId: "u1", audioArtifactRef: "C:/runs/a.wav" };
    expect(utteranceAudioUrl("d1", line)).toBe(BASE);
    const edited = { ...line, derivedArtifactRef: "blobs/ab/abc" };
    expect(utteranceAudioUrl("d1", edited)).toBe(`${BASE}?v=blobs%2Fab%2Fabc`);
    expect(utteranceAudioUrl("d1", { utteranceId: "u1" })).toBe("");
  });
});

describe("narrationTitle", () => {
  it("uses the first spoken line", () => {
    expect(narrationTitle([{ text: " The night train " }, { text: "x" }])).toBe("The night train");
    expect(narrationTitle([])).toBe("Narration");
  });
});
