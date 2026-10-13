import type {
  ExtensionComponentSummary,
  ExtensionComponentsEnvelope,
} from "./ui_catalog";

const ENDPOINT = "/api/v1/ui/extension-components";
const CATALOG_TTL_MS = 30_000;
const CATALOG_TIMEOUT_MS = 15_000;
const REFRESH_INTERVAL_MS = 45_000;
export const EXTENSION_UI_BEFORE_RELOAD = "nexus.extension-ui.before-reload";

interface CachedEntry {
  fetchedAt: number;
  byTag: Map<string, ExtensionComponentSummary>;
}

let catalogCache: CachedEntry | null = null;
let catalogRequest:
  | Promise<ReadonlyMap<string, ExtensionComponentSummary>>
  | null = null;
let refreshRequest: Promise<void> | null = null;
let stopWatching: (() => void) | null = null;
let generation = 0;
let reloadRequested = false;
const registrations = new Map<string, Promise<void>>();
const loadedRegistrations = new Map<
  string,
  Pick<ExtensionComponentSummary, "asset_href" | "entry">
>();

export async function fetchExtensionComponents(options?: {
  force?: boolean;
}): Promise<ReadonlyMap<string, ExtensionComponentSummary>> {
  if (catalogRequest !== null) return catalogRequest;
  if (
    !options?.force &&
    catalogCache !== null &&
    Date.now() - catalogCache.fetchedAt < CATALOG_TTL_MS
  ) {
    return catalogCache.byTag;
  }
  const requestGeneration = generation;
  const request = (async () => {
    const controller = new AbortController();
    const deadline = setTimeout(() => {
      controller.abort(new Error("extension-components request timed out"));
    }, CATALOG_TIMEOUT_MS);
    try {
      const res = await fetch(ENDPOINT, {
        headers: { accept: "application/json" },
        cache: "no-store",
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new Error(
          `extension-components endpoint returned ${res.status} ${res.statusText}`,
        );
      }
      const envelope = (await res.json()) as ExtensionComponentsEnvelope;
      if (envelope.schema_version !== "1") {
        throw new Error(
          `unsupported extension-components schema_version: ${envelope.schema_version}`,
        );
      }
      const byTag = new Map<string, ExtensionComponentSummary>();
      for (const c of envelope.components) {
        byTag.set(c.tag, c);
      }
      if (generation === requestGeneration) {
        catalogCache = { fetchedAt: Date.now(), byTag };
        checkLoadedRegistrations(byTag);
      }
      return byTag;
    } finally {
      clearTimeout(deadline);
    }
  })();
  catalogRequest = request;
  try {
    return await request;
  } finally {
    if (catalogRequest === request) catalogRequest = null;
  }
}

function checkLoadedRegistrations(
  catalog: ReadonlyMap<string, ExtensionComponentSummary>,
): void {
  if (reloadRequested || typeof window === "undefined") return;
  for (const [tag, loaded] of loadedRegistrations) {
    const current = catalog.get(tag);
    if (
      !current ||
      current.asset_href !== loaded.asset_href ||
      current.entry !== loaded.entry
    ) {
      const proceed = window.dispatchEvent(
        new Event(EXTENSION_UI_BEFORE_RELOAD, { cancelable: true }),
      );
      if (!proceed) return;
      reloadRequested = true;
      window.location.reload();
      return;
    }
  }
}

function refreshLoadedExtensions(): void {
  if (
    refreshRequest !== null ||
    reloadRequested ||
    loadedRegistrations.size === 0
  ) return;
  const requestGeneration = generation;
  const request = fetchExtensionComponents({ force: true }).then(
    () => undefined,
    (error: unknown) => {
      if (generation === requestGeneration) {
        console.warn("Extension UI freshness check failed; will retry.", error);
      }
    },
  );
  refreshRequest = request;
  void request.finally(() => {
    if (refreshRequest === request) refreshRequest = null;
  });
}

function startWatching(): void {
  if (
    stopWatching !== null ||
    typeof window === "undefined" ||
    typeof document === "undefined"
  ) {
    return;
  }
  const tabWindow = window;
  const tabDocument = document;
  const checkVisible = (): void => {
    if (tabDocument.visibilityState === "visible") refreshLoadedExtensions();
  };
  const interval = tabWindow.setInterval(checkVisible, REFRESH_INTERVAL_MS);
  tabWindow.addEventListener("focus", checkVisible);
  tabDocument.addEventListener("visibilitychange", checkVisible);
  stopWatching = () => {
    tabWindow.clearInterval(interval);
    tabWindow.removeEventListener("focus", checkVisible);
    tabDocument.removeEventListener("visibilitychange", checkVisible);
  };
}

export async function resolveTag(
  tag: string,
): Promise<ExtensionComponentSummary | undefined> {
  const byTag = await fetchExtensionComponents();
  return byTag.get(tag);
}

export type CustomElementModule = Record<string, unknown>;

export type ImportModule = (href: string) => Promise<CustomElementModule>;

const defaultImport: ImportModule = (href) =>
  import(/* @vite-ignore */ href) as Promise<CustomElementModule>;

export async function loadAndRegister(
  tag: string,
  importer: ImportModule = defaultImport,
): Promise<void> {
  if (registrations.has(tag)) {
    return registrations.get(tag);
  }
  const requestGeneration = generation;
  const promise = (async () => {
    const summary = await resolveTag(tag);
    if (summary === undefined) {
      throw new UnknownTagError(tag);
    }
    let mod: CustomElementModule;
    try {
      mod = await importer(summary.asset_href);
    } catch (err) {
      throw new LoadFailedError(
        tag,
        summary.extension_id,
        err instanceof Error ? err.message : String(err),
      );
    }
    const entryFn = mod[summary.entry];
    if (typeof entryFn !== "function") {
      throw new RegisterFailedError(
        tag,
        summary.extension_id,
        `module exported no callable '${summary.entry}'`,
      );
    }
    try {
      await (entryFn as () => unknown | Promise<unknown>)();
    } catch (err) {
      throw new RegisterFailedError(
        tag,
        summary.extension_id,
        err instanceof Error ? err.message : String(err),
      );
    }
    if (generation === requestGeneration) {
      loadedRegistrations.set(tag, {
        asset_href: summary.asset_href,
        entry: summary.entry,
      });
      startWatching();
      if (catalogCache !== null) checkLoadedRegistrations(catalogCache.byTag);
    }
  })();
  registrations.set(tag, promise);
  try {
    await promise;
  } catch (err) {
    if (registrations.get(tag) === promise) registrations.delete(tag);
    throw err;
  }
}

export function resetExtensionUiCachesForTest(): void {
  generation += 1;
  stopWatching?.();
  stopWatching = null;
  catalogCache = null;
  catalogRequest = null;
  refreshRequest = null;
  reloadRequested = false;
  registrations.clear();
  loadedRegistrations.clear();
}

export class UnknownTagError extends Error {
  readonly reason = "unknown_tag" as const;
  readonly tag: string;
  readonly extension_id: null = null;
  constructor(tag: string) {
    super(`no extension registered tag '${tag}'`);
    this.tag = tag;
    this.name = "UnknownTagError";
  }
}

export class LoadFailedError extends Error {
  readonly reason = "load_failed" as const;
  readonly tag: string;
  readonly extension_id: string;
  constructor(tag: string, extension_id: string, detail: string) {
    super(`failed to load module for '${tag}' from '${extension_id}': ${detail}`);
    this.tag = tag;
    this.extension_id = extension_id;
    this.name = "LoadFailedError";
  }
}

export class RegisterFailedError extends Error {
  readonly reason = "register_failed" as const;
  readonly tag: string;
  readonly extension_id: string;
  constructor(tag: string, extension_id: string, detail: string) {
    super(`register() threw for '${tag}' in '${extension_id}': ${detail}`);
    this.tag = tag;
    this.extension_id = extension_id;
    this.name = "RegisterFailedError";
  }
}

export type ExtensionUiError =
  | UnknownTagError
  | LoadFailedError
  | RegisterFailedError;

export function isExtensionUiError(err: unknown): err is ExtensionUiError {
  return (
    err instanceof UnknownTagError ||
    err instanceof LoadFailedError ||
    err instanceof RegisterFailedError
  );
}
