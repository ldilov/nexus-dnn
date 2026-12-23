import { describe, expect, it } from "vitest";
import {
  addAudioClip,
  changeAudioClip,
  duplicateAudioClip,
  removeAudioClip,
  splitAudioClip,
  trimAudioClip,
} from "../../src/editor/audio";
import {
  addClip,
  defaultDocument,
  historyCommit,
  historyRedo,
  historyUndo,
  moveClip,
} from "../../src/editor/model";
import { decodeRecovery, encodeRecovery } from "../../src/editor/session";
import { add, compare, div, rational } from "../../src/editor/time";
import type { Asset, AudioClip, EditorDocument, Project } from "../../src/editor/types";

const asset: Asset = {
  id: "sound-source",
  kind: "audio",
  name: "Sound",
  deployment_id: null,
  sha256: "hash",
  status: "ready",
  duration: rational(10),
  width: 0,
  height: 0,
  fps: rational(1),
  has_audio: true,
  audio_stream_index: 0,
  origin_run_id: null,
  error: null,
  media_url: "/sound",
};
function document(): EditorDocument {
  const { schema_version, canvas, clips, caption_style } = addClip(
    defaultDocument(),
    { ...asset, id: "video-source", kind: "video" },
    "video",
  );
  return { schema_version, canvas, clips, caption_style };
}
function sound(doc: EditorDocument, index = 0): AudioClip {
  const value = doc.audio_clips?.[index];
  if (!value) throw new Error("Missing test sound");
  return value;
}
function atLimit(count = 32): EditorDocument {
  const doc = document();
  doc.audio_clips = Array.from({ length: count }, (_, index) => ({
    id: `sound-${index}`,
    asset_id: asset.id,
    start_frame: 0,
    source_start: rational(0),
    frame_count: 24,
    muted: false,
  }));
  return doc;
}

describe("sound placement and source bounds", () => {
  it("adds a sound at the playhead and limits it to the remaining video", () => {
    const doc = document();
    const result = addAudioClip(doc, asset, 120, "sound");
    expect(sound(result)).toEqual({
      id: "sound",
      asset_id: asset.id,
      start_frame: 120,
      source_start: rational(0),
      frame_count: 120,
      muted: false,
    });
    expect(result.clips).toBe(doc.clips);
    expect(doc.audio_clips).toBeUndefined();
    expect(
      sound(addAudioClip(doc, { ...asset, duration: rational(1001, 1000) }, 0)).frame_count,
    ).toBe(24);
  });
  it("requires prepared audible media and a nonempty video interval", () => {
    expect(() => addAudioClip(defaultDocument(), asset, 0)).toThrow("video");
    expect(() => addAudioClip(document(), { ...asset, status: "processing" }, 0)).toThrow(
      "preparation",
    );
    expect(() => addAudioClip(document(), { ...asset, has_audio: false }, 0)).toThrow("audio");
    expect(() => addAudioClip(document(), { ...asset, duration: rational(1, 100) }, 0)).toThrow(
      "frame",
    );
    for (const frame of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, 240])
      expect(() => addAudioClip(document(), asset, frame)).toThrow();
  });
  it("trims source and fixed placement atomically, allowing a tail past video", () => {
    const doc = addAudioClip(document(), asset, 0, "sound");
    const result = trimAudioClip(doc, "sound", 230, rational(2), 96, asset);
    expect(sound(result)).toMatchObject({ start_frame: 230, frame_count: 96 });
    expect(sound(result).source_start).toEqual(rational(2));
    expect(result.clips).toBe(doc.clips);
    expect(sound(doc).start_frame).toBe(0);
    expect(() => trimAudioClip(doc, "sound", 12, rational(9), 25, asset)).toThrow("source");
    expect(() => trimAudioClip(doc, "sound", 12, rational(-1), 24, asset)).toThrow();
    expect(() => trimAudioClip(doc, "sound", 12, rational(0), 0, asset)).toThrow();
    expect(() => trimAudioClip(doc, "sound", 12, rational(0), 1.5, asset)).toThrow();
    expect(() => trimAudioClip(doc, "sound", 0.5, rational(0), 24, asset)).toThrow();
    expect(() =>
      trimAudioClip(doc, "sound", 12, rational(0), 24, { ...asset, id: "other" }),
    ).toThrow("source");
    expect(sound(doc).frame_count).toBe(240);
  });
  it("accepts the exact source end and rejects one frame beyond a fractional end", () => {
    const doc = document();
    doc.canvas.fps = rational(30000, 1001);
    const source = { ...asset, duration: rational(1001, 100) };
    const added = addAudioClip(doc, source, 0, "sound");
    const result = trimAudioClip(added, "sound", 0, rational(1001, 200), 150, source);
    expect(
      compare(add(sound(result).source_start, div(rational(150), doc.canvas.fps)), source.duration),
    ).toBe(0);
    expect(() => trimAudioClip(added, "sound", 0, rational(1001, 200), 151, source)).toThrow(
      "source",
    );
  });
});

