import type { ReactElement } from "react";
import * as s from "../studio.css";
import * as css from "./monitor.css";
import { Banner, Icon } from "./primitives";
import { excerpt } from "./recent_runs";
import type { LoadNotice } from "./useRunSettingsLoader";

interface LoadNoticeBannerProps {
  notice: LoadNotice;
  onUndo: () => void;
  onDismiss: () => void;
  undoDisabled?: boolean;
}

/** Tells the user the form was replaced by a run's settings and offers the way back. */
export function LoadNoticeBanner({ notice, onUndo, onDismiss, undoDisabled = false }: LoadNoticeBannerProps): ReactElement {
  const label = notice.prompt ? `“${excerpt(notice.prompt, 60)}”` : notice.runId;
  return (
    <Banner tone={notice.failure ? "warn" : "info"} icon={notice.failure ? "info" : "history"}>
      <div className={css.noticeRow}>
        <span>{notice.failure ?? `Loaded the settings of ${label}. Your previous form is kept until you dismiss this.`}</span>
        <span className={css.actionRow}>
          {notice.previous ? (
            <button type="button" className={s.button.ghost} onClick={onUndo} disabled={undoDisabled}>
              <Icon name="undo" />
              Undo
            </button>
          ) : null}
          <button type="button" className={s.button.icon} aria-label="Dismiss" onClick={onDismiss}>
            <Icon name="close" />
          </button>
        </span>
      </div>
    </Banner>
  );
}
