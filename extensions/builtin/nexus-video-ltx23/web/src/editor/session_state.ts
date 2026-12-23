import { useCallback, useState } from "react";

export function readSession<T>(key: string, parse: (value: unknown) => T | null): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (raw === null) return null;
    return parse(JSON.parse(raw));
  } catch {
    return null;
  }
}
export function writeSession(key: string, value: unknown): void {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* The editor works without refresh memory when storage is unavailable. */
  }
}
/** State that belongs to this tab and survives a page refresh. */
export function useSessionState<T>(
  key: string,
  initial: T,
  parse: (value: unknown) => T | null,
): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => readSession(key, parse) ?? initial);
  const update = useCallback(
    (next: T) => {
      writeSession(key, next);
      setValue(next);
    },
    [key],
  );
  return [value, update];
}

export type PendingAsset = { assetId: string; uploadId: string | null; handoff: string | null };
const isTextOrNull = (value: unknown): value is string | null =>
  value === null || typeof value === "string";
export function parsePendingAsset(value: unknown): PendingAsset | null {
  if (typeof value !== "object" || value === null) return null;
  const { assetId, uploadId, handoff } = value as Record<string, unknown>;
  if (typeof assetId !== "string" || !isTextOrNull(uploadId) || !isTextOrNull(handoff)) return null;
  return { assetId, uploadId, handoff };
}
export function parseBoolean(value: unknown): boolean | null {
  if (typeof value === "boolean") return value;
  return null;
}
export function parseText(value: unknown): string | null {
  if (typeof value === "string") return value;
  return null;
}
