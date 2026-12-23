import { Fragment, useCallback, useMemo, useState } from "react";
import { Button } from "../../../../components/base/button";
import { Input } from "../../../../components/base/input";
import type { ArtifactRow } from "./artifacts.data";
import * as s from "./artifacts.css";

export type { ArtifactRow } from "./artifacts.data";

export interface ArtifactsUIProps {
  readonly artifacts: readonly ArtifactRow[];
  readonly loading: boolean;
  readonly error: string | null;
  readonly hasSnapshot?: boolean;
  readonly refreshing?: boolean;
  readonly onRefresh?: () => void;
  readonly playingId: string | null;
  readonly selected: ReadonlySet<string>;
  readonly canDelete?: boolean;
  readonly canExportZip?: boolean;
  readonly onPlayToggle: (id: string) => void;
  readonly onDelete: (id: string) => void;
  readonly onDeleteAll: () => void;
  readonly onDownloadZip: () => void;
  readonly onToggleSelect: (id: string) => void;
  readonly onSelectAll: () => void;
  readonly onClearSelection: () => void;
  readonly onDeleteSelected: () => void;
  readonly onDownloadSelected: () => void;
  readonly buildDownloadUrl: (id: string) => string;
}

function formatDuration(ms: number | null): string {
  if (ms == null || ms <= 0) return "—";
  const totalS = Math.round(ms / 1000);
  const m = Math.floor(totalS / 60);
  const s2 = totalS % 60;
  return m > 0 ? `${m}:${s2.toString().padStart(2, "0")}` : `${s2}s`;
}

function formatTime(epochS: number | null): string {
  if (!epochS) return "—";
  const d = new Date(epochS * 1000);
  return d.toLocaleString();
}

function shortRunId(runId: string): string {
  return runId.length > 10 ? `…${runId.slice(-8)}` : runId;
}

