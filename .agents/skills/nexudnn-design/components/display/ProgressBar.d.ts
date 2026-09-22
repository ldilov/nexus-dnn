/**
 * Hairline progress bar (3px, or 6px with `thick`). With `label` it
 * renders the 3-column bar-row: label | bar | mono detail.
 * tone: default accent | alt (indigo) | ok (green) | err.
 */
export interface ProgressBarProps {
  /** Percent 0–100. */
  value: number;
  tone?: "alt" | "ok" | "err";
  thick?: boolean;
  /** Renders 3-col row: label | bar | detail. */
  label?: string;
  /** Mono right column, e.g. "59%". */
  detail?: string;
}
