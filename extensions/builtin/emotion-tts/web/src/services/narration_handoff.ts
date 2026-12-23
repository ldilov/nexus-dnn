import { downloadExportUrl } from "./exports_client";

/** Neutral key shared by any producer and consumer of narration bundles. */
export const NARRATION_HANDOFF_KEY = "nexus:handoff:narration-bundle.v1";
const HANDOFF_VERSION = 1;
const MAX_TITLE_LENGTH = 200;
const FALLBACK_TITLE = "Narration";

export interface NarrationHandoff {
  version: typeof HANDOFF_VERSION;
  url: string;
  title: string;
  createdAt: string;
}

/** The first spoken line names the narration; run ids mean nothing to people. */
export function narrationTitle(lines: ReadonlyArray<{ text?: string }>): string {
  return lines[0]?.text?.trim() || FALLBACK_TITLE;
}

export function buildNarrationHandoff(
  exportId: string,
  title: string,
  now: Date = new Date(),
): NarrationHandoff {
  return {
    version: HANDOFF_VERSION,
    url: downloadExportUrl(encodeURIComponent(exportId)),
    title: title.trim().slice(0, MAX_TITLE_LENGTH) || FALLBACK_TITLE,
    createdAt: now.toISOString(),
  };
}

/** Offers a finished export to whichever editor reads the handoff record. */
export function offerNarration(exportId: string, title: string): void {
  const record = buildNarrationHandoff(exportId, title);
  localStorage.setItem(NARRATION_HANDOFF_KEY, JSON.stringify(record));
}

/** True while this export is offered and has not been imported or dismissed. */
export function isNarrationOffered(exportId: string): boolean {
  try {
    const raw = localStorage.getItem(NARRATION_HANDOFF_KEY);
    if (!raw) return false;
    const record = JSON.parse(raw) as Partial<NarrationHandoff> | null;
    return record?.url === downloadExportUrl(encodeURIComponent(exportId));
  } catch {
    return false;
  }
}
