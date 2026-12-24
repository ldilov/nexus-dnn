import { describe, expect, it } from "vitest";
import type { VectorPreset } from "../../../../services/presets_client";
import type { VoiceAsset } from "../../../../services/voice_assets_client";
import { buildEmotions, buildVoices, FALLBACK_VOICE, statusSummary, voiceById } from "./storyboard_data";

function voiceAsset(over: Partial<VoiceAsset>): VoiceAsset {
  return {
    voiceAssetId: "va1",
    deploymentId: "dep",
    displayName: "Voice",
    kind: "speaker",
    audioArtifactRef: "ref",
    contentSha256: "sha",
    sourceType: "upload",
    isActive: true,
    createdAt: 0,
    updatedAt: 0,
    ...over,
  };
}

function preset(name: string): VectorPreset {
  return {
    presetId: name,
    deploymentId: "dep",
    presetName: name,
    vector: [0, 0, 0, 0, 0, 0, 0, 0],
    createdAt: 0,
    updatedAt: 0,
  };
}

describe("buildVoices", () => {
  it("offers nothing when no active speaker exists", () => {
    expect(buildVoices([])).toEqual([]);
    expect(buildVoices([voiceAsset({ kind: "emotion" })])).toEqual([]);
    expect(buildVoices([voiceAsset({ isActive: false })])).toEqual([]);
  });

  it("maps speaker and mixed assets to voices with their own colours", () => {
    const voices = buildVoices([
      voiceAsset({ voiceAssetId: "a", displayName: "Nova", kind: "speaker" }),
      voiceAsset({ voiceAssetId: "b", displayName: "Echo", kind: "mixed" }),
    ]);
    expect(voices.map((v) => v.id)).toEqual(["a", "b"]);
    expect(voices[0]!.initial).toBe("N");
    expect(voices[0]!.color).not.toBe(voices[1]!.color);
  });

  it("keeps existing colours when a newer voice is listed first", () => {
    const nova = voiceAsset({ voiceAssetId: "nova", createdAt: 1 });
    const echo = voiceAsset({ voiceAssetId: "echo", createdAt: 2 });
    const colorOf = (assets: VoiceAsset[], id: string) => voiceById(buildVoices(assets), id).color;
    const before = ["nova", "echo"].map((id) => colorOf([echo, nova], id));
    const upload = voiceAsset({ voiceAssetId: "upload", createdAt: 3 });
    const after = ["nova", "echo"].map((id) => colorOf([upload, echo, nova], id));
    expect(after).toEqual(before);
  });
});

describe("voiceById", () => {
  it("does not pass off another voice as the missing one", () => {
    expect(voiceById(buildVoices([voiceAsset({})]), "gone")).toBe(FALLBACK_VOICE);
  });
});

describe("buildEmotions", () => {
  it("offers nothing when there are no presets", () => {
    expect(buildEmotions([])).toEqual([]);
  });

  it("derives deduped options from preset names", () => {
    const out = buildEmotions([preset("Joyful"), preset("Joyful"), preset("Wistful")]);
    expect(out.map((e) => e.label)).toEqual(["Joyful", "Wistful"]);
  });
});

describe("statusSummary", () => {
  it("counts each state that occurs", () => {
    expect(statusSummary(["ready", "queued", "rendering", "queued"])).toBe(
      "2 queued  ·  1 rendering  ·  1 ready",
    );
  });
});
