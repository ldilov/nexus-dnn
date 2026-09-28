import { type ReactElement, useId } from "react";
import * as s from "../studio.css";
import * as css from "./generate.css";
import { Icon } from "./primitives";
import { FINALIZE_LABEL } from "./run_model";

/** A stopped run that can continue from `index` instead of starting over. */
export interface ResumeOffer {
  index: number;
  finalize: boolean;
  finished: number;
  pending: boolean;
  blocked: string | null;
}

interface GenerateBarProps {
  summary: string;
  eta: string;
  blockers: string[];
  warning: string | null;
  submitting: boolean;
  resume: ResumeOffer | null;
  onGenerate: () => void;
  onResume: () => void;
}

function resumeText(offer: ResumeOffer): string {
  if (offer.finalize) return "All segments finished; stitching did not complete. A new render starts over.";
  const kept = `${offer.finished} finished segment${offer.finished === 1 ? "" : "s"} kept`;
  return `Stopped at segment ${offer.index + 1} · ${kept}. A new render starts over; this one stays in Recent renders.`;
}

function statusLine(blockers: string[], resume: ResumeOffer | null): string {
  if (resume) return resume.blocked ?? resumeText(resume);
  return blockers.length > 0 ? blockers.join(" · ") : "Ready to render";
}

export function GenerateBar(props: GenerateBarProps): ReactElement {
  const { summary, eta, blockers, warning, submitting, resume, onGenerate, onResume } = props;
  const reasonId = useId();
  const blocked = blockers.length > 0 || submitting;
  const tone = (resume ? resume.blocked : blockers.length > 0) ? css.blocker : css.ready;
  return (
    <div className={css.bar}>
      <div className={css.text}>
        <span className={`${s.mono} ${css.summary}`}>{summary}</span>
        <span className={`${s.mono} ${css.eta}`}>{eta}</span>
        <span id={reasonId} className={tone} aria-live="polite">
          {statusLine(blockers, resume)}
        </span>
        {warning ? (
          <span className={css.blocker}>{warning}</span>
        ) : null}
      </div>
      <div className={css.actions}>
        {resume ? (
          <>
            <button
              type="button"
              className={s.button.ghost}
              aria-disabled={blocked}
              aria-describedby={reasonId}
              onClick={blocked ? undefined : onGenerate}
            >
              Start new render
            </button>
            <button
              type="button"
              className={css.generate}
              aria-disabled={resume.pending || resume.blocked !== null}
              aria-busy={resume.pending}
              aria-describedby={reasonId}
              onClick={resume.pending || resume.blocked !== null ? undefined : onResume}
            >
              <Icon name="play_arrow" />
              {resume.pending ? "Resuming…" : resume.finalize ? FINALIZE_LABEL : `Resume from segment ${resume.index + 1}`}
            </button>
          </>
        ) : (
          <button
            type="button"
            className={css.generate}
            aria-disabled={blocked}
            aria-describedby={reasonId}
            aria-busy={submitting}
            onClick={blocked ? undefined : onGenerate}
          >
            <Icon name="movie" />
            {submitting ? "Starting…" : "Generate"}
          </button>
        )}
      </div>
    </div>
  );
}
