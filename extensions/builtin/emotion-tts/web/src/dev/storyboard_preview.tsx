import { StrictMode, createElement, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "sonner";
import type { VectorPreset } from "../services/presets_client";
import type { Take } from "../services/takes_client";
import type { VoiceAsset } from "../services/voice_assets_client";
import "../theme/tokens.css";
import { Storyboard } from "../views/recipe/components/storyboard/storyboard";
import { buildVoices } from "../views/recipe/components/storyboard/storyboard_data";
import { useStoryDraft } from "../views/recipe/hooks/use_story_draft";
import { describeLines, retakeJobs, type RenderSettings } from "../views/recipe/lib/line_takes";
import type { Line } from "../views/recipe/lib/lines";
import { toStoryboardJobs } from "../views/recipe/lib/storyboard_jobs";

const SCRIPT =
  "The chronometer flashed red, reflecting off the graphite console. " +
  "“We have approximately thirty seconds before the hull breaches,” she stated, " +
  "her voice devoid of panic — a purely mathematical assessment of their impending doom.\n\n" +
  "Kael didn’t look up from the diagnostic panel. " +
  "“Divert auxiliary power from life support to the forward deflectors.”\n\n" +
  "“That will reduce atmospheric integrity by forty percent.”\n\n" +
  "“If the hull breaches, it’s reduced by a hundred percent,” he shot back, " +
  "his fingers flying across the haptic interface. " +
  "The ship shuddered violently, throwing sparks from the overhead conduits.";

const VOICES = ["Vesper", "Kael", "Mira"].map(
  (displayName, index): VoiceAsset => ({
    voiceAssetId: displayName.toLowerCase(),
    deploymentId: "preview",
    displayName,
    kind: "speaker",
    audioArtifactRef: `sample/${displayName}`,
    contentSha256: "",
    sourceType: "upload",
    isActive: true,
    createdAt: index,
    updatedAt: 0,
  }),
);

const PRESETS = ["Neutral", "Calm", "Tense", "Intense"].map(
  (presetName, index): VectorPreset => ({
    presetId: presetName,
    deploymentId: "preview",
    presetName,
    vector: [0, 0, 0, 0, 0, 0, index / 4, 0],
    createdAt: 0,
    updatedAt: 0,
  }),
);

const CASTS: readonly [string, string, string][] = [
  ["The chronometer flashed red, reflecting off the graphite console.", "vesper", "neutral"],
  ["“We have approximately thirty seconds before the hull breaches,”", "mira", "calm"],
  ["“Divert auxiliary power from life support to the forward deflectors.”", "kael", "tense"],
  ["“That will reduce atmospheric integrity by forty percent.”", "mira", "neutral"],
];

const SETTINGS: RenderSettings = {
  generation: {},
  speedFactor: 1,
  outputFormat: "mp3",
  modelFamily: "indextts-2",
  globalEmotion: { mode: "none" },
};

const INITIAL_LINES = CASTS.map(([words, voiceId, emotion], index): Line => {
  const start = SCRIPT.indexOf(words);
  return {
    id: `line-${index}`,
    anchor: { kind: "placed", start, end: start + words.length },
    voiceId,
    emotion,
    seed: index,
    keptTakeId: null,
  };
});

/** Stands in for the back end: every requested render is finished at once. */
function useSampleTakes(lines: readonly Line[], storyText: string) {
  const [takes, setTakes] = useState<Take[]>([]);
  const described = useMemo(() => {
    const jobs = toStoryboardJobs({
      storyText,
      lines,
      voices: buildVoices(VOICES),
      presets: PRESETS,
    });
    return describeLines({ lines, jobs, takes, voiceAssets: VOICES, settings: SETTINGS });
  }, [lines, storyText, takes]);
  const retake = (lineId: string | null, readings: number): void => {
    const wanted = described.filter((entry) => lineId === null || entry.lineId === lineId);
    const rendered = retakeJobs(wanted, readings).map(
      ({ lineId: id, segment }, index): Take => ({
        utteranceId: `take-${takes.length + index}`,
        lineId: id,
        text: segment.text,
        seed: segment.seed ?? null,
        inputs: segment.inputs ?? null,
        durationMs: 1200,
        finishedAt: takes.length + index,
        edited: false,
      }),
    );
    setTakes([...rendered.reverse(), ...takes]);
  };
  return { described, retake };
}

function Harness(): JSX.Element {
  const { storyText, lines, editStory, setLines, restoreLine } = useStoryDraft(
    SCRIPT,
    INITIAL_LINES,
  );
  const { described, retake } = useSampleTakes(lines, storyText);
  const keepTake = (lineId: string, keptTakeId: string | null): void => {
    setLines((current) =>
      current.map((line) => {
        if (line.id !== lineId) {
          return line;
        }
        return { ...line, keptTakeId };
      }),
    );
  };
  return createElement(
    "emotion-tts-app",
    { "data-accent": "primary", "data-density": "cozy", "data-card": "flat" },
    <Toaster position="bottom-right" theme="dark" />,
    <Storyboard
      deploymentId="preview"
      voiceAssets={VOICES}
      presets={PRESETS}
      storyText={storyText}
      onStoryTextChange={editStory}
      lines={lines}
      onLinesChange={setLines}
      onRestoreLine={restoreLine}
      described={described}
      canRetake
      onRetake={retake}
      onKeepTake={keepTake}
    />,
  );
}

const el = document.getElementById("root");
if (el) {
  createRoot(el).render(
    <StrictMode>
      <Harness />
    </StrictMode>,
  );
}
