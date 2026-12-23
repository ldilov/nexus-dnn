import { useState } from "react";
import { Action, Field, Numeric, downloadText } from "./controls";
import * as s from "./editor.css";
import { changeCaptions, clipEnd, outputFrame, sourceAt, uid, visibleCues } from "./model";
import { type SubtitleTiming, exportSubtitles, parseSubtitles } from "./subtitles";
import {
  add,
  compare,
  decimal,
  div,
  max,
  min,
  mul,
  number,
  rational,
  secondsLabel,
  sub,
} from "./time";
import type { Asset, CaptionStatus, Clip, Cue, EditorDocument } from "./types";

type Edit = (change: (doc: EditorDocument) => EditorDocument) => void;
export function Captions({
  document: doc,
  clip,
  asset,
  localFrame,
  edit,
  seek,
  status,
  install,
  transcribe,
  busy,
  fail,
}: {
  document: EditorDocument;
  clip: Clip;
  asset: Asset | undefined;
  localFrame: number;
  edit: Edit;
  seek: (local: number) => void;
  status: CaptionStatus | undefined;
  install: () => void;
  transcribe: (language: string) => void;
  busy: boolean;
  fail: (error: unknown) => void;
}) {
  const [language, setLanguage] = useState("");
  const [replaceImport, setReplaceImport] = useState(false);
  const [timing, setTiming] = useState<SubtitleTiming>("source");
  const [importReview, setImportReview] = useState<{
    clip: Clip;
    fps: EditorDocument["canvas"]["fps"];
    cues: Cue[];
    name: string;
    timing: SubtitleTiming;
  } | null>(null);
  const cues = visibleCues(clip, doc.canvas.fps);
  function update(cue: Cue, changes: Partial<Cue>) {
    const original = clip.captions.find((value) => value.id === cue.id) ?? cue;
    const next = { ...original, ...changes };
    if (
      compare(next.start, rational(0)) < 0 ||
      compare(next.start, next.end) >= 0 ||
      (asset && compare(next.end, asset.duration) > 0)
    ) {
      fail(new Error("Caption timing must be ordered and inside the source duration."));
      return;
    }
    edit((value) =>
      changeCaptions(value, clip.id, (captions) =>
        captions.map((original) => (original.id === cue.id ? next : original)),
      ),
    );
  }
  function sourceFromLocal(text: string) {
    return add(clip.source_start, mul(decimal(text), clip.speed));
  }
  const localSeconds = (value: Cue["start"]) =>
    Number(number(div(sub(value, clip.source_start), clip.speed)).toFixed(3));
  async function importFile(file: File) {
    try {
      if (file.size > 2 * 1024 * 1024) throw new Error("Subtitle import is limited to 2 MiB.");
      const imported = parseSubtitles(await file.text(), clip, doc.canvas.fps, timing);
      setImportReview({ clip, fps: doc.canvas.fps, cues: imported, name: file.name, timing });
    } catch (error) {
      fail(error);
    }
  }
  function applyImport() {
    if (!importReview) return;
    try {
      const target = importReview.clip;
      if (
        target.id !== clip.id ||
        target.asset_id !== clip.asset_id ||
        compare(target.source_start, clip.source_start) !== 0 ||
        target.frame_count !== clip.frame_count ||
        compare(importReview.fps, doc.canvas.fps) !== 0 ||
        compare(target.speed, clip.speed) !== 0
      )
        throw new Error(
          "The selected clip changed after subtitle preview. Import again to review the new timing.",
        );
      const next = changeCaptions(doc, clip.id, (captions) =>
        replaceImport ? importReview.cues : [...captions, ...importReview.cues],
      );
      edit(() => next);
      setImportReview(null);
    } catch (error) {
      fail(error);
    }
  }
  function addCue() {
    const start = sourceAt(
      clip,
      Math.max(0, Math.min(clip.frame_count - 1, localFrame)),
      doc.canvas.fps,
    );
    const end = min(clipEnd(clip, doc.canvas.fps), add(start, mul(rational(2), clip.speed)));
    edit((value) =>
      changeCaptions(value, clip.id, (captions) => [
        ...captions,
        { id: uid(), start, end, text: "New caption" },
      ]),
    );
  }
  function split(cue: Cue) {
    const point = sourceAt(clip, localFrame, doc.canvas.fps);
    if (compare(point, cue.start) <= 0 || compare(point, cue.end) >= 0) {
      fail(new Error("Move the playhead inside this caption before splitting."));
      return;
    }
    edit((value) =>
      changeCaptions(value, clip.id, (captions) =>
        captions.flatMap((entry) =>
          entry.id !== cue.id
            ? [entry]
            : [
                { ...entry, end: point },
                { ...entry, id: uid(), start: point },
              ],
        ),
      ),
    );
  }
  function merge(cue: Cue, next: Cue | undefined) {
    if (!next) return;
    const originalNext = clip.captions.find((entry) => entry.id === next.id) ?? next;
    edit((value) =>
      changeCaptions(value, clip.id, (captions) =>
        captions.flatMap((entry) =>
          entry.id === next.id
            ? []
            : entry.id === cue.id
              ? [
                  {
                    ...entry,
                    end: max(entry.end, originalNext.end),
                    text: `${entry.text}\n${originalNext.text}`,
                  },
                ]
              : [entry],
        ),
      ),
    );
  }
  return (
    <div className={s.stack}>
      <section className={s.stack} aria-label="Automatic captions">
        <h3 className={s.heading}>Automatic captions</h3>
        <span className={s.mono}>
          {status?.state.replaceAll("_", " ") ?? "Checking setup"} · {status?.model ?? "—"}
        </span>
        {status?.error && (
          <p className={s.small} role="alert">
            {status.error}
          </p>
        )}
        {status?.state !== "ready" && (
          <Action
            icon="download"
            disabled={!status || status.state === "installing" || busy}
            onClick={install}
          >
            Set up CPU captions
          </Action>
        )}
        {status?.state !== "ready" && (
          <p className={s.small}>
            Setup downloads a separate CPU speech model. Manual captions and subtitle import are
            available now.
          </p>
        )}
        <Field label="Speech language">
          <input
            className={s.input}
            placeholder="Detect automatically, or en / bg / …"
            value={language}
            maxLength={16}
            onChange={(event) => setLanguage(event.target.value)}
          />
        </Field>
        <Action
          icon="closed_caption"
          disabled={busy || status?.state !== "ready" || !asset?.has_audio}
          onClick={() => transcribe(language)}
        >
          Transcribe selected clip
        </Action>
        {!asset?.has_audio && <p className={s.small}>This source has no audio stream.</p>}
      </section>
      <div className={`${s.stack} ${s.divider}`}>
        <h3 className={s.heading}>Subtitle files</h3>
        <Field label="Subtitle timing">
          <select
            className={s.input}
            value={timing}
            onChange={(event) => {
              setTiming(event.target.value as SubtitleTiming);
              setImportReview(null);
            }}
          >
            <option value="source">Original source times</option>
            <option value="clip_local">Clip-local output times</option>
          </select>
        </Field>
        <Field label="Import SRT or VTT">
          <input
            className={s.input}
            type="file"
            accept=".srt,.vtt,text/vtt,application/x-subrip"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void importFile(file);
              event.target.value = "";
            }}
          />
        </Field>
        <label className={s.small}>
          <input
            className={s.checkbox}
            type="checkbox"
            checked={replaceImport}
            onChange={(event) => setReplaceImport(event.target.checked)}
          />{" "}
          Replace this clip's captions on import
        </label>
        <p className={s.small}>
          Source mode uses the original footage's timestamps. Clip-local mode starts at this clip's
          in point and accounts for playback speed. Review mapped cues before applying.
        </p>
        {importReview && (
          <div className={s.notice}>
            <h3 className={s.heading}>Review {importReview.name}</h3>
            <p className={s.small}>
              {importReview.cues.length} cues ·{" "}
              {importReview.timing === "source"
                ? "Original source times"
                : "Clip-local output times"}
              . Values below are mapped source seconds.
            </p>
            <div className={s.stack}>
              {importReview.cues.map((cue) => (
                <p className={s.small} key={cue.id}>
                  <span className={s.mono}>
                    {secondsLabel(cue.start)}–{secondsLabel(cue.end)}
                  </span>{" "}
                  {cue.text}
                </p>
              ))}
            </div>
            <div className={s.row}>
              <Action primary onClick={applyImport}>
                Apply subtitle import
              </Action>
              <Action onClick={() => setImportReview(null)}>Cancel import</Action>
            </div>
          </div>
        )}
        <div className={s.row}>
          <Action
            onClick={() =>
              downloadText(
                exportSubtitles(doc, "srt"),
                "captions.srt",
                "application/x-subrip;charset=utf-8",
              )
            }
          >
            Export SRT
          </Action>
          <Action
            onClick={() =>
              downloadText(exportSubtitles(doc, "vtt"), "captions.vtt", "text/vtt;charset=utf-8")
            }
          >
            Export VTT
          </Action>
        </div>
      </div>
      <div className={`${s.stack} ${s.divider}`}>
        <div className={s.row}>
          <h3 className={s.heading}>Captions · {cues.length}</h3>
          <Action icon="add" primary onClick={addCue}>
            Add at playhead
          </Action>
        </div>
        <p className={s.small}>
          Start and end below are clip-local output seconds. Enter inserts a line break. Captions
          must not overlap.
        </p>
        {cues.map((cue, index) => (
          <div className={s.cueEditor} key={cue.id}>
            <div className={s.fieldGrid}>
              <Numeric
                label="Caption start"
                value={localSeconds(cue.start)}
                onCommit={(text) => {
                  try {
                    update(cue, { start: sourceFromLocal(text) });
                  } catch (error) {
                    fail(error);
                  }
                }}
              />
              <Numeric
                label="Caption end"
                value={localSeconds(cue.end)}
                onCommit={(text) => {
                  try {
                    update(cue, { end: sourceFromLocal(text) });
                  } catch (error) {
                    fail(error);
                  }
                }}
              />
            </div>
            <Field label={`Caption ${index + 1} text`}>
              <textarea
                className={s.input}
                rows={2}
                defaultValue={cue.text}
                key={cue.text}
                onBlur={(event) => {
                  if (event.target.value !== cue.text) update(cue, { text: event.target.value });
                }}
              />
            </Field>
            <div className={s.row}>
              <Action
                icon="my_location"
                title="Seek to caption"
                onClick={() => seek(Math.max(0, outputFrame(clip, cue.start, doc.canvas.fps)))}
              />
              <Action
                icon="content_cut"
                title="Split caption at playhead"
                onClick={() => split(cue)}
              />
              <Action
                icon="merge"
                title="Merge with next caption"
                disabled={index === cues.length - 1}
                onClick={() => merge(cue, cues[index + 1])}
              />
              <Action
                icon="delete"
                title="Delete caption"
                onClick={() =>
                  edit((value) =>
                    changeCaptions(value, clip.id, (captions) =>
                      captions.filter((entry) => entry.id !== cue.id),
                    ),
                  )
                }
              />
            </div>
          </div>
        ))}
      </div>
      <div className={`${s.stack} ${s.divider}`}>
        <h3 className={s.heading}>Caption style</h3>
        <div className={s.fieldGrid}>
          <Numeric
            label="Size (canvas pixels)"
            value={doc.caption_style.size}
            min={12}
            max={200}
            onCommit={(text) => {
              const size = Number(text);
              if (!Number.isFinite(size) || size < 12 || size > 200) {
                fail(new Error("Caption size must be 12–200 pixels."));
                return;
              }
              edit((value) => ({ ...value, caption_style: { ...value.caption_style, size } }));
            }}
          />
          <Field label="Color">
            <input
              className={s.input}
              type="color"
              value={doc.caption_style.color}
              onChange={(event) =>
                edit((value) => ({
                  ...value,
                  caption_style: { ...value.caption_style, color: event.target.value },
                }))
              }
            />
          </Field>
        </div>
        <Field label="Position">
          <select
            className={s.input}
            value={doc.caption_style.position}
            onChange={(event) =>
              edit((value) => ({
                ...value,
                caption_style: {
                  ...value.caption_style,
                  position: event.target.value as "bottom" | "center" | "top",
                },
              }))
            }
          >
            <option value="bottom">Bottom</option>
            <option value="center">Center</option>
            <option value="top">Top</option>
          </select>
        </Field>
        {(["outline", "background"] as const).map((name) => (
          <label className={s.small} key={name}>
            <input
              className={s.checkbox}
              type="checkbox"
              checked={doc.caption_style[name]}
              onChange={(event) =>
                edit((value) => ({
                  ...value,
                  caption_style: { ...value.caption_style, [name]: event.target.checked },
                }))
              }
            />{" "}
            {name === "outline" ? "Outline" : "Black background"}
          </label>
        ))}
      </div>
    </div>
  );
}
