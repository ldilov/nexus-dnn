import type { VectorPreset } from "../../../services/presets_client";
import type { PrebuiltSegment } from "../../../services/types";
import type { StoryboardJob } from "../components/run_panel_items";
import {
  presetVectorForEmotionId,
  type Voice,
} from "../components/storyboard/storyboard_data";
import { lineLabels, lineText, placedLines, type Line } from "./lines";

export interface StoryboardSource {
  storyText: string;
  lines: readonly Line[];
  voices: readonly Voice[];
  presets: readonly VectorPreset[];
}

type SegmentEmotion = NonNullable<PrebuiltSegment["emotion"]>;

function segmentEmotion(presets: readonly VectorPreset[], emotion: string): SegmentEmotion | null {
  const vector = presetVectorForEmotionId(presets, emotion);
  if (!vector) {
    return null;
  }
  return { mode: "emotion_vector", vector };
}

/** The lines that can be spoken, in script order. Lines without a voice are left out. */
export function toStoryboardJobs({ storyText, lines, voices, presets }: StoryboardSource): StoryboardJob[] {
  const sorted = placedLines(lines);
  const labels = lineLabels(sorted);
  const voicesById = new Map(voices.map((voice) => [voice.id, voice]));
  const jobs: StoryboardJob[] = [];
  for (const line of sorted) {
    const voice = voicesById.get(line.voiceId);
    if (!voice) {
      continue;
    }
    jobs.push({
      jobId: line.id,
      lineId: line.id,
      label: labels.get(line.id) ?? line.id,
      segment: {
        text: lineText(storyText, line),
        voice_asset_id: line.voiceId,
        speaker_label: voice.name,
        emotion: segmentEmotion(presets, line.emotion),
      },
    });
  }
  return jobs;
}
