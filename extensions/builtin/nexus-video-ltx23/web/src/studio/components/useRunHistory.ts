import useSWR from "swr";
import { type RenderRun, type RenderRunList, ltxApi } from "../../api";
import type { StorageScope } from "../domain/scoped_storage";
import { errorText } from "./format";
import { HISTORY_LIMIT, type HistoryRow, type Lookup, localToRow, summaryToRow, withLiveRun } from "./history_model";
import { retryPoll } from "./poll_retry";
import { type RecentRun, isNotFoundError } from "./recent_runs";

const LIST_REFRESH_MS = 15_000;
const LOOKUP_REFRESH_MS = 30_000;

export interface RunHistory {
  rows: HistoryRow[];
  source: "server" | "local";
  note: string | null;
  refresh: () => void;
}

async function lookupAll(ids: readonly string[]): Promise<Record<string, Lookup>> {
  const rows = await Promise.all(
    ids.map(async (id): Promise<[string, Lookup]> => {
      try {
        return [id, { kind: "ok", run: await ltxApi.getRender(id) }];
      } catch (e) {
        return [id, isNotFoundError(e) ? { kind: "missing" } : { kind: "error" }];
      }
    }),
  );
  return Object.fromEntries(rows);
}

/** Sidebar history: the C8 list endpoint; the browser's own recent list only while that route 404s. */
export function useRunHistory(
  local: readonly RecentRun[],
  monitored: RenderRun | undefined,
  scope: StorageScope,
): RunHistory {
  const token = monitored ? `${monitored.id}:${monitored.status}` : "";
  const opts = { revalidateOnFocus: false, keepPreviousData: true, onErrorRetry: retryPoll };
  const server = useSWR<RenderRunList>(`ltx:studio:history:${scope ?? ""}:${token}`, () => ltxApi.listRenders(HISTORY_LIMIT, null, scope), {
    ...opts,
    refreshInterval: LIST_REFRESH_MS,
  });
  const fallback = server.error !== undefined && server.data === undefined;
  const ids = fallback ? local.map((r) => r.id).filter((id) => id !== monitored?.id) : [];
  const lookups = useSWR(ids.length > 0 ? `ltx:studio:recent:${ids.join(",")}:${token}` : null, () => lookupAll(ids), {
    ...opts,
    refreshInterval: LOOKUP_REFRESH_MS,
  });

  const byId = new Map(local.map((r) => [r.id, r]));
  const lookupFor = (id: string): Lookup | undefined =>
    monitored?.id === id ? { kind: "ok", run: monitored } : lookups.data?.[id];
  const rows = fallback
    ? local.map((e) => localToRow(e, lookupFor(e.id)))
    : (server.data?.runs ?? []).map((s) => summaryToRow(s, byId.get(s.id)));
  const note =
    fallback && !isNotFoundError(server.error)
      ? `History unavailable (${errorText(server.error)}); showing renders started in this browser.`
      : null;
  return {
    rows: rows.map((r) => withLiveRun(r, monitored)),
    source: fallback ? "local" : "server",
    note,
    refresh: () => {
      void server.mutate();
      void lookups.mutate();
    },
  };
}
