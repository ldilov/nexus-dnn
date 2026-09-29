import { type ReactElement, useId } from "react";
import { type MinutesRange, RECIPE_COPY, RECIPE_ORDER, type RecipeId, SEGMENT_SECONDS } from "../domain";
import * as s from "../studio.css";
import { formatCost } from "./eta";
import * as css from "./length.css";

interface JoinControlProps {
  recipe: RecipeId;
  segmentCount: number;
  extendCost: MinutesRange;
  onChange: (recipe: RecipeId) => void;
}

function etaDelta(recipe: RecipeId, cost: MinutesRange, single: boolean): string {
  if (recipe === "handoff") return "fastest";
  return single ? "+0 min" : `${formatCost(cost)} vs Fast`;
}

/** Recipe radio cards; the choice only changes the render once the length spans two or more ranges. */
export function JoinControl({ recipe, segmentCount, extendCost, onChange }: JoinControlProps): ReactElement {
  const labelId = useId();
  const single = segmentCount <= 1;
  const focusIndex = Math.max(0, RECIPE_ORDER.indexOf(recipe));
  const move = (from: number, delta: number, group: HTMLElement | null): void => {
    const to = (from + delta + RECIPE_ORDER.length) % RECIPE_ORDER.length;
    const next = RECIPE_ORDER[to];
    if (next === undefined) return;
    onChange(next);
    (group?.children[to] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className={s.field}>
      <span className={s.label} id={labelId}>
        Recipe
      </span>
      <div className={css.recipeGroup} role="radiogroup" aria-labelledby={labelId}>
        {RECIPE_ORDER.map((id, i) => {
          const copy = RECIPE_COPY[id];
          return (
            <button
              key={id}
              type="button"
              // biome-ignore lint/a11y/useSemanticElements: recipe radio cards
              role="radio"
              aria-checked={id === recipe}
              tabIndex={i === focusIndex ? 0 : -1}
              className={css.recipeCard}
              onClick={() => onChange(id)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                  e.preventDefault();
                  move(i, 1, e.currentTarget.parentElement);
                } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                  e.preventDefault();
                  move(i, -1, e.currentTarget.parentElement);
                }
              }}
            >
              <span className={css.recipeName}>{copy.label}</span>
              <span className={css.recipeGloss}>{copy.gloss}</span>
              <span className={css.recipeEta}>{etaDelta(id, extendCost, single)}</span>
              {copy.hint ? <span className={css.recipeGloss}>{copy.hint}</span> : null}
            </button>
          );
        })}
      </div>
      {single ? (
        <p className={css.joinQuiet}>{`One range, nothing to join yet. Applies once the length passes ${SEGMENT_SECONDS} s.`}</p>
      ) : null}
    </div>
  );
}
