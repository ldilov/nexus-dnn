import { type ReactElement, useCallback, useRef, useState } from "react";
import useSWR from "swr";
import {
  type ProfileInstallStatus,
  type RuntimeProfileSummary,
  ltxApi,
  profileInstallApi,
} from "../../api";
import * as s from "../studio.css";
import { Icon } from "./primitives";
import * as h from "./header.css";

export const STUDIO_PROFILE_ID = "rtx50-ltx25-nvfp4";
const RUNTIME_ID = `nexus.video.ltx23.${STUDIO_PROFILE_ID}`;

export type ReadinessState = "checking" | "ready" | "degraded" | "missing" | "installing" | "unknown";

export interface ProfileReadiness {
  state: ReadinessState;
  summary: RuntimeProfileSummary | undefined;
  install: ProfileInstallStatus | undefined;
  actionError: string | null;
  startInstall: () => void;
  refreshing: boolean;
  refresh: () => void;
}

function resolveState(
  install: ProfileInstallStatus | undefined,
  summary: RuntimeProfileSummary | undefined,
  pending: boolean,
  failed: boolean,
): ReadinessState {
  if (install?.in_flight || pending) return "installing";
  if (install === undefined) return failed ? "unknown" : "checking";
  if (!install.installed) return "missing";
  if (!summary && failed) return "unknown";
  return summary && !summary.healthy ? "degraded" : "ready";
}

/** Install + health status of the LTX-2.5 runtime profile; polls while an install is in flight. */
export function useProfileReadiness(): ProfileReadiness {
  const [pending, setPending] = useState(false);
  const installLock = useRef(false);
  const refreshLock = useRef(false);
  const [refreshing, setRefreshing] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const { data: summaries, error: summaryError, mutate: refreshProfiles } = useSWR<RuntimeProfileSummary[]>(
    "ltx:runtime-profiles",
    () => ltxApi.listProfiles(),
    { revalidateOnFocus: false },
  );
  const { data: install, error, mutate } = useSWR<ProfileInstallStatus>(
    `profile-install:${STUDIO_PROFILE_ID}`,
    () => profileInstallApi.status(STUDIO_PROFILE_ID),
    { refreshInterval: (latest) => (latest?.in_flight ? 2000 : 0) },
  );

  const startInstall = useCallback(() => {
    if (installLock.current || install?.in_flight || refreshLock.current) return;
    installLock.current = true;
    setPending(true);
    setActionError(null);
    profileInstallApi
      .start(STUDIO_PROFILE_ID)
      .then(() => mutate())
      .catch((e: unknown) => setActionError(e instanceof Error ? e.message : String(e)))
      .finally(() => {
        installLock.current = false;
        setPending(false);
      });
  }, [mutate, install?.in_flight]);

  const refresh = useCallback(() => {
    if (refreshLock.current || installLock.current || install?.in_flight) return;
    refreshLock.current = true;
    setRefreshing(true);
    setActionError(null);
    void Promise.allSettled([refreshProfiles(), mutate()]).then((results) => {
      const failure = results.find((result) => result.status === "rejected");
      if (failure?.status === "rejected") {
        setActionError(failure.reason instanceof Error ? failure.reason.message : String(failure.reason));
      }
    }).finally(() => {
      refreshLock.current = false;
      setRefreshing(false);
    });
  }, [refreshProfiles, mutate, install?.in_flight]);

  const summary = summaries?.find((p) => p.runtime_id === RUNTIME_ID);
  return {
    state: resolveState(install, summary, pending, error !== undefined || summaryError !== undefined),
    summary,
    install,
    actionError,
    startInstall,
    refreshing,
    refresh,
  };
}

const LABEL: Record<ReadinessState, string> = {
  checking: "Checking runtime",
  ready: "Runtime ready",
  degraded: "Runtime unhealthy",
  missing: "Runtime not installed",
  installing: "Installing runtime",
  unknown: "Runtime status unavailable",
};

const DOT: Record<ReadinessState, keyof typeof s.dot> = {
  checking: "idle",
  ready: "ok",
  degraded: "warn",
  missing: "failed",
  installing: "running",
  unknown: "idle",
};

export function ProfileReadinessCard({ readiness }: { readiness: ProfileReadiness }): ReactElement {
  const { state, install, summary, actionError, startInstall, refreshing, refresh } = readiness;
  const detail = install?.last_error ?? (state === "degraded" ? summary?.status_message : null);
  const phase = install?.phase ?? null;
  const latest = install?.recent_progress?.at(-1) ?? null;
  return (
    <div className={h.readiness} aria-live="polite">
      <div className={h.readinessHead}>
        <span className={s.dot[DOT[state]]} aria-hidden="true" />
        <span className={h.readinessLabel}>{LABEL[state]}</span>
        <span className={`${s.mono} ${h.readinessId}`}>{STUDIO_PROFILE_ID}</span>
      </div>
      {state === "installing" && phase ? <span className={`${s.mono} ${h.readinessMeta}`}>{phase}</span> : null}
      {state === "installing" && latest ? <span className={`${s.mono} ${h.readinessMeta}`}>{latest}</span> : null}
      {detail ? <span className={h.readinessError}>{detail}</span> : null}
      {actionError ? <span className={h.readinessError}>{actionError}</span> : null}
      {state === "missing" ? (
        <button type="button" className={s.button.ghost} onClick={startInstall} disabled={refreshing}>
          <Icon name="download" />
          Install runtime and weights
        </button>
      ) : null}
      {state === "unknown" || state === "degraded" || state === "missing" ? (
        <button type="button" className={s.button.quiet} onClick={refresh} disabled={refreshing} aria-busy={refreshing}>
          <Icon name="refresh" />
          {refreshing ? "Checking…" : "Refresh runtime status"}
        </button>
      ) : null}
    </div>
  );
}
