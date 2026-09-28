import { type ReactElement, useId, useState } from "react";
import { ltxApi } from "../../api";
import * as s from "../studio.css";
import { ConfirmCancel } from "./ConfirmCancel";
import { formatStartedAt } from "./eta";
import { errorText } from "./format";
import { type HistoryRow, historyStatusText } from "./history_model";
import { Banner, Icon } from "./primitives";
import * as css from "./recent.css";
import { useRunHistory } from "./useRunHistory";
import type { StudioRun } from "./useStudioRun";

interface RecentRunsProps {
  studioRun: StudioRun;
  onOpen: (row: HistoryRow) => void;
}

/** Recent renders: open one to watch it and load its settings; cancel live ones in two steps. */
export function RecentRuns({ studioRun, onOpen }: RecentRunsProps): ReactElement | null {
  const headingId = useId();
  const history = useRunHistory(studioRun.recent, studioRun.run);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [stoppingId, setStoppingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  if (history.rows.length === 0 && !history.note) return null;
  const now = Date.now();

  const stop = async (id: string): Promise<void> => {
    setStoppingId(id);
    setError(null);
    try {
      await ltxApi.cancel(id);
      history.refresh();
    } catch (e) {
      setError(`Cancel failed: ${errorText(e)}`);
    } finally {
      setStoppingId(null);
      setConfirmId(null);
    }
  };

  return (
    <section className={css.shell} aria-labelledby={headingId}>
      <h2 id={headingId} className={`${s.eyebrow} ${s.headingReset}`}>
        Recent renders
      </h2>
      {history.note ? <p className={s.hint}>{history.note}</p> : null}
      <ul className={css.list}>
        {history.rows.map((row) => (
          <li key={row.id} className={css.entry}>
            <div className={css.item}>
              <RowButton row={row} current={row.id === studioRun.runId} now={now} onOpen={() => onOpen(row)} />
              {row.live && row.id !== studioRun.runId && !row.legacy ? (
                <button
                  type="button"
                  className={s.button.icon}
                  aria-label={`Cancel ${row.prompt || row.id}`}
                  onClick={() => setConfirmId(row.id)}
                >
                  <Icon name="stop_circle" />
                </button>
              ) : null}
              {history.source === "local" && row.id !== studioRun.runId ? (
                <button
                  type="button"
                  className={s.button.icon}
                  aria-label={`Forget ${row.prompt || row.id}`}
                  onClick={() => studioRun.forget(row.id)}
                >
                  <Icon name="close" />
                </button>
              ) : null}
            </div>
            {confirmId === row.id ? (
              <ConfirmCancel
                completed={row.completed}
                stopping={stoppingId === row.id}
                onStop={() => void stop(row.id)}
                onKeep={() => setConfirmId(null)}
              />
            ) : null}
          </li>
        ))}
      </ul>
      {error ? <Banner tone="error">{error}</Banner> : null}
    </section>
  );
}

interface RowButtonProps {
  row: HistoryRow;
  current: boolean;
  now: number;
  onOpen: () => void;
}

function RowButton({ row, current, now, onOpen }: RowButtonProps): ReactElement {
  const inert = current || row.missing;
  const meta = [
    current ? "watching" : null,
    historyStatusText(row),
    row.seconds > 0 ? `${Math.round(row.seconds)} s` : null,
    formatStartedAt(row.createdAt, now),
  ];
  return (
    <button
      type="button"
      className={css.row}
      aria-current={current}
      aria-disabled={inert}
      title={row.legacy ? "Rendered by the legacy LTX-2.3 path: view only" : undefined}
      onClick={inert ? undefined : onOpen}
    >
      {row.thumb ? (
        <img className={css.thumb} src={row.thumb} alt="" width={40} height={28} loading="lazy" />
      ) : (
        <span className={css.thumb} aria-hidden="true">
          <Icon name="movie" />
        </span>
      )}
      <span className={css.text}>
        <span className={css.prompt}>{row.prompt || "Untitled render"}</span>
        <span className={css.meta}>{meta.filter(Boolean).join(" · ")}</span>
      </span>
    </button>
  );
}
