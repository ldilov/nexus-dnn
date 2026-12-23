import { useEffect, useState } from "react";
import { Action, Field, Numeric } from "./controls";
import * as s from "./editor.css";
import {
  adjacentKey,
  changeClip,
  clipEnd,
  defaults,
  deleteKey,
  evaluate,
  fadeKeys,
  moveClip,
  outputFrame,
  putKey,
  ranges,
  selectedKey,
  setSpeed,
  sourceAt,
  trimClip,
  uid,
} from "./model";
import { add, compare, decimal, div, floor, mul, number, rational, sub } from "./time";
import type { Asset, Clip, EditorDocument, Interpolation, Key, Property, Rational } from "./types";

type Edit = (change: (doc: EditorDocument) => EditorDocument) => void;
export function ClipInspector({
  document: doc,
  clip,
  asset,
  edit,
  fail,
}: {
  document: EditorDocument;
  clip: Clip;
  asset: Asset | undefined;
  edit: Edit;
  fail: (error: unknown) => void;
}) {
  const [start, setStart] = useState(`${clip.source_start.n}/${clip.source_start.d}`);
  const [frames, setFrames] = useState(String(clip.frame_count));
  const [end, setEnd] = useState(
    `${clipEnd(clip, doc.canvas.fps).n}/${clipEnd(clip, doc.canvas.fps).d}`,
  );
  const [useEnd, setUseEnd] = useState(false);
  const { n: startN, d: startD } = clip.source_start;
  const { n: speedN, d: speedD } = clip.speed;
  const { n: fpsN, d: fpsD } = doc.canvas.fps;
  const frameCount = clip.frame_count;
  useEffect(() => {
    setStart(`${startN}/${startD}`);
    setFrames(String(frameCount));
    const stop = add(
      rational(startN, startD),
      mul(div(rational(frameCount), rational(fpsN, fpsD)), rational(speedN, speedD)),
    );
    setEnd(`${stop.n}/${stop.d}`);
    setUseEnd(false);
  }, [startN, startD, speedN, speedD, fpsN, fpsD, frameCount]);
  function apply() {
    try {
      const source = decimal(start);
      const count = useEnd
        ? floor(mul(div(sub(decimal(end), source), clip.speed), doc.canvas.fps))
        : Number(frames);
      const next = trimClip(doc, clip.id, source, count);
      const changed = next.clips.find((value) => value.id === clip.id);
      if (changed && asset && compare(clipEnd(changed, doc.canvas.fps), asset.duration) > 0)
        throw new Error("Trim extends beyond the registered source duration.");
      edit(() => next);
    } catch (error) {
      fail(error);
    }
  }
  return (
    <div className={s.stack}>
      <div>
        <h3 className={s.heading}>{asset?.name ?? "Source unavailable"}</h3>
        <p className={s.small}>Source times accept exact n/d fractions or decimal seconds.</p>
      </div>
      <div className={s.fieldGrid}>
        <Field label="Source in (seconds)">
          <input
            className={`${s.input} ${s.mono}`}
            value={start}
            onChange={(event) => setStart(event.target.value)}
          />
        </Field>
        <Field label="Output frames">
          <input
            className={`${s.input} ${s.mono}`}
            type="number"
            min={1}
            step={1}
            value={frames}
            onChange={(event) => {
              setFrames(event.target.value);
              setUseEnd(false);
            }}
          />
        </Field>
      </div>
      <Field label="Source out (exclusive seconds)">
        <input
          className={`${s.input} ${s.mono}`}
          value={end}
          onChange={(event) => {
            setEnd(event.target.value);
            setUseEnd(true);
          }}
        />
      </Field>
      <Action icon="crop" primary onClick={apply}>
        Apply trim
      </Action>
      <label className={s.small}>
        <input
          className={s.checkbox}
          type="checkbox"
          checked={clip.muted ?? false}
          disabled={!asset?.has_audio}
          onChange={(event) => {
            const muted = event.target.checked;
            edit((value) => changeClip(value, clip.id, (item) => ({ ...item, muted })));
          }}
        />{" "}
        Mute original audio
      </label>
      <Numeric
        label="Speed (0.25–4×)"
        value={number(clip.speed)}
        min={0.25}
        max={4}
        step={0.05}
        onCommit={(value) => {
          try {
            edit((valueDoc) => setSpeed(valueDoc, clip.id, decimal(value)));
          } catch (error) {
            fail(error);
          }
        }}
      />
      <Field label="Canvas fit">
        <select
          className={s.input}
          value={clip.fit}
          onChange={(event) =>
            edit((value) =>
              changeClip(value, clip.id, (item) => ({
                ...item,
                fit: event.target.value as "fit" | "fill",
              })),
            )
          }
        >
          <option value="fit">Fit with black canvas</option>
          <option value="fill">Fill and crop</option>
        </select>
      </Field>
      <div className={s.row}>
        <Action
          icon="arrow_back"
          disabled={doc.clips[0]?.id === clip.id}
          onClick={() => edit((value) => moveClip(value, clip.id, -1))}
        >
          Move earlier
        </Action>
        <Action
          icon="arrow_forward"
          disabled={doc.clips.at(-1)?.id === clip.id}
          onClick={() => edit((value) => moveClip(value, clip.id, 1))}
        >
          Move later
        </Action>
      </div>
      <p className={s.small}>
        Original audio follows trim and speed. Server exports preserve pitch. Keys and captions
        retain original source timing.
      </p>
    </div>
  );
}

