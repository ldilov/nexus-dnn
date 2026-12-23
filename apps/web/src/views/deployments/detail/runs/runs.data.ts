export interface RunRow {
  readonly id: string;
  readonly label: string;
  readonly status: string;
  readonly startedAt: number | null;
  readonly finishedAt: number | null;
  readonly durationMs: number | null;
  readonly detail: string | null;
  readonly logsAvailable: boolean;
}

const nonemptyString = z.string().refine((value) => value.trim().length > 0);
const timestamp = z
  .union([z.number().finite(), z.string().refine((value) => Number.isFinite(Date.parse(value)))])
  .nullish();
const responseSchema = z.object({
  runs: z.array(
    z.object({
      id: nonemptyString.optional(),
      runId: nonemptyString.optional(),
      label: z.string().optional(),
      kind: z.string().optional(),
      status: nonemptyString,
      queuedAt: timestamp,
      startedAt: timestamp,
      finishedAt: timestamp,
      durationMs: z.number().finite().nonnegative().max(Number.MAX_SAFE_INTEGER).nullish(),
      detail: z.string().nullish(),
      errorDetail: z.string().nullish(),
      logsAvailable: z.boolean().optional(),
    }),
  ),
  total: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER).optional(),
});

export interface RunsResponse {
  readonly runs: readonly RunRow[];
  readonly total: number;
}

function timestampMs(
  value: number | string | null | undefined,
  legacySeconds: boolean,
): number | null {
  if (value == null) return null;
  const timestamp =
    typeof value === "string" ? Date.parse(value) : value * (legacySeconds ? 1000 : 1);
  if (!Number.isFinite(new Date(timestamp).getTime()))
    throw new Error("The run response contains an invalid timestamp.");
  return timestamp;
}

export function normalizeRuns(payload: unknown): RunsResponse {
  const parsed = responseSchema.safeParse(payload);
  if (!parsed.success) throw new Error("The run response is invalid.");
  const response = parsed.data;
  return {
    total: response.total ?? response.runs.length,
    runs: response.runs.map((row) => {
      const id = row.id ?? row.runId;
      if (!id) throw new Error("A run is missing its ID.");
      // Legacy run summaries use Unix seconds; canonical summaries use milliseconds.
      const legacySeconds = row.id === undefined;
      timestampMs(row.queuedAt, legacySeconds);
      const startedAt = timestampMs(row.startedAt, legacySeconds);
      const finishedAt = timestampMs(row.finishedAt, legacySeconds);
      return {
        id,
        label: row.label ?? row.kind ?? id,
        status: row.status,
        startedAt,
        finishedAt,
        durationMs:
          row.durationMs ??
          (startedAt !== null && finishedAt !== null ? Math.max(0, finishedAt - startedAt) : null),
        detail: row.detail ?? row.errorDetail ?? null,
        logsAvailable: row.logsAvailable ?? false,
      };
    }),
  };
}

export function buildRunsPath(extensionId: string, deploymentId: string): string {
  return `/api/v1/extensions/${encodeURIComponent(extensionId)}/deployments/${encodeURIComponent(deploymentId)}/runs`;
}

export function isRunActive(status: string): boolean {
  return [
    "created",
    "pending",
    "queued",
    "planning",
    "waiting_for_runtime",
    "running",
    "rendering",
    "joining",
    "encoding",
    "cancelling",
  ].includes(status);
}
import { z } from "zod";
