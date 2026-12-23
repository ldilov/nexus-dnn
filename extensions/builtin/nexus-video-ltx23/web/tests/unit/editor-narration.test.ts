import { describe, expect, it } from "vitest";
import { defaultDocument, historyCommit, historyUndo } from "../../src/editor/model";
import {
  captionCues,
  captionsAt,
  changeDocumentCaptions,
  importNarration,
  narrationOverrunNotice,
  narrationStart,
  narrationSummary,
  splitCaptionText,
} from "../../src/editor/narration";
import { exportSubtitles } from "../../src/editor/subtitles";
import { add, compare, number, rational } from "../../src/editor/time";
import type { Asset, Clip, Cue, EditorDocument } from "../../src/editor/types";

const FPS = 24;
const video = (id: string, seconds: number, captions: Cue[] = []): Clip => ({
  id,
  asset_id: "footage",
  source_start: rational(0),
  frame_count: seconds * FPS,
  speed: rational(1),
  fit: "fit",
  curves: {},
  captions,
});
const cue = (id: string, start: number, end: number): Cue => ({
  id,
  start: rational(start),
  end: rational(end),
  text: id,
});
const narration = (id = "narration", seconds = 5): Asset => ({
  id,
  name: "Scene",
  kind: "audio",
  deployment_id: null,
  sha256: "sha",
  status: "ready",
  duration: rational(seconds),
  width: 0,
  height: 0,
  fps: rational(1),
  has_audio: true,
  audio_stream_index: 0,
  origin_run_id: null,
  error: null,
  media_url: "/media",
  narration: {
    cues: [
      { start: rational(0), end: rational(2), text: "Hello." },
      { start: rational(9, 4), end: rational(seconds), text: "Goodbye." },
    ],
    passage_count: 2,
    skipped_count: 0,
  },
});
function document(seconds = 10): EditorDocument {
  return { ...defaultDocument(), clips: [video("video", seconds)] };
}

describe("caption text splitting", () => {
  it("keeps short text whole and wraps medium text onto two balanced lines", () => {
    expect(splitCaptionText("  Hello\n there. ")).toEqual(["Hello there."]);
    const [caption = "", ...others] = splitCaptionText(
      "The quick brown fox jumps over the lazy dog near the river.",
    );
    expect(others).toEqual([]);
    const lines = caption.split("\n");
    expect(lines).toHaveLength(2);
    expect(Math.abs((lines[0] ?? "").length - (lines[1] ?? "").length)).toBeLessThan(10);
  });
  it("breaks at sentences first, then commas, then words, without losing text", () => {
    const sentences =
      "The first sentence is long enough to fill a caption by itself today. The second sentence follows it closely.";
    const split = splitCaptionText(sentences).map((text) => text.replace("\n", " "));
    expect(split).toEqual([
      "The first sentence is long enough to fill a caption by itself today.",
      "The second sentence follows it closely.",
    ]);
    const clauses =
      "When the storm finally passed over the hills, everyone in the village came outside, and nobody said a single word";
    expect(splitCaptionText(clauses)[0]?.replace("\n", " ").endsWith(",")).toBe(true);
    const words = Array.from({ length: 60 }, (_, index) => `word${index}`).join(" ");
    const parts = splitCaptionText(words);
    expect(parts.every((part) => part.length <= 84)).toBe(true);
    expect(parts.join(" ").replaceAll("\n", " ")).toBe(words);
    expect(splitCaptionText("x".repeat(200)).join("")).toBe("x".repeat(200));
    expect(splitCaptionText(`${"字".repeat(60)}。${"词".repeat(60)}。`)).toHaveLength(2);
  });
  it("divides the passage time exactly by text length", () => {
    const text = `${"a".repeat(60)}. ${"b".repeat(29)}.`;
    const cues = captionCues({ start: rational(1), end: rational(4), text }, rational(10));
    expect(cues.map((value) => [value.start, value.end])).toEqual([
      [rational(11), add(rational(11), rational(183, 91))],
      [add(rational(11), rational(183, 91)), rational(14)],
    ]);
  });
});

