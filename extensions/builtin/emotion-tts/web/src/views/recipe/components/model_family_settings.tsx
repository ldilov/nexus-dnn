import { useCallback, useEffect, useRef, useState } from "react";
import { Checkbox } from "../../../components/checkbox";
import { downloadExperimentalModel, getEngineSettings, getExperimentalModelDownload, getExperimentalModelReadiness, setModelFamily, type ModelFamily } from "../../../services/engine_settings_client";
import { readStored, removeStored, writeStored } from "../../../services/browser_store";
import { ExtensionApiError } from "../../../services/http";
import * as css from "./generation_settings_panel.css";
import * as modelCss from "./model_family_settings.css";

interface Props {
  deploymentId: string;
  onFamilyChange: (family: ModelFamily | null) => void;
  onBusyChange: (busy: boolean) => void;
}

const DOWNLOAD_JOB_KEY = "model-download-job.v1";

function readDownloadJob(): string | null {
  const stored = readStored(DOWNLOAD_JOB_KEY);
  if (typeof stored === "string" && stored.length > 0) {
    return stored;
  }
  return null;
}

type InstallView = { phase: "checking" | "installed" | "absent" | "active" | "retry" | "error" | "queuing"; message: string };

function ExperimentalModelInstall({ disabled }: { disabled: boolean }): JSX.Element {
  const [view, setView] = useState<InstallView>({ phase: "checking", message: "Checking IndexTTS-2.5 installation…" });
  const [jobId, setJobId] = useState<string | null>(readDownloadJob);
  const [refresh, setRefresh] = useState(0);
  const [queuing, setQueuing] = useState(false);
  const [installError, setInstallError] = useState<InstallView | null>(null);
  const installRequest = useRef<AbortController | null>(null);

  useEffect(() => () => {
    installRequest.current?.abort();
    installRequest.current = null;
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: refresh explicitly retries a status read.
  useEffect(() => {
    if (queuing) return;
    let disposed = false;
    let inFlight = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let request: AbortController | undefined;
    const deadline = Date.now() + 30 * 60 * 1000;
    const check = async () => {
      if (disposed || inFlight) return;
      clearTimeout(timer);
      inFlight = true;
      request = new AbortController();
      const timeout = setTimeout(() => request?.abort(), 15_000);
      try {
        const readiness = await getExperimentalModelReadiness(request.signal);
        if (disposed) return;
        if (readiness.status === "available") {
          removeStored(DOWNLOAD_JOB_KEY);
          setView({ phase: "installed", message: "IndexTTS-2.5 installed." });
          return;
        }
        if (!jobId) {
          setView(readiness.status === "not_installed"
            ? { phase: "absent", message: "IndexTTS-2.5 is not installed." }
            : { phase: "retry", message: readiness.statusDetail || "IndexTTS-2.5 installation is incomplete or incompatible. Retry the download." });
          return;
        }
        const state = await getExperimentalModelDownload(jobId, request.signal);
        if (disposed) return;
        if (["failed", "incompatible", "auth_required", "not_downloaded"].includes(state)) {
          removeStored(DOWNLOAD_JOB_KEY);
          setView({ phase: "retry", message: state === "not_downloaded"
            ? "IndexTTS-2.5 download was cancelled. Retry when ready."
            : "IndexTTS-2.5 download did not finish successfully. Check Downloads for details, then retry." });
          return;
        }
        if (Date.now() >= deadline) throw new Error("Installation is not ready yet. Check Downloads, then check installation again.");
        setView({ phase: "active", message: state === "paused"
          ? "IndexTTS-2.5 download paused. Resume it in Downloads."
          : state === "downloaded" ? "Verifying IndexTTS-2.5 installation…" : "IndexTTS-2.5 download in progress. See Downloads for details." });
        timer = setTimeout(() => { void check(); }, 2000);
      } catch (err) {
        if (!disposed) setView({ phase: "error", message: request.signal.aborted
          ? "Installation status check timed out. Check installation again."
          : err instanceof Error ? err.message : "Could not check the model installation." });
      } finally {
        clearTimeout(timeout);
        inFlight = false;
      }
    };
    if (installError) setView(installError);
    else {
      setView({ phase: "checking", message: "Checking IndexTTS-2.5 installation…" });
      void check();
    }
    const onFocus = () => { void check(); };
    window.addEventListener("focus", onFocus);
    return () => {
      disposed = true;
      clearTimeout(timer);
      request?.abort();
      window.removeEventListener("focus", onFocus);
    };
  }, [jobId, queuing, refresh, installError]);

  const download = async () => {
    if (installRequest.current) return;
    const request = new AbortController();
    installRequest.current = request;
    setInstallError(null);
    setQueuing(true);
    setView({ phase: "queuing", message: "Queuing IndexTTS-2.5 download…" });
    const timeout = setTimeout(() => request.abort(), 15_000);
    try {
      const result = await downloadExperimentalModel(request.signal);
      writeStored(DOWNLOAD_JOB_KEY, result.jobId);
      if (!request.signal.aborted) setJobId(result.jobId);
    } catch (err) {
      if (installRequest.current === request) setInstallError(request.signal.aborted
        ? { phase: "error", message: "Download request timed out. Check Downloads and check installation before retrying." }
        : { phase: "retry", message: err instanceof Error ? err.message : "Could not queue the model download." });
      return;
    } finally {
      clearTimeout(timeout);
      if (installRequest.current === request) {
        installRequest.current = null;
        setQueuing(false);
      }
    }
  };

  return <div className={css.root}>
    <output className={modelCss.helpText}>{view.message}</output>
    {(view.phase === "absent" || view.phase === "retry") && <button type="button" className={css.cacheBtn}
      disabled={disabled || queuing} onClick={() => { void download(); }}>
      {view.phase === "retry" ? "Retry IndexTTS-2.5 download" : "Download IndexTTS-2.5"}
    </button>}
    {view.phase === "error" && <button type="button" className={css.cacheBtn} disabled={disabled}
      onClick={() => { setInstallError(null); setRefresh((value) => value + 1); }}>Check installation again</button>}
  </div>;
}

export function ModelFamilySettings({ deploymentId, onFamilyChange, onBusyChange }: Props): JSX.Element {
  const [family, setFamily] = useState<ModelFamily | null>(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);
  const requestEpoch = useRef(0);

  // biome-ignore lint/correctness/useExhaustiveDependencies: retry explicitly starts a fresh settings request.
  useEffect(() => {
    requestEpoch.current += 1;
    let cancelled = false;
    setBusy(true);
    setFamily(null);
    setError(null);
    onFamilyChange(null);
    onBusyChange(true);
    void getEngineSettings(deploymentId).then((settings) => {
      if (cancelled) return;
      if (settings.modelFamily !== "indextts-2" && settings.modelFamily !== "indextts-2-5") {
        throw new Error("Unsupported speech model. Select a supported deployment.");
      }
      setFamily(settings.modelFamily);
      onFamilyChange(settings.modelFamily);
    }).catch((err: unknown) => {
      if (!cancelled) setError(err instanceof Error ? err.message : "Could not load the speech model.");
    }).finally(() => {
      if (!cancelled) {
        setBusy(false);
        onBusyChange(false);
      }
    });
    return () => { cancelled = true; requestEpoch.current += 1; };
  }, [deploymentId, onFamilyChange, onBusyChange, retry]);

  const change = useCallback(async (next: ModelFamily) => {
    const epoch = requestEpoch.current;
    setBusy(true);
    onBusyChange(true);
    setError(null);
    try {
      const settings = await setModelFamily(deploymentId, next);
      if (epoch !== requestEpoch.current) return;
      if (settings.modelFamily !== next) throw new Error("The speech model selection was not saved.");
      setFamily(settings.modelFamily);
      onFamilyChange(settings.modelFamily);
    } catch (err) {
      if (epoch !== requestEpoch.current) return;
      setError(err instanceof Error ? err.message : "Could not change the speech model.");
      const rejected = err instanceof ExtensionApiError && err.status >= 400 && err.status < 500 && err.status !== 408;
      if (!rejected) {
        setFamily(null);
        onFamilyChange(null);
        try {
          const confirmed = await getEngineSettings(deploymentId);
          if (epoch !== requestEpoch.current) return;
          if (confirmed.modelFamily !== "indextts-2" && confirmed.modelFamily !== "indextts-2-5") {
            throw new Error("Cannot confirm the selected speech model.");
          }
          setFamily(confirmed.modelFamily);
          onFamilyChange(confirmed.modelFamily);
        } catch (readError) {
          if (epoch === requestEpoch.current) setError(readError instanceof Error ? readError.message : "Cannot confirm the selected speech model.");
        }
      }
    } finally {
      if (epoch === requestEpoch.current) {
        setBusy(false);
        onBusyChange(false);
      }
    }
  }, [deploymentId, onFamilyChange, onBusyChange]);

  return (
    <div className={css.root}>
      <Checkbox checked={family === "indextts-2-5"} disabled={busy || family === null}
        onChange={(checked) => { void change(checked ? "indextts-2-5" : "indextts-2"); }}
        label="Use IndexTTS-2.5 (experimental)" />
      <output className={modelCss.helpText}>
        {busy ? "Loading model settings…" : family === "indextts-2-5"
          ? "IndexTTS-2.5 selected. First start may download supporting models."
          : family === "indextts-2" ? "IndexTTS-2 selected for the next generation." : "Model selection unavailable."}
      </output>
      {error && <p role="alert">{error}</p>}
      {error && family === null && <button type="button" className={css.cacheBtn} onClick={() => setRetry((n) => n + 1)}>Retry model settings</button>}
      {family === "indextts-2-5" && <ExperimentalModelInstall key={deploymentId} disabled={busy} />}
    </div>
  );
}
