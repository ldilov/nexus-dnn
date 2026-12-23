import { type ReactElement, type RefObject, useEffect, useId, useRef, useState } from "react";
import * as s from "../studio.css";
import * as css from "./generate.css";
import { Icon } from "./primitives";
import { FINALIZE_LABEL } from "./run_model";

/** A stopped run that can continue from `index` instead of starting over. */
export interface ResumeOffer {
  index: number;
  finalize: boolean;
  finished: number;
  from: string;
  range: string;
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
  if (offer.finalize) return "Every range finished; the final video did not complete. A new render starts over.";
  const kept = offer.finished > 0 ? `0:00–${offer.from} kept` : "nothing finished yet";
  return `Stopped at ${offer.range} · ${kept}. A new render starts over; this one stays in Recent renders.`;
}

const BAR_HEIGHT_VAR = "--generate-bar-h";
const TEXT_INPUT_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT"]);

const NON_TEXT_INPUT_TYPES = new Set(["range", "checkbox", "radio", "file", "button", "submit", "reset", "color", "image"]);

function isTextEntry(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  if (el instanceof HTMLInputElement && NON_TEXT_INPUT_TYPES.has(el.type)) return false;
  return TEXT_INPUT_TAGS.has(el.tagName) || el.isContentEditable;
}

/** Publishes the bar height as a CSS variable and reports whether a field outside the bar has focus. */
function useBarLayout(bar: RefObject<HTMLDivElement | null>): boolean {
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    const el = bar.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const surface = el.getRootNode();
    const root = surface instanceof ShadowRoot ? surface.host as HTMLElement : el.ownerDocument.documentElement;
    const publish = (): void => root.style.setProperty(BAR_HEIGHT_VAR, `${Math.ceil(el.getBoundingClientRect().height)}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty(BAR_HEIGHT_VAR);
    };
  }, [bar]);
  useEffect(() => {
    const surface = bar.current?.getRootNode();
    const scope = surface instanceof ShadowRoot ? surface : document;
    const onIn = (e: FocusEvent): void => {
      if (e.target instanceof Node && bar.current?.contains(e.target)) return;
      setEditing(isTextEntry(e.target));
    };
    const onOut = (e: FocusEvent): void => {
      const el = bar.current;
      if (el && e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) {
        return;
      }
      setEditing(false);
    };
    const onClick = (e: Event): void => {
      if (e.target instanceof Node && bar.current?.contains(e.target)) setEditing(false);
    };
    scope.addEventListener("focusin", onIn as EventListener);
    scope.addEventListener("focusout", onOut as EventListener);
    scope.addEventListener("click", onClick);
    return () => {
      scope.removeEventListener("focusin", onIn as EventListener);
      scope.removeEventListener("focusout", onOut as EventListener);
      scope.removeEventListener("click", onClick);
    };
  }, [bar]);
  return editing;
}

function statusLine(blockers: string[], resume: ResumeOffer | null): string {
  if (resume) return resume.blocked ?? resumeText(resume);
  return blockers.length > 0 ? blockers.join(" · ") : "Ready to render";
}

export function GenerateBar(props: GenerateBarProps): ReactElement {
  const { summary, eta, blockers, warning, submitting, resume, onGenerate, onResume } = props;
  const reasonId = useId();
  const barRef = useRef<HTMLDivElement | null>(null);
  const editing = useBarLayout(barRef);
  const blocked = blockers.length > 0 || submitting;
  const tone = (resume ? resume.blocked : blockers.length > 0) ? css.blocker : css.ready;
  return (
    <div ref={barRef} className={`${css.bar} ${editing ? css.barStatic : ""}`} data-unstuck={editing || undefined}>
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
              {resume.pending ? "Resuming…" : resume.finalize ? FINALIZE_LABEL : `Resume from ${resume.from}`}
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
