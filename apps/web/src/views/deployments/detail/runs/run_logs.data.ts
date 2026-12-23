export interface LogEntry {
  readonly timestamp: number;
  readonly level: string;
  readonly message: string;
}

export interface LogsResponse {
  readonly entries: readonly LogEntry[];
  readonly truncated: boolean;
  readonly historical: boolean;
}

export function formatLogText(entries: readonly LogEntry[]): string {
  return entries
    .map(
      (entry) =>
        `${new Date(entry.timestamp).toISOString()} [${entry.level.toUpperCase()}] ${entry.message}`,
    )
    .join("\n");
}

export function normalizeLogs(payload: unknown): LogsResponse {
  if (
    typeof payload !== "object" ||
    payload === null ||
    !("entries" in payload) ||
    !Array.isArray(payload.entries) ||
    !("truncated" in payload) ||
    typeof payload.truncated !== "boolean" ||
    !("historical" in payload) ||
    typeof payload.historical !== "boolean"
  ) {
    throw new Error("The log response is invalid.");
  }
  const entries = payload.entries.map((entry: unknown): LogEntry => {
    if (
      typeof entry !== "object" ||
      entry === null ||
      !("timestamp" in entry) ||
      typeof entry.timestamp !== "number" ||
      !Number.isFinite(new Date(entry.timestamp).getTime()) ||
      !("level" in entry) ||
      typeof entry.level !== "string" ||
      !("message" in entry) ||
      typeof entry.message !== "string"
    ) {
      throw new Error("The log response contains an invalid entry.");
    }
    return {
      timestamp: entry.timestamp,
      level: entry.level,
      message: entry.message,
    };
  });
  return {
    entries: entries.sort((left, right) => left.timestamp - right.timestamp).slice(-300),
    historical: payload.historical,
    truncated: payload.truncated || entries.length > 300,
  };
}
