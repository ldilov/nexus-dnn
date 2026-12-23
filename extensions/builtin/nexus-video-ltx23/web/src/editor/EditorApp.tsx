import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import useSWR from "swr";
import { AudioEditor } from "./AudioEditor";
import { Captions } from "./Captions";
import { ClipInspector, Finishing } from "./Inspector";
import { Jobs } from "./Jobs";
import { NarrationCaptions } from "./NarrationCaptions";
import { NarrationFile, NarrationReady } from "./NarrationImport";
import { Preview } from "./Preview";
import { ShortcutHelp } from "./ShortcutHelp";
import { Timeline } from "./Timeline";
import { editorApi, scopedUrl } from "./api";
import { Action, Field, Icon, Numeric } from "./controls";
import { addAudioClip, duplicateAudioClip, removeAudioClip, splitAudioClip } from "./audio";
import * as s from "./editor.css";
import { addClip, atFrame, duplicateClip, splitClip, totalFrames } from "./model";
import { narrationOverrunNotice } from "./narration";
import { openProject } from "./session";
import { parseBoolean, useSessionState } from "./session_state";
import { type EditorCommand, commandAvailability, resolveShortcut } from "./shortcuts";
import { compare, decimal, number, rational, secondsLabel } from "./time";
import type { Asset, EditorDocument, Project } from "./types";
import { useMediaImports } from "./useMediaImports";
import { useProject } from "./useProject";

export type EditorAppProps = {
  deploymentId: string | null;
  embedded?: boolean;
  viewSwitch?: ReactNode;
  importRunId?: string | null;
  onImportedRun?: () => void;
  active?: boolean;
};

