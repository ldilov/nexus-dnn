import { describe, expect, it } from "vitest";
import type { Take } from "../../../services/takes_client";
import type { VoiceAsset } from "../../../services/voice_assets_client";
import type { StoryboardJob } from "../components/run_panel_items";
import {
  describeLines,
  lineInputs,
  pendingJobs,
  retakeJobs,
  type LineTakes,
  type RenderSettings,
} from "./line_takes";
import type { Line } from "./lines";

const VOICES = [
  { voiceAssetId: "nova", audioArtifactRef: "blob/nova" },
  { voiceAssetId: "mood", audioArtifactRef: "blob/mood" },
] as VoiceAsset[];

const SETTINGS: RenderSettings = {
  generation: { temperature: 0.8, num_beams: 10, seed: 42 },
  speedFactor: 1,
  outputFormat: "mp3",
  modelFamily: "indextts-2",
  globalEmotion: { mode: "none", emotionAlpha: 0.6 },
};

function line(id: string, start = 0, keptTakeId: string | null = null): Line {
  const anchor = { kind: "placed", start, end: start + 5 } as const;
  return { id, anchor, voiceId: "nova", emotion: "", seed: 7, keptTakeId };
}

function job(lineId: string, text = "Hello"): StoryboardJob {
  return {
    jobId: lineId,
    lineId,
    label: `SEG-${lineId}`,
    segment: { text, voice_asset_id: "nova", emotion: null },
  };
}

const CURRENT_INPUTS = lineInputs(job("a").segment, VOICES, SETTINGS);

function take(utteranceId: string, over: Partial<Take> = {}): Take {
  return {
    utteranceId,
    lineId: "a",
    text: "Hello",
    seed: 7,
    inputs: CURRENT_INPUTS,
    durationMs: 900,
    finishedAt: 1,
    edited: false,
    ...over,
  };
}

function describeOne(takes: Take[], over: { line?: Line; job?: StoryboardJob; settings?: RenderSettings } = {}): LineTakes {
  const [entry] = describeLines({
    lines: [over.line ?? line("a")],
    jobs: [over.job ?? job("a")],
    takes,
    voiceAssets: VOICES,
    settings: over.settings ?? SETTINGS,
  });
  return entry as LineTakes;
}

describe("take state", () => {
  it("is new without audio, ready with a matching take and changed with only older ones", () => {
    expect(describeOne([]).state).toBe("new");
    expect(describeOne([take("t1")]).state).toBe("ready");
    expect(describeOne([take("t1", { text: "Hullo" })]).state).toBe("changed");
  });

  it.each<[string, Partial<RenderSettings>]>([
    ["speed", { speedFactor: 1.2 }],
    ["format", { outputFormat: "wav" }],
    ["model", { modelFamily: "indextts-2-5" }],
    ["a generation setting", { generation: { ...SETTINGS.generation, temperature: 0.5 } }],
    ["the shared emotion", { globalEmotion: { mode: "emotion_vector", vector: [1, 0, 0, 0, 0, 0, 0, 0] } }],
  ])("becomes changed when %s changes", (_what, change) => {
    const entry = describeOne([take("t1")], { settings: { ...SETTINGS, ...change } });
    expect(entry.state).toBe("changed");
  });

  it("stays ready when only the seed setting or an unheard intensity changes", () => {
    const settings: RenderSettings = {
      ...SETTINGS,
      generation: { num_beams: 10, seed: 1, temperature: 0.8 },
      globalEmotion: { mode: "none", emotionAlpha: 0.1 },
    };
    expect(describeOne([take("t1")], { settings }).state).toBe("ready");
  });

  it("notices an edited voice and an edited emotion reference", () => {
    const edited = VOICES.map((voice) => ({ ...voice, derivedArtifactRef: "blob/edited" }));
    const { segment } = job("a");
    expect(lineInputs(segment, edited, SETTINGS)).not.toBe(CURRENT_INPUTS);
    const settings: RenderSettings = {
      ...SETTINGS,
      globalEmotion: { mode: "audio_ref", audioRefVoiceAssetId: "mood" },
    };
    const onlyMood = [VOICES[0] as VoiceAsset, edited[1] as VoiceAsset];
    expect(lineInputs(segment, onlyMood, settings)).not.toBe(lineInputs(segment, VOICES, settings));
  });

  it("ignores a cleaned-up copy of the voice, which renders do not use", () => {
    const cleaned = VOICES.map((voice) => ({ ...voice, preprocessedArtifactRef: "blob/clean" }));
    expect(lineInputs(job("a").segment, cleaned, SETTINGS)).toBe(CURRENT_INPUTS);
  });

  it.each<[string, RenderSettings["globalEmotion"]]>([
    ["a vector mode without a vector", { mode: "emotion_vector" }],
    ["a prompt left over from another mode", { mode: "none", qwenTemplate: "angry" }],
    ["a reference mode without a voice", { mode: "audio_ref", audioRefVoiceAssetId: null }],
  ])("ignores %s", (_what, globalEmotion) => {
    const inputs = lineInputs(job("a").segment, VOICES, { ...SETTINGS, globalEmotion });
    expect(inputs).toBe(CURRENT_INPUTS);
  });

  it("does not depend on the order settings were written in", () => {
    const generation = { num_beams: 10, temperature: 0.8 };
    expect(lineInputs(job("a").segment, VOICES, { ...SETTINGS, generation })).toBe(CURRENT_INPUTS);
  });
});

