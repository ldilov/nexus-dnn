import { add, compare, div, floor, max, min, mul, number, rational, sub } from "./time";
import type {
  Asset,
  Clip,
  Cue,
  EditorDocument,
  Key,
  Property,
  Rational,
  Transcript,
} from "./types";
import { randomId } from "./random_id";

export const uid = randomId;
export const defaults: Record<Property, number> = {
  x: 0.5,
  y: 0.5,
  zoom: 1,
  exposure: 0,
  contrast: 1,
  saturation: 1,
  opacity: 1,
};
export const ranges: Record<Property, [number, number, number]> = {
  x: [0, 1, 0.01],
  y: [0, 1, 0.01],
  zoom: [1, 4, 0.01],
  exposure: [-2, 2, 0.01],
  contrast: [0, 2, 0.01],
  saturation: [0, 2, 0.01],
  opacity: [0, 1, 0.01],
};
export function defaultDocument(): EditorDocument {
  return {
    schema_version: 1,
    canvas: { width: 1280, height: 720, fps: rational(24) },
    clips: [],
    audio_clips: [],
    caption_style: {
      size: 42,
      color: "#ffffff",
      outline: true,
      background: false,
      position: "bottom",
    },
  };
}
export const totalFrames = (doc: EditorDocument): number =>
  doc.clips.reduce((n, c) => n + c.frame_count, 0);
export const sourceAt = (clip: Clip, frame: number, fps: Rational): Rational =>
  add(clip.source_start, mul(div(rational(frame), fps), clip.speed));
export const clipEnd = (clip: Clip, fps: Rational): Rational =>
  sourceAt(clip, clip.frame_count, fps);
export const outputFrame = (clip: Clip, source: Rational, fps: Rational): number =>
  floor(mul(div(sub(source, clip.source_start), clip.speed), fps));
