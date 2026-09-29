import type { ReactElement } from "react";
import { type JoinMode, type MinutesRange, SEGMENT_SECONDS } from "../domain";
import * as s from "../studio.css";
import { formatCost } from "./eta";
import * as css from "./length.css";
import { Segmented, type SegmentedOption } from "./primitives";

interface JoinControlProps {
  joinMode: JoinMode;
  segmentCount: number;
  extendCost: MinutesRange;
  onChange: (joinMode: JoinMode) => void;
}

const JOIN_OPTIONS: readonly SegmentedOption<JoinMode>[] = [
  { value: "extend", label: "Extend (smooth, default)" },
  { value: "handoff", label: "Last frame (faster)" },
];

function hintFor(mode: JoinMode, cost: string): string {
  if (mode === "handoff") return "Each segment restarts from the last frame. Faster, but brightness and colour drift segment to segment.";
  return `Invisible seams, colour held. Each join renders 25–50% slower (${cost} here) and carries camera momentum; add "static camera" to the prompt to hold the frame.`;
}

/** How consecutive segments are joined; only meaningful once the length spans two or more segments. */
export function JoinControl({ joinMode, segmentCount, extendCost, onChange }: JoinControlProps): ReactElement {
  const single = segmentCount <= 1;
  return (
    <div className={css.joinRow}>
      <div className={s.field}>
        <span className={s.label}>Joins</span>
        <Segmented label="Segment joins" options={JOIN_OPTIONS} value={joinMode} onChange={onChange} />
      </div>
      <p className={single ? css.joinQuiet : css.seedHint}>
        {single
          ? `One segment, nothing to join yet. Applies once the length passes ${SEGMENT_SECONDS} s.`
          : hintFor(joinMode, formatCost(extendCost))}
      </p>
    </div>
  );
}
