import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { chunkJobs } from "../../../services/runs_client";
import { getRuntimeHealth, type RuntimeHealth } from "../../../services/runtime_client";
import type { CreateRunRequest, Run } from "../../../services/types";
import { useRunAttachment } from "../hooks/use_run_attachment";
import { newSeed } from "../lib/lines";
import type { RunPhase, RunPlan } from "../lib/run_tracker";
import type { RunProgress } from "./storyboard/storyboard_data";
import { countByStatus, toRunProgressMap, type StoryboardJob } from "./run_panel_items";
import { ItemProgressGrid, SegmentTable } from "./run_progress_grid";
import {
  STICKY_BAR_THRESHOLD,
  useScrollPastThreshold,
} from "../hooks/use_scroll_past_threshold";
import {
  dispatchRunCompleted,
  dispatchRunState,
  subscribeTriggerGenerate,
} from "../lib/run_events";
import * as panel from "./run_panel.css";
import { Banner } from "../../../components/banner";
import { NarrationHandoffButton } from "../../../components/narration_handoff_button";
import { gpuWarning } from "../../../services/gpu_warning";
import { narrationTitle } from "../../../services/narration_handoff";
import { Button } from "../../../components/button";
import {
  sizeStyle as buttonSize,
  variantStyle as buttonVariant,
} from "../../../components/button.css";

const HEALTH_POLL_MS = 4000;

interface DiagnosticItem {
  label: string;
  status: "ok" | "warn" | "fail";
  detail?: string;
}

interface Props {
  deploymentId: string;
  createPayload: CreateRunRequest;
  canGenerate: boolean;
  diagnostics?: DiagnosticItem[];
  /** Storyboard mode only: the lines Generate renders, in script order. When
   * present (length > 0) they are split into `workersActive` concurrent runs
   * with a per-item progress grid. */
  storyboardJobs?: readonly StoryboardJob[] | undefined;
  /** Names what Generate would do; "Generate" without it. */
  generateLabel?: string | undefined;
  /** Why there is nothing to generate, when that is known. */
  idleReason?: string | undefined;
  /** True when single lines may be rendered on request, even if none is pending. */
  canRetake?: boolean | undefined;
  /** Tells whether a requested render would start right now. */
  onReadyChange?: ((isReady: boolean) => void) | undefined;
  /** Storyboard mode only: live per-job state pushed up so the carousel cards
   * can flip queued → rendering → ready/failed without a refresh. */
  onJobProgressChange?: ((progress: Map<string, RunProgress>) => void) | undefined;
}

