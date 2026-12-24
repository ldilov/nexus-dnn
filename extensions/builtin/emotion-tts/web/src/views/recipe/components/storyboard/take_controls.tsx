import type { MouseEvent } from "react";
import type { Take } from "../../../../services/takes_client";
import type { LineTakes } from "../../lib/line_takes";
import * as css from "./storyboard.css";

const READINGS_PER_BATCH = 3;

interface TakePickerProps {
  entry: LineTakes;
  /** The take being listened to; trying one does not keep it. */
  tried: Take;
  keptTakeId: string | null;
  onTry: (takeId: string) => void;
  onKeep: (takeId: string | null) => void;
}

/** Keeps a click on a card control from opening the card. */
function withoutOpening(action: () => void): (event: MouseEvent) => void {
  return (event) => {
    event.stopPropagation();
    action();
  };
}

/** Steps through a line's takes and keeps the best one. */
export function TakePicker({ entry, tried, keptTakeId, onTry, onKeep }: TakePickerProps): JSX.Element {
  const oldestFirst = [...entry.takes].reverse();
  const position = oldestFirst.findIndex((take) => take.utteranceId === tried.utteranceId);
  const previous = oldestFirst[position - 1];
  const next = oldestFirst[position + 1];
  const isKept = tried.utteranceId === keptTakeId;
  const isCurrent = entry.currentIds.has(tried.utteranceId);
  let keepLabel = "Keep";
  let keepValue: string | null = tried.utteranceId;
  if (isKept) {
    keepLabel = "Kept";
    keepValue = null;
  }
  const step = (take: Take | undefined): void => {
    if (take) {
      onTry(take.utteranceId);
    }
  };

  return (
    <div className={css.takeRow}>
      <button
        type="button"
        className={css.takeStep}
        aria-label="Previous take"
        disabled={!previous}
        onClick={withoutOpening(() => step(previous))}
      >
        <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">
          chevron_left
        </span>
      </button>
      <span className={css.takeCount} data-outdated={!isCurrent}>
        Take {position + 1} of {oldestFirst.length}
        {!isCurrent && " · outdated"}
      </span>
      <button
        type="button"
        className={css.takeStep}
        aria-label="Next take"
        disabled={!next}
        onClick={withoutOpening(() => step(next))}
      >
        <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">
          chevron_right
        </span>
      </button>
      {isCurrent && (
        <button
          type="button"
          className={css.takeKeep}
          aria-pressed={isKept}
          onClick={withoutOpening(() => onKeep(keepValue))}
        >
          {keepLabel}
        </button>
      )}
    </div>
  );
}

interface RetakeButtonsProps {
  label: string;
  /** False for a line that was never rendered. */
  hasTakes: boolean;
  isDisabled: boolean;
  onRetake: (readings: number) => void;
}

/** Renders new readings of one line and leaves its other takes alone. */
export function RetakeButtons({
  label,
  hasTakes,
  isDisabled,
  onRetake,
}: RetakeButtonsProps): JSX.Element {
  let action = "Render";
  if (hasTakes) {
    action = "Retake";
  }
  return (
    <>
      <button
        type="button"
        className={css.retakeBtn}
        aria-label={`${action} ${label}`}
        disabled={isDisabled}
        onClick={withoutOpening(() => onRetake(1))}
      >
        <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">
          refresh
        </span>
        {action}
      </button>
      <button
        type="button"
        className={css.retakeBtn}
        aria-label={`${READINGS_PER_BATCH} takes of ${label}`}
        disabled={isDisabled}
        onClick={withoutOpening(() => onRetake(READINGS_PER_BATCH))}
      >
        ×{READINGS_PER_BATCH}
      </button>
    </>
  );
}
