import type { ReactElement } from "react";
import { artifactUrl } from "../../api";
import * as s from "../studio.css";
import { Banner, Icon } from "./primitives";
import * as css from "./run.css";
import type { DeliveredSpec } from "./run_model";

interface RunResultProps {
  artifactId: string;
  fileName: string;
  spec: DeliveredSpec;
  finished: string | null;
  notices?: string[];
  onEdit?: (() => void) | undefined;
}

export function RunResult({ artifactId, fileName, spec, finished, notices = [], onEdit }: RunResultProps): ReactElement {
  const url = artifactUrl(artifactId);
  return (
    <figure className={css.result}>
      {notices.length > 0 ? (
        <div className={css.resultNotices}>
          {notices.map((notice) => (
            <Banner key={notice} tone="warn">
              {notice}
            </Banner>
          ))}
        </div>
      ) : null}
      {/* biome-ignore lint/a11y/useMediaCaption: generated video has no dialogue track */}
      <video
        className={css.video}
        style={{ aspectRatio: `${spec.width} / ${spec.height}` }}
        src={url}
        controls
        preload="metadata"
        playsInline
      />
      <figcaption className={css.resultBar}>
        <span className={css.resultMeta}>
          <span className={`${s.mono} ${css.resultId}`}>{fileName}</span>
          <span className={`${s.mono} ${css.resultSpec}`}>
            {[`${spec.width}×${spec.height} · ${spec.fps} fps`, finished].filter(Boolean).join(" · ")}
          </span>
        </span>
        {onEdit ? (
          <button type="button" className={s.button.ghost} onClick={onEdit}>
            <Icon name="video_settings" />Edit clip
          </button>
        ) : null}
        <a className={s.button.accent} href={url} download={fileName}>
          <Icon name="download" />
          Download MP4
        </a>
      </figcaption>
    </figure>
  );
}
