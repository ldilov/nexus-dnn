import { INPUT_IMAGE_ACCEPTED_MIMES, INPUT_IMAGE_MAX_BYTES } from "../../api";
import type { CoverCrop, ResolvedFrame } from "../domain";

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

/** True while another workspace tab is showing, so a paste there is not meant for this card. */
export function isInHiddenPanel(element: Pick<Element, "closest"> | null): boolean {
  return element !== null && element.closest("[hidden]") !== null;
}

export function cropNote(crop: CoverCrop, frame: ResolvedFrame): string {
  const where = crop.axis === "sides" ? "the sides" : "the top and bottom";
  const shape = frame.aspect === "custom" ? "the custom shape" : frame.aspect;
  if (frame.auto) return `Trims ${crop.percent}% from ${where}. The viewfinder shows exactly what is kept.`;
  return `Crops ${crop.percent}% from ${where} to fill ${shape}. Choose Match source to keep more of the image.`;
}

export function placeholderTitle(uploading: boolean, dragging: boolean, artifactId: string | null): string {
  if (uploading) return "Uploading…";
  if (dragging) return "Drop to use as the first frame";
  return artifactId ? "Image attached · click to replace" : "Add a source image";
}