describe("sound edit invariants", () => {
  it("conserves frames and exact source continuity for every fractional-rate split", () => {
    const doc = document();
    doc.canvas.fps = rational(30000, 1001);
    const original = trimAudioClip(
      addAudioClip(doc, asset, 7, "sound"),
      "sound",
      7,
      rational(1, 7),
      171,
      asset,
    );
    const item = sound(original);
    const end = add(item.source_start, div(rational(item.frame_count), doc.canvas.fps));
    for (let frame = 1; frame < item.frame_count; frame++) {
      const result = splitAudioClip(original, item.id, frame, "right");
      const left = sound(result);
      const right = sound(result, 1);
      expect(left.frame_count + right.frame_count).toBe(item.frame_count);
      expect(right.start_frame).toBe(item.start_frame + frame);
      expect(
        compare(right.source_start, add(left.source_start, div(rational(frame), doc.canvas.fps))),
      ).toBe(0);
      expect(
        compare(add(right.source_start, div(rational(right.frame_count), doc.canvas.fps)), end),
      ).toBe(0);
      expect(result.clips).toBe(original.clips);
    }
    for (const frame of [0, 171, -1, 1.5])
      expect(() => splitAudioClip(original, item.id, frame)).toThrow("Split");
  });
  it("keeps overlapping copies independent and never reorders video or fixed sound positions", () => {
    const doc = addAudioClip(document(), asset, 24, "sound");
    const copied = duplicateAudioClip(doc, "sound", "copy");
    expect(sound(copied, 1)).toEqual({ ...sound(doc), id: "copy" });
    expect(sound(copied, 1).source_start).not.toBe(sound(doc).source_start);
    const muted = changeAudioClip(copied, "copy", (clip) => ({ ...clip, muted: true }));
    expect(sound(muted).muted).toBe(false);
    expect(sound(muted, 1).muted).toBe(true);
    const withVideo = addClip(
      muted,
      { ...asset, id: "other-source", kind: "video" },
      "second-video",
    );
    expect(moveClip(withVideo, "video", 1).audio_clips).toBe(withVideo.audio_clips);
    const removed = removeAudioClip(muted, "sound");
    expect(removed.audio_clips?.map((clip) => clip.id)).toEqual(["copy"]);
    expect(removed.clips).toBe(doc.clips);
    expect(copied.audio_clips).toHaveLength(2);
  });
  it("enforces the sound cap for addition, duplication and split", () => {
    expect(() => addAudioClip(atLimit(), asset, 0)).toThrow("32");
    expect(() => duplicateAudioClip(atLimit(), "sound-0")).toThrow("32");
    expect(() => splitAudioClip(atLimit(), "sound-0", 12)).toThrow("32");
    expect(duplicateAudioClip(atLimit(31), "sound-0").audio_clips).toHaveLength(32);
  });
  it("requires unique sound IDs across video and audio clips", () => {
    const doc = addAudioClip(document(), asset, 0, "sound");
    expect(() => addAudioClip(doc, asset, 0, "sound")).toThrow("ID");
    expect(() => addAudioClip(doc, asset, 0, "video")).toThrow("ID");
    expect(() => duplicateAudioClip(doc, "sound", "video")).toThrow("ID");
    expect(() => splitAudioClip(doc, "sound", 12, "sound")).toThrow("ID");
    expect(() => changeAudioClip(doc, "sound", (clip) => ({ ...clip, id: "video" }))).toThrow("ID");
  });
  it("bounds the exact output end at 60 minutes without rounding up fractional FPS", () => {
    const doc = addAudioClip(document(), asset, 0, "sound");
    doc.canvas.fps = rational(30000, 1001);
    const result = trimAudioClip(doc, "sound", 107891, rational(0), 1, asset);
    expect(sound(result).start_frame + sound(result).frame_count).toBe(107892);
    expect(() => trimAudioClip(doc, "sound", 107892, rational(0), 1, asset)).toThrow("60");
    expect(() => changeAudioClip(doc, "sound", (clip) => ({ ...clip, start_frame: -1 }))).toThrow();
    expect(() =>
      changeAudioClip(doc, "sound", (clip) => ({ ...clip, frame_count: Number.MAX_SAFE_INTEGER })),
    ).toThrow();
  });
});

describe("sound history and recovery", () => {
  it("retains position, exact source trim and mute through undo, redo and recovery", () => {
    const original = { title: "Edit", document: document() };
    const placed = addAudioClip(original.document, asset, 24, "sound");
    const trimmed = trimAudioClip(placed, "sound", 36, rational(1, 7), 72, asset);
    const edited = {
      title: original.title,
      document: changeAudioClip(trimmed, "sound", (clip) => ({ ...clip, muted: true })),
    };
    const history = historyCommit({ past: [], present: original, future: [] }, edited);
    expect(historyUndo(history).present).toBe(original);
    expect(historyRedo(historyUndo(history)).present).toBe(edited);
    const project: Project = {
      id: "project",
      title: original.title,
      deployment_id: null,
      revision: 3,
      document: original.document,
      created_at: "now",
      updated_at: "now",
    };
    const recovered = decodeRecovery(encodeRecovery(project, edited));
    expect(recovered?.draft.document.audio_clips).toEqual(edited.document.audio_clips);
    expect(recovered?.project?.document).toEqual(original.document);
    expect(recovered?.draft.document.clips).toEqual(original.document.clips);
    expect(
      decodeRecovery(encodeRecovery(null, original))?.draft.document.audio_clips,
    ).toBeUndefined();
  });
});
