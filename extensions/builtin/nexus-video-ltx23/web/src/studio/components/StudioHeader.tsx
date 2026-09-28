import type { ReactElement, ReactNode } from "react";
import * as s from "../studio.css";
import * as h from "./header.css";
import { type ProfileReadiness, ProfileReadinessCard } from "./ProfileReadiness";

interface StudioHeaderProps {
  readiness: ProfileReadiness;
  viewSwitch?: ReactNode;
}

export function StudioHeader({ readiness, viewSwitch }: StudioHeaderProps): ReactElement {
  return (
    <header className={h.header}>
      <div className={h.topRow}>
        <span className={s.eyebrow}>nexus.video.ltx23 · long image-to-video</span>
        {viewSwitch}
      </div>
      <div className={h.titleBlock}>
        <h1 className={h.title}>
          LTX-2.5 Long I2V <span className={h.titleAccent}>Studio</span>
        </h1>
        <p className={h.lede}>
          One source frame, one direction, chained into a single shot. Each 5 s segment starts from the
          last frame of the one before it, rendered with the recommended LTX-2.5 recipe tuned for smooth long
          shots.
        </p>
      </div>
      <ProfileReadinessCard readiness={readiness} />
    </header>
  );
}
