import { type ReactElement, useEffect, useRef } from "react";
import * as s from "../studio.css";
import { type CancelState, returnedToConfirm, showStillStopping } from "./cancel_model";
import * as css from "./monitor.css";
import { Icon } from "./primitives";
import { useNow } from "./useNow";

interface ConfirmCancelProps {
  completed: number;
  state: CancelState;
  onStop: () => void;
  onKeep: () => void;
}

const STOPPING_TEXT = "Stopping… the current stage finishes first (up to ~1 min).";
const STILL_STOPPING_TEXT = "Still stopping — the worker is finishing a long stage.";

function keptText(done: number): string {
  if (done === 0) return "No segment has finished yet, so nothing is kept.";
  const kept = `${done} finished segment${done === 1 ? " is" : "s are"} kept`;
  return `${kept} and you can resume from segment ${done + 1} later.`;
}

/** Second step of every cancel: says what survives, focuses the safe choice. */
export function ConfirmCancel({ completed, state, onStop, onKeep }: ConfirmCancelProps): ReactElement {
  const keepRef = useRef<HTMLButtonElement | null>(null);
  const stopRef = useRef<HTMLButtonElement | null>(null);
  const prevRef = useRef(state);
  useEffect(() => keepRef.current?.focus(), []);
  useEffect(() => {
    if (returnedToConfirm(prevRef.current, state)) stopRef.current?.focus();
    prevRef.current = state;
  }, [state]);
  const now = useNow(state.phase === "stopping");
  const canClose = showStillStopping(state, now);
  const stopping = state.phase === "sending" || state.phase === "stopping";
  const error = state.phase === "confirming" ? state.error : undefined;
  return (
    <fieldset className={css.confirm} aria-busy={stopping}>
      <legend className={s.srOnly}>Confirm cancel</legend>
      <p className={css.confirmText}>
        <strong>Stop this render now?</strong> {keptText(completed)}
      </p>
      <output className={css.confirmText} aria-live="polite">
        {state.phase === "stopping" ? STOPPING_TEXT : null}
      </output>
      {canClose ? <p className={css.recovered}>{STILL_STOPPING_TEXT}</p> : null}
      {error ? (
        <p className={css.confirmText} role="alert">
          Cancel failed: {error}
        </p>
      ) : null}
      <div className={css.actionRow}>
        <button
          ref={stopRef}
          type="button"
          className={s.button.danger}
          disabled={stopping}
          aria-busy={stopping}
          onClick={onStop}
        >
          <Icon name="stop_circle" />
          {stopping ? "Stopping…" : "Stop render"}
        </button>
        <button ref={keepRef} type="button" className={s.button.ghost} disabled={stopping && !canClose} onClick={onKeep}>
          {canClose ? "Close" : "Keep rendering"}
        </button>
      </div>
    </fieldset>
  );
}
