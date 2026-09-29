import type { SceneSpec } from "../../api";
import { SEGMENT_SECONDS } from "./length";
import type { SegmentOverride } from "./types";

/** One scene per range; the final scene lasts only the remainder when `totalSeconds` is given. */
export function overridesToScenes(overrides: SegmentOverride[], segmentCount: number, totalSeconds?: number): SceneSpec[] {
  const actions = new Map<number, string>();
  for (const o of overrides) {
    const action = o.action.trim();
    if (o.index >= 0 && o.index < segmentCount && action) actions.set(o.index, action);
  }
  if (actions.size === 0) return [];
  return Array.from({ length: segmentCount }, (_, i) => ({
    prompt: actions.get(i) ?? "",
    duration_seconds:
      totalSeconds !== undefined && i === segmentCount - 1
        ? Math.min(SEGMENT_SECONDS, Math.max(1, totalSeconds - SEGMENT_SECONDS * (segmentCount - 1)))
        : SEGMENT_SECONDS,
  }));
}
