import { memo } from "react";
import { Action, Field, Numeric } from "./controls";
import * as s from "./editor.css";
import { totalFrames } from "./model";
import { changeDocumentCaptions } from "./narration";
import { compare, decimal, div, floor, mul, number, rational } from "./time";
import type { Cue, EditorDocument } from "./types";

const seconds = (value: Cue["start"]): number => Number(number(value).toFixed(3));

/** Edits captions that belong to the timeline instead of one video clip. */
export const NarrationCaptions = memo(function NarrationCaptions({
  document: doc,
  edit,
  seek,
  fail,
}: {
  document: EditorDocument;
  edit: (change: (doc: EditorDocument) => EditorDocument) => void;
  seek: (frame: number) => void;
  fail: (error: unknown) => void;
}) {
  const cues = doc.captions ?? [];
  const frames = totalFrames(doc);
  const videoEnd = div(rational(frames), doc.canvas.fps);
  function update(cue: Cue, changes: Partial<Cue>) {
    edit((value) =>
      changeDocumentCaptions(value, (captions) =>
        captions.map((entry) => (entry.id === cue.id ? { ...entry, ...changes } : entry)),
      ),
    );
  }
  function updateTime(cue: Cue, edge: "start" | "end", text: string) {
    try {
      update(cue, { [edge]: decimal(text) });
    } catch (error) {
      fail(error);
    }
  }
  function updateText(cue: Cue, text: string) {
    if (text === cue.text) return;
    if (!text.trim()) {
      fail(new Error("A caption needs text. Delete the caption to remove it."));
      return;
    }
    update(cue, { text });
  }
  return (
    <section className={`${s.stack} ${s.divider}`} aria-label="Narration captions">
      <div className={s.row}>
        <h3 className={s.heading}>Narration captions · {cues.length}</h3>
        <Action
          icon="delete_sweep"
          onClick={() => edit((value) => ({ ...value, captions: [], captions_hidden: false }))}
        >
          Delete all
        </Action>
      </div>
      <label className={s.small}>
        <input
          className={s.checkbox}
          type="checkbox"
          checked={!doc.captions_hidden}
          onChange={(event) => {
            const isHidden = !event.target.checked;
            edit((value) => ({ ...value, captions_hidden: isHidden }));
          }}
        />{" "}
        Show narration captions
      </label>
      <p className={s.small}>
        Start and end are timeline seconds. These captions stay in place when clips or sounds move.
      </p>
      {cues.map((cue, index) => {
        const isAfterVideo = compare(cue.start, videoEnd) >= 0;
        return (
          <div className={s.cueEditor} key={cue.id}>
            <div className={s.fieldGrid}>
              <Numeric
                label="Caption start"
                value={seconds(cue.start)}
                onCommit={(text) => updateTime(cue, "start", text)}
              />
              <Numeric
                label="Caption end"
                value={seconds(cue.end)}
                onCommit={(text) => updateTime(cue, "end", text)}
              />
            </div>
            <Field label={`Narration caption ${index + 1} text`}>
              <textarea
                className={s.input}
                rows={2}
                defaultValue={cue.text}
                key={cue.text}
                onBlur={(event) => updateText(cue, event.target.value)}
              />
            </Field>
            <div className={s.row}>
              <Action
                icon="my_location"
                title="Seek to caption"
                disabled={isAfterVideo}
                onClick={() => seek(floor(mul(cue.start, doc.canvas.fps)))}
              />
              <Action
                icon="delete"
                title="Delete caption"
                onClick={() =>
                  edit((value) =>
                    changeDocumentCaptions(value, (captions) =>
                      captions.filter((entry) => entry.id !== cue.id),
                    ),
                  )
                }
              />
              {isAfterVideo && <span className={s.small}>After the video ends</span>}
            </div>
          </div>
        );
      })}
    </section>
  );
});
