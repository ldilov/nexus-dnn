import { describe, expect, it } from "vitest";
import type { VectorPreset } from "../../../services/presets_client";
import { FALLBACK_VOICE, type Voice } from "../components/storyboard/storyboard_data";
import type { Line } from "./lines";
import { toStoryboardJobs } from "./storyboard_jobs";

const STORY = "The console flashed red.\n\nKael looked up.";
const NOVA: Voice = { ...FALLBACK_VOICE, id: "nova", name: "Nova" };
const TENSE = { presetName: "Tense", vector: [0, 0, 0, 0, 0, 0, 1, 0] } as unknown as VectorPreset;

function line(id: string, start: number, end: number, over: Partial<Line> = {}): Line {
  return {
    id,
    anchor: { kind: "placed", start, end },
    voiceId: "nova",
    emotion: "tense",
    seed: 1,
    keptTakeId: null,
    ...over,
  };
}

function jobsFor(lines: Line[]) {
  return toStoryboardJobs({ storyText: STORY, lines, voices: [NOVA], presets: [TENSE] });
}

describe("toStoryboardJobs", () => {
  it("sends lines in script order with their voice and emotion", () => {
    const jobs = jobsFor([line("late", 26, 30), line("early", 0, 11)]);
    expect(jobs.map((job) => [job.jobId, job.label, job.segment.text])).toEqual([
      ["early", "SEG-001", "The console"],
      ["late", "SEG-002", "Kael"],
    ]);
    expect(jobs[0]?.segment).toMatchObject({
      voice_asset_id: "nova",
      speaker_label: "Nova",
      emotion: { mode: "emotion_vector", vector: TENSE.vector },
    });
  });

  it("keeps the paragraph break inside a line that spans two paragraphs", () => {
    const [job] = jobsFor([line("wide", 0, STORY.length)]);
    expect(job?.segment.text).toBe(STORY);
  });

  it("leaves out lines without words or without a voice", () => {
    const lost = line("lost", 0, 0, { anchor: { kind: "detached", text: "Gone" } });
    expect(jobsFor([lost, line("mute", 0, 3, { voiceId: "deleted" })])).toEqual([]);
  });

  it("falls back to the run's emotion when the preset is gone", () => {
    const [job] = jobsFor([line("plain", 0, 3, { emotion: "deleted" })]);
    expect(job?.segment.emotion).toBeNull();
  });
});
