import { type ReactElement, useState } from "react";
import type { RenderRunSegment } from "../../api";
import * as s from "../studio.css";
import { formatClock } from "./format";
import { Icon } from "./primitives";
import * as css from "./run.css";
import { segmentTone, tailThumbUrl } from "./run_model";

interface RunReelProps {
  segments: RenderRunSegment[];
  canRetry: boolean;
  retryingIndex: number | null;
  onRetry: (index: number) => void;
}

function TailThumb({ url, label }: { url: string; label: string }): ReactElement {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className={css.reelThumbEmpty} title="Tail frame unavailable" aria-hidden="true" />;
  return (
    <img
      className={css.reelThumb}
      src={url}
      alt={label}
      title={label}
      width={64}
      height={36}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export function RunReel({ segments, canRetry, retryingIndex, onRetry }: RunReelProps): ReactElement {
  const rows = segments.map((seg, i) => ({
    seg,
    start: segments.slice(0, i).reduce((sum, prev) => sum + prev.duration_seconds, 0),
  }));
  return (
    <ol className={css.reel} aria-label="Segments">
      {rows.map(({ seg, start }) => {
        const tone = segmentTone(seg.status);
        const retryable = canRetry && seg.status === "failed";
        const thumb = tailThumbUrl(seg);
        return (
          <li key={seg.index} className={`${css.reelRow} ${css.reelTone[tone]}`}>
            <span className={s.dot[tone]} aria-hidden="true" />
            {thumb ? (
              <TailThumb key={thumb} url={thumb} label={`Last frame of segment ${seg.index + 1}`} />
            ) : (
              <span className={css.reelThumbEmpty} aria-hidden="true" />
            )}
            <span className={`${s.mono} ${css.reelIndex}`}>SEG {String(seg.index + 1).padStart(2, "0")}</span>
            <span className={`${s.mono} ${css.reelTime}`}>
              {formatClock(start)}–{formatClock(start + seg.duration_seconds)}
            </span>
            <span className={css.reelStatus}>{seg.status.replace(/_/g, " ")}</span>
            {retryable ? (
              <button
                type="button"
                className={s.button.ghost}
                disabled={retryingIndex !== null}
                aria-busy={retryingIndex === seg.index}
                aria-label={`Retry segment ${seg.index + 1}`}
                onClick={() => onRetry(seg.index)}
              >
                <Icon name="refresh" />
                {retryingIndex === seg.index ? "Retrying…" : "Retry"}
              </button>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