function PropertyControl({
  property,
  clip,
  time,
  edit,
  interpolation,
}: {
  property: Property;
  clip: Clip;
  time: Rational;
  edit: Edit;
  interpolation: Interpolation;
}) {
  const value = evaluate(clip, property, time);
  const [draft, setDraft] = useState(value);
  useEffect(() => {
    setDraft(value);
  }, [value]);
  const [low, high, step] = ranges[property];
  const key = clip.curves[property]?.find((item) => compare(item.time, time) === 0);
  const title = {
    x: "Horizontal framing",
    y: "Vertical framing",
    zoom: "Zoom",
    exposure: "Exposure (stops)",
    contrast: "Contrast",
    saturation: "Saturation",
    opacity: "Opacity",
  }[property];
  function commit(next: number) {
    if (!Number.isFinite(next)) return;
    const bounded = Math.min(high, Math.max(low, next));
    edit((valueDoc) =>
      putKey(valueDoc, clip.id, property, {
        id: key?.id ?? uid(),
        time,
        value: bounded,
        interpolation,
      }),
    );
  }
  return (
    <div className={s.stack}>
      <div className={s.keyRow}>
        <Numeric
          label={title}
          value={Math.round(draft * 1000) / 1000}
          min={low}
          max={high}
          step={step}
          onCommit={(text) => commit(Number(text))}
        />
        <Action
          icon={key ? "key" : "add"}
          title={`${key ? "Update" : "Add"} ${property} key`}
          onClick={() => commit(draft)}
        />
      </div>
      <input
        className={s.range}
        type="range"
        aria-label={title}
        min={low}
        max={high}
        step={step}
        value={draft}
        onChange={(event) => setDraft(Number(event.target.value))}
        onPointerUp={(event) => commit(Number(event.currentTarget.value))}
        onKeyUp={(event) => {
          if (
            [
              "ArrowLeft",
              "ArrowRight",
              "ArrowUp",
              "ArrowDown",
              "Home",
              "End",
              "PageUp",
              "PageDown",
            ].includes(event.key)
          )
            commit(Number(event.currentTarget.value));
        }}
      />
      <span className={s.small}>
        {clip.curves[property]?.length ?? 0} keys · default {defaults[property]}
      </span>
    </div>
  );
}
export function Finishing({
  document: doc,
  clip,
  localFrame,
  edit,
  seek,
}: {
  document: EditorDocument;
  clip: Clip;
  localFrame: number;
  edit: Edit;
  seek: (local: number) => void;
}) {
  const [property, setProperty] = useState<Property>("zoom");
  const [interpolation, setInterpolation] = useState<Interpolation>("ease");
  const [cursor, setCursor] = useState<{
    clip: string;
    property: Property;
    keyId: string;
    frame: number;
  } | null>(null);
  const playheadTime = sourceAt(
    clip,
    Math.max(0, Math.min(clip.frame_count - 1, localFrame)),
    doc.canvas.fps,
  );
  const keys = clip.curves[property] ?? [];
  const cursorId =
    cursor?.clip === clip.id && cursor.property === property && cursor.frame === localFrame
      ? cursor.keyId
      : null;
  const key = selectedKey(keys, cursorId, playheadTime);
  const time = key?.time ?? playheadTime;
  useEffect(() => {
    if (key) setInterpolation(key.interpolation);
  }, [key]);
  const visible = keys.filter(
    (item) =>
      compare(item.time, clip.source_start) >= 0 &&
      compare(item.time, clipEnd(clip, doc.canvas.fps)) < 0,
  );
  const previous = adjacentKey(visible, key?.id ?? null, playheadTime, -1);
  const next = adjacentKey(visible, key?.id ?? null, playheadTime, 1);
  function selectKey(item: Key) {
    const frame = Math.max(
      0,
      Math.min(clip.frame_count - 1, outputFrame(clip, item.time, doc.canvas.fps)),
    );
    setCursor({ clip: clip.id, property, keyId: item.id, frame });
    seek(frame);
  }
  function fade() {
    if (clip.frame_count < 3) return;
    edit((value) =>
      changeClip(value, clip.id, (item) => ({
        ...item,
        curves: {
          ...item.curves,
          opacity: fadeKeys(item, doc.canvas.fps),
        },
      })),
    );
  }
  return (
    <div className={s.stack}>
      <p className={s.small}>
        Keys evaluate in source time. Trim and split keep the original eased curve, including keys
        outside the current window.
      </p>
      <Field label="Property">
        <select
          className={s.input}
          value={property}
          onChange={(event) => setProperty(event.target.value as Property)}
        >
          {(Object.keys(defaults) as Property[]).map((name) => (
            <option key={name} value={name}>
              {name === "x"
                ? "Horizontal framing"
                : name === "y"
                  ? "Vertical framing"
                  : name[0]?.toUpperCase() + name.slice(1)}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Interpolation to next key">
        <select
          className={s.input}
          value={interpolation}
          onChange={(event) => {
            const mode = event.target.value as Interpolation;
            setInterpolation(mode);
            if (key)
              edit((value) => putKey(value, clip.id, property, { ...key, interpolation: mode }));
          }}
        >
          <option value="hold">Hold</option>
          <option value="linear">Linear</option>
          <option value="ease">Ease in/out</option>
        </select>
      </Field>
      <PropertyControl
        key={property}
        property={property}
        clip={clip}
        time={time}
        edit={edit}
        interpolation={interpolation}
      />
      <div className={s.row}>
        <Action
          icon="skip_previous"
          title="Previous key"
          disabled={!previous}
          onClick={() => {
            if (previous) selectKey(previous);
          }}
        />
        <Action
          icon="skip_next"
          title="Next key"
          disabled={!next}
          onClick={() => {
            if (next) selectKey(next);
          }}
        />
        <Action
          icon="key_off"
          disabled={!key}
          onClick={() => {
            if (key) {
              edit((value) => deleteKey(value, clip.id, property, key.id));
              setCursor(null);
            }
          }}
        >
          Delete key
        </Action>
        <Action
          disabled={!keys.length}
          onClick={() =>
            edit((value) =>
              changeClip(value, clip.id, (item) => {
                const curves = { ...item.curves };
                delete curves[property];
                return { ...item, curves };
              }),
            )
          }
        >
          Reset property
        </Action>
      </div>
      {visible.length > 0 && (
        <div className={s.row}>
          {visible.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === key?.id ? s.selected : s.button}
              onClick={() => selectKey(item)}
              title={`Source ${item.time.n}/${item.time.d} seconds`}
            >
              F{outputFrame(clip, item.time, doc.canvas.fps)} · {item.value.toFixed(2)}
            </button>
          ))}
        </div>
      )}
      {key && compare(time, playheadTime) !== 0 && (
        <p className={s.small}>
          Selected key is between output frames. Editing and deletion use its exact source time{" "}
          {key.time.n}/{key.time.d} s.
        </p>
      )}
      <Action icon="gradient" disabled={clip.frame_count < 3} onClick={fade}>
        Fade in and out
      </Action>
    </div>
  );
}
