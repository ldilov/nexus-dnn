import type { RenderRun } from "../api";
import type { ResumeOffer } from "./components/GenerateBar";
import type { ReadinessState } from "./components/ProfileReadiness";
import type { RecentRun } from "./components/recent_runs";
import { composeAction, isFinalizeResume } from "./components/run_model";
import {
  BASE_FPS,
  type FrameDims,
  type MinutesRange,
  type OutputSpec,
  type LengthPlan,
  type RenderPhases,
  type ResolvedFrame,
  type StudioState,
  LEGACY_JOIN_MODE,
  computeOutputSpec,
  deriveSegments,
  estimateRenderPhases,
  formatSeconds,
  extendCostMinutes,
  rangesOfSegments,
  resolveFrame,
  resumeClock,
  weightedSegmentCount,
} from "./domain";

export interface ComposePlan {
  plan: LengthPlan;
  frame: ResolvedFrame;
  spec: OutputSpec;
  phases: RenderPhases;
  eta: MinutesRange;
  extendCost: MinutesRange;
  upscaleOn: boolean;
  segmentMs: number;
  finishingMs: number;
  summary: string;
}

export interface RunEstimate {
  segmentMs: number;
  finishingMs: number;
}

const MS_PER_MIN = 60_000;

function midMs(range: MinutesRange): number {
  return ((range.low + range.high) / 2) * MS_PER_MIN;
}

export function segmentEstimateMs(segmentCount: number, segments: MinutesRange): number {
  return segmentCount > 0 ? midMs(segments) / segmentCount : 0;
}

/** Everything the compose form derives from state: plan, resolved frame, output spec and ETA. */
export function composePlan(state: StudioState, source: FrameDims | null): ComposePlan {
  const plan = deriveSegments(state.durationSeconds);
  const frame = resolveFrame(state.aspect, state.tier, source, state.customRatio);
  const spec = computeOutputSpec(state, frame);
  const upscaleOn = spec.upscaled;
  const phases = estimateRenderPhases(plan.segmentCount, {
    weightedSegments: plan.weightedSegments,
    rife: state.rife,
    upscale: upscaleOn,
    frame,
    delivered: { width: spec.width, height: spec.height },
    outputFps: state.outputFps,
    upscaleTarget: state.upscaleTarget,
    joinMode: state.joinMode,
  });
  const summary = [
    formatSeconds(plan.actualSeconds),
    `${spec.width}×${spec.height} @ ${spec.fps} fps${frame.tier === "draft" ? " draft" : ""}`,
  ].join(" · ");
  return {
    plan,
    frame,
    spec,
    phases,
    eta: phases.total,
    extendCost: extendCostMinutes(plan.segmentCount, frame),
    upscaleOn,
    segmentMs: segmentEstimateMs(plan.segmentCount, phases.segments),
    finishingMs: midMs(phases.finishing),
    summary,
  };
}

const UHD_SHORT_SIDE = 2160;

/** Planning estimate for the monitored run from what it was started with, not the current form. */
export function runEstimate(run: RenderRun, recent: RecentRun | null): RunEstimate {
  const frame = recent?.frame ?? { width: run.width, height: run.height };
  const output = recent?.output ?? { width: run.width, height: run.height, fps: run.output_fps };
  const upscale = output.width !== frame.width || output.height !== frame.height;
  const ranges = rangesOfSegments(run.segments ?? []);
  const weighted = ranges.length === run.segment_count ? weightedSegmentCount(ranges) : run.segment_count;
  const phases = estimateRenderPhases(run.segment_count, {
    weightedSegments: weighted,
    rife: output.fps > BASE_FPS,
    upscale,
    frame,
    delivered: { width: output.width, height: output.height },
    outputFps: output.fps,
    upscaleTarget: Math.min(output.width, output.height) >= UHD_SHORT_SIDE ? "2160p" : "1080p",
    joinMode: run.request?.advanced?.join_mode ?? LEGACY_JOIN_MODE,
  });
  return { segmentMs: segmentEstimateMs(run.segment_count, phases.segments), finishingMs: midMs(phases.finishing) };
}

export function blockersFor(state: StudioState, readiness: ReadinessState, busy: boolean): string[] {
  const out: string[] = [];
  if (busy) return ["Rendering · edits here apply to the next render"];
  if (!state.imageArtifactId) out.push("Add a source image to generate");
  if (!state.prompt.trim()) out.push("Write a prompt");
  if (readiness === "missing") out.push("Install the runtime");
  if (readiness === "installing") out.push("Runtime is installing");
  return out;
}

/** "Match source" needs the image size; without it the render would silently fall back to 16:9. */
export function sourceSizeBlocker(state: StudioState, source: FrameDims | null): string | null {
  if (state.aspect !== "auto" || state.imageArtifactId === null || source !== null) {
    return null;
  }
  return "Reading the source image size · if this stays, replace the image or choose an aspect";
}

/** Non-blocking caution shown at Generate when the runtime is up but not known to be healthy. */
export function runtimeWarning(readiness: ReadinessState, statusMessage: string | undefined): string | null {
  if (readiness === "degraded") return `Runtime reports: ${statusMessage || "unhealthy"}. The render may fail.`;
  if (readiness === "unknown") return "Runtime status unavailable. The render may fail to start.";
  return null;
}

/** Resume-aware Generate: offer "Resume from 0:05" while the monitored run stopped with work kept. */
export function resumeOffer(
  run: RenderRun | undefined,
  busy: boolean,
  readiness: ReadinessState,
  resumingIndex: number | null,
): ResumeOffer | null {
  const action = composeAction(run);
  if (busy || !run || action.kind !== "resume") return null;
  const blocked =
    readiness === "missing" ? "Install the runtime to resume" : readiness === "installing" ? "Runtime is installing" : null;
  const ranges = rangesOfSegments(run.segments);
  const range = ranges[action.index]?.label ?? "";
  return {
    index: action.index,
    finalize: isFinalizeResume(action.index, run.segment_count),
    finished: run.completed_segments,
    from: resumeClock(ranges.map((r) => r.seconds), action.index),
    range,
    pending: resumingIndex !== null,
    blocked,
  };
}
