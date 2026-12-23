import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import useSWR from "swr";
import { ConfirmDialog } from "../../../../components/base/confirm_dialog";
import { ArtifactsUI } from "./artifacts.ui";
import { type ArtifactsResponse, buildArtifactPath, normalizeArtifacts } from "./artifacts.data";

interface DeleteResponse {
  readonly deleted: number;
}

// Legacy bulk endpoints accept comma-separated utteranceIds; encode each ID independently.
function appendIdsParam(url: string, ids: ReadonlySet<string>): string {
  if (ids.size === 0) return url;
  const joined = Array.from(ids, encodeURIComponent).join(",");
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}utteranceIds=${joined}`;
}

async function fetchArtifacts(path: string): Promise<ArtifactsResponse> {
  const resp = await fetch(path, { headers: { accept: "application/json" } });
  if (!resp.ok) {
    const detail = await safeJson(resp);
    throw new Error(detail?.message ?? `Failed to load artifacts (HTTP ${resp.status})`);
  }
  return normalizeArtifacts(await resp.json());
}

async function safeJson(resp: Response): Promise<{ message?: string } | null> {
  try {
    return (await resp.json()) as { message?: string };
  } catch {
    return null;
  }
}

export interface ArtifactsViewProps {
  readonly deploymentId: string;
  readonly extensionId: string | null;
}

export function ArtifactsView({ deploymentId, extensionId }: ArtifactsViewProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [confirmDeleteAllOpen, setConfirmDeleteAllOpen] = useState(false);
  const [deleteAllBusy, setDeleteAllBusy] = useState(false);
  const [confirmDeleteSelectedOpen, setConfirmDeleteSelectedOpen] = useState(false);
  const [deleteSelectedBusy, setDeleteSelectedBusy] = useState(false);
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());

  const swrKey = extensionId ? buildArtifactPath(extensionId, deploymentId) : null;
  const { data, error, isLoading, isValidating, mutate } = useSWR<ArtifactsResponse>(
    swrKey,
    fetchArtifacts,
    {
      refreshInterval: 5000,
      revalidateOnFocus: true,
    },
  );

  const artifacts = data?.artifacts ?? [];
  const canDelete = data?.canDelete ?? false;
  const canExportZip = data?.canExportZip ?? false;

  const handleRefresh = useCallback(async () => {
    try {
      await mutate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to refresh artifacts.");
    }
  }, [mutate]);

  // Exclude artifacts removed since the selection was made.
  const visibleSelected = useMemo(() => {
    if (selected.size === 0) return selected;
    const present = new Set<string>();
    for (const a of artifacts) {
      if (selected.has(a.id)) present.add(a.id);
    }
    return present.size === selected.size ? selected : present;
  }, [artifacts, selected]);

  const handleToggleSelect = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelected(new Set(artifacts.map((a) => a.id)));
  }, [artifacts]);

  const handleClearSelection = useCallback(() => {
    setSelected(new Set());
  }, []);

  const handleDelete = useCallback(
    async (id: string) => {
      if (!extensionId || !canDelete) return;
      const path = buildArtifactPath(extensionId, deploymentId, `/${encodeURIComponent(id)}`);
      try {
        const resp = await fetch(path, { method: "DELETE" });
        if (!resp.ok && resp.status !== 204) {
          const detail = await safeJson(resp);
          throw new Error(detail?.message ?? `Failed to delete (HTTP ${resp.status})`);
        }
        toast.success("Artifact deleted");
        if (playingId === id) setPlayingId(null);
        setSelected((prev) => {
          if (!prev.has(id)) return prev;
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
        await mutate();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Delete failed");
      }
    },
    [canDelete, deploymentId, extensionId, mutate, playingId],
  );

  const handleConfirmDeleteAll = useCallback(async () => {
    if (!extensionId || !canDelete) return;
    setDeleteAllBusy(true);
    const path = buildArtifactPath(extensionId, deploymentId);
    try {
      const resp = await fetch(path, { method: "DELETE" });
      if (!resp.ok) {
        const detail = await safeJson(resp);
        throw new Error(detail?.message ?? `Failed to delete all (HTTP ${resp.status})`);
      }
      const body = (await resp.json()) as DeleteResponse;
      toast.success(
        body.deleted > 0
          ? `Deleted ${body.deleted} artifact${body.deleted === 1 ? "" : "s"}`
          : "Nothing to delete",
      );
      setConfirmDeleteAllOpen(false);
      setPlayingId(null);
      setSelected(new Set());
      await mutate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete-all failed");
    } finally {
      setDeleteAllBusy(false);
    }
  }, [canDelete, deploymentId, extensionId, mutate]);

  const handleConfirmDeleteSelected = useCallback(async () => {
    if (!extensionId || !canDelete || visibleSelected.size === 0) return;
    setDeleteSelectedBusy(true);
    const path = appendIdsParam(buildArtifactPath(extensionId, deploymentId), visibleSelected);
    try {
      const resp = await fetch(path, { method: "DELETE" });
      if (!resp.ok) {
        const detail = await safeJson(resp);
        throw new Error(detail?.message ?? `Failed to delete selection (HTTP ${resp.status})`);
      }
      const body = (await resp.json()) as DeleteResponse;
      toast.success(
        body.deleted > 0
          ? `Deleted ${body.deleted} artifact${body.deleted === 1 ? "" : "s"}`
          : "Nothing to delete",
      );
      setConfirmDeleteSelectedOpen(false);
      if (playingId && visibleSelected.has(playingId)) setPlayingId(null);
      setSelected(new Set());
      await mutate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete-selected failed");
    } finally {
      setDeleteSelectedBusy(false);
    }
  }, [canDelete, deploymentId, extensionId, mutate, playingId, visibleSelected]);

  const handleDownloadZip = useCallback(() => {
    if (!extensionId || !canExportZip) return;
    const path = buildArtifactPath(extensionId, deploymentId, ".zip");
    window.location.href = path;
  }, [canExportZip, deploymentId, extensionId]);

  const handleDownloadSelected = useCallback(() => {
    if (!extensionId || !canExportZip || visibleSelected.size === 0) return;
    const path = appendIdsParam(
      buildArtifactPath(extensionId, deploymentId, ".zip"),
      visibleSelected,
    );
    window.location.href = path;
  }, [canExportZip, deploymentId, extensionId, visibleSelected]);

  const buildDownloadUrl = useCallback(
    (id: string) =>
      extensionId
        ? buildArtifactPath(extensionId, deploymentId, `/${encodeURIComponent(id)}/download`)
        : "",
    [deploymentId, extensionId],
  );

  if (!extensionId) {
    const noop = () => {};
    return (
      <ArtifactsUI
        artifacts={[]}
        loading={false}
        error={
          "This deployment isn't bound to an extension — artifacts are only produced by extension-driven runs."
        }
        playingId={null}
        selected={new Set()}
        canDelete={false}
        canExportZip={false}
        onPlayToggle={noop}
        onDelete={noop}
        onDeleteAll={noop}
        onDownloadZip={noop}
        onToggleSelect={noop}
        onSelectAll={noop}
        onClearSelection={noop}
        onDeleteSelected={noop}
        onDownloadSelected={noop}
        buildDownloadUrl={() => ""}
      />
    );
  }

  return (
    <>
      <ArtifactsUI
        artifacts={artifacts}
        loading={isLoading}
        error={error instanceof Error ? error.message : null}
        hasSnapshot={data !== undefined}
        refreshing={isValidating}
        onRefresh={handleRefresh}
        playingId={playingId}
        selected={visibleSelected}
        canDelete={canDelete}
        canExportZip={canExportZip}
        onPlayToggle={(id) => setPlayingId((prev) => (prev === id ? null : id))}
        onDelete={handleDelete}
        onDeleteAll={() => setConfirmDeleteAllOpen(true)}
        onDownloadZip={handleDownloadZip}
        onToggleSelect={handleToggleSelect}
        onSelectAll={handleSelectAll}
        onClearSelection={handleClearSelection}
        onDeleteSelected={() => setConfirmDeleteSelectedOpen(true)}
        onDownloadSelected={handleDownloadSelected}
        buildDownloadUrl={buildDownloadUrl}
      />
      <ConfirmDialog
        open={confirmDeleteAllOpen}
        eyebrow="Destructive action"
        title="Delete all artifacts?"
        description="Every artifact for this deployment will be detached from the listing. Run history is kept so you can still see what was generated."
        impactLines={[
          "All artifact references are cleared.",
          "Run history and output metadata stay.",
        ]}
        confirmLabel="Delete all"
        destructive
        busy={deleteAllBusy}
        onConfirm={handleConfirmDeleteAll}
        onCancel={() => {
          if (!deleteAllBusy) setConfirmDeleteAllOpen(false);
        }}
      />
      <ConfirmDialog
        open={confirmDeleteSelectedOpen}
        eyebrow="Destructive action"
        title={`Delete ${visibleSelected.size} selected artifact${visibleSelected.size === 1 ? "" : "s"}?`}
        description="Selected artifacts will be detached from the listing. Run history is kept so you can still see what was generated."
        impactLines={[
          `${visibleSelected.size} artifact reference${visibleSelected.size === 1 ? " is" : "s are"} cleared.`,
          "Other artifacts in this deployment are untouched.",
          "Run history and output metadata stay.",
        ]}
        confirmLabel={`Delete ${visibleSelected.size}`}
        destructive
        busy={deleteSelectedBusy}
        onConfirm={handleConfirmDeleteSelected}
        onCancel={() => {
          if (!deleteSelectedBusy) setConfirmDeleteSelectedOpen(false);
        }}
      />
    </>
  );
}
