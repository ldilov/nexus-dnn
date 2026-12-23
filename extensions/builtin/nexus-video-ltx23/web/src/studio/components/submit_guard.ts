import { type CreateRenderRequest, ltxApi } from "../../api";
import { type StorageScope, browserStorage, readOwn, writeScoped } from "../domain/scoped_storage";

export const PENDING_SUBMIT_KEY = "nexus.ltx23.pendingSubmit";
/** Below the host's 10 minute idempotency window, so a reused key is still remembered there. */
const KEY_REUSE_MS = 9 * 60_000;
/** How long after a submit its run may still be missing from the host's list. */
const SUBMIT_GRACE_MS = 10_000;
const KEY_BYTES = 16;
const HEX = 16;

interface PendingSubmit {
  key: string;
  body: string;
  at: number;
}

function newKey(): string {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(KEY_BYTES));
  return [...bytes].map((byte) => byte.toString(HEX).padStart(2, "0")).join("");
}

function readPending(scope: StorageScope, store: Storage | undefined): PendingSubmit | null {
  try {
    const raw = JSON.parse(readOwn(PENDING_SUBMIT_KEY, scope, store) ?? "null") as Partial<PendingSubmit> | null;
    const valid = typeof raw?.key === "string" && typeof raw.body === "string" && typeof raw.at === "number";
    if (!valid) {
      return null;
    }
    return raw as PendingSubmit;
  } catch {
    return null;
  }
}

/** Idempotency key for this body: the unanswered attempt's key when it is the same render, else a new one. */
export function beginSubmit(
  body: string,
  scope: StorageScope,
  now: number,
  store: Storage | undefined = browserStorage(),
): string {
  const pending = readPending(scope, store);
  const reusable = pending !== null && pending.body === body && now - pending.at < KEY_REUSE_MS;
  if (reusable) {
    return pending.key;
  }
  const key = newKey();
  writeScoped(PENDING_SUBMIT_KEY, scope, JSON.stringify({ key, body, at: now }), store);
  return key;
}

export function endSubmit(scope: StorageScope, store: Storage | undefined = browserStorage()): void {
  writeScoped(PENDING_SUBMIT_KEY, scope, null, store);
}

/** True while a submit sent just before a refresh may not be visible on the host yet. */
export function submitMayBeLanding(
  scope: StorageScope,
  now: number,
  store: Storage | undefined = browserStorage(),
): boolean {
  const pending = readPending(scope, store);
  return pending !== null && now - pending.at < SUBMIT_GRACE_MS;
}

/** Only a 4xx proves nothing started; a network or gateway failure may hide a running render. */
export function isRejectedSubmit(e: unknown): boolean {
  return e instanceof Error && /^4\d\d\b/.test(e.message);
}

/** Starts a render at most once, even when the answer is lost or the page reloads mid-request. */
export async function submitRender(req: CreateRenderRequest, scope: StorageScope): Promise<{ id: string }> {
  const key = beginSubmit(JSON.stringify(req), scope, Date.now());
  try {
    const created = await ltxApi.createRender(req, scope, key);
    endSubmit(scope);
    return created;
  } catch (e) {
    if (isRejectedSubmit(e)) {
      endSubmit(scope);
    }
    throw e;
  }
}
