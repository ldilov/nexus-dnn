import type { Line } from "../../lib/lines";
import * as css from "./storyboard.css";

interface DetachedLinesProps {
  lines: readonly Line[];
  onRemove: (lineId: string) => void;
}

function heading(count: number): string {
  if (count === 1) {
    return "1 line lost its words";
  }
  return `${count} lines lost their words`;
}

function wordsOf(line: Line): string {
  if (line.anchor.kind === "detached") {
    return line.anchor.text;
  }
  return "";
}

/** Casts whose words left the story. They return when the words do. */
export function DetachedLines({ lines, onRemove }: DetachedLinesProps): JSX.Element | null {
  if (lines.length === 0) {
    return null;
  }
  return (
    <section className={css.detached} aria-label="Lines without words">
      <p className={css.detachedHead}>
        <strong>{heading(lines.length)}</strong>
        <span>Put the words back or cast them again to restore a line with its takes.</span>
      </p>
      <ul className={css.detachedList}>
        {lines.map((line) => (
          <li key={line.id} className={css.detachedItem}>
            <span className={css.detachedText}>{wordsOf(line)}</span>
            <button
              type="button"
              className={css.cardRemove}
              aria-label={`Remove cast for “${wordsOf(line)}”`}
              onClick={() => onRemove(line.id)}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">
                close
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
