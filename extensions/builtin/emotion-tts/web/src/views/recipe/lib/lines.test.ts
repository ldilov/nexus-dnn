import { describe, expect, it } from "vitest";
import {
  castRange,
  isRangeFree,
  lineLabels,
  lineText,
  linesByWord,
  linesFromCastJobs,
  parseLines,
  placedLines,
  splitScript,
  wordRange,
  wordsOf,
  type Line,
} from "./lines";

const STORY = "Kael looked up slowly.\n\nShe said run now please.";

function lineOver(text: string, phrase: string, id = phrase): Line {
  const start = text.indexOf(phrase);
  return {
    id,
    anchor: { kind: "placed", start, end: start + phrase.length },
    voiceId: "voice",
    emotion: "calm",
    seed: 1,
    keptTakeId: null,
  };
}

function detachedLine(text: string, id = text): Line {
  return { ...lineOver(text, text, id), anchor: { kind: "detached", text } };
}

describe("splitScript", () => {
  it("gives every word its exact place in the text", () => {
    const words = wordsOf(splitScript(STORY));
    expect(words).toHaveLength(9);
    for (const word of words) {
      expect(STORY.slice(word.start, word.end)).toBe(word.text.trim());
    }
  });

  it("splits paragraphs on blank lines and ignores empty ones", () => {
    expect(splitScript(STORY)).toHaveLength(2);
    expect(splitScript("")).toEqual([]);
    expect(splitScript("  \n\n \n ")).toEqual([]);
    expect(splitScript("\n\nOnly.\n\n\n")).toHaveLength(1);
  });

  it("marks words inside quotes as dialogue", () => {
    const words = wordsOf(splitScript("He said “run now” twice."));
    expect(words.map((word) => word.kind)).toEqual([
      "narration",
      "narration",
      "dialogue",
      "dialogue",
      "narration",
    ]);
  });
});

describe("line text and ranges", () => {
  it("keeps the paragraph break of a line that spans two paragraphs", () => {
    const line = lineOver(STORY, "slowly.\n\nShe");
    expect(lineText(STORY, line)).toBe("slowly.\n\nShe");
  });

  it("covers the words between two clicks in either direction", () => {
    const words = wordsOf(splitScript(STORY));
    const range = { start: 0, end: "Kael looked up".length };
    expect(wordRange(words, 0, 2)).toEqual(range);
    expect(wordRange(words, 2, 0)).toEqual(range);
  });

  it("rejects a range that touches a cast line", () => {
    const lines = [lineOver(STORY, "looked up")];
    expect(isRangeFree(lines, { start: 0, end: 4 })).toBe(true);
    expect(isRangeFree(lines, { start: 0, end: 11 })).toBe(false);
  });

  it("finds the line each word belongs to", () => {
    const lines = placedLines([lineOver(STORY, "run now"), lineOver(STORY, "looked up")]);
    const byWord = linesByWord(wordsOf(splitScript(STORY)), lines);
    expect([...byWord].map(([index, line]) => [index, line.id])).toEqual([
      [1, "looked up"],
      [2, "looked up"],
      [6, "run now"],
      [7, "run now"],
    ]);
  });

  it("labels lines in script order, not creation order", () => {
    const lines = [lineOver(STORY, "run now"), lineOver(STORY, "Kael"), detachedLine("Gone")];
    const labels = lineLabels(placedLines(lines));
    expect(labels.get("Kael")).toBe("SEG-001");
    expect(labels.get("run now")).toBe("SEG-002");
    expect(labels.has("Gone")).toBe(false);
  });
});

describe("castRange", () => {
  const cast = { voiceId: "nova", emotion: "tense" };

  it("creates a line over the range", () => {
    const result = castRange(STORY, [], { start: 0, end: 4 }, cast);
    expect(result.lines).toHaveLength(1);
    expect(result.lines[0]).toMatchObject({ id: result.lineId, ...cast, keptTakeId: null });
    expect(lineText(STORY, result.lines[0]!)).toBe("Kael");
  });

  it("revives the detached line that had these words", () => {
    const lost = { ...detachedLine("Kael", "lost"), keptTakeId: "take-1", seed: 9 };
    const result = castRange(STORY, [lost], { start: 0, end: 4 }, cast);
    expect(result.lineId).toBe("lost");
    expect(result.lines).toEqual([
      { ...lost, ...cast, anchor: { kind: "placed", start: 0, end: 4 } },
    ]);
  });
});

describe("linesFromCastJobs", () => {
  it("keeps the words, voice and emotion of a saved cast", () => {
    const [line] = linesFromCastJobs(STORY, [
      { id: "job-1", segIds: ["p1s2", "p1s3"], voiceId: "v", emotion: "tense", status: "queued" },
    ]);
    expect(line).toMatchObject({ id: "job-1", voiceId: "v", emotion: "tense", keptTakeId: null });
    expect(lineText(STORY, line!)).toBe("run now");
  });

  it("keeps the first unbroken run when saved words drifted apart", () => {
    const [line] = linesFromCastJobs(STORY, [
      { id: "job-1", segIds: ["p0s0", "p0s1", "p1s0"], voiceId: "v", emotion: "" },
    ]);
    expect(lineText(STORY, line!)).toBe("Kael looked");
  });

  it("skips damaged casts and casts whose words are gone", () => {
    const strange = { toString: 0, valueOf: 0 };
    const jobs = [
      null,
      { id: "x", segIds: [1, strange] },
      { id: "y", segIds: ["p9s9"], voiceId: "v", emotion: "" },
    ];
    expect(linesFromCastJobs(STORY, jobs)).toEqual([]);
    expect(linesFromCastJobs(STORY, "nonsense")).toEqual([]);
  });
});

describe("parseLines", () => {
  it("reads back what was saved", () => {
    const lines = [lineOver(STORY, "Kael looked"), detachedLine("Gone")];
    expect(parseLines(STORY, JSON.parse(JSON.stringify(lines)))).toEqual(lines);
  });

  it("drops repeated lines and lines that do not fit the text or overlap", () => {
    const good = lineOver(STORY, "Kael looked");
    const outside = { ...good, id: "far", anchor: { kind: "placed", start: 5, end: 9999 } };
    const overlapping = { ...good, id: "twin" };
    const damaged = { ...good, id: "bad", anchor: { kind: "placed", start: "0", end: 4 } };
    const repeated = { ...good, anchor: { kind: "detached", text: "Elsewhere" } };
    const saved = [good, outside, overlapping, damaged, repeated, 7];
    expect(parseLines(STORY, saved)).toEqual([good]);
  });
});
