import type { SceneSpec } from "../../api";
import { SEGMENT_SECONDS } from "./length";
import type { SegmentOverride } from "./types";

export function overridesToScenes(overrides: SegmentOverride[], segmentCount: number): SceneSpec[] {
  const actions = new Map<number, string>();
  for (const o of overrides) {
    const action = o.action.trim();
    if (o.index >= 0 && o.index < segmentCount && action) actions.set(o.index, action);
  }
  if (actions.size === 0) return [];
  return Array.from({ length: segmentCount }, (_, i) => ({
    prompt: actions.get(i) ?? "",
    duration_seconds: SEGMENT_SECONDS,
  }));
}
