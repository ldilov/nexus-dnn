import { totalFrames, uid } from "./model";
import { add, compare, div, floor, mul, rational } from "./time";
import type { Asset, AudioClip, EditorDocument, Rational } from "./types";

export function ensureRoom(doc: EditorDocument) {
  if ((doc.audio_clips?.length ?? 0) >= 32)
    throw new Error("A project can contain up to 32 sounds.");
}
function ensureId(doc: EditorDocument, id: string, replacedId?: string) {
  if (
    !id.trim() ||
    doc.clips.some((clip) => clip.id === id) ||
    doc.audio_clips?.some((clip) => clip.id === id && clip.id !== replacedId)
  )
    throw new Error("Each video and sound needs a unique clip ID.");
}
export function ensureWindow(doc: EditorDocument, clip: AudioClip) {
  if (
    !Number.isSafeInteger(clip.start_frame) ||
    clip.start_frame < 0 ||
    !Number.isSafeInteger(clip.frame_count) ||
    clip.frame_count < 1 ||
    !Number.isSafeInteger(clip.start_frame + clip.frame_count)
  )
    throw new Error("Sound timing needs a nonnegative start frame and at least one whole frame.");
  if (compare(rational(clip.source_start.n, clip.source_start.d), rational(0)) < 0)
    throw new Error("The sound source start cannot be negative.");
  const fps = rational(doc.canvas.fps.n, doc.canvas.fps.d);
  if (compare(fps, rational(0)) <= 0) throw new Error("Project frame rate must be positive.");
  if (compare(div(rational(clip.start_frame + clip.frame_count), fps), rational(3600)) > 0)
    throw new Error("A sound must end within the 60-minute project limit.");
}
export function ensureSource(asset: Asset) {
  if (asset.status !== "ready")
    throw new Error("Wait for media preparation before adding or trimming this sound.");
  if (!asset.has_audio) throw new Error("This source has no audio stream.");
}
function selected(doc: EditorDocument, id: string): AudioClip {
  const clip = doc.audio_clips?.find((value) => value.id === id);
  if (!clip) throw new Error("Select a surviving sound to edit.");
  return clip;
}

export function addAudioClip(
  doc: EditorDocument,
  asset: Asset,
  startFrame: number,
  id = uid(),
): EditorDocument {
  const remaining = totalFrames(doc) - startFrame;
  if (!doc.clips.length || remaining < 1)
    throw new Error("Add video first and place the sound inside the video timeline.");
  ensureSource(asset);
  ensureRoom(doc);
  ensureId(doc, id);
  const count = Math.min(floor(mul(asset.duration, doc.canvas.fps)), remaining);
  const clip: AudioClip = {
    id,
    asset_id: asset.id,
    start_frame: startFrame,
    source_start: rational(0),
    frame_count: count,
    muted: false,
  };
  ensureWindow(doc, clip);
  return { ...doc, audio_clips: [...(doc.audio_clips ?? []), clip] };
}
export function changeAudioClip(
  doc: EditorDocument,
  id: string,
  change: (clip: AudioClip) => AudioClip,
): EditorDocument {
  const next = change(selected(doc, id));
  ensureId(doc, next.id, id);
  ensureWindow(doc, next);
  return {
    ...doc,
    audio_clips: (doc.audio_clips ?? []).map((clip) => (clip.id === id ? next : clip)),
  };
}
export function trimAudioClip(
  doc: EditorDocument,
  id: string,
  startFrame: number,
  sourceStart: Rational,
  frameCount: number,
  asset: Asset,
): EditorDocument {
  const clip = selected(doc, id);
  ensureSource(asset);
  if (asset.id !== clip.asset_id)
    throw new Error("The sound source changed. Select its source again.");
  const next = {
    ...clip,
    start_frame: startFrame,
    source_start: rational(sourceStart.n, sourceStart.d),
    frame_count: frameCount,
  };
  ensureWindow(doc, next);
  const end = add(next.source_start, div(rational(next.frame_count), doc.canvas.fps));
  if (compare(end, asset.duration) > 0)
    throw new Error("Trim extends beyond the registered sound source duration.");
  return changeAudioClip(doc, id, () => next);
}
export function splitAudioClip(
  doc: EditorDocument,
  id: string,
  localFrame: number,
  rightId = uid(),
): EditorDocument {
  const clip = selected(doc, id);
  if (!Number.isSafeInteger(localFrame) || localFrame <= 0 || localFrame >= clip.frame_count)
    throw new Error("Split inside the selected sound, away from its edges.");
  ensureRoom(doc);
  ensureId(doc, rightId);
  ensureWindow(doc, clip);
  const right: AudioClip = {
    ...clip,
    id: rightId,
    start_frame: clip.start_frame + localFrame,
    source_start: add(clip.source_start, div(rational(localFrame), doc.canvas.fps)),
    frame_count: clip.frame_count - localFrame,
  };
  return {
    ...doc,
    audio_clips: (doc.audio_clips ?? []).flatMap((value) =>
      value.id === id ? [{ ...clip, frame_count: localFrame }, right] : [value],
    ),
  };
}
export function duplicateAudioClip(doc: EditorDocument, id: string, newId = uid()): EditorDocument {
  const clip = selected(doc, id);
  ensureRoom(doc);
  ensureId(doc, newId);
  ensureWindow(doc, clip);
  return {
    ...doc,
    audio_clips: (doc.audio_clips ?? []).flatMap((value) =>
      value.id === id ? [value, { ...structuredClone(value), id: newId }] : [value],
    ),
  };
}
export function removeAudioClip(doc: EditorDocument, id: string): EditorDocument {
  if (!doc.audio_clips?.some((clip) => clip.id === id)) return doc;
  return { ...doc, audio_clips: doc.audio_clips.filter((clip) => clip.id !== id) };
}
