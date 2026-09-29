import type { ReactElement, ReactNode } from "react";
import { type JoinMode, joinCarryPhrase, SEGMENT_SECONDS } from "../domain";
import * as s from "../studio.css";
import * as h from "./header.css";
import { type ProfileReadiness, ProfileReadinessCard } from "./ProfileReadiness";

interface StudioHeaderProps {
  readiness: ProfileReadiness;
  joinMode: JoinMode;
  contextFrames: number;
  viewSwitch?: ReactNode;
}

export function StudioHeader({ readiness, joinMode, contextFrames, viewSwitch }: StudioHeaderProps): ReactElement {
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
          One source image, one direction, chained into a single shot in {SEGMENT_SECONDS} s ranges, each{" "}
          {joinCarryPhrase(joinMode, contextFrames)}, rendered with the recommended LTX-2.5 recipe tuned for
          smooth long shots.
        </p>
      </div>
      <ProfileReadinessCard readiness={readiness} />
    </header>
  );
}
