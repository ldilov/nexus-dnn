import { useState } from "react";
import { Action, Field } from "./controls";
import { timelineGeometry } from "./timeline_geometry";
import * as s from "./editor.css";
import { moveClip, totalFrames, visibleCues } from "./model";
import type { EditorCommand } from "./shortcuts";
import { div, floor, frameLabel, max, mul, sub } from "./time";
import type { Asset, EditorDocument } from "./types";

const HIDDEN_LANE_OPACITY = 0.4;

export function Timeline({
  document: doc,
  assets,
  selectedId,
  select,
  frame,
  seek,
  edit,
  split,
  duplicate,
  remove,
  undo,
  redo,
  available,
}: {
  document: EditorDocument;
  assets: Asset[];
  selectedId: string | null;
  select: (id: string) => void;
  frame: number;
  seek: (frame: number) => void;
  edit: (change: (document: EditorDocument) => EditorDocument) => void;
  split: () => void;
  duplicate: () => void;
  remove: () => void;
  undo: () => void;
  redo: () => void;
  available: Record<EditorCommand, boolean>;
}) {
  const [scale, setScale] = useState(2);
  const [snap, setSnap] = useState(true);
  const count = totalFrames(doc);
  const { positions, width, toPixel, toFrame } = timelineGeometry(doc, scale);
  const playheadLeft = toPixel(frame);
  function pointerSeek(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    const element = event.currentTarget;
    element.focus({ preventScroll: true });
    element.setPointerCapture(event.pointerId);
    function update(clientX: number) {
      const x = clientX - element.getBoundingClientRect().left;
      let next = toFrame(x);
      if (snap) {
        const boundaries = [...positions.map((position) => position.start), count - 1];
        const nearest = boundaries.find((value) => Math.abs(value - next) * scale <= 6);
        if (nearest !== undefined) next = nearest;
      }
      seek(Math.max(0, Math.min(count - 1, next)));
    }
    update(event.clientX);
    element.onpointermove = (move) => update(move.clientX);
    element.onpointerup = () => {
      element.onpointermove = null;
      element.onpointerup = null;
    };
    element.onpointercancel = () => {
      element.onpointermove = null;
      element.onpointerup = null;
    };
  }
  return (
    <section
      className={s.timelineCard}
      aria-label="Clip timeline"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: This region accepts editing keyboard commands.
      tabIndex={0}
      data-editor-shortcuts="surface"
      data-editor-timeline=""
      onPointerDown={(event) => {
        const target = event.target as HTMLElement;
        if (target.closest("button, input, select, textarea, a")) return;
        if (target.closest("[data-editor-shortcuts]") === event.currentTarget)
          event.currentTarget.focus({ preventScroll: true });
      }}
    >
      <div className={s.row}>
        <h2 className={s.heading}>Timeline</h2>
        <span className={s.mono}>
          {count} frames · {doc.clips.length} video · {doc.audio_clips?.length ?? 0} sound
        </span>
        <Action
          icon="undo"
          title="Undo"
          shortcut="undo"
          disabled={!available.undo}
          onClick={undo}
        />
        <Action
          icon="redo"
          title="Redo"
          shortcut="redo"
          disabled={!available.redo}
          onClick={redo}
        />
        <Action icon="content_cut" shortcut="split" disabled={!available.split} onClick={split}>
          Split at playhead
        </Action>
        <Action
          icon="content_copy"
          title="Duplicate selected clip"
          shortcut="duplicate"
          disabled={!available.duplicate}
          onClick={duplicate}
        />
        <Action
          icon="delete"
          title="Delete selected clip"
          shortcut="remove"
          disabled={!available.remove}
          onClick={remove}
        />
        <Field label="Timeline zoom">
          <input
            className={s.range}
            aria-label="Timeline zoom"
            type="range"
            min={0.5}
            max={10}
            step={0.5}
            value={scale}
            onChange={(event) => setScale(Number(event.target.value))}
          />
        </Field>
        <label className={s.small}>
          <input
            className={s.checkbox}
            type="checkbox"
            checked={snap}
            onChange={(event) => setSnap(event.target.checked)}
          />{" "}
          Snap
        </label>
      </div>
      {!count && !doc.audio_clips?.length ? (
        <div className={s.empty}>
          Add video, then place sounds from the library at the playhead.
        </div>
      ) : (
        <div className={s.timelineScroll}>
          <div style={{ width }}>
            <div
              role="slider"
              tabIndex={0}
              aria-label="Timeline ruler"
              aria-valuemin={0}
              aria-valuemax={Math.max(0, count - 1)}
              aria-disabled={!count}
              aria-valuenow={frame}
              data-editor-shortcuts="surface"
              className={s.mono}
              style={{ height: 26, position: "relative", touchAction: "none", cursor: "crosshair" }}
              onPointerDown={pointerSeek}
            >
              <span>00:00.000</span>
              <span style={{ position: "absolute", right: 0 }}>
                {frameLabel(count, doc.canvas.fps)}
              </span>
              <span className={s.playhead} style={{ left: playheadLeft }} />
            </div>
            <div className={s.timeline}>
              {positions.map(({ clip, start, width: clipWidth }) => (
                <button
                  type="button"
                  data-editor-shortcuts="clip"
                  key={clip.id}
                  className={s.timelineClip}
                  aria-pressed={selectedId === clip.id}
                  aria-label={`Select ${assets.find((asset) => asset.id === clip.asset_id)?.name ?? "clip"}, ${clip.frame_count} frames`}
                  style={{ width: clipWidth }}
                  draggable
                  onDragStart={(event) => {
                    event.dataTransfer.setData("text/x-ltx-clip", clip.id);
                    event.dataTransfer.effectAllowed = "move";
                  }}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault();
                    const id = event.dataTransfer.getData("text/x-ltx-clip");
                    const from = doc.clips.findIndex((value) => value.id === id);
                    const to = doc.clips.findIndex((value) => value.id === clip.id);
                    if (from >= 0) edit((value) => moveClip(value, id, to - from));
                  }}
                  onClick={() => {
                    select(clip.id);
                    seek(start);
                  }}
                >
                  <span className={s.truncated}>
                    {assets.find((asset) => asset.id === clip.asset_id)?.name ??
                      "Source unavailable"}
                  </span>
                  <span className={s.mono}>{clip.frame_count} fr</span>
                </button>
              ))}
              <span className={s.playhead} style={{ left: playheadLeft }} />
            </div>
            <div className={s.captionLane} aria-label="Caption lane">
              {positions.flatMap(({ clip, start, left, unit }) =>
                visibleCues(clip, doc.canvas.fps).map((cue) => {
                  const local = floor(
                    mul(div(sub(cue.start, clip.source_start), clip.speed), doc.canvas.fps),
                  );
                  const duration = floor(
                    mul(div(sub(max(cue.end, cue.start), cue.start), clip.speed), doc.canvas.fps),
                  );
                  return (
                    <button
                      type="button"
                      key={`${clip.id}:${cue.id}`}
                      className={s.cueBlock}
                      style={{ left: left + local * unit, width: Math.max(8, duration * unit) }}
                      title={cue.text}
                      onClick={() => {
                        select(clip.id);
                        seek(start + local);
                      }}
                    >
                      {cue.text}
                    </button>
                  );
                }),
              )}
            </div>
            {!!doc.captions?.length && (
              <div
                className={s.captionLane}
                aria-label="Narration caption lane"
                style={{ opacity: doc.captions_hidden ? HIDDEN_LANE_OPACITY : 1 }}
              >
                {doc.captions
                  .map((cue) => ({ cue, start: floor(mul(cue.start, doc.canvas.fps)) }))
                  .filter(({ start }) => start < count)
                  .map(({ cue, start }) => {
                    const left = toPixel(start);
                    const stop = toPixel(floor(mul(cue.end, doc.canvas.fps)));
                    return (
                      <button
                        type="button"
                        key={cue.id}
                        className={s.cueBlock}
                        style={{ left, width: Math.max(8, stop - left) }}
                        title={cue.text}
                        onClick={() => seek(start)}
                      >
                        {cue.text}
                      </button>
                    );
                  })}
              </div>
            )}
            {doc.audio_clips?.map((sound, index) => {
              const start = Math.min(sound.start_frame, Math.max(0, count - 1));
              const left = toPixel(start);
              const stop = toPixel(Math.min(count, sound.start_frame + sound.frame_count));
              const name =
                assets.find((asset) => asset.id === sound.asset_id)?.name ?? "Source unavailable";
              return (
                <div className={s.audioLane} key={sound.id} aria-label={`Sound lane ${index + 1}`}>
                  <button
                    type="button"
                    data-editor-shortcuts="clip"
                    className={s.audioClip}
                    aria-pressed={selectedId === sound.id}
                    aria-label={`Select sound ${index + 1}: ${name}${sound.muted ? ", muted" : ""}`}
                    style={{ left, width: Math.max(24, stop - left) }}
                    onClick={() => {
                      select(sound.id);
                      seek(start);
                    }}
                  >
                    {sound.muted ? "Muted" : `Sound ${index + 1}`} · {name}
                    {sound.start_frame >= count ? " · Outside video" : ""}
                  </button>
                  <span className={s.playhead} style={{ left: playheadLeft }} />
                </div>
              );
            })}
          </div>
        </div>
      )}
      <p className={s.small}>
        Drag clips to reorder. Use clip controls for precise trim and ordering. Scrub the ruler, or
        use the frame field and arrow keys. Sound positions stay fixed when video clips move.
      </p>
    </section>
  );
}
