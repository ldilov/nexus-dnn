import { type ReactElement, useCallback, useEffect, useId, useState } from "react";
import { ltxApi } from "../../api";
import { finishedClock } from "../domain/length";
import * as s from "../studio.css";
import { ConfirmCancel } from "./ConfirmCancel";
import { formatStartedAt } from "./eta";
import { errorText } from "./format";
import { useCancelFlow } from "./useCancelFlow";
import { type HistoryRow, historyStatusText } from "./history_model";
import { Banner, Icon } from "./primitives";
import * as css from "./recent.css";
import { useRunHistory } from "./useRunHistory";
import type { StudioRun } from "./useStudioRun";
import type { SavedRerunControl } from "./useSavedRerun";

interface RecentRunsProps {
  studioRun: StudioRun;
  deploymentId: string | null;
  onOpen: (row: HistoryRow) => void;
  savedRerun: SavedRerunControl;
  rerunBlocker: string | null;
}

/** Inspect recent renders, repeat saved settings, or cancel live ones in two steps. */
export function RecentRuns({ studioRun, deploymentId, onOpen, savedRerun, rerunBlocker }: RecentRunsProps): ReactElement | null {
  const headingId = useId();
  const history = useRunHistory(studioRun.recent, studioRun.run, deploymentId);
  const [shownIds, setShownIds] = useState<readonly string[]>([]);
  if (history.rows.length === 0 && !history.note && !savedRerun.error && !savedRerun.pendingId) return null;
  const now = Date.now();

  const hide = (id: string): void => setShownIds((ids) => ids.filter((x) => x !== id));

  return (
    <section className={css.shell} aria-labelledby={headingId}>
      <h2 id={headingId} className={`${s.eyebrow} ${s.headingReset}`}>
        Recent renders
      </h2>
      <p className={s.hint}>Rerun repeats the saved settings and seed. Your draft stays unchanged.</p>
      {history.note ? <p className={s.hint}>{history.note}</p> : null}
      {savedRerun.error ? <Banner tone="error">{savedRerun.error}</Banner> : null}
      {savedRerun.pendingId ? <output className={s.hint}>Starting a new render from saved settings…</output> : null}
      <ul className={css.list}>
        {history.rows.map((row) => (
          <li key={row.id} className={css.entry}>
            <div className={css.item}>
              <RowButton row={row} current={row.id === studioRun.runId} now={now} onOpen={() => onOpen(row)} />
              {!row.live && !row.missing && !row.legacy ? (
                <button
                  type="button"
                  className={s.button.icon}
                  aria-label={`Rerun saved settings for ${row.prompt || row.id}`}
                  title={rerunBlocker ?? "Rerun saved settings"}
                  disabled={rerunBlocker !== null || savedRerun.pendingId !== null}
                  aria-busy={savedRerun.pendingId === row.id}
                  onClick={() => void savedRerun.rerun(row.id)}
                >
                  <Icon name="replay" />
                </button>
              ) : null}
              {row.live && row.id !== studioRun.runId && !row.legacy ? (
                <button
                  type="button"
                  className={s.button.icon}
                  aria-label={`Cancel ${row.prompt || row.id}`}
                  onClick={() => setShownIds((ids) => (ids.includes(row.id) ? ids : [...ids, row.id]))}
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
            {shownIds.includes(row.id) ? (
              <RowConfirm row={row} refresh={history.refresh} onClose={() => hide(row.id)} />
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

interface RowConfirmProps {
  row: HistoryRow;
  refresh: () => void;
  onClose: () => void;
}

function RowConfirm({ row, refresh, onClose }: RowConfirmProps): ReactElement | null {
  const { id } = row;
  const send = useCallback(async (): Promise<string | null> => {
    try {
      await ltxApi.cancel(id);
      refresh();
      return null;
    } catch (e) {
      return errorText(e);
    }
  }, [id, refresh]);
  const flow = useCancelFlow(send, row.live, id);
  const { open, state } = flow;
  useEffect(() => open(), [open]);
  useEffect(() => {
    if (!row.live) onClose();
  }, [row.live, onClose]);
  if (state.phase === "idle") return null;
  return (
    <ConfirmCancel
      keptClock={row.completed > 0 ? finishedClock(row.completed, row.segments, row.seconds) : null}
      state={state}
      onStop={() => void flow.stop()}
      onKeep={() => {
        flow.keep();
        onClose();
      }}
    />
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