describe("chosen take", () => {
  const older = take("old");
  const newer = take("new");
  const outdated = take("stale", { text: "Before" });

  it("is the newest current take", () => {
    expect(describeOne([outdated, newer, older]).chosen).toBe(newer);
  });

  it("is the kept take while that is current", () => {
    expect(describeOne([newer, older], { line: line("a", 0, "old") }).chosen).toBe(older);
    expect(describeOne([newer, outdated], { line: line("a", 0, "stale") }).chosen).toBe(newer);
  });

  it("falls back to the newest outdated take so the line can still be heard", () => {
    expect(describeOne([outdated]).chosen).toBe(outdated);
    expect(describeOne([]).chosen).toBeNull();
  });
});

describe("what gets rendered", () => {
  function describeThree(): LineTakes[] {
    return describeLines({
      lines: [line("c", 20), line("a"), line("b", 10)],
      jobs: [job("a"), job("b", "Changed"), job("c")],
      takes: [take("t1"), take("t2", { lineId: "b" })],
      voiceAssets: VOICES,
      settings: SETTINGS,
    });
  }

  it("is only the new and changed lines, in script order, with id, seed and inputs", () => {
    const jobs = pendingJobs(describeThree());
    expect(jobs.map((entry) => entry.lineId)).toEqual(["b", "c"]);
    expect(jobs[0]?.segment).toMatchObject({ line_id: "b", seed: 7, text: "Changed" });
    expect(jobs[0]?.segment.inputs).toBe(CURRENT_INPUTS);
  });

  it("skips a line whose voice is gone but still offers its audio", () => {
    const [entry] = describeLines({
      lines: [line("a")],
      jobs: [],
      takes: [take("t1")],
      voiceAssets: [],
      settings: SETTINGS,
    });
    expect(entry).toMatchObject({ job: null, state: "changed", chosen: { utteranceId: "t1" } });
    expect(pendingJobs([entry as LineTakes])).toEqual([]);
  });

  it("gives every retake its own seed and card but the same line", () => {
    const jobs = retakeJobs(describeThree().slice(0, 1), 3);
    expect(jobs.map((entry) => entry.jobId)).toEqual(["a~1", "a~2", "a~3"]);
    expect(jobs.map((entry) => entry.label)).toEqual(["SEG-a · 1/3", "SEG-a · 2/3", "SEG-a · 3/3"]);
    expect(new Set(jobs.map((entry) => entry.segment.seed)).size).toBe(3);
    expect(jobs.every((entry) => entry.segment.line_id === "a")).toBe(true);
    expect(jobs.every((entry) => entry.segment.inputs === CURRENT_INPUTS)).toBe(true);
  });
});
