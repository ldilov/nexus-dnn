/** Deployment that owns a stored value; null is the standalone page, which keeps the original key. */
export type StorageScope = string | null;

export const SOURCE_PREVIEW_KEY = "nexus.ltx23.studio.source";

export function browserStorage(): Storage | undefined {
  try {
    return globalThis.localStorage ?? undefined;
  } catch {
    return undefined;
  }
}

export function scopedKey(base: string, scope: StorageScope): string {
  if (scope === null) {
    return base;
  }
  return `${base}@${scope}`;
}

export function readOwn(base: string, scope: StorageScope, store: Storage | undefined = browserStorage()): string | null {
  try {
    return store?.getItem(scopedKey(base, scope)) ?? null;
  } catch {
    return null;
  }
}

/** Stores `value`, or removes the key for null; false when the browser refused. */
export function writeScoped(
  base: string,
  scope: StorageScope,
  value: string | null,
  store: Storage | undefined = browserStorage(),
): boolean {
  if (!store) {
    return false;
  }
  try {
    if (value === null) {
      store.removeItem(scopedKey(base, scope));
    } else {
      store.setItem(scopedKey(base, scope), value);
    }
    return true;
  } catch {
    return false;
  }
}

const CLAIMED_SUFFIX = "#claimed";

/**
 * The scope's own value. Data saved before keys were scoped is copied once, to the first deployment
 * that opens; the standalone view keeps the original and never passes on what it writes later.
 */
export function readScoped(base: string, scope: StorageScope, store: Storage | undefined = browserStorage()): string | null {
  const own = readOwn(base, scope, store);
  const claimKey = `${base}${CLAIMED_SUFFIX}`;
  if (readOwn(claimKey, null, store) !== null) {
    return own;
  }
  if (scope === null) {
    if (own === null) {
      writeScoped(claimKey, null, "standalone", store);
    }
    return own;
  }
  if (own !== null) {
    writeScoped(claimKey, null, scope, store);
    return own;
  }
  const unscoped = readOwn(base, null, store);
  if (unscoped !== null && writeScoped(base, scope, unscoped, store)) {
    writeScoped(claimKey, null, scope, store);
  }
  return unscoped;
}