export function ArtifactsUI({
  artifacts,
  loading,
  error,
  hasSnapshot = artifacts.length > 0,
  refreshing = false,
  onRefresh,
  playingId,
  selected,
  canDelete = true,
  canExportZip = true,
  onPlayToggle,
  onDelete,
  onDeleteAll,
  onDownloadZip,
  onToggleSelect,
  onSelectAll,
  onClearSelection,
  onDeleteSelected,
  onDownloadSelected,
  buildDownloadUrl,
}: ArtifactsUIProps) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const filteredArtifacts = useMemo(
    () =>
      artifacts.filter((artifact) =>
        [artifact.filename, artifact.label, artifact.description, artifact.runId].some((value) =>
          value.toLowerCase().includes(query),
        ),
      ),
    [artifacts, query],
  );
  const total = artifacts.length;
  const canSelect = canDelete || canExportZip;
  const showIndex = artifacts.some((artifact) => artifact.index !== null);
  const columnCount = 7 + Number(canSelect) + Number(showIndex);
  const selectedCount = selected.size;
  const allSelected = total > 0 && selectedCount === total;
  const someSelected = selectedCount > 0 && !allSelected;
  const hasSelection = selectedCount > 0;
  const selectAllRef = useCallback(
    (checkbox: HTMLInputElement | null) => {
      if (checkbox) checkbox.indeterminate = someSelected;
    },
    [someSelected],
  );

  return (
    <div className={s.root}>
      <div className={s.toolbar}>
        <div className={s.toolbarLeft}>
          <div className={s.summary}>
            {loading ? (
              "Loading artifacts…"
            ) : error && !hasSnapshot ? (
              "Artifacts unavailable"
            ) : (
              <>
                <span className={s.summaryStrong}>{total}</span>{" "}
                {total === 1 ? "artifact" : "artifacts"} available for this deployment
              </>
            )}
          </div>
        </div>
        <div className={s.toolbarActions}>
          {onRefresh && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onRefresh}
              loading={refreshing}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                refresh
              </span>
              Refresh artifacts
            </Button>
          )}
          {canExportZip && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={onDownloadZip}
              disabled={total === 0}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                folder_zip
              </span>
              Download as ZIP
            </Button>
          )}
          {canDelete && (
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={onDeleteAll}
              disabled={total === 0}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                delete_sweep
              </span>
              Delete all
            </Button>
          )}
        </div>
      </div>

      {error && (
        <div role="alert" className={s.error}>
          <div>{error}</div>
          {hasSnapshot && (
            <div className={s.snapshotNote}>
              Showing the last loaded artifact list. Refresh to retry.
            </div>
          )}
        </div>
      )}

      <div className={s.searchRow}>
        <Input
          type="search"
          className={s.searchInput}
          aria-label="Search artifacts"
          placeholder="Search filename, output, description, or run…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          disabled={total === 0}
        />
        {search && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setSearch("")}
            aria-label="Clear artifact search"
          >
            Clear search
          </Button>
        )}
        {query && (
          <span className={s.summary}>
            {filteredArtifacts.length} of {total} shown
          </span>
        )}
      </div>
      {query && canSelect && (
        <div className={s.summary}>Bulk actions include artifacts outside this search.</div>
      )}

      {canSelect && hasSelection && (
        <div className={s.selectionBanner} role="toolbar" aria-label="Bulk artifact actions">
          <div className={s.selectionLeft}>
            <span className={s.selectionCount}>{selectedCount}</span>
            <span>{selectedCount === 1 ? "artifact" : "artifacts"} selected</span>
            <button type="button" className={s.clearLink} onClick={onClearSelection}>
              Clear
            </button>
          </div>
          <div className={s.selectionActions}>
            {canExportZip && (
              <Button type="button" variant="secondary" size="sm" onClick={onDownloadSelected}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  download
                </span>
                Download selected
              </Button>
            )}
            {canDelete && (
              <Button type="button" variant="danger" size="sm" onClick={onDeleteSelected}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  delete
                </span>
                Delete selected
              </Button>
            )}
          </div>
        </div>
      )}

      {!loading && !error && total === 0 && (
        <div className={s.empty}>
          No artifacts yet. Run the recipe to produce outputs — they'll show up here.
        </div>
      )}

      {total > 0 && filteredArtifacts.length === 0 && (
        <div className={s.empty}>
          No artifacts match this search. Clear search to show all artifacts.
        </div>
      )}

      {filteredArtifacts.length > 0 && (
        <div className={s.tableWrapper}>
          <table className={s.table}>
            <thead>
              <tr>
                {canSelect && (
                  <th className={s.checkboxHeader} scope="col">
                    <input
                      ref={selectAllRef}
                      type="checkbox"
                      className={s.checkbox}
                      checked={allSelected}
                      onChange={() => (hasSelection ? onClearSelection() : onSelectAll())}
                      aria-label={
                        allSelected
                          ? "Deselect all artifacts"
                          : someSelected
                            ? "Clear partial selection"
                            : "Select all artifacts"
                      }
                    />
                  </th>
                )}
                <th className={s.th}>Time</th>
                <th className={s.th}>Run</th>
                {showIndex && <th className={s.th}>Idx</th>}
                <th className={s.th}>Output</th>
                <th className={s.th}>Description</th>
                <th className={s.th}>Format</th>
                <th className={s.th}>Duration</th>
                <th className={s.th} style={{ textAlign: "right" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredArtifacts.map((a) => {
                const isPlaying = playingId === a.id;
                const isSelected = canSelect && selected.has(a.id);
                return (
                  <Fragment key={a.id}>
                    <tr className={isSelected ? `${s.row} ${s.rowSelected}` : s.row}>
                      {canSelect && (
                        <td className={s.checkboxCell}>
                          <input
                            type="checkbox"
                            className={s.checkbox}
                            checked={isSelected}
                            onChange={() => onToggleSelect(a.id)}
                            aria-label={`Select artifact ${a.filename}`}
                          />
                        </td>
                      )}
                      <td className={s.tdMono}>{formatTime(a.finishedAt)}</td>
                      <td className={s.tdMono}>{shortRunId(a.runId)}</td>
                      {showIndex && <td className={s.tdMono}>{a.index ?? "—"}</td>}
                      <td className={s.characterCell}>
                        {a.label}
                        {a.edited && <span className={s.editedBadge}>edited</span>}
                      </td>
                      <td className={s.textCell} title={a.description}>
                        {a.description || "—"}
                      </td>
                      <td className={s.tdMono}>{a.outputFormat}</td>
                      <td className={s.tdMono}>{formatDuration(a.durationMs)}</td>
                      <td className={s.actionsCell}>
                        <Button
                          variant="ghost"
                          size="sm"
                          iconOnly
                          aria-label={isPlaying ? "Hide player" : "Play artifact"}
                          aria-pressed={isPlaying}
                          onClick={() => onPlayToggle(a.id)}
                        >
                          <span className="material-symbols-outlined" aria-hidden="true">
                            {isPlaying ? "stop_circle" : "play_circle"}
                          </span>
                        </Button>
                        <a
                          className={s.iconLink}
                          href={buildDownloadUrl(a.id)}
                          download={a.filename}
                          aria-label="Download artifact"
                        >
                          <span className="material-symbols-outlined" aria-hidden="true">
                            download
                          </span>
                          <span className={s.visuallyHidden}>Download artifact</span>
                        </a>
                        {canDelete && (
                          <Button
                            variant="danger"
                            size="sm"
                            iconOnly
                            aria-label="Delete artifact"
                            onClick={() => onDelete(a.id)}
                          >
                            <span className="material-symbols-outlined" aria-hidden="true">
                              delete
                            </span>
                          </Button>
                        )}
                      </td>
                    </tr>
                    {isPlaying && (
                      <tr className={s.row}>
                        <td colSpan={columnCount} className={s.td}>
                          <div className={s.player}>
                            <span className={s.playerLabel}>{a.filename}</span>
                            {a.mediaType.startsWith("video/") ? (
                              <video
                                className={s.playerVideo}
                                controls
                                preload="metadata"
                                src={buildDownloadUrl(a.id)}
                                aria-label={`Video ${a.label}`}
                              >
                                <track kind="captions" />
                              </video>
                            ) : (
                              <audio
                                className={s.playerAudio}
                                controls
                                autoPlay
                                preload="auto"
                                src={buildDownloadUrl(a.id)}
                                aria-label={`Audio ${a.label}`}
                              >
                                <track kind="captions" />
                              </audio>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