/** Commits a field that saves on blur before the page goes away. */
function commitFocusedField(workspace: HTMLElement | null) {
  const root = workspace?.getRootNode() as Document | ShadowRoot | undefined;
  const focused = root?.activeElement;
  if (focused instanceof HTMLElement && workspace?.contains(focused)) focused.blur();
}
export function EditorApp(props: EditorAppProps) {
  return <EditorWorkspace key={props.deploymentId ?? "unassigned"} {...props} />;
}
function EditorWorkspace({
  deploymentId,
  viewSwitch,
  importRunId,
  onImportedRun,
  active = true,
}: EditorAppProps) {
  const api = useMemo(() => editorApi(deploymentId), [deploymentId]);
  const scope = deploymentId ?? "unassigned";
  const editor = useProject(api, scope);
  const { document: doc } = editor;
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!active) setPlaying(false);
  }, [active]);
  const [selectedId, setSelectedId] = useState<string | null>(doc.clips[0]?.id ?? null);
  const [tab, setTab] = useState<"clip" | "finishing" | "captions">("clip");
  const [error, setError] = useState<string | null>(null);
  const [working, setWorking] = useState(false);
  const [burnCaptions, setBurnCaptions] = useSessionState(
    `ltx-editor-burn-captions:${scope}`,
    true,
    parseBoolean,
  );
  const [runId, setRunId] = useState("");
  const [openRequest, setOpenRequest] = useState<string | null>(null);
  const workspace = useRef<HTMLDivElement>(null);
  const openSequence = useRef(0);
  const [retryImport, setRetryImport] = useState<string | null>(null);
  const consumedImport = useRef<string | null>(null);
  const assets = useSWR(["editor-assets", scope], api.assets, { refreshInterval: 3000 });
  const projects = useSWR(["editor-projects", scope], api.projects, { refreshInterval: 10000 });
  const jobs = useSWR(["editor-jobs", scope], api.jobs, { refreshInterval: 2000 });
  const capabilities = useSWR(["editor-capabilities", scope], api.capabilities, {
    refreshInterval: (data) => (data?.captions.state === "installing" ? 3000 : 15000),
  });
  const sources = assets.data ?? [];
  const selected = doc.clips.find((clip) => clip.id === selectedId);
  const selectedSound = doc.audio_clips?.find((clip) => clip.id === selectedId);
  const selectedAsset = sources.find((asset) => asset.id === selected?.asset_id);
  const count = totalFrames(doc);
  const available = commandAvailability({
    document: doc,
    frame,
    selectedId,
    canUndo: editor.canUndo,
    canRedo: editor.canRedo,
    canSave: editor.state !== "saving" && editor.state !== "conflict",
    blocked: openRequest !== null,
  });
  const fail = useCallback(
    (failure: unknown) => setError(failure instanceof Error ? failure.message : String(failure)),
    [],
  );
  const seek = useCallback((next: number) => {
    setPlaying(false);
    setFrame(next);
  }, []);
  const edit = useCallback(
    (change: (value: EditorDocument) => EditorDocument) => {
      try {
        editor.commit(change);
      } catch (failure) {
        fail(failure);
      }
    },
    [editor.commit, fail],
  );
  useEffect(() => {
    setFrame((current) => Math.max(0, Math.min(current, count - 1)));
  }, [count]);
  useEffect(() => {
    if (
      selectedId &&
      !doc.clips.some((clip) => clip.id === selectedId) &&
      !doc.audio_clips?.some((clip) => clip.id === selectedId)
    )
      setSelectedId(doc.clips[0]?.id ?? doc.audio_clips?.[0]?.id ?? null);
  }, [doc.clips, doc.audio_clips, selectedId]);
  const add = useCallback(
    (asset: Asset) => {
      const next = addClip(doc, asset);
      edit(() => next);
      const last = next.clips.at(-1);
      if (last) setSelectedId(last.id);
      seek(count);
    },
    [doc, edit, seek, count],
  );
  const imports = useMediaImports({
    api,
    scope,
    active,
    document: doc,
    sources,
    maxSourceBytes: capabilities.data?.limits.max_source_bytes,
    refresh: () => Promise.all([assets.mutate(), jobs.mutate()]),
    addVideo: add,
    applyNarration: (next) => {
      edit(() => next);
      setSelectedId(next.audio_clips?.at(-1)?.id ?? null);
      setPlaying(false);
    },
    fail,
  });
  const { upload } = imports;
  useEffect(() => {
    const hasUnfinishedWork = editor.state !== "saved" || upload !== null;
    const guard = (event: BeforeUnloadEvent) => {
      commitFocusedField(workspace.current);
      if (hasUnfinishedWork) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", guard);
    return () => window.removeEventListener("beforeunload", guard);
  }, [editor.state, upload]);
  const importRun = useCallback(
    async (id: string) => {
      setWorking(true);
      setError(null);
      try {
        const asset = await api.importRun(id);
        await assets.mutate();
        imports.placeWhenReady(asset.id);
        setRetryImport(null);
      } catch (failure) {
        fail(failure);
        setRetryImport(id);
      } finally {
        setWorking(false);
      }
    },
    [api, assets.mutate, fail, imports.placeWhenReady],
  );
  function addSound(asset: Asset) {
    try {
      const next = addAudioClip(doc, asset, frame);
      edit(() => next);
      setSelectedId(next.audio_clips?.at(-1)?.id ?? null);
      setPlaying(false);
    } catch (failure) {
      fail(failure);
    }
  }
  useEffect(() => {
    if (!importRunId || consumedImport.current === importRunId) return;
    consumedImport.current = importRunId;
    void importRun(importRunId).finally(() => onImportedRun?.());
  }, [importRunId, importRun, onImportedRun]);
  async function open(id: string, saveFirst = false) {
    const request = ++openSequence.current;
    try {
      const status = await openProject(
        { ...editor.snapshot(), request },
        () => ({ ...editor.snapshot(), request: openSequence.current }),
        async () => (id === "new" ? null : api.project(id)),
        editor.open,
        saveFirst ? editor.save : undefined,
      );
      if (status === "superseded") return;
      if (status === "changed") {
        setOpenRequest(id);
        fail(
          new Error(
            "Your draft changed while opening the project. New edits were retained. Choose how to continue.",
          ),
        );
        return;
      }
      setOpenRequest(null);
      setError(null);
      setSelectedId(null);
      seek(0);
    } catch (failure) {
      if (request === openSequence.current) fail(failure);
    }
  }
  function requestOpen(id: string) {
    if (editor.state !== "saved") {
      openSequence.current++;
      setOpenRequest(id);
    } else void open(id);
  }
  async function startJob(kind: "preview" | "export" | "transcribe", language?: string) {
    setWorking(true);
    setPlaying(false);
    setError(null);
    try {
      const saved = await editor.save();
      const options: Record<string, unknown> = { kind, burn_captions: burnCaptions };
      if (kind === "transcribe") {
        if (!selected) throw new Error("Select an audio clip first.");
        options.clip_id = selected.id;
        if (language?.trim()) options.language = language.trim();
      }
      if (kind === "preview") {
        options.preview_start_frame = frame;
        options.preview_frame_count = Math.min(
          totalFrames(saved.document) - frame,
          Math.round(number(saved.document.canvas.fps) * 5),
        );
      }
      await api.job(saved, options);
      await jobs.mutate();
      await projects.mutate();
    } catch (failure) {
      fail(failure);
    } finally {
      setWorking(false);
    }
  }
  function split() {
    if (!available.split) return;
    try {
      if (selectedSound) {
        edit((value) => splitAudioClip(value, selectedSound.id, frame - selectedSound.start_frame));
        return;
      }
      const active = atFrame(doc, frame);
      if (!selected || active?.clip.id !== selected.id)
        throw new Error("Move the playhead inside the selected clip.");
      edit((value) => splitClip(value, selected.id, active.local));
    } catch (failure) {
      fail(failure);
    }
  }
  function save() {
    if (!available.save) return;
    void editor
      .save()
      .then(() => projects.mutate())
      .catch(fail);
  }
  function duplicate() {
    if (!available.duplicate) return;
    if (selectedSound) edit((value) => duplicateAudioClip(value, selectedSound.id));
    else if (selected) edit((value) => duplicateClip(value, selected.id));
  }
  function remove() {
    if (!available.remove || (!selected && !selectedSound)) return;
    const root = workspace.current?.getRootNode() as Document | ShadowRoot | undefined;
    if (root?.activeElement?.getAttribute("data-editor-shortcuts") === "clip") {
      workspace.current?.querySelector<HTMLElement>("[data-editor-timeline]")?.focus({
        preventScroll: true,
      });
    }
    if (selectedSound) edit((value) => removeAudioClip(value, selectedSound.id));
    else if (selected)
      edit((value) => ({ ...value, clips: value.clips.filter((clip) => clip.id !== selected.id) }));
  }
  function togglePlayback() {
    if (!available.togglePlayback) return;
    if (!playing && frame >= count - 1) setFrame(0);
    setPlaying(!playing);
  }
  const commands: Record<EditorCommand, () => void> = {
    save,
    undo: editor.undo,
    redo: editor.redo,
    togglePlayback,
    stepBackward: () => seek(Math.max(0, frame - 1)),
    stepForward: () => seek(Math.min(count - 1, frame + 1)),
    jumpBackward: () => seek(Math.max(0, frame - 10)),
    jumpForward: () => seek(Math.min(count - 1, frame + 10)),
    first: () => seek(0),
    last: () => seek(Math.max(0, count - 1)),
    split,
    duplicate,
    remove,
  };
  function canvas(change: Partial<EditorDocument["canvas"]>) {
    const next = { ...doc.canvas, ...change };
    if (
      !Number.isInteger(next.width) ||
      !Number.isInteger(next.height) ||
      next.width < 2 ||
      next.height < 2 ||
      next.width % 2 ||
      next.height % 2 ||
      next.width * next.height > 8294400
    ) {
      fail(new Error("Canvas needs even dimensions within 8,294,400 pixels."));
      return;
    }
    if (compare(next.fps, rational(0)) <= 0 || compare(next.fps, rational(60)) > 0) {
      fail(new Error("FPS must be positive and no greater than 60."));
      return;
    }
    edit((value) => ({ ...value, canvas: next }));
  }
  const local = selected
    ? Math.max(
        0,
        Math.min(
          selected.frame_count - 1,
          frame -
            doc.clips
              .slice(
                0,
                doc.clips.findIndex((clip) => clip.id === selected.id),
              )
              .reduce((sum, clip) => sum + clip.frame_count, 0),
        ),
      )
    : 0;
  const seekSelected = (next: number) => {
    if (!selected) return;
    const start = doc.clips
      .slice(
        0,
        doc.clips.findIndex((clip) => clip.id === selected.id),
      )
      .reduce((sum, clip) => sum + clip.frame_count, 0);
    seek(start + Math.max(0, Math.min(selected.frame_count - 1, next)));
  };
  const overrun = narrationOverrunNotice(doc, sources);
  const canImport = !upload && !!capabilities.data?.media.ready;
  const showsNarrationCaptions =
    !!doc.captions?.length && (!selected || !!selectedSound || tab === "captions");
  const apiError = assets.error ?? projects.error ?? jobs.error ?? capabilities.error;
  return (
    <div
      ref={workspace}
      className={s.root}
      onKeyDown={(event) => {
        const target = event.target as HTMLElement;
        if (
          target.closest(
            'input, textarea, select, a, summary, video, audio, [contenteditable]:not([contenteditable="false"]), [role="tab"]',
          ) ||
          target.isContentEditable ||
          (target.closest("button") &&
            target.closest("button")?.getAttribute("data-editor-shortcuts") !== "clip")
        )
          return;
        const surface = target.closest<HTMLElement>("[data-editor-shortcuts]");
        const context = surface?.dataset.editorShortcuts;
        const match = resolveShortcut(
          {
            key: event.key,
            code: event.code,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
            shiftKey: event.shiftKey,
            altKey: event.altKey,
            repeat: event.repeat,
            isComposing: event.nativeEvent.isComposing,
            defaultPrevented: event.defaultPrevented,
            altGraph: event.getModifierState("AltGraph"),
          },
          context === "surface" || context === "clip" ? context : null,
        );
        if (!match) return;
        event.preventDefault();
        if (match.execute && available[match.command]) commands[match.command]();
      }}
    >
      <header className={s.header}>
        <div>
          <p className={s.eyebrow}>Authoring surface · Video finishing</p>
          <h1 className={s.title}>Edit</h1>
        </div>
        {viewSwitch}
      </header>
      <div className={s.toolbar}>
        <div className={s.row}>
          <input
            className={s.titleInput}
            aria-label="Project title"
            value={editor.title}
            maxLength={200}
            onChange={(event) => editor.rename(event.target.value)}
          />
          <span className={s.mono} aria-live="polite">
            {editor.state === "saved"
              ? editor.project
                ? `Saved · r${editor.project.revision}`
                : "New project"
              : editor.state === "saving"
                ? "Saving…"
                : editor.state === "conflict"
                  ? "Save conflict"
                  : editor.state === "failed"
                    ? "Save failed"
                    : "Unsaved changes"}
          </span>
          <Action icon="save" shortcut="save" disabled={!available.save} onClick={save}>
            Save
          </Action>
          <Action
            icon="add"
            disabled={editor.state === "saving"}
            onClick={() => requestOpen("new")}
          >
            New
          </Action>
          <select
            className={s.input}
            style={{ width: 185 }}
            aria-label="Open saved project"
            value=""
            disabled={editor.state === "saving"}
            onChange={(event) => {
              if (event.target.value) requestOpen(event.target.value);
            }}
          >
            <option value="">Open project…</option>
            {(projects.data ?? []).map((project) => (
              <option value={project.id} key={project.id}>
                {project.title} · r{project.revision}
              </option>
            ))}
          </select>
        </div>
        <ShortcutHelp />
        <div className={s.row}>
          <label className={s.small}>
            <input
              type="checkbox"
              className={s.checkbox}
              checked={burnCaptions}
              onChange={(event) => setBurnCaptions(event.target.checked)}
            />{" "}
            Burn captions
          </label>
          <Action
            icon="preview"
            disabled={
              working || !count || !capabilities.data?.media.ready || editor.state === "conflict"
            }
            onClick={() => void startJob("preview")}
          >
            Render preview
          </Action>
          <Action
            icon="movie"
            primary
            disabled={
              working || !count || !capabilities.data?.media.ready || editor.state === "conflict"
            }
            onClick={() => void startJob("export")}
          >
            Export MP4
          </Action>
        </div>
      </div>
      {(error || apiError) && (
        <div className={s.notice} role="alert">
          <div className={s.row}>
            <Icon name="error" />
            <span>{error ?? String(apiError)}</span>
            <Action title="Dismiss editor message" icon="close" onClick={() => setError(null)} />
          </div>
          {retryImport && (
            <Action onClick={() => void importRun(retryImport)}>Retry generated clip import</Action>
          )}
          {apiError && (
            <Action
              onClick={() => {
                void assets.mutate();
                void projects.mutate();
                void jobs.mutate();
                void capabilities.mutate();
              }}
            >
              Retry connection
            </Action>
          )}
        </div>
      )}
      {capabilities.data && !capabilities.data.media.ready && (
        <div className={s.notice}>
          Media tools unavailable: {capabilities.data.media.missing.join(", ")}. Editing drafts
          remains available. Install the required media tools on the host before importing or
          rendering.
        </div>
      )}
      {editor.error && (
        <div className={s.notice} role="alert">
          <span>{editor.error} Your local draft is retained.</span>
          <div className={s.row}>
            {editor.state !== "conflict" && (
              <Action
                onClick={() => {
                  void editor.save().catch(fail);
                }}
              >
                Retry save
              </Action>
            )}
            <Action
              onClick={() => {
                void editor
                  .copy()
                  .then(() => projects.mutate())
                  .catch(fail);
              }}
            >
              Save as copy
            </Action>
            {editor.project && (
              <Action onClick={() => setOpenRequest(editor.project?.id ?? null)}>
                Reload server revision
              </Action>
            )}
          </div>
        </div>
      )}
      {openRequest && (
        <div className={s.notice}>
          <p className={s.small}>
            Opening another revision replaces this local draft. Save it first, or explicitly discard
            it.
          </p>
          <div className={s.row}>
            <Action
              primary
              disabled={editor.state === "conflict"}
              onClick={() => {
                void open(openRequest, true);
              }}
            >
              Save and open
            </Action>
            <Action onClick={() => void open(openRequest)}>Discard local changes and open</Action>
            <Action
              onClick={() => {
                openSequence.current++;
                setOpenRequest(null);
              }}
            >
              Keep editing
            </Action>
          </div>
        </div>
      )}
      {imports.handoff && (
        <NarrationReady
          handoff={imports.handoff}
          preparing={imports.isPreparingNarration}
          disabled={!canImport || openRequest !== null}
          onImport={imports.importHandoff}
          onDismiss={imports.dismissHandoff}
        />
      )}
      {imports.message && (
        <output className={s.notice}>
          <div className={s.row}>
            <span>{imports.message}</span>
            <Action title="Dismiss message" icon="close" onClick={imports.dismissMessage} />
          </div>
        </output>
      )}
      {overrun && (
        <output className={s.notice}>{overrun}. The export stops where the video ends.</output>
      )}
      <main className={s.layout}>
        <aside className={`${s.card} ${s.stack}`} aria-label="Source library">
          <div>
            <p className={s.eyebrow}>Immutable sources</p>
            <h2 className={s.heading}>Library</h2>
          </div>
          <Field label="Import video or audio">
            <input
              className={s.input}
              type="file"
              accept="video/mp4,video/quicktime,video/webm,audio/mpeg,audio/wav,audio/mp4,audio/flac,audio/ogg,.mp4,.mov,.webm,.mp3,.wav,.m4a,.flac,.ogg"
              multiple
              disabled={!canImport}
              onChange={(event) => {
                if (event.target.files?.length) void imports.uploadFiles(event.target.files);
                event.target.value = "";
              }}
            />
          </Field>
          <NarrationFile disabled={!canImport} onFile={imports.importNarrationFile} />
          {imports.interrupted && (
            <output className={s.small}>
              The upload of {imports.interrupted} was interrupted. Import the same source again to
              continue it.
            </output>
          )}
          {upload && (
            <div className={s.stack}>
              <span className={s.small}>
                {upload.name} · {Math.round(upload.percent)}%
              </span>
              <progress
                className={s.progress}
                aria-label="Upload progress"
                value={upload.percent}
                max={100}
              />
              <Action onClick={() => imports.pauseUpload()}>Pause upload</Action>
            </div>
          )}
          <p className={s.small}>
            SDR MP4/MOV/WebM video or MP3/WAV/M4A/FLAC/Ogg audio. Choose the same file to resume or retry
            preparation. Completed files reuse the existing source.
          </p>
          <Field label="Completed generation run">
            <input
              className={s.input}
              placeholder="Run ID"
              value={runId}
              onChange={(event) => setRunId(event.target.value)}
            />
          </Field>
          <Action
            icon="add_to_queue"
            disabled={working || !runId.trim() || !capabilities.data?.media.ready}
            onClick={() => void importRun(runId.trim())}
          >
            Import generation
          </Action>
          {!sources.length && (
            <p className={s.small}>
              Sources appear after probing. Generation history and original files stay independent
              of your edit.
            </p>
          )}
          {sources.map((asset) => (
            <div className={s.asset} key={asset.id}>
              <span className={`${s.heading} ${s.truncated}`} title={asset.name}>
                {asset.name}
              </span>
              <span className={s.mono}>
                {asset.status === "ready"
                  ? `${asset.kind === "audio" ? "Audio" : `${asset.width}×${asset.height}`} · ${secondsLabel(asset.duration)} s`
                  : asset.status}
              </span>
              {asset.error && <p className={s.small}>{asset.error}</p>}
              {asset.kind !== "audio" && (
                <Action
                  icon="add"
                  disabled={asset.status !== "ready"}
                  onClick={() => {
                    try {
                      add(asset);
                    } catch (failure) {
                      fail(failure);
                    }
                  }}
                >
                  Add to timeline
                </Action>
              )}
              {asset.narration && (
                <Action
                  icon="subtitles"
                  disabled={asset.status !== "ready" || (doc.audio_clips?.length ?? 0) >= 32}
                  onClick={() => imports.addNarration(asset)}
                >
                  Add narration with captions
                </Action>
              )}
              {asset.has_audio && (
                <Action
                  icon="audio_file"
                  disabled={
                    asset.status !== "ready" || !count || (doc.audio_clips?.length ?? 0) >= 32
                  }
                  onClick={() => addSound(asset)}
                >
                  Add sound at playhead
                </Action>
              )}
            </div>
          ))}
          <div className={`${s.stack} ${s.divider}`}>
            <h3 className={s.heading}>Canvas</h3>
            <div className={s.fieldGrid}>
              <Numeric
                label="Width"
                value={doc.canvas.width}
                min={2}
                max={7680}
                step={2}
                onCommit={(value) => canvas({ width: Number(value) })}
              />
              <Numeric
                label="Height"
                value={doc.canvas.height}
                min={2}
                max={7680}
                step={2}
                onCommit={(value) => canvas({ height: Number(value) })}
              />
            </div>
            <Numeric
              label="FPS (n/d)"
              value={`${doc.canvas.fps.n}/${doc.canvas.fps.d}`}
              onCommit={(value) => {
                try {
                  canvas({ fps: decimal(value) });
                } catch (failure) {
                  fail(failure);
                }
              }}
            />
            <p className={s.small}>
              Changing FPS preserves clip frame counts and changes their output duration. Save
              validation checks source bounds.
            </p>
          </div>
        </aside>
        <Preview
          document={doc}
          assets={sources}
          frame={frame}
          setFrame={setFrame}
          playing={playing}
          setPlaying={setPlaying}
          togglePlayback={togglePlayback}
          first={commands.first}
          previous={commands.stepBackward}
          next={commands.stepForward}
          available={available}
          mediaUrl={(asset) =>
            scopedUrl(
              asset.media_url || api.url(`/assets/${encodeURIComponent(asset.id)}/media`),
              deploymentId,
            )
          }
        />
        <aside className={`${s.inspector} ${s.stack}`} aria-label="Clip inspector">
          {!selectedSound && (
            <div className={s.tabBar} role="tablist" aria-label="Inspector section">
              {(["clip", "finishing", "captions"] as const).map((name) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === name}
                  className={tab === name ? s.selected : s.button}
                  key={name}
                  onClick={() => setTab(name)}
                >
                  {name.charAt(0).toUpperCase() + name.slice(1)}
                </button>
              ))}
            </div>
          )}
          {selectedSound ? (
            <AudioEditor
              key={selectedSound.id}
              document={doc}
              clip={selectedSound}
              asset={sources.find((asset) => asset.id === selectedSound.asset_id)}
              frame={frame}
              edit={edit}
              seek={seek}
              fail={fail}
            />
          ) : !selected ? (
            <div className={s.empty}>Select a video or sound clip in the timeline to edit it.</div>
          ) : (
            <div role="tabpanel" className={s.stack}>
              <span className={s.mono}>
                Clip frame {local} / {selected.frame_count - 1}
              </span>
              {tab === "clip" && (
                <ClipInspector
                  key={selected.id}
                  document={doc}
                  clip={selected}
                  asset={selectedAsset}
                  edit={edit}
                  fail={fail}
                />
              )}
              {tab === "finishing" && (
                <Finishing
                  document={doc}
                  clip={selected}
                  localFrame={local}
                  edit={edit}
                  seek={seekSelected}
                />
              )}
              {tab === "captions" && (
                <Captions
                  document={doc}
                  clip={selected}
                  asset={selectedAsset}
                  localFrame={local}
                  edit={edit}
                  seek={seekSelected}
                  status={capabilities.data?.captions}
                  install={() => {
                    setWorking(true);
                    void api
                      .install()
                      .then(() => capabilities.mutate())
                      .catch(fail)
                      .finally(() => setWorking(false));
                  }}
                  transcribe={(language) => void startJob("transcribe", language)}
                  busy={working}
                  fail={fail}
                />
              )}
            </div>
          )}
          {showsNarrationCaptions && (
            <NarrationCaptions document={doc} edit={edit} seek={seek} fail={fail} />
          )}
        </aside>
        <Timeline
          document={doc}
          assets={sources}
          selectedId={selectedId}
          select={setSelectedId}
          frame={frame}
          seek={seek}
          edit={edit}
          split={split}
          duplicate={duplicate}
          remove={remove}
          undo={editor.undo}
          redo={editor.redo}
          available={available}
        />
      </main>
      <Jobs
        jobs={jobs.data ?? []}
        api={api}
        project={editor.project}
        document={doc}
        assets={sources}
        edit={edit}
        refresh={() => {
          void jobs.mutate();
        }}
        fail={fail}
      />
    </div>
  );
}
