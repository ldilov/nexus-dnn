import type { ReactElement } from "react";
import type { RenderRun } from "../../api";
import { formatSeconds } from "../domain/length";
import * as s from "../studio.css";
import * as css from "./monitor.css";
import { Icon } from "./primitives";
import type { RecentRun } from "./recent_runs";
import { savedRerunUnavailableReason } from "./saved_rerun";
import type { SavedRerunControl } from "./useSavedRerun";
import { isTerminal } from "./run_model";

interface RunHeaderProps {
  run: RenderRun;
  recent: RecentRun | null;
  onReuseSeed?: ((seed: number) => void) | undefined;
  onLoadSettings?: (() => void) | undefined;
  savedRerun: SavedRerunControl;
  rerunBlocker: string | null;
}

/** What is rendering: source thumbnail, prompt excerpt, length, frame and the seed actually used. */
export function RunHeader({ run, recent, onReuseSeed, onLoadSettings, savedRerun, rerunBlocker }: RunHeaderProps): ReactElement {
  const seconds = recent?.seconds || run.planned_duration_seconds || run.requested_duration_seconds;
  const frame = recent?.frame ?? { width: run.width, height: run.height };
  const seed = recent?.seed ?? run.request?.seed ?? null;
  const prompt = recent?.prompt || run.request?.prompt || "";
  const rerunReason = savedRerunUnavailableReason(run) ?? rerunBlocker;
  return (
    <div className={css.header}>
      {recent?.thumb ? (
        <img className={css.headerThumb} src={recent.thumb} alt="" width={56} height={40} />
      ) : (
        <span className={css.headerThumb} aria-hidden="true">
          <Icon name="image" />
        </span>
      )}
      <div className={css.headerText}>
        <p className={css.headerPrompt} title={prompt || undefined}>
          {prompt || "Prompt not recorded for this run"}
        </p>
        <span className={css.headerMeta}>
          <span>{formatSeconds(seconds)}</span>
          <span>{`${frame.width}×${frame.height}`}</span>
          {seed !== null ? <span>{`seed ${seed}`}</span> : null}
          {seed !== null && onReuseSeed ? (
            <button type="button" className={css.linkButton} onClick={() => onReuseSeed(seed)}>
              Reuse this seed
            </button>
          ) : null}
          {onLoadSettings ? (
            <button type="button" className={css.linkButton} onClick={onLoadSettings}>
              Load settings
            </button>
          ) : null}
          {isTerminal(run.status) ? (
            <button
              type="button"
              className={css.linkButton}
              disabled={rerunReason !== null || savedRerun.pendingId !== null}
              aria-busy={savedRerun.pendingId === run.id}
              title={rerunReason ?? "Start a new render; your draft stays unchanged"}
              onClick={() => void savedRerun.rerun(run.id)}
            >
              {savedRerun.pendingId === run.id ? "Starting rerun…" : "Rerun saved settings"}
            </button>
          ) : null}
        </span>
        {isTerminal(run.status) && rerunReason ? <p className={s.hint}>{rerunReason}</p> : null}
      </div>
    </div>
  );
}