export function RunPanel(props: Props): JSX.Element {
  const navigate = useNavigate();
  const storyboardJobs = props.storyboardJobs;

  const notifyFinished = (finished: Run): void => {
    if (finished.status !== "completed" && finished.status !== "partial") {
      return;
    }
    toast.success(FINISHED_MESSAGE[finished.status], {
      action: {
        label: "Artifacts",
        onClick: () => {
          navigate(`/${props.deploymentId}?tab=artifacts`);
        },
      },
    });
  };
  const { state, start, resume, cancel } = useRunAttachment(props.deploymentId, {
    onProduced: (producedJobIds) => dispatchRunCompleted({ producedJobIds }),
    onRunFinished: notifyFinished,
    onAlreadyRunning: () => toast("A generation is already running for this deployment."),
  });
  const { phase, session, run, error } = state;
  const isStoryboard = session.kind === "storyboard";
  // A run of storyboard lines may hold only some of them; the board exports the scene.
  const holdsLines = run?.utterances?.some((utterance) => utterance.lineId) ?? false;
  let runExportId: string | null = null;
  if (!holdsLines) {
    runExportId = run?.exportArtifactRef ?? null;
  }
  const [health, setHealth] = useState<RuntimeHealth | null>(null);
  const memoryWarning = gpuWarning(health);
  const runtimeReady = health?.badge === "ready" || health?.badge === "running";

  useEffect(() => {
    let cancelled = false;
    const poll = async (): Promise<void> => {
      try {
        const h = await getRuntimeHealth();
        if (!cancelled) setHealth(h);
      } catch {
        // ignore
      }
    };
    void poll();
    const id = window.setInterval(poll, HEALTH_POLL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  // Notify any sticky/floating action bar of the current phase so it can
  // disable Generate while a run is in flight.
  useEffect(() => {
    dispatchRunState({ busy: phase === "starting" || phase === "running" });
  }, [phase]);

  // Push the live per-item map up to the carousel whenever it changes.
  useEffect(() => {
    props.onJobProgressChange?.(toRunProgressMap(session.items));
  }, [session.items, props.onJobProgressChange]);

  const workers = health?.workersActive ?? 1;
  const startRun = useCallback(() => {
    if (!props.canGenerate || !runtimeReady) {
      return;
    }
    start(planRuns(props.createPayload, storyboardJobs ?? [], workers));
  }, [props.canGenerate, props.createPayload, runtimeReady, storyboardJobs, workers, start]);

  const startRequested = useCallback(
    (requested: readonly StoryboardJob[]) => {
      if (!props.canRetake || !runtimeReady || requested.length === 0) {
        return;
      }
      start(planRuns(props.createPayload, requested, workers));
    },
    [props.canRetake, props.createPayload, runtimeReady, workers, start],
  );

  // The floating toolbar and the storyboard cards start runs through this event.
  useEffect(() => {
    return subscribeTriggerGenerate(({ jobs }) => {
      if (jobs) {
        startRequested(jobs);
        return;
      }
      startRun();
    });
  }, [startRun, startRequested]);

  const isReadyToStart = runtimeReady && STARTABLE_PHASES.includes(phase);
  useEffect(() => {
    props.onReadyChange?.(isReadyToStart);
  }, [isReadyToStart, props.onReadyChange]);

  const itemList = useMemo(() => [...session.items.values()], [session.items]);
  const itemCounts = useMemo(() => countByStatus(session.items), [session.items]);
  const canCancel = phase === "starting" || phase === "running";
  const isPartial = run?.status === "partial";

  const isRunning = phase === "starting" || phase === "running";
  const showQueueChip = isRunning || itemList.length > 0;

  const dominantFailure = useMemo(() => {
    if (phase !== "terminal") return null;
    const failedItems = itemList.filter((it) => it.status === "failed");
    const cats = failedItems.map((it) => it.failureCategory ?? "unknown");
    if (cats.length === 0) return null;
    const counts = new Map<string, number>();
    for (const cat of cats) counts.set(cat, (counts.get(cat) ?? 0) + 1);
    let topCategory = "unknown";
    let topCount = 0;
    for (const [cat, n] of counts) {
      if (n > topCount) {
        topCategory = cat;
        topCount = n;
      }
    }
    return { category: topCategory, count: topCount, total: itemList.length };
  }, [phase, itemList]);
  const failedBeforeFirstSegment = run?.status === "failed" && itemList.length === 0;
  const failureHelp: Record<string, string> = {
    missing_voice_mapping:
      "One or more characters in the script have no voice mapping. " +
      "Click Mappings in the header to upload a voice sample and map the character.",
    voice_file_missing:
      "A mapping points at a voice file that no longer exists on disk. " +
      "Re-upload the voice in the Mappings editor.",
    synthesis_failed:
      "IndexTTS2 raised an error during inference. " +
      "Check the host log for the [synth ...] checkpoints to see which step failed.",
    cancelled:
      "Run was cancelled. Click Generate to retry.",
  };
  const DEFAULT_FAILURE_HELP = "Check the run detail page for the per-segment error log.";

  const errorIsUnmapped = error?.message.toLowerCase().includes("unmapped") ?? false;

  const diagnostics = props.diagnostics ?? [];

  const generateBlockedReason = blockedReasonFor(
    phase,
    runtimeReady,
    props.canGenerate,
    props.idleReason,
  );
  let generateLabel = generateBlockedReason ?? props.generateLabel ?? "Generate";
  if (phase === "starting") {
    generateLabel = "Starting…";
  } else if (phase === "running") {
    generateLabel = runningLabel(isStoryboard, itemList.length);
  }
  const generateDisabled = !props.canGenerate || canCancel || !runtimeReady || phase === "restoring";
  // "idle" (breathing halo) only when we're truly ready to fire — otherwise
  // the static disabled style applies.
  const generateState =
    isRunning
      ? "running"
      : !generateDisabled
        ? "idle"
        : "blocked";

  const stickyVisible = useScrollPastThreshold(STICKY_BAR_THRESHOLD);
  const showInlineGenerate = !stickyVisible || isRunning;

  return (
    <div className={panel.root}>
      <div className={panel.card}>
        <div className={panel.diagnostics} aria-live="polite">
          <span className={panel.diagnosticsLabel}>
            <span className={panel.numeral} aria-hidden="true">
              01
            </span>
            Pre-flight
            {showQueueChip && (
              <span className={panel.queueChip}>
                <span className={panel.queueDot} aria-hidden="true" />
                {itemCounts.generating > 0
                  ? `${itemCounts.generating} generating`
                  : `${itemCounts.done} done`}
              </span>
            )}
          </span>
          {diagnostics.length > 0 ? (
            <ul className={panel.diagList} aria-label="Pre-flight checks">
              {diagnostics.map((d) => (
                <li key={d.label} className={panel.diagItem}>
                  <span
                    className={panel.diagDot}
                    data-status={d.status}
                    aria-hidden="true"
                  />
                  <span className={panel.diagLabel}>{d.label}</span>
                  {d.detail && (
                    <span className={panel.diagDetail}>{d.detail}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <span className={panel.diagDetail}>Ready when you are.</span>
          )}
        </div>

        <div className={panel.cta} data-state={generateState}>
          {showInlineGenerate ? (
            <Button
              variant="primary"
              size="sm"
              onClick={startRun}
              disabled={generateDisabled}
              loading={isRunning}
              title={generateBlockedReason ?? undefined}
            >
              {!isRunning && (
                <span className={panel.ctaIcon} aria-hidden="true">
                  ▶
                </span>
              )}
              {generateLabel}
            </Button>
          ) : (
            <span className={panel.stickyHandoff} aria-hidden="true">
              Generate available in toolbar
              <span className={panel.stickyHandoffArrow}>↑</span>
            </span>
          )}
          {canCancel && (
            <Button
              variant="ghost"
              size="xs"
              onClick={cancel}
              aria-label={isStoryboard ? "Cancel all running segments" : "Cancel current run"}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>

      {error && (
        <Banner
          severity="error"
          style={{
            marginBottom: 12,
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 8,
          }}
        >
          <strong>{error.title}</strong>
          <span>{error.message}</span>
          {errorIsUnmapped && (
            <Button
              variant="secondary"
              onClick={() => navigate(`/${props.deploymentId}/mappings`)}
              style={{ alignSelf: "flex-start" }}
            >
              Open Mappings →
            </Button>
          )}
        </Banner>
      )}


      {dominantFailure && (
        <Banner severity="error" style={{ flexDirection: "column", alignItems: "flex-start" }}>
          <strong>
            Run failed — {dominantFailure.count} of {dominantFailure.total} segments
            failed with <code>{dominantFailure.category}</code>
          </strong>
          <div style={{ marginTop: 6, fontWeight: 400 }}>
            {failureHelp[dominantFailure.category] ?? DEFAULT_FAILURE_HELP}
          </div>
        </Banner>
      )}

      {memoryWarning && <Banner severity="warning">{memoryWarning}</Banner>}

      {runExportId && (
        // audit-allow: download anchor — Button primitive lacks <a> polymorphic
        <a
          href={`/api/v1/extensions/nexus.audio.emotiontts/exports/${runExportId}/download`}
          download
          className={`${buttonVariant.secondary} ${buttonSize.md}`}
          style={{ textDecoration: "none" }}
        >
          Download ZIP
        </a>
      )}
      <NarrationHandoffButton
        exportId={runExportId}
        title={narrationTitle(run?.utterances ?? [])}
      />

      {failedBeforeFirstSegment && (
        <Banner severity="error">The run failed before any segment was generated.</Banner>
      )}

      {isPartial && run && (
        <Banner severity="warning">
          <span style={{ flex: 1 }}>Partial run — some segments failed or were cancelled.</span>
          <Button variant="secondary" onClick={() => resume(run.runId)}>
            Resume run
          </Button>
        </Banner>
      )}

      {isStoryboard && itemList.length > 0 && (
        <ItemProgressGrid items={itemList} counts={itemCounts} />
      )}

      {!isStoryboard && itemList.length > 0 && <SegmentTable items={itemList} />}
    </div>
  );
}

const FINISHED_MESSAGE = {
  completed: "Run complete — open the Artifacts tab to download",
  partial: "Partial run — open the Artifacts tab for what was produced",
} as const;

const STARTABLE_PHASES: readonly RunPhase[] = ["idle", "terminal", "error"];

function spokenLength(job: StoryboardJob): number {
  return job.segment.text.length;
}

/** One run per worker for storyboard lines, otherwise one run for the script.
 * Without a fixed seed every run gets its own. */
function planRuns(
  request: CreateRunRequest,
  storyboardJobs: readonly StoryboardJob[],
  workers: number,
): RunPlan {
  const payload = { ...request, baseSeed: request.baseSeed ?? newSeed() };
  if (storyboardJobs.length === 0) {
    return { kind: "single", payloads: [payload], jobs: [] };
  }
  const chunks = chunkJobs(storyboardJobs, workers, spokenLength);
  const payloads = chunks.map((chunk) => ({
    ...payload,
    prebuiltSegments: chunk.map((job) => job.segment),
  }));
  return { kind: "storyboard", payloads, jobs: chunks };
}

function blockedReasonFor(
  phase: RunPhase,
  runtimeReady: boolean,
  canGenerate: boolean,
  idleReason = "Nothing to generate yet",
): string | null {
  if (phase === "restoring") {
    return "Checking for a running generation";
  }
  if (!runtimeReady) {
    return "Start runtime to generate";
  }
  if (!canGenerate) {
    return idleReason;
  }
  return null;
}

function runningLabel(isStoryboard: boolean, segmentCount: number): string {
  if (!isStoryboard) {
    return "Generating…";
  }
  if (segmentCount === 1) {
    return "Generating 1 segment…";
  }
  return `Generating ${segmentCount} segments…`;
}
