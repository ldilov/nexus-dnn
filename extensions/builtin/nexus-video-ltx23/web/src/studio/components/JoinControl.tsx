import type { ReactElement } from "react";
import { type MinutesRange, type RecipeId, SEGMENT_SECONDS } from "../domain";
import * as s from "../studio.css";
import { formatCost } from "./eta";
import * as css from "./length.css";
import { Segmented, type SegmentedOption } from "./primitives";

interface JoinControlProps {
  recipe: RecipeId;
  segmentCount: number;
  extendCost: MinutesRange;
  onChange: (recipe: RecipeId) => void;
}

const RECIPE_OPTIONS: readonly SegmentedOption<RecipeId>[] = [
  { value: "x1t", label: "X1t · Extend (default)" },
  { value: "x1", label: "X1 · Extend, lower VRAM" },
  { value: "handoff", label: "Last frame (faster)" },
];

function hintFor(recipe: RecipeId, cost: string): string {
  if (recipe === "handoff") return "Each segment restarts from the last frame. Faster, but brightness and colour drift segment to segment.";
  const vram = recipe === "x1" ? "Same Extend join with a width-tiled context encode for a lower VRAM peak. " : "Default. Temporal-tiled context encode; needs more VRAM while encoding. ";
  return `${vram}Invisible seams, colour held. Each join renders 25–50% slower (${cost} here) and carries camera momentum; add "static camera" to the prompt to hold the frame.`;
}

/** How consecutive segments are joined; only meaningful once the length spans two or more segments. */
export function JoinControl({ recipe, segmentCount, extendCost, onChange }: JoinControlProps): ReactElement {
  const single = segmentCount <= 1;
  return (
    <div className={css.joinRow}>
      <div className={s.field}>
        <span className={s.label}>Recipe</span>
        <Segmented label="Join recipe" options={RECIPE_OPTIONS} value={recipe} onChange={onChange} />
      </div>
      <p className={single ? css.joinQuiet : css.seedHint}>
        {single
          ? `One segment, nothing to join yet. Applies once the length passes ${SEGMENT_SECONDS} s.`
          : hintFor(recipe, formatCost(extendCost))}
      </p>
    </div>
  );
}
