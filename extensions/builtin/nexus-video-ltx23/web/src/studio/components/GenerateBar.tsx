import { type ReactElement, useId } from "react";
import * as s from "../studio.css";
import * as css from "./generate.css";
import { Icon } from "./primitives";

interface GenerateBarProps {
  summary: string;
  blockers: string[];
  submitting: boolean;
  onGenerate: () => void;
}

export function GenerateBar({ summary, blockers, submitting, onGenerate }: GenerateBarProps): ReactElement {
  const reasonId = useId();
  const blocked = blockers.length > 0;
  return (
    <div className={css.bar}>
      <div className={css.text}>
        <span className={`${s.mono} ${css.summary}`}>{summary}</span>
        <span id={reasonId} className={blocked ? css.blocker : css.ready} aria-live="polite">
          {blocked ? blockers.join(" · ") : "Ready to render"}
        </span>
      </div>
      <button
        type="button"
        className={css.generate}
        disabled={blocked || submitting}
        aria-describedby={reasonId}
        aria-busy={submitting}
        onClick={onGenerate}
      >
        <Icon name="movie" />
        {submitting ? "Starting…" : "Generate"}
      </button>
    </div>
  );
}
