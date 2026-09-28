import type { CSSProperties } from "react";
import { INPUT_IMAGE_ACCEPTED_MIMES, INPUT_IMAGE_MAX_BYTES } from "../../api";
import type { CoverCrop, FrameDims, ResolvedFrame } from "../domain";

const VIEWFINDER_MAX_HEIGHT_PX = 440;
const EMPTY_WELL_MAX_HEIGHT_PX = 240;

export function viewfinderStyle(frame: FrameDims, empty: boolean): CSSProperties {
  const maxHeight = empty ? EMPTY_WELL_MAX_HEIGHT_PX : VIEWFINDER_MAX_HEIGHT_PX;
  const widthCap = Math.round((maxHeight * frame.width) / frame.height);
  return { aspectRatio: `${frame.width} / ${frame.height}`, width: `min(100%, ${widthCap}px)` };
}

export function validate(file: File): string | null {
  if (!INPUT_IMAGE_ACCEPTED_MIMES.includes(file.type)) return "Use a PNG, JPEG or WEBP image.";
  if (file.size === 0) return "The selected file is empty.";
  if (file.size > INPUT_IMAGE_MAX_BYTES) {
    return `Image exceeds the ${INPUT_IMAGE_MAX_BYTES / (1024 * 1024)} MB upload limit.`;
  }
  return null;
}

/** Paste inside the prompt or any text field is text editing, never a source replacement. */
export function pasteTargetsTextField(event: ClipboardEvent): boolean {
  const target = event.composedPath()[0];
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || target.tagName === "INPUT" || target.tagName === "TEXTAREA";
}

export function cropNote(crop: CoverCrop, frame: ResolvedFrame): string {
  const where = crop.axis === "sides" ? "the sides" : "the top and bottom";
  if (frame.auto) return `Trims ${crop.percent}% from ${where}. The viewfinder shows exactly what is kept.`;
  return `Crops ${crop.percent}% from ${where} to fill ${frame.aspect}. Choose Match source to keep more of the image.`;
}

export function placeholderTitle(uploading: boolean, dragging: boolean, artifactId: string | null): string {
  if (uploading) return "Uploading…";
  if (dragging) return "Drop to use as the first frame";
  return artifactId ? "Image attached · click to replace" : "Add the first frame";
}
