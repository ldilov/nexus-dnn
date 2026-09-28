import { type ReactElement, useEffect, useRef } from "react";
import * as s from "../studio.css";
import * as css from "./monitor.css";
import { Icon } from "./primitives";

interface ConfirmCancelProps {
  completed: number;
  stopping: boolean;
  onStop: () => void;
  onKeep: () => void;
}

function keptText(done: number): string {
  if (done === 0) return "No segment has finished yet, so nothing is kept.";
  const kept = `${done} finished segment${done === 1 ? " is" : "s are"} kept`;
  return `${kept} and you can resume from segment ${done + 1} later.`;
}

/** Second step of every cancel: says what survives, focuses the safe choice. */
export function ConfirmCancel({ completed, stopping, onStop, onKeep }: ConfirmCancelProps): ReactElement {
  const keepRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => keepRef.current?.focus(), []);
  return (
    <fieldset className={css.confirm}>
      <legend className={s.srOnly}>Confirm cancel</legend>
      <p className={css.confirmText}>
        <strong>Stop this render now?</strong> {keptText(completed)}
      </p>
      <div className={css.actionRow}>
        <button
          type="button"
          className={s.button.danger}
          aria-disabled={stopping}
          aria-busy={stopping}
          onClick={stopping ? undefined : onStop}
        >
          <Icon name="stop_circle" />
          {stopping ? "Stopping…" : "Stop render"}
        </button>
        <button ref={keepRef} type="button" className={s.button.ghost} onClick={onKeep}>
          Keep rendering
        </button>
      </div>
    </fieldset>
  );
}
