import { totalFrames } from "./model";
import type { EditorDocument } from "./types";

export function timelineGeometry(doc: EditorDocument, scale: number) {
  const count = totalFrames(doc);
  let offset = 0;
  let visual = 0;
  const positions = doc.clips.map((clip) => {
    const start = offset;
    offset += clip.frame_count;
    const left = visual;
    const width = Math.max(24, clip.frame_count * scale);
    visual += width + 3;
    return { clip, start, left, width, unit: width / clip.frame_count };
  });
  const end = Math.max(0, visual - 3);
  return {
    positions,
    width: Math.max(400, end),
    toPixel(frame: number): number {
      if (!count || frame <= 0) return 0;
      const item = positions.find((value) => frame < value.start + value.clip.frame_count);
      return item ? item.left + (frame - item.start) * item.unit : end;
    },
    toFrame(pixel: number): number {
      const item = positions.find((value) => pixel < value.left + value.width + 3);
      const frame = item ? item.start + Math.round((pixel - item.left) / item.unit) : count - 1;
      return Math.max(0, Math.min(count - 1, frame));
    },
  };
}
