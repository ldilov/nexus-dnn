import { useCallback, useEffect, useRef, useState } from "react";
import type { RenderRun } from "../../api";
import { becameTerminal, runTitle } from "./run_model";

const TITLE_BASE = "LTX studio";
const NOTIFY_KEY = "nexus.ltx23.studio.notify";

export type NotifyState = "unsupported" | "off" | "on" | "blocked";

export interface RunSignals {
  notify: NotifyState;
  toggleNotify: () => void;
}

function notificationApi(): typeof Notification | null {
  return typeof Notification === "undefined" ? null : Notification;
}

function readNotifyPref(): boolean {
  try {
    return globalThis.localStorage?.getItem(NOTIFY_KEY) === "1";
  } catch {
    return false;
  }
}

function writeNotifyPref(on: boolean): void {
  try {
    globalThis.localStorage?.setItem(NOTIFY_KEY, on ? "1" : "0");
  } catch {
    return;
  }
}

function resolveNotify(wanted: boolean): NotifyState {
  const api = notificationApi();
  if (!api) return "unsupported";
  if (api.permission === "denied") return "blocked";
  return wanted && api.permission === "granted" ? "on" : "off";
}

function useRunTitle(run: RenderRun | undefined): void {
  const original = useRef<string | null>(null);
  useEffect(() => {
    if (original.current === null) original.current = document.title;
    document.title = run ? runTitle(run, TITLE_BASE) : original.current;
  }, [run]);
  useEffect(
    () => () => {
      if (original.current !== null) document.title = original.current;
    },
    [],
  );
}

/** Out-of-page signals for long runs: tab-title progress and an opt-in completion notification. */
export function useRunSignals(run: RenderRun | undefined, label: string): RunSignals {
  useRunTitle(run);
  const [wanted, setWanted] = useState(readNotifyPref);
  const [, setPermissionTick] = useState(0);
  const lastStatus = useRef<{ id: string; status: string } | null>(null);

  useEffect(() => {
    const prev = lastStatus.current?.id === run?.id ? lastStatus.current?.status : undefined;
    lastStatus.current = run ? { id: run.id, status: run.status } : null;
    if (!run || !becameTerminal(prev, run.status) || resolveNotify(wanted) !== "on") return;
    const api = notificationApi();
    if (api) new api(`${runTitle(run, TITLE_BASE)}`, { body: label, tag: `ltx25-${run.id}` });
  }, [run, wanted, label]);

  const toggleNotify = useCallback(() => {
    const api = notificationApi();
    if (!api) return;
    if (wanted && api.permission === "granted") {
      writeNotifyPref(false);
      setWanted(false);
      return;
    }
    void api.requestPermission().then((result) => {
      const on = result === "granted";
      writeNotifyPref(on);
      setWanted(on);
      setPermissionTick((t) => t + 1);
    });
  }, [wanted]);

  return { notify: resolveNotify(wanted), toggleNotify };
}