describe("narration placement", () => {
  it("adds one sound and its captions at frame 0 in a single undo step", () => {
    const original = document();
    const next = importNarration(original, narration(), [narration()], "sound");
    expect(next.audio_clips).toEqual([
      {
        id: "sound",
        asset_id: "narration",
        start_frame: 0,
        source_start: rational(0),
        frame_count: 120,
        muted: false,
      },
    ]);
    expect(next.captions?.map((value) => value.text)).toEqual(["Hello.", "Goodbye."]);
    const history = historyCommit({ past: [], present: original, future: [] }, next);
    expect(historyUndo(history).present).toBe(original);
  });
  it("continues after existing narration but ignores other sounds", () => {
    const music = { ...narration("music") };
    music.narration = undefined;
    const assets = [narration("one"), narration("two"), music];
    const base = document(60);
    base.audio_clips = [
      {
        id: "music",
        asset_id: "music",
        start_frame: 0,
        source_start: rational(0),
        frame_count: 1000,
        muted: false,
      },
    ];
    const first = importNarration(base, narration("one"), assets);
    expect(first.audio_clips?.[1]?.start_frame).toBe(0);
    const second = importNarration(first, narration("two"), assets);
    expect(second.audio_clips?.[2]?.start_frame).toBe(120);
    expect(second.captions?.[2]?.start).toEqual(rational(5));
    expect(narrationStart(second, assets)).toBe(240);
  });
  it("never overlaps captions that remain after their sound was removed", () => {
    const doc = { ...document(), captions: [cue("left", 0, 3)] };
    doc.captions[0] = { ...cue("left", 0, 3), end: rational(301, 100) };
    expect(narrationStart(doc, [])).toBe(73);
    expect(() => importNarration(doc, narration(), [narration()])).not.toThrow();
  });
  it("works before any video is added and refuses unusable sources", () => {
    const next = importNarration(defaultDocument(), narration(), [narration()]);
    expect(next.audio_clips).toHaveLength(1);
    const processing = { ...narration(), status: "processing" as const };
    expect(() => importNarration(document(), processing, [])).toThrow("Wait");
    const crowded = document();
    crowded.captions = Array.from({ length: 9999 }, (_, index) => ({
      ...cue(`c${index}`, 0, 1),
      start: rational(index, 100),
      end: rational(index + 1, 100),
    }));
    expect(() => importNarration(crowded, narration(), [narration()])).toThrow("10,000");
  });
  it("reports skipped passages", () => {
    const asset = narration();
    expect(narrationSummary(asset)).toBe("Imported 2 passages with captions.");
    if (asset.narration) asset.narration.skipped_count = 3;
    expect(narrationSummary(asset)).toContain("Skipped 3");
  });
});

describe("narration longer than the video", () => {
  it("reports the extra seconds and keeps the whole sound", () => {
    const assets = [narration()];
    const doc = importNarration(document(3), narration(), assets);
    expect(narrationOverrunNotice(doc, assets)).toBe("Narration is 2.0 s longer than the video");
    expect(doc.audio_clips?.[0]?.frame_count).toBe(120);
    const fits = importNarration(document(5), narration(), assets);
    expect(narrationOverrunNotice(fits, assets)).toBeNull();
    const muted = { ...doc, audio_clips: doc.audio_clips?.map((c) => ({ ...c, muted: true })) };
    expect(narrationOverrunNotice(muted as EditorDocument, assets)).toBeNull();
  });
});

describe("combined captions", () => {
  const combined = (): EditorDocument => ({
    ...defaultDocument(),
    clips: [video("one", 2), video("two", 2, [cue("clip", 0, 1)])],
    captions: [cue("across", 1, 3), cue("tail", 3, 9), cue("after", 9, 10)],
  });
  it("shows clip and narration captions together in the preview", () => {
    const doc = combined();
    expect(captionsAt(doc, 0)).toEqual([]);
    expect(captionsAt(doc, FPS)).toEqual(["across"]);
    expect(captionsAt(doc, 2 * FPS)).toEqual(["clip", "across"]);
    doc.caption_style.position = "top";
    expect(captionsAt(doc, 2 * FPS)).toEqual(["across", "clip"]);
    expect(captionsAt({ ...doc, captions_hidden: true }, 2 * FPS)).toEqual(["clip"]);
  });
  it("exports both in time order and stops at the video end", () => {
    const srt = exportSubtitles(combined(), "srt");
    const order = ["across", "clip", "tail"].map((text) => srt.indexOf(text));
    expect(order.every((position) => position > 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(srt).toContain("00:00:03,000 --> 00:00:04,000\ntail");
    expect(srt).not.toContain("after");
    expect(exportSubtitles({ ...combined(), captions_hidden: true }, "vtt")).not.toContain("tail");
  });
  it("edits and deletes narration captions but rejects overlaps", () => {
    const doc = combined();
    const removed = changeDocumentCaptions(doc, (cues) => cues.filter((c) => c.id !== "tail"));
    expect(removed.captions?.map((value) => value.id)).toEqual(["across", "after"]);
    expect(() =>
      changeDocumentCaptions(doc, (cues) =>
        cues.map((c) => (c.id === "across" ? { ...c, end: rational(4) } : c)),
      ),
    ).toThrow("overlap");
    expect(changeDocumentCaptions(defaultDocument(), (cues) => cues).captions).toEqual([]);
  });
  it("keeps split captions ordered and inside the passage", () => {
    const text = Array.from({ length: 40 }, (_, i) => `Sentence number ${i}.`).join(" ");
    const cues = captionCues(
      { start: rational(1, 3), end: rational(61, 7), text },
      rational(5, 24),
    );
    for (const [index, value] of cues.entries()) {
      expect(compare(value.start, value.end)).toBe(-1);
      if (index > 0) expect(value.start).toEqual(cues[index - 1]?.end);
    }
    expect(number(cues.at(-1)?.end ?? rational(0))).toBeCloseTo(61 / 7 + 5 / 24, 9);
  });
});
