import { canonicalCues, clipEnd } from "./model";
import { add, compare, decimal, div, floor, max, min, mul, rational, sub } from "./time";
import type { Clip, Cue, EditorDocument, Rational } from "./types";
import { randomId } from "./random_id";

function timestamp(text: string): Rational {
  const match = /^(?:(\d+):)?(\d{2}):(\d{2})[,.](\d{3})$/.exec(text.trim());
  if (!match) throw new Error(`Invalid subtitle timestamp: ${text}`);
  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2]);
  const seconds = Number(match[3]);
  if (minutes > 59 || seconds > 59) throw new Error(`Invalid subtitle timestamp: ${text}`);
  return rational((hours * 3600 + minutes * 60 + seconds) * 1000 + Number(match[4]), 1000);
}
export type SubtitleTiming = "source" | "clip_local";
export function parseSubtitles(
  text: string,
  clip: Clip,
  fps: Rational,
  timing: SubtitleTiming = "source",
): Cue[] {
  const normalized = text
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n")
    .trim();
  const blocks = normalized.replace(/^WEBVTT[^\n]*(?:\n[^\n]+)*?\n\n/, "").split(/\n\s*\n/);
  const cues: Cue[] = [];
  for (const block of blocks) {
    if (!block.trim() || /^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/.test(block)) continue;
    const lines = block.split("\n");
    const timingIndex = lines.findIndex((line) => line.includes("-->"));
    const timingLine = lines[timingIndex];
    if (!timingLine) throw new Error("Every subtitle needs a timestamp range.");
    const [a = "", remainder = ""] = timingLine.split("-->");
    const b = remainder.trim().split(/\s+/)[0] ?? "";
    const map = (value: Rational) =>
      timing === "source" ? value : add(clip.source_start, mul(value, clip.speed));
    const start = map(timestamp(a));
    const end = map(timestamp(b));
    if (compare(end, start) <= 0) throw new Error("Subtitle end must follow its start.");
    const content = lines.slice(timingIndex + 1).join("\n");
    if (!content.trim()) throw new Error("A subtitle cannot have empty text.");
    const boundedEnd = min(end, clipEnd(clip, fps));
    const boundedStart = max(start, clip.source_start);
    if (compare(boundedEnd, boundedStart) > 0)
      cues.push({ id: randomId(), start: boundedStart, end: boundedEnd, text: content });
  }
  if (!cues.length)
    throw new Error(
      `No captions overlap this clip using ${timing === "source" ? "original source" : "clip-local output"} times. Choose the other timing mode if needed.`,
    );
  if (cues.length > 10000) throw new Error("Subtitle import is limited to 10,000 cues.");
  return canonicalCues(cues);
}
function formatTime(value: Rational, vtt: boolean): string {
  const milliseconds = Math.max(0, floor(mul(value, decimal(1000))));
  return `${String(Math.floor(milliseconds / 3600000)).padStart(2, "0")}:${String(Math.floor(milliseconds / 60000) % 60).padStart(2, "0")}:${String(Math.floor(milliseconds / 1000) % 60).padStart(2, "0")}${vtt ? "." : ","}${String(milliseconds % 1000).padStart(3, "0")}`;
}
export function exportSubtitles(doc: EditorDocument, format: "srt" | "vtt"): string {
  const rows: { start: Rational; end: Rational; text: string }[] = [];
  let offset = rational(0);
  for (const clip of doc.clips) {
    for (const cue of clip.captions) {
      const start = max(cue.start, clip.source_start);
      const end = min(cue.end, clipEnd(clip, doc.canvas.fps));
      if (compare(end, start) > 0)
        rows.push({
          start: add(offset, div(sub(start, clip.source_start), clip.speed)),
          end: add(offset, div(sub(end, clip.source_start), clip.speed)),
          text: cue.text,
        });
    }
    offset = add(offset, div(rational(clip.frame_count), doc.canvas.fps));
  }
  if (!doc.captions_hidden) {
    for (const cue of doc.captions ?? []) {
      const end = min(cue.end, offset);
      if (compare(end, cue.start) > 0) rows.push({ start: cue.start, end, text: cue.text });
    }
  }
  rows.sort((a, b) => compare(a.start, b.start) || compare(a.end, b.end));
  return `${format === "vtt" ? "WEBVTT\n\n" : ""}${rows.map((row, i) => `${i + 1}\n${formatTime(row.start, format === "vtt")} --> ${formatTime(row.end, format === "vtt")}\n${row.text}\n`).join("\n")}`;
}
