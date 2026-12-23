import { describe, expect, it } from "vitest";
import { defaultDocument } from "../../src/editor/model";
import { commandAvailability } from "../../src/editor/shortcuts";
import { timelineGeometry } from "../../src/editor/timeline_geometry";
import { rational } from "../../src/editor/time";
import type { EditorDocument } from "../../src/editor/types";

function document(): EditorDocument {
  return {
    ...defaultDocument(),
    clips: [1, 100, 2].map((frame_count, index) => ({
      id: `video-${index}`,
      asset_id: "source",
      source_start: rational(0),
      frame_count,
      speed: rational(1),
      fit: "fit",
      curves: {},
      captions: [],
    })),
    audio_clips: [
      {
        id: "sound",
        asset_id: "audio",
        start_frame: 1,
        source_start: rational(0),
        frame_count: 50,
        muted: false,
      },
    ],
  };
}

describe("sound lane timeline integration", () => {
  it("aligns sound endpoints and seeks through minimum-width video clips and gaps", () => {
    const geometry = timelineGeometry(document(), 2);
    expect(geometry.toPixel(0)).toBe(0);
    expect(geometry.toPixel(1)).toBe(27);
    expect(geometry.toPixel(51)).toBe(127);
    expect(geometry.toPixel(101)).toBe(230);
    expect(geometry.toPixel(103)).toBe(254);
    for (let frame = 0; frame < 103; frame++)
      expect(geometry.toFrame(geometry.toPixel(frame))).toBe(frame);
    expect(geometry.toFrame(-10)).toBe(0);
    expect(geometry.toFrame(10000)).toBe(102);
  });

  it("handles an empty timeline and maps gaps to valid video boundaries", () => {
    const empty = timelineGeometry(defaultDocument(), 2);
    expect([empty.toPixel(100), empty.toFrame(100)]).toEqual([0, 0]);
    const geometry = timelineGeometry(document(), 2);
    expect(geometry.toFrame(25)).toBe(1);
    expect(geometry.toPixel(-1)).toBe(0);
    expect(geometry.toPixel(10000)).toBe(254);
  });

  it("routes editing commands to the selected sound using its own interval", () => {
    const state = (frame: number, doc = document()) =>
      commandAvailability({
        document: doc,
        frame,
        selectedId: "sound",
        canUndo: true,
        canRedo: true,
        canSave: true,
        blocked: false,
      });
    expect(state(1).split).toBe(false);
    expect(state(2).split).toBe(true);
    expect(state(50).split).toBe(true);
    expect(state(51).split).toBe(false);
    expect([state(80).duplicate, state(80).remove]).toEqual([true, true]);
    expect(state(2, { ...document(), audio_clips: [] }).split).toBe(false);
  });

  it("lets users remove stranded sounds after deleting all video", () => {
    const available = commandAvailability({
      document: { ...document(), clips: [] },
      frame: 0,
      selectedId: "sound",
      canUndo: true,
      canRedo: false,
      canSave: true,
      blocked: false,
    });
    expect(available.remove).toBe(true);
    expect(available.split).toBe(false);
    expect(available.togglePlayback).toBe(false);
  });

  it("disables sound split and duplicate at the sound capacity without blocking deletion", () => {
    const doc = document();
    const sound = doc.audio_clips?.[0];
    if (!sound) throw new Error("Missing sound fixture");
    doc.audio_clips = Array.from({ length: 32 }, (_, index) => ({
      ...sound,
      id: index === 0 ? "sound" : `sound-${index}`,
    }));
    const available = commandAvailability({
      document: doc,
      frame: 2,
      selectedId: "sound",
      canUndo: true,
      canRedo: false,
      canSave: true,
      blocked: false,
    });
    expect([available.split, available.duplicate, available.remove]).toEqual([false, false, true]);
  });
});
