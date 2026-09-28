import { type ReactElement, type RefObject, useEffect, useRef, useState } from "react";
import type { RenderRunSegment } from "../../api";
import * as s from "../studio.css";
import { formatClock } from "./format";
import { Icon } from "./primitives";
import * as css from "./run.css";
import { segmentTone, tailThumbUrl } from "./run_model";

interface RunReelProps {
  segments: RenderRunSegment[];
  resumeIndex: number | null;
  resumingIndex: number | null;
  focusIndex: number | null;
  onResume: (index: number) => void;
}

const SCROLL_MARGIN_PX = 8;

/** Keep the live or resumable row visible inside the reel's own scroll box, never scrolling the page. */
function useReelFocus(listRef: RefObject<HTMLOListElement | null>, focusIndex: number | null): void {
  useEffect(() => {
    const list = listRef.current;
    if (!list || focusIndex === null) return;
    const row = list.querySelector<HTMLElement>(`[data-seg="${focusIndex}"]`);
    if (!row) return;
    const box = list.getBoundingClientRect();
    const at = row.getBoundingClientRect();
    if (at.top < box.top) list.scrollTop -= box.top - at.top + SCROLL_MARGIN_PX;
    else if (at.bottom > box.bottom) list.scrollTop += at.bottom - box.bottom + SCROLL_MARGIN_PX;
  }, [listRef, focusIndex]);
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

export function RunReel({ segments, resumeIndex, resumingIndex, focusIndex, onResume }: RunReelProps): ReactElement {
  const listRef = useRef<HTMLOListElement | null>(null);
  useReelFocus(listRef, focusIndex);
  const rows = segments.map((seg, i) => ({
    seg,
    start: segments.slice(0, i).reduce((sum, prev) => sum + prev.duration_seconds, 0),
  }));
  return (
    <ol ref={listRef} className={css.reel} aria-label="Segments">
      {rows.map(({ seg, start }) => {
        const tone = segmentTone(seg.status);
        const resumable = seg.index === resumeIndex;
        const thumb = tailThumbUrl(seg);
        return (
          <li key={seg.index} data-seg={seg.index} className={`${css.reelRow} ${css.reelTone[tone]}`}>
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
            {resumable ? (
              <button
                type="button"
                className={s.button.ghost}
                aria-disabled={resumingIndex !== null}
                aria-busy={resumingIndex === seg.index}
                onClick={resumingIndex !== null ? undefined : () => onResume(seg.index)}
              >
                <Icon name="play_arrow" />
                {resumingIndex === seg.index ? "Resuming…" : `Resume from ${seg.index + 1}`}
              </button>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
