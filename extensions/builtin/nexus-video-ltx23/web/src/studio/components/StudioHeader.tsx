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
  embedded?: boolean;
}

export function StudioHeader({ readiness, joinMode, contextFrames, viewSwitch, embedded = false }: StudioHeaderProps): ReactElement {
  return (
    <header className={h.header}>
      <div className={h.topRow}>
        <span className={s.eyebrow}>{embedded ? "LTX-2.5 · image to video" : "Image to video"}</span>
        {viewSwitch}
      </div>
      <div className={h.titleBlock}>
        {embedded ? (
          <h2 className={h.title}>Create video</h2>
        ) : (
          <h1 className={h.title}>LTX-2.5 <span className={h.titleAccent}>Studio</span></h1>
        )}
        <p className={h.lede}>
          Animate one source image into a continuous shot. Render in {SEGMENT_SECONDS} s ranges, each{" "}
          {joinCarryPhrase(joinMode, contextFrames)}.
        </p>
      </div>
      <ProfileReadinessCard readiness={readiness} />
    </header>
  );
}
