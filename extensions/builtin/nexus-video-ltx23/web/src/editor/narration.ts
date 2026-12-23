import { ensureRoom, ensureSource, ensureWindow } from "./audio";
import { atFrame, canonicalCues, sourceAt, totalFrames, uid } from "./model";
import { add, compare, div, floor, max, mul, number, rational, sub } from "./time";
import type { Asset, AudioClip, Cue, EditorDocument, NarrationCue, Rational } from "./types";

const LINE_CHARACTERS = 42;
const CAPTION_CHARACTERS = LINE_CHARACTERS * 2;
const MAX_DOCUMENT_CUES = 10000;
const MIN_REPORTED_SECONDS = 0.1;
const SENTENCE_BREAK = /(?<=[.!?…]["'”’)\]]*\s+|[。！？])/;
const CLAUSE_BREAK = /(?<=[,;:—–]\s+|[，、；：])/;
const WORD_BREAK = /(?<=\s+)/;
const BREAKS = [SENTENCE_BREAK, CLAUSE_BREAK, WORD_BREAK];

const textLength = (text: string): number => [...text.trim()].length;

function hardSplit(text: string): string[] {
  const characters = [...text];
  const parts: string[] = [];
  for (let index = 0; index < characters.length; index += CAPTION_CHARACTERS)
    parts.push(characters.slice(index, index + CAPTION_CHARACTERS).join(""));
  return parts;
}
function breakText(text: string, breaks: RegExp[] = BREAKS): string[] {
  if (textLength(text) <= CAPTION_CHARACTERS) return [text];
  const [separator, ...finer] = breaks;
  if (!separator) return hardSplit(text);
  const parts: string[] = [];
  let line = "";
  for (const piece of text.split(separator)) {
    if (textLength(line + piece) <= CAPTION_CHARACTERS) {
      line += piece;
      continue;
    }
    if (line) parts.push(line);
    const smaller = breakText(piece, finer);
    line = smaller.pop() ?? "";
    parts.push(...smaller);
  }
  if (line) parts.push(line);
  return parts;
}
function balanceLines(text: string): string {
  if (textLength(text) <= LINE_CHARACTERS) return text;
  const middle = text.length / 2;
  let split = -1;
  for (let index = text.indexOf(" "); index >= 0; index = text.indexOf(" ", index + 1)) {
    if (split < 0 || Math.abs(index - middle) < Math.abs(split - middle)) split = index;
  }
  if (split < 0) return text;
  return `${text.slice(0, split)}\n${text.slice(split + 1)}`;
}
/** Splits spoken text into captions of about two lines each. */
export function splitCaptionText(text: string): string[] {
  return breakText(text.replace(/\s+/g, " ").trim())
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .map(balanceLines);
}
/** Gives each caption a share of the passage time by its text length. */
export function captionCues(passage: NarrationCue, offset: Rational): Cue[] {
  const parts = splitCaptionText(passage.text);
  const total = parts.reduce((sum, part) => sum + textLength(part), 0);
  const duration = sub(passage.end, passage.start);
  const origin = add(offset, passage.start);
  let spoken = 0;
  return parts.map((text) => {
    const start = add(origin, mul(duration, rational(spoken, total)));
    spoken += textLength(text);
    const end = add(origin, mul(duration, rational(spoken, total)));
    return { id: uid(), start, end, text };
  });
}

function narrationClips(doc: EditorDocument, assets: Asset[]): AudioClip[] {
  const narrated = new Set(assets.filter((asset) => asset.narration).map((asset) => asset.id));
  return (doc.audio_clips ?? []).filter((clip) => narrated.has(clip.asset_id));
}
function ceilFrame(time: Rational, fps: Rational): number {
  const frames = mul(time, fps);
  return -floor(rational(-BigInt(frames.n), frames.d));
}
/** First free frame after narration that is already in the project. */
export function narrationStart(doc: EditorDocument, assets: Asset[]): number {
  const clipEnds = narrationClips(doc, assets).map((clip) => clip.start_frame + clip.frame_count);
  const lastCaption = doc.captions?.at(-1);
  let captionEnd = 0;
  if (lastCaption) captionEnd = ceilFrame(lastCaption.end, doc.canvas.fps);
  return Math.max(0, captionEnd, ...clipEnds);
}
export function importNarration(
  doc: EditorDocument,
  asset: Asset,
  assets: Asset[],
  id = uid(),
): EditorDocument {
  if (!asset.narration) throw new Error("This source has no narration captions.");
  ensureSource(asset);
  ensureRoom(doc);
  const start = narrationStart(doc, assets);
  const clip: AudioClip = {
    id,
    asset_id: asset.id,
    start_frame: start,
    source_start: rational(0),
    frame_count: floor(mul(asset.duration, doc.canvas.fps)),
    muted: false,
  };
  ensureWindow(doc, clip);
  const offset = div(rational(start), doc.canvas.fps);
  const cues = asset.narration.cues.flatMap((passage) => captionCues(passage, offset));
  const captions = canonicalCues([...(doc.captions ?? []), ...cues]);
  const clipCues = doc.clips.reduce((sum, item) => sum + item.captions.length, 0);
  if (captions.length + clipCues > MAX_DOCUMENT_CUES)
    throw new Error("A project can contain up to 10,000 captions.");
  return { ...doc, audio_clips: [...(doc.audio_clips ?? []), clip], captions };
}
export function changeDocumentCaptions(
  doc: EditorDocument,
  change: (cues: Cue[]) => Cue[],
): EditorDocument {
  return { ...doc, captions: canonicalCues(change(doc.captions ?? [])) };
}
export function narrationSummary(asset: Asset): string {
  const { passage_count: imported = 0, skipped_count: skipped = 0 } = asset.narration ?? {};
  const passages = imported === 1 ? "1 passage" : `${imported} passages`;
  if (!skipped) return `Imported ${passages} with captions.`;
  return `Imported ${passages} with captions. Skipped ${skipped} without finished audio.`;
}
export function narrationOverrunNotice(doc: EditorDocument, assets: Asset[]): string | null {
  const audible = narrationClips(doc, assets).filter((clip) => !clip.muted);
  const end = Math.max(0, ...audible.map((clip) => clip.start_frame + clip.frame_count));
  const extra = end - totalFrames(doc);
  if (extra <= 0) return null;
  const seconds = Math.max(MIN_REPORTED_SECONDS, number(div(rational(extra), doc.canvas.fps)));
  return `Narration is ${seconds.toFixed(1)} s longer than the video`;
}

const isActive = (cue: Cue, time: Rational): boolean =>
  compare(time, cue.start) >= 0 && compare(time, cue.end) < 0;
/** Caption texts at a frame, listed top to bottom like the rendered stack. */
export function captionsAt(doc: EditorDocument, frame: number): string[] {
  const active = atFrame(doc, frame);
  if (!active) return [];
  const fps = doc.canvas.fps;
  const { clip } = active;
  const source = sourceAt(clip, active.local, fps);
  const clipStart = div(rational(active.start), fps);
  const visible = clip.captions
    .filter((cue) => isActive(cue, source))
    .map((cue) => {
      const start = max(cue.start, clip.source_start);
      const local = div(sub(start, clip.source_start), clip.speed);
      return { start: add(clipStart, local), text: cue.text };
    });
  if (!doc.captions_hidden) {
    const time = div(rational(frame), fps);
    visible.push(...(doc.captions ?? []).filter((cue) => isActive(cue, time)));
  }
  visible.sort((a, b) => compare(a.start, b.start));
  const texts = visible.map((cue) => cue.text);
  if (doc.caption_style.position === "top") return texts;
  return texts.reverse();
}
