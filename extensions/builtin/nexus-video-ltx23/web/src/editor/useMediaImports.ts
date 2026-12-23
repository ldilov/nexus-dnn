import { useCallback, useEffect, useRef, useState } from "react";
import { useNarrationHandoff } from "./NarrationImport";
import type { EditorApi } from "./api";
import { downloadBundle } from "./handoff";
import { importNarration, narrationSummary } from "./narration";
import { type PendingAsset, parsePendingAsset, useSessionState } from "./session_state";
import type { Asset, EditorDocument } from "./types";
import { useUploads } from "./useUploads";

type Options = {
  api: EditorApi;
  scope: string;
  active: boolean;
  document: EditorDocument;
  sources: Asset[];
  maxSourceBytes: number | undefined;
  refresh: () => Promise<unknown>;
  addVideo: (asset: Asset) => void;
  /** Commits a document that already contains the new narration sound. */
  applyNarration: (next: EditorDocument) => void;
  fail: (error: unknown) => void;
};

/** Uploads sources and places awaited ones, also when a refresh intervenes. */
export function useMediaImports(options: Options) {
  const { api, scope, document: doc, sources, maxSourceBytes, refresh, fail } = options;
  const uploads = useUploads(api, scope);
  const { handoff, clear } = useNarrationHandoff(options.active);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useSessionState<PendingAsset | null>(
    `ltx-editor-pending-asset:${scope}`,
    null,
    parsePendingAsset,
  );
  const settled = useRef<PendingAsset | null>(null);
  const pendingSource = sources.find((asset) => asset.id === pending?.assetId);

  function checkSize(file: File): File {
    if (maxSourceBytes !== undefined && file.size > maxSourceBytes)
      throw new Error("This source exceeds the server's upload limit.");
    return file;
  }
  async function uploadFiles(files: FileList) {
    try {
      for (const file of Array.from(files)) {
        const result = await uploads.run(file.name, async () => checkSize(file));
        if (!result) return;
        await refresh();
      }
    } catch (failure) {
      fail(failure);
    }
  }
  async function importBundle(
    name: string,
    load: (signal: AbortSignal) => Promise<File>,
    source: string | null,
  ) {
    setMessage(null);
    try {
      const result = await uploads.run(name, load);
      if (!result) return;
      await refresh();
      const { assetId, uploadId } = result;
      if (assetId) setPending({ assetId, uploadId, handoff: source });
    } catch (failure) {
      fail(failure);
    }
  }
  function importHandoff() {
    if (!handoff || maxSourceBytes === undefined) return;
    void importBundle(
      handoff.title,
      (signal) => downloadBundle(handoff, maxSourceBytes, signal),
      handoff.raw,
    );
  }
  function importNarrationFile(file: File) {
    void importBundle(file.name, async () => checkSize(file), null);
  }
  function dismissHandoff() {
    if (handoff) clear(handoff.raw);
  }
  function addNarration(asset: Asset): boolean {
    try {
      options.applyNarration(importNarration(doc, asset, sources));
      setMessage(narrationSummary(asset));
      return true;
    } catch (failure) {
      fail(failure);
      return false;
    }
  }
  function place(target: PendingAsset, asset: Asset) {
    if (asset.status === "failed") {
      if (target.uploadId) void api.abortUpload(target.uploadId).catch(() => undefined);
      fail(new Error(asset.error ?? "Source preparation failed."));
      return;
    }
    if (!asset.narration) {
      try {
        options.addVideo(asset);
      } catch (failure) {
        fail(failure);
      }
      return;
    }
    const isPlaced = addNarration(asset);
    if (isPlaced && target.handoff) clear(target.handoff);
  }
  // biome-ignore lint/correctness/useExhaustiveDependencies: Placement runs once, when preparation ends.
  useEffect(() => {
    if (!pending || !pendingSource || pendingSource.status === "processing") return;
    if (settled.current === pending) return;
    settled.current = pending;
    setPending(null);
    place(pending, pendingSource);
  }, [pending, pendingSource]);
  const placeWhenReady = useCallback(
    (assetId: string) => setPending({ assetId, uploadId: null, handoff: null }),
    [setPending],
  );
  const isPreparingNarration =
    typeof pending?.handoff === "string" && pendingSource?.status === "processing";
  return {
    upload: uploads.progress,
    interrupted: uploads.interrupted,
    pauseUpload: uploads.pause,
    uploadFiles,
    handoff,
    importHandoff,
    dismissHandoff,
    importNarrationFile,
    addNarration,
    isPreparingNarration,
    message,
    dismissMessage: () => setMessage(null),
    /** Adds a source to the timeline as soon as it is ready. */
    placeWhenReady,
  };
}
