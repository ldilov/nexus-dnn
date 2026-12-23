import { type ReactElement, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { inputImageUrl } from "../api";
import { AdvancedSection } from "./components/AdvancedSection";
import { formatEstimate, formatTotal } from "./components/eta";
import { FrameSection } from "./components/FrameSection";
import { GenerateBar } from "./components/GenerateBar";
import { JoinControl } from "./components/JoinControl";
import type { HistoryRow } from "./components/history_model";
import { LengthSection } from "./components/LengthSection";
import { LoadNoticeBanner } from "./components/LoadNoticeBanner";
import { OutputSection } from "./components/OutputSection";
import { useProfileReadiness } from "./components/ProfileReadiness";
import { PromptSection } from "./components/PromptSection";
import { RecentRuns } from "./components/RecentRuns";
import { RunPanel } from "./components/RunPanel";
import { RunStatusStrip } from "./components/RunStatusStrip";
import { SeedControl } from "./components/SeedControl";
import { SourceImageCard } from "./components/SourceImageCard";
import { Banner } from "./components/primitives";
import { readCachedPreview } from "./components/source_image_cache";
import { StudioHeader } from "./components/StudioHeader";
import { useNow } from "./components/useNow";
import { useRunSignals } from "./components/useRunSignals";
import { loadFailure, useRunSettingsLoader } from "./components/useRunSettingsLoader";
import { useStudioRun } from "./components/useStudioRun";
import { useSavedRerun } from "./components/useSavedRerun";
import { blockersFor, composePlan, resumeOffer, runEstimate, runtimeWarning, sourceSizeBlocker } from "./compose_model";
import {
  type FrameDims,
  type StudioState,
  buildLtx25Request,
  loadStudioState,
  recipeOf,
  recipePatch,
  saveStudioState,
  seedForSubmit,
} from "./domain";
import * as s from "./studio.css";

const CLOCK_TICK_MS = 30_000;
const SOURCE_UPLOAD_BLOCKER = "Wait for the source image to finish uploading";
const CHECKING_RUNS = "Checking for a render that is already running";
const DRAFT_NOT_SAVED = "This browser is not storing the form, so a refresh would lose your changes.";
const SAVED_RERUN_PENDING = "Starting a new render from saved settings…";

function sourceImageUrl(artifactId: string | null): string | null {
  if (artifactId === null) return null;
  return readCachedPreview(artifactId)?.dataUrl ?? inputImageUrl(artifactId);
}

function cachedSourceDims(artifactId: string | null): FrameDims | null {
  const preview = readCachedPreview(artifactId);
  return preview ? { width: preview.width, height: preview.height } : null;
}

function resumeBlocker(uploading: boolean, rerunPending: boolean, checking: boolean): string | null {
  if (uploading) {
    return SOURCE_UPLOAD_BLOCKER;
  }
  if (rerunPending) {
    return SAVED_RERUN_PENDING;
  }
  if (checking) {
    return CHECKING_RUNS;
  }
  return null;
}

/** LTX-2.5 long image-to-video studio: compose on the left, monitor the chained render on the right. */
export function StudioApp({ viewSwitch, deploymentId = null, embedded = false, onEditRun }: {
  viewSwitch?: ReactNode;
  deploymentId?: string | null;
  embedded?: boolean;
  onEditRun?: (runId: string) => void;
}): ReactElement {
  const [state, setState] = useState<StudioState>(() => loadStudioState(undefined, deploymentId));
  const [sourceDims, setSourceDims] = useState<FrameDims | null>(() => cachedSourceDims(state.imageArtifactId));
  const readiness = useProfileReadiness();
  const studioRun = useStudioRun(deploymentId);
  const signals = useRunSignals(studioRun.run, studioRun.current?.prompt || "LTX-2.5 render");
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const now = useNow(true, CLOCK_TICK_MS);
  const [sizeError, setSizeError] = useState<string | null>(null);
  const [sourceUploading, setSourceUploading] = useState(false);
  const sourceUploadRef = useRef(false);
  const onSourceUploading = useCallback((pending: boolean) => {
    sourceUploadRef.current = pending;
    setSourceUploading(pending);
  }, []);
  const focusMonitor = useCallback((scroll: boolean) => {
    const heading = headingRef.current;
    if (!heading) return;
    heading.focus({ preventScroll: true });
    if (scroll) heading.scrollIntoView({ block: "start", behavior: "smooth" });
  }, []);
  const rerunBlocker = studioRun.busy || studioRun.resumingIndex !== null
    ? "Wait for the current render to finish"
    : studioRun.checking ? CHECKING_RUNS
    : readiness.state === "missing" ? "Install the runtime to rerun"
      : readiness.state === "installing" ? "Runtime is installing" : null;
  const savedRerun = useSavedRerun({
    submit: studioRun.submit,
    blocked: () => rerunBlocker,
    onStarted: () => focusMonitor(true),
    thumbForRun: (id) => studioRun.recent.find((run) => run.id === id)?.thumb ?? null,
  });

  const [draftSaved, setDraftSaved] = useState(true);
  useEffect(() => setDraftSaved(saveStudioState(state, undefined, deploymentId)), [state, deploymentId]);
  const patch = useCallback((next: Partial<StudioState>) => setState((prev) => ({ ...prev, ...next })), []);
  const applyLoaded = useCallback((next: StudioState, dims: FrameDims | null) => {
    const sameImage = next.imageArtifactId === state.imageArtifactId;
    const known = sameImage ? sourceDims : cachedSourceDims(next.imageArtifactId);
    setState(next);
    setSourceDims(dims ?? known);
  }, [state.imageArtifactId, sourceDims]);
  const loader = useRunSettingsLoader(studioRun.run, state, sourceDims, applyLoaded, deploymentId);
  const { attach } = studioRun;
  const { request: requestLoad } = loader;
  const openRun = useCallback((row: HistoryRow) => attach(row.id), [attach]);
  const monitored = studioRun.run;
  const loadMonitored = monitored && !sourceUploading && !loadFailure(monitored)
    ? () => { if (!sourceUploadRef.current) requestLoad(monitored.id); }
    : undefined;

  const compose = composePlan(state, sourceDims);
  const { frame, spec } = compose;
  const imageUrl = useMemo(() => sourceImageUrl(state.imageArtifactId), [state.imageArtifactId]);
  const sizeBlocker = sourceSizeBlocker(state, sourceDims);
  const blockers = savedRerun.pendingId ? [SAVED_RERUN_PENDING] : [
    ...blockersFor(state, readiness.state, studioRun.busy),
    ...(sourceUploading ? [SOURCE_UPLOAD_BLOCKER] : []),
    ...(studioRun.checking ? [CHECKING_RUNS] : []),
    ...(sizeBlocker && !sourceUploading ? [sizeBlocker] : []),
    ...(sizeError ? [sizeError] : []),
  ];
  const savedRunOffer = resumeOffer(studioRun.run, studioRun.busy, readiness.state, studioRun.resumingIndex);
  const offerBlocker = resumeBlocker(sourceUploading, savedRerun.pendingId !== null, studioRun.checking);
  const offer = savedRunOffer && offerBlocker ? { ...savedRunOffer, blocked: offerBlocker } : savedRunOffer;
  const estimate = studioRun.run
    ? runEstimate(studioRun.run, studioRun.current)
    : { segmentMs: compose.segmentMs, finishingMs: compose.finishingMs };

  const generate = useCallback(async () => {
    if (savedRerun.isPending() || sourceUploadRef.current || blockers.length > 0 || studioRun.submitting) return;
    const seed = seedForSubmit(state);
    if (seed !== state.seed) patch({ seed });
    const { plan } = compose;
    const ok = await studioRun.submit(buildLtx25Request({ ...state, seed }, sourceDims), {
      prompt: state.prompt,
      seconds: plan.actualSeconds,
      frame: { width: frame.width, height: frame.height },
      output: { width: spec.width, height: spec.height, fps: spec.fps },
      seed,
      thumbSource: readCachedPreview(state.imageArtifactId)?.dataUrl ?? null,
    });
    if (ok) focusMonitor(false);
  }, [blockers.length, compose, focusMonitor, frame, patch, savedRerun, sourceDims, spec, state, studioRun]);

  const resume = useCallback(() => {
    if (savedRerun.isPending() || sourceUploadRef.current || !offer || offer.pending || offer.blocked) return;
    void studioRun.resume(offer.index).then(() => focusMonitor(false));
  }, [focusMonitor, offer, savedRerun, studioRun]);

  return (
    <div className={s.root}>
      <StudioHeader
        readiness={readiness}
        joinMode={state.joinMode}
        contextFrames={state.extendContextFrames}
        viewSwitch={viewSwitch}
        embedded={embedded}
      />
      <RunStatusStrip run={studioRun.run} estimate={estimate} onView={() => focusMonitor(true)} />
      <div className={s.layout}>
        <div className={s.composeColumn}>
          {loader.notice ? (
            <LoadNoticeBanner
              notice={loader.notice}
              onUndo={() => { if (!sourceUploadRef.current) loader.undo(); }}
              onDismiss={loader.dismiss}
              undoDisabled={sourceUploading}
            />
          ) : null}
          {draftSaved ? null : <Banner tone="warn">{DRAFT_NOT_SAVED}</Banner>}
          <SourceImageCard
            artifactId={state.imageArtifactId}
            onChange={(imageArtifactId, dims) => {
              setSourceDims(dims);
              patch({ imageArtifactId });
            }}
            onDims={setSourceDims}
            onUploadingChange={onSourceUploading}
          />
          <PromptSection
            prompt={state.prompt}
            overrides={state.overrides}
            segmentCount={compose.plan.segmentCount}
            ranges={compose.plan.ranges}
            onPrompt={(prompt) => patch({ prompt })}
            onOverrides={(overrides) => patch({ overrides })}
            onSubmitShortcut={offer ? resume : () => void generate()}
            shortcutAction={offer ? offer.finalize ? "Finalize" : "Resume" : "Generate"}
          />
          <FrameSection
            value={state}
            frame={frame}
            spec={spec}
            source={sourceDims}
            imageUrl={imageUrl}
            segmentCount={compose.plan.segmentCount}
            onChange={patch}
            onInvalid={setSizeError}
          />
          <LengthSection
            durationSeconds={state.durationSeconds}
            phases={compose.phases}
            now={now}
            onDuration={(durationSeconds) => patch({ durationSeconds })}
          >
            <JoinControl
              recipe={recipeOf(state)}
              segmentCount={compose.plan.segmentCount}
              extendCost={compose.extendCost}
              onChange={(recipe) => patch(recipePatch(recipe))}
            />
            <SeedControl value={state} onChange={patch} />
          </LengthSection>
          <OutputSection
            value={state}
            frame={frame}
            spec={spec}
            segmentCount={compose.plan.segmentCount}
            eta={formatTotal(compose.eta, compose.phases.finishing)}
            onChange={patch}
          />
          <AdvancedSection value={state} onChange={patch} />
          <GenerateBar
            summary={compose.summary}
            eta={formatEstimate(compose.eta, now, compose.phases.finishing)}
            blockers={blockers}
            warning={runtimeWarning(readiness.state, readiness.summary?.status_message)}
            submitting={studioRun.submitting}
            resume={offer}
            onGenerate={() => void generate()}
            onResume={resume}
          />
        </div>
        <div className={s.runColumn}>
          <RunPanel
            studioRun={studioRun}
            plannedSegments={compose.plan.segmentCount}
            plannedSeconds={compose.plan.actualSeconds}
            joinMode={state.joinMode}
            contextFrames={state.extendContextFrames}
            estimate={estimate}
            signals={signals}
            headingRef={headingRef}
            onFocusMonitor={() => focusMonitor(false)}
            onReuseSeed={(seed) => patch({ seed, seedMode: "keep" })}
            onLoadSettings={loadMonitored}
            savedRerun={savedRerun}
            rerunBlocker={rerunBlocker}
            onEditRun={onEditRun}
          />
          <RecentRuns studioRun={studioRun} deploymentId={deploymentId} onOpen={openRun} savedRerun={savedRerun} rerunBlocker={rerunBlocker} />
        </div>
      </div>
    </div>
  );
}
