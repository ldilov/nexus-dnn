import type { ReactElement } from "react";
import { artifactUrl } from "../../api";
import * as s from "../studio.css";
import { Banner, Icon } from "./primitives";
import * as css from "./run.css";

interface RunResultProps {
  artifactId: string;
  notices?: string[];
}

export function RunResult({ artifactId, notices = [] }: RunResultProps): ReactElement {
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
      <video className={css.video} src={url} controls preload="metadata" playsInline />
      <figcaption className={css.resultBar}>
        <span className={`${s.mono} ${css.resultId}`}>{artifactId}.mp4</span>
        <a className={s.button.accent} href={url} download={`${artifactId}.mp4`}>
          <Icon name="download" />
          Download MP4
        </a>
      </figcaption>
    </figure>
  );
}
