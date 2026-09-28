import { type ReactElement, type ReactNode, useCallback, useEffect, useState } from "react";
import { AdvancedSection } from "./components/AdvancedSection";
import { formatMinutesRange } from "./components/format";
import { GenerateBar } from "./components/GenerateBar";
import { LengthSection } from "./components/LengthSection";
import { OutputSection } from "./components/OutputSection";
import { type ProfileReadiness, useProfileReadiness } from "./components/ProfileReadiness";
import { PromptSection } from "./components/PromptSection";
import { RunPanel } from "./components/RunPanel";
import { SourceImageCard } from "./components/SourceImageCard";
import { StudioHeader } from "./components/StudioHeader";
import { useStudioRun } from "./components/useStudioRun";
import {
  type StudioState,
  buildLtx25Request,
  computeOutputSpec,
  deriveSegments,
  estimateRenderMinutes,
  loadStudioState,
  saveStudioState,
} from "./domain";
import * as s from "./studio.css";

function blockersFor(state: StudioState, readiness: ProfileReadiness, busy: boolean): string[] {
  const out: string[] = [];
  if (!state.imageArtifactId) out.push("Add a source frame");
  if (!state.prompt.trim()) out.push("Write a prompt");
  if (readiness.state === "missing") out.push("Install the runtime");
  if (readiness.state === "installing") out.push("Runtime is installing");
  if (busy) out.push("A render is in progress");
  return out;
}

/** LTX-2.5 long image-to-video studio: compose on the left, monitor the chained render on the right. */
export function StudioApp({ viewSwitch }: { viewSwitch?: ReactNode }): ReactElement {
  const [state, setState] = useState<StudioState>(() => loadStudioState());
  const readiness = useProfileReadiness();
  const studioRun = useStudioRun();

  useEffect(() => saveStudioState(state), [state]);
  const patch = useCallback((next: Partial<StudioState>) => setState((prev) => ({ ...prev, ...next })), []);

  const plan = deriveSegments(state.durationSeconds);
  const eta = estimateRenderMinutes(plan.segmentCount, { rife: state.rife, upscale: state.upscale });
  const spec = computeOutputSpec(state);
  const blockers = blockersFor(state, readiness, studioRun.busy);
  const segmentMs = plan.segmentCount > 0 ? (((eta.low + eta.high) / 2) * 60_000) / plan.segmentCount : 0;
  const summary = [
    `${plan.segmentCount} seg`,
    `${plan.actualSeconds.toFixed(1)} s`,
    `${spec.width}×${spec.height} @ ${spec.fps} fps`,
    `≈ ${formatMinutesRange(eta.low, eta.high)}`,
  ].join(" · ");

  const generate = useCallback(() => {
    if (blockers.length > 0 || studioRun.submitting) return;
    void studioRun.submit(buildLtx25Request(state));
  }, [blockers.length, state, studioRun]);

  return (
    <div className={s.root}>
      <StudioHeader readiness={readiness} viewSwitch={viewSwitch} />
      <div className={s.layout}>
        <div className={s.composeColumn}>
          <SourceImageCard
            artifactId={state.imageArtifactId}
            onChange={(imageArtifactId) => patch({ imageArtifactId })}
          />
          <PromptSection
            prompt={state.prompt}
            overrides={state.overrides}
            segmentCount={plan.segmentCount}
            onPrompt={(prompt) => patch({ prompt })}
            onOverrides={(overrides) => patch({ overrides })}
            onSubmitShortcut={generate}
          />
          <LengthSection
            durationSeconds={state.durationSeconds}
            rife={state.rife}
            upscale={state.upscale}
            onDuration={(durationSeconds) => patch({ durationSeconds })}
          />
          <OutputSection value={state} onChange={patch} />
          <AdvancedSection value={state} onChange={patch} />
          <GenerateBar
            summary={summary}
            blockers={blockers}
            submitting={studioRun.submitting}
            onGenerate={generate}
          />
        </div>
        <div className={s.runColumn}>
          <RunPanel studioRun={studioRun} plannedSegments={plan.segmentCount} estimatedSegmentMs={segmentMs} />
        </div>
      </div>
    </div>
  );
}
