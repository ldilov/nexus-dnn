import { useEffect, useState } from "react";
import { changeAudioClip, trimAudioClip } from "./audio";
import { Action, Field } from "./controls";
import * as s from "./editor.css";
import { totalFrames } from "./model";
import { add, decimal, div, floor, mul, rational, sub } from "./time";
import type { Asset, AudioClip, EditorDocument, Rational } from "./types";

const exact = (time: Rational): string => `${time.n}/${time.d}`;
const sourceEnd = (clip: AudioClip, fps: Rational): Rational =>
  add(clip.source_start, div(rational(clip.frame_count), fps));

export function AudioEditor({
  document: doc,
  clip,
  asset,
  frame,
  edit,
  seek,
  fail,
}: {
  document: EditorDocument;
  clip: AudioClip;
  asset: Asset | undefined;
  frame: number;
  edit: (change: (doc: EditorDocument) => EditorDocument) => void;
  seek: (frame: number) => void;
  fail: (error: unknown) => void;
}) {
  const [position, setPosition] = useState(exact(div(rational(clip.start_frame), doc.canvas.fps)));
  const [start, setStart] = useState(exact(clip.source_start));
  const [end, setEnd] = useState(exact(sourceEnd(clip, doc.canvas.fps)));
  const [frames, setFrames] = useState(String(clip.frame_count));
  const [useEnd, setUseEnd] = useState(false);
  const { start_frame: startFrame, frame_count: frameCount } = clip;
  const { n: sourceN, d: sourceD } = clip.source_start;
  const { n: fpsN, d: fpsD } = doc.canvas.fps;
  useEffect(() => {
    const fps = rational(fpsN, fpsD);
    const source = rational(sourceN, sourceD);
    setPosition(exact(div(rational(startFrame), fps)));
    setStart(exact(source));
    setEnd(exact(add(source, div(rational(frameCount), fps))));
    setFrames(String(frameCount));
    setUseEnd(false);
  }, [startFrame, frameCount, sourceN, sourceD, fpsN, fpsD]);
  function apply() {
    try {
      if (!asset) throw new Error("The sound source is unavailable. Restore it before trimming.");
      const source = decimal(start);
      const count = useEnd ? floor(mul(sub(decimal(end), source), doc.canvas.fps)) : Number(frames);
      const startFrame = floor(mul(decimal(position), doc.canvas.fps));
      edit((value) => trimAudioClip(value, clip.id, startFrame, source, count, asset));
    } catch (error) {
      fail(error);
    }
  }
  return (
    <div className={s.stack}>
      <div>
        <h3 className={s.heading}>{asset?.name ?? "Sound source unavailable"}</h3>
        <p className={s.small}>Times accept exact n/d fractions or decimal seconds.</p>
      </div>
      <Field label="Timeline start (seconds)">
        <input
          className={`${s.input} ${s.mono}`}
          value={position}
          onChange={(event) => setPosition(event.target.value)}
        />
      </Field>
      <div className={s.row}>
        <Action
          icon="my_location"
          onClick={() => setPosition(exact(div(rational(frame), doc.canvas.fps)))}
        >
          Use playhead
        </Action>
        <Action
          icon="skip_previous"
          disabled={!doc.clips.length}
          onClick={() => seek(Math.min(totalFrames(doc) - 1, clip.start_frame))}
        >
          Go to sound
        </Action>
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
      <Action icon="crop" primary disabled={!asset || asset.status !== "ready"} onClick={apply}>
        Apply trim
      </Action>
      <label className={s.small}>
        <input
          className={s.checkbox}
          type="checkbox"
          checked={clip.muted}
          onChange={(event) => {
            const muted = event.target.checked;
            try {
              edit((value) => changeAudioClip(value, clip.id, (item) => ({ ...item, muted })));
            } catch (error) {
              fail(error);
            }
          }}
        />{" "}
        Mute sound
      </label>
      <p className={s.small}>
        Sounds stay at their timeline position when videos move and play at normal speed. Video sets
        the output duration; sound outside it is silent.
      </p>
    </div>
  );
}