export function atFrame(
  doc: EditorDocument,
  frame: number,
): { clip: Clip; local: number; start: number } | null {
  let start = 0;
  for (const clip of doc.clips) {
    if (frame >= start && frame < start + clip.frame_count)
      return { clip, local: frame - start, start };
    start += clip.frame_count;
  }
  return null;
}
export function changeClip(
  doc: EditorDocument,
  id: string,
  change: (clip: Clip) => Clip,
): EditorDocument {
  return { ...doc, clips: doc.clips.map((clip) => (clip.id === id ? change(clip) : clip)) };
}
export function addClip(doc: EditorDocument, asset: Asset, id = uid()): EditorDocument {
  if (asset.kind === "audio") throw new Error("Add this source as a sound clip.");
  if (asset.status !== "ready")
    throw new Error("Wait for media preparation before adding this source.");
  const count = floor(mul(asset.duration, doc.canvas.fps));
  if (count < 1) throw new Error("This source is shorter than one project frame.");
  if (doc.clips.length >= 1000) throw new Error("A project can contain up to 1,000 clips.");
  return {
    ...doc,
    clips: [
      ...doc.clips,
      {
        id,
        asset_id: asset.id,
        source_start: rational(0),
        frame_count: count,
        speed: rational(1),
        fit: "fit",
        curves: {},
        captions: [],
      },
    ],
  };
}
export function splitClip(
  doc: EditorDocument,
  id: string,
  frame: number,
  rightId = uid(),
): EditorDocument {
  const clip = doc.clips.find((value) => value.id === id);
  if (!clip || !Number.isInteger(frame) || frame <= 0 || frame >= clip.frame_count)
    throw new Error("Split inside the selected clip, away from its edges.");
  return {
    ...doc,
    clips: doc.clips.flatMap((value) =>
      value.id !== id
        ? [value]
        : [
            { ...value, frame_count: frame },
            {
              ...value,
              id: rightId,
              source_start: sourceAt(value, frame, doc.canvas.fps),
              frame_count: value.frame_count - frame,
            },
          ],
    ),
  };
}
export function trimClip(
  doc: EditorDocument,
  id: string,
  source: Rational,
  frameCount: number,
): EditorDocument {
  if (compare(source, rational(0)) < 0 || !Number.isInteger(frameCount) || frameCount < 1)
    throw new Error("Trim needs a nonnegative source start and at least one frame.");
  return changeClip(doc, id, (clip) => ({
    ...clip,
    source_start: source,
    frame_count: frameCount,
  }));
}
export function setSpeed(doc: EditorDocument, id: string, speed: Rational): EditorDocument {
  if (compare(speed, rational(1, 4)) < 0 || compare(speed, rational(4)) > 0)
    throw new Error("Speed must be between 0.25 and 4.");
  return changeClip(doc, id, (clip) => {
    const frames = floor(div(mul(rational(clip.frame_count), clip.speed), speed));
    if (frames < 1) throw new Error("This speed leaves no complete output frame.");
    return { ...clip, speed, frame_count: frames };
  });
}
export function moveClip(doc: EditorDocument, id: string, offset: number): EditorDocument {
  const index = doc.clips.findIndex((clip) => clip.id === id);
  const target = index + offset;
  if (index < 0 || target < 0 || target >= doc.clips.length) return doc;
  const clips = [...doc.clips];
  const [clip] = clips.splice(index, 1);
  if (clip) clips.splice(target, 0, clip);
  return { ...doc, clips };
}
export function duplicateClip(doc: EditorDocument, id: string): EditorDocument {
  return {
    ...doc,
    clips: doc.clips.flatMap((clip) =>
      clip.id === id ? [clip, { ...structuredClone(clip), id: uid() }] : [clip],
    ),
  };
}
export function evaluate(clip: Clip, property: Property, time: Rational): number {
  const keys = [...(clip.curves[property] ?? [])].sort((a, b) => compare(a.time, b.time));
  if (!keys.length) return defaults[property];
  const first = keys[0];
  if (!first) return defaults[property];
  if (compare(time, first.time) <= 0) return first.value;
  for (let i = 0; i < keys.length - 1; i++) {
    const left = keys[i];
    const right = keys[i + 1];
    if (!left || !right) continue;
    if (compare(time, right.time) < 0) {
      let t = number(div(sub(time, left.time), sub(right.time, left.time)));
      if (left.interpolation === "hold") t = 0;
      if (left.interpolation === "ease") t = t * t * (3 - 2 * t);
      return left.value + (right.value - left.value) * t;
    }
  }
  return keys[keys.length - 1]?.value ?? defaults[property];
}
export function putKey(
  doc: EditorDocument,
  id: string,
  property: Property,
  key: Key,
): EditorDocument {
  return changeClip(doc, id, (clip) => ({
    ...clip,
    curves: {
      ...clip.curves,
      [property]: [
        ...(clip.curves[property] ?? []).filter((value) => compare(value.time, key.time) !== 0),
        key,
      ].sort((a, b) => compare(a.time, b.time)),
    },
  }));
}
export function canonicalCues(cues: Cue[]): Cue[] {
  const ordered = [...cues].sort((a, b) => compare(a.start, b.start) || compare(a.end, b.end));
  let previous: Cue | undefined;
  for (const cue of ordered) {
    if (compare(cue.start, rational(0)) < 0 || compare(cue.end, cue.start) <= 0)
      throw new Error("Caption timing must be nonnegative, with its end after its start.");
    if (previous && compare(previous.end, cue.start) > 0)
      throw new Error(
        "Captions overlap. Adjust the start/end times or replace existing captions before applying.",
      );
    previous = cue;
  }
  return ordered;
}
export function changeCaptions(
  doc: EditorDocument,
  id: string,
  change: (cues: Cue[]) => Cue[],
): EditorDocument {
  return changeClip(doc, id, (clip) => ({
    ...clip,
    captions: canonicalCues(change(clip.captions)),
  }));
}
export function fadeKeys(clip: Clip, fps: Rational): Key[] {
  if (clip.frame_count < 3) return [];
  const length = Math.min(
    Math.max(1, Math.round(number(fps) / 2)),
    Math.floor((clip.frame_count - 1) / 2),
  );
  const points = new Map<number, number>([
    [0, 0],
    [length, 1],
    [clip.frame_count - 1 - length, 1],
    [clip.frame_count - 1, 0],
  ]);
  return [...points]
    .sort(([a], [b]) => a - b)
    .map(([frame, value]) => ({
      id: uid(),
      time: sourceAt(clip, frame, fps),
      value,
      interpolation: "linear",
    }));
}
export function selectedKey(
  keys: Key[],
  selectedId: string | null,
  time: Rational,
): Key | undefined {
  return (
    keys.find((key) => key.id === selectedId) ?? keys.find((key) => compare(key.time, time) === 0)
  );
}
export function adjacentKey(
  keys: Key[],
  selectedId: string | null,
  time: Rational,
  direction: -1 | 1,
): Key | undefined {
  const ordered = [...keys].sort((a, b) => compare(a.time, b.time));
  const selected = ordered.findIndex((key) => key.id === selectedId);
  if (selected >= 0) return ordered[selected + direction];
  return direction === 1
    ? ordered.find((key) => compare(key.time, time) > 0)
    : ordered.filter((key) => compare(key.time, time) < 0).at(-1);
}
export function deleteKey(
  doc: EditorDocument,
  clipId: string,
  property: Property,
  keyId: string,
): EditorDocument {
  return changeClip(doc, clipId, (clip) => ({
    ...clip,
    curves: {
      ...clip.curves,
      [property]: (clip.curves[property] ?? []).filter((key) => key.id !== keyId),
    },
  }));
}
export function visibleCues(clip: Clip, fps: Rational): Cue[] {
  const end = clipEnd(clip, fps);
  return clip.captions
    .flatMap((cue) => {
      const start = max(cue.start, clip.source_start);
      const stop = min(cue.end, end);
      return compare(stop, start) > 0 ? [{ ...cue, start, end: stop }] : [];
    })
    .sort((a, b) => compare(a.start, b.start));
}
export function applyTranscript(
  doc: EditorDocument,
  transcript: Transcript,
  asset: Asset,
  destinationId: string,
  replace: boolean,
): EditorDocument {
  const clip = doc.clips.find((value) => value.id === destinationId);
  if (
    !clip ||
    clip.asset_id !== transcript.target.asset_id ||
    asset.id !== clip.asset_id ||
    asset.sha256 !== transcript.target.asset_sha256
  )
    throw new Error("Transcript source changed. Choose a surviving clip from the original source.");
  const start = max(clip.source_start, transcript.target.source_start);
  const end = min(clipEnd(clip, doc.canvas.fps), transcript.target.source_end);
  if (compare(start, end) >= 0)
    throw new Error("This clip no longer contains the transcribed source interval.");
  const conflicts = clip.captions.some(
    (cue) => compare(cue.end, start) > 0 && compare(cue.start, end) < 0,
  );
  if (conflicts && !replace)
    throw new Error("Existing caption corrections overlap. Explicitly replace them to continue.");
  const cues = transcript.segments.flatMap((segment) => {
    const a = max(start, segment.start);
    const b = min(end, segment.end);
    return compare(a, b) < 0 ? [{ id: uid(), start: a, end: b, text: segment.text }] : [];
  });
  return changeCaptions(doc, clip.id, (existing) => [
    ...existing.flatMap((cue) => {
      if (compare(cue.end, start) <= 0 || compare(cue.start, end) >= 0) return [cue];
      const preserved: Cue[] = [];
      if (compare(cue.start, start) < 0) preserved.push({ ...cue, end: start });
      if (compare(cue.end, end) > 0) preserved.push({ ...cue, id: uid(), start: end });
      return preserved;
    }),
    ...cues,
  ]);
}
export type History<T> = { past: T[]; present: T; future: T[] };
export function historyCommit<T>(history: History<T>, next: T): History<T> {
  if (next === history.present) return history;
  return { past: [...history.past, history.present].slice(-100), present: next, future: [] };
}
export function historyUndo<T>(history: History<T>): History<T> {
  const previous = history.past.at(-1);
  return previous === undefined
    ? history
    : {
        past: history.past.slice(0, -1),
        present: previous,
        future: [history.present, ...history.future],
      };
}
export function historyRedo<T>(history: History<T>): History<T> {
  const next = history.future[0];
  return next === undefined
    ? history
    : {
        past: [...history.past, history.present].slice(-100),
        present: next,
        future: history.future.slice(1),
      };
}
