import { describe, expect, it } from "vitest";
import {
  addClip,
  applyTranscript,
  clipEnd,
  defaultDocument,
  evaluate,
  historyCommit,
  historyRedo,
  historyUndo,
  setSpeed,
  sourceAt,
  splitClip,
  trimClip,
  visibleCues,
} from "../../src/editor/model";
import { exportSubtitles, parseSubtitles } from "../../src/editor/subtitles";
import { compare, decimal, number, rational } from "../../src/editor/time";
import type { Asset, Transcript } from "../../src/editor/types";

const asset: Asset = {
  id: "a",
  name: "Source",
  deployment_id: null,
  sha256: "hash",
  status: "ready",
  duration: rational(1001, 100),
  width: 1920,
  height: 1080,
  fps: rational(30000, 1001),
  has_audio: true,
  audio_stream_index: 1,
  origin_run_id: null,
  error: null,
  media_url: "/media",
};
function present<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("Missing test fixture value");
  return value;
}
function document() {
  return addClip(defaultDocument(), asset, "clip");
}

describe("editor exact time and source windows", () => {
  it("keeps fractions exact across variable rates and every split", () => {
    const doc = document();
    doc.canvas.fps = rational(30000, 1001);
    const clip = present(doc.clips[0]);
    clip.speed = rational(7, 4);
    clip.frame_count = 171;
    for (let k = 1; k < clip.frame_count; k++) {
      const result = splitClip(doc, clip.id, k, "right");
      expect(result.clips.reduce((n, c) => n + c.frame_count, 0)).toBe(171);
      expect(
        compare(present(result.clips[1]).source_start, sourceAt(clip, k, doc.canvas.fps)),
      ).toBe(0);
      expect(
        compare(clipEnd(present(result.clips[1]), doc.canvas.fps), clipEnd(clip, doc.canvas.fps)),
      ).toBe(0);
    }
  });
  it("retains eased curves and source captions when split/trim restricts the window", () => {
    const doc = document();
    const clip = present(doc.clips[0]);
    clip.curves.zoom = [
      { id: "k1", time: rational(0), value: 1, interpolation: "ease" },
      { id: "k2", time: rational(10), value: 4, interpolation: "linear" },
    ];
    clip.captions = [{ id: "c", start: rational(0), end: rational(10), text: "Original" }];
    const split = splitClip(doc, clip.id, 96, "right");
    const right = present(split.clips[1]);
    expect(right.curves).toEqual(clip.curves);
    expect(evaluate(right, "zoom", rational(5))).toBe(evaluate(clip, "zoom", rational(5)));
    const trimmed = trimClip(split, right.id, rational(5), 24);
    expect(present(trimmed.clips[1]).curves).toEqual(clip.curves);
    expect(present(trimmed.clips[1]).captions).toEqual(clip.captions);
  });
  it("rejects malformed rational input and normalizes signed fractions", () => {
    expect(decimal("-0.125")).toEqual(rational(-1, 8));
    expect(rational(2, -4)).toEqual({ n: "-1", d: "2" });
    expect(() => decimal("NaN")).toThrow();
    expect(() => decimal("1/2/3")).toThrow();
    expect(() => rational(1, 0)).toThrow();
  });
  it("keeps caption source windows stable when speed changes", () => {
    const doc = document();
    const clip = present(doc.clips[0]);
    clip.frame_count = 240;
    clip.captions = [{ id: "voice", start: rational(1), end: rational(9), text: "Timing" }];
    const faster = setSpeed(doc, clip.id, rational(2));
    expect(present(faster.clips[0]).frame_count).toBe(120);
    expect(present(faster.clips[0]).captions).toEqual(clip.captions);
    const split = splitClip(faster, clip.id, 60, "second");
    expect(visibleCues(present(split.clips[0]), doc.canvas.fps)[0]?.end).toEqual(rational(5));
    expect(visibleCues(present(split.clips[1]), doc.canvas.fps)[0]?.start).toEqual(rational(5));
    expect(exportSubtitles(split, "srt")).toContain("00:00:02,500 --> 00:00:04,500");
  });
});
describe("history and subtitle application", () => {
  it("bounds undo at 100 edits and clears redo after branching", () => {
    let history = { past: [] as number[], present: 0, future: [] as number[] };
    for (let i = 1; i <= 120; i++) history = historyCommit(history, i);
    expect(history.past.length).toBe(100);
    history = historyUndo(history);
    expect(history.present).toBe(119);
    history = historyRedo(history);
    expect(history.present).toBe(120);
    history = historyCommit(historyUndo(history), 200);
    expect(history.future).toEqual([]);
  });
  it("maps output subtitle times through speed and preserves UTF-8/metacharacters", () => {
    const doc = document();
    const clip = present(doc.clips[0]);
    clip.speed = rational(2);
    clip.source_start = rational(1);
    const imported = parseSubtitles(
      "1\n00:00:00,500 --> 00:00:02,000\nЗдравей <world>\nsecond line\n",
      clip,
      doc.canvas.fps,
      "clip_local",
    );
    expect(number(present(imported[0]).start)).toBe(2);
    expect(number(present(imported[0]).end)).toBe(5);
    clip.captions = imported;
    const srt = exportSubtitles(doc, "srt");
    expect(srt).toContain("00:00:00,500 --> 00:00:02,000");
    expect(srt).toContain("Здравей <world>\nsecond line");
    expect(exportSubtitles(doc, "vtt")).toContain("WEBVTT");
    expect(() =>
      parseSubtitles("1\n00:00:04,000 --> 00:00:01,000\nBad", clip, doc.canvas.fps),
    ).toThrow();
  });
  it("requires explicit replacement/destination for changed transcript targets", () => {
    const doc = document();
    const clip = present(doc.clips[0]);
    const transcript: Transcript = {
      target: {
        asset_id: "a",
        asset_sha256: "hash",
        clip_id: "clip",
        project_revision: 1,
        source_start: rational(0),
        source_end: rational(10),
      },
      model: "mock",
      language: "bg",
      segments: [{ start: rational(1), end: rational(2), text: "speech", words: [] }],
    };
    clip.captions = [{ id: "manual", start: rational(1), end: rational(3), text: "Correction" }];
    expect(() => applyTranscript(doc, transcript, asset, "clip", false)).toThrow("replace");
    const result = applyTranscript(doc, transcript, asset, "clip", true);
    expect(present(present(result.clips[0]).captions[0]).text).toBe("speech");
    expect(() =>
      applyTranscript(doc, transcript, { ...asset, sha256: "changed" }, "clip", true),
    ).toThrow("changed");
  });
  it("preserves caption corrections outside a partial replacement interval", () => {
    const doc = document();
    const clip = present(doc.clips[0]);
    clip.captions = [{ id: "manual", start: rational(0), end: rational(8), text: "Correction" }];
    const transcript: Transcript = {
      target: {
        asset_id: "a",
        asset_sha256: "hash",
        clip_id: "clip",
        project_revision: 1,
        source_start: rational(2),
        source_end: rational(4),
      },
      model: "mock",
      language: "en",
      segments: [{ start: rational(2), end: rational(4), text: "Replacement", words: [] }],
    };
    const result = applyTranscript(doc, transcript, asset, clip.id, true);
    const cues = present(result.clips[0]).captions;
    expect(
      cues
        .filter((cue) => cue.text === "Correction")
        .map((cue) => [number(cue.start), number(cue.end)]),
    ).toEqual([
      [0, 2],
      [4, 8],
    ]);
    expect(cues.find((cue) => cue.text === "Replacement")?.start).toEqual(rational(2));
  });
  it("round-trips VTT timings with identifiers and rejects malformed minute fields", () => {
    const doc = document();
    const clip = present(doc.clips[0]);
    const input =
      "WEBVTT\n\nvoice-1\n00:01.123 --> 00:02.456 align:center\nHello\n\nNOTE ignore this\nannotation\n";
    clip.captions = parseSubtitles(input, clip, doc.canvas.fps);
    const output = exportSubtitles(doc, "vtt");
    expect(output).toContain("00:00:01.123 --> 00:00:02.456");
    expect(parseSubtitles(output, clip, doc.canvas.fps)[0]?.text).toBe("Hello");
    expect(() =>
      parseSubtitles("00:99:00,000 --> 00:99:01,000\nBad", clip, doc.canvas.fps),
    ).toThrow();
  });
});
