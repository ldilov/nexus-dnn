import { describe, expect, it } from "vitest";
import { defaultDocument } from "../../src/editor/model";
import {
  commandAvailability,
  type EditorCommand,
  resolveShortcut,
  SHORTCUTS,
  type ShortcutEvent,
} from "../../src/editor/shortcuts";
import { rational } from "../../src/editor/time";
import type { Clip } from "../../src/editor/types";

function event(key: string, overrides: Partial<ShortcutEvent> = {}): ShortcutEvent {
  return {
    key,
    code: "",
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    altKey: false,
    repeat: false,
    isComposing: false,
    defaultPrevented: false,
    ...overrides,
  };
}

const bindings: { command: EditorCommand; event: ShortcutEvent }[] = [
  { command: "save", event: event("s", { ctrlKey: true }) },
  { command: "save", event: event("s", { metaKey: true }) },
  { command: "undo", event: event("z", { ctrlKey: true }) },
  { command: "undo", event: event("z", { metaKey: true }) },
  { command: "redo", event: event("Z", { ctrlKey: true, shiftKey: true }) },
  { command: "redo", event: event("Z", { metaKey: true, shiftKey: true }) },
  { command: "redo", event: event("y", { ctrlKey: true }) },
  { command: "togglePlayback", event: event(" ") },
  { command: "togglePlayback", event: event("Unidentified", { code: "Space" }) },
  { command: "stepBackward", event: event("ArrowLeft") },
  { command: "stepForward", event: event("ArrowRight") },
  { command: "jumpBackward", event: event("ArrowLeft", { shiftKey: true }) },
  { command: "jumpForward", event: event("ArrowRight", { shiftKey: true }) },
  { command: "first", event: event("Home") },
  { command: "last", event: event("End") },
  { command: "split", event: event("s") },
  { command: "duplicate", event: event("d", { ctrlKey: true }) },
  { command: "duplicate", event: event("d", { metaKey: true }) },
  { command: "remove", event: event("Delete") },
];

const navigation = new Set<EditorCommand>([
  "stepBackward",
  "stepForward",
  "jumpBackward",
  "jumpForward",
  "first",
  "last",
]);

describe("editor shortcut resolution", () => {
  it.each(bindings)("matches $command on an explicit surface", ({ command, event }) => {
    expect(resolveShortcut(event, "surface")).toEqual({ command, execute: true });
  });

  it.each(bindings)("requires an allowed focus context for $command", ({ event }) => {
    expect(resolveShortcut(event, null)).toBeNull();
  });

  it.each(bindings)("keeps native clip Space activation for $command", ({ command, event }) => {
    expect(resolveShortcut(event, "clip")).toEqual(
      command === "togglePlayback" ? null : { command, execute: true },
    );
  });

  it.each(bindings)("only repeats navigation for $command", ({ command, event }) => {
    expect(resolveShortcut({ ...event, repeat: true }, "surface")).toEqual({
      command,
      execute: navigation.has(command),
    });
  });

  it.each(bindings)("ignores handled/composing/Alt events for $command", ({ event }) => {
    for (const guard of [
      { defaultPrevented: true },
      { isComposing: true },
      { altKey: true },
      { altGraph: true },
      { ctrlKey: true, metaKey: true },
    ]) {
      expect(resolveShortcut({ ...event, ...guard }, "surface")).toBeNull();
    }
  });

  it("enforces exact modifier combinations for every key", () => {
    const expected: Record<string, Partial<Record<number, EditorCommand>>> = {
      s: { 0: "split", 1: "save", 2: "save" },
      z: { 1: "undo", 2: "undo", 5: "redo", 6: "redo" },
      y: { 1: "redo" },
      d: { 1: "duplicate", 2: "duplicate" },
      " ": { 0: "togglePlayback" },
      ArrowLeft: { 0: "stepBackward", 4: "jumpBackward" },
      ArrowRight: { 0: "stepForward", 4: "jumpForward" },
      Home: { 0: "first" },
      End: { 0: "last" },
      Delete: { 0: "remove" },
      Backspace: {},
      Enter: {},
      Escape: {},
    };
    for (const [key, combinations] of Object.entries(expected)) {
      for (let modifiers = 0; modifiers < 16; modifiers++) {
        const command = combinations[modifiers];
        expect(
          resolveShortcut(
            event(key, {
              ctrlKey: Boolean(modifiers & 1),
              metaKey: Boolean(modifiers & 2),
              shiftKey: Boolean(modifiers & 4),
              altKey: Boolean(modifiers & 8),
            }),
            "surface",
          ),
          `${key} with modifier bits ${modifiers}`,
        ).toEqual(command ? { command, execute: true } : null);
      }
    }
  });

  it("matches letters independently of Caps Lock without relying on physical key codes", () => {
    expect(resolveShortcut(event("S"), "surface")?.command).toBe("split");
    expect(resolveShortcut(event("D", { metaKey: true }), "surface")?.command).toBe("duplicate");
    expect(resolveShortcut(event("x", { code: "KeyS", ctrlKey: true }), "surface")).toBeNull();
  });

  it("publishes one usable reference per command, including redo alternatives", () => {
    const commands = [...new Set(bindings.map((binding) => binding.command))].sort();
    expect(SHORTCUTS.map((shortcut) => shortcut.command).sort()).toEqual(commands);
    for (const shortcut of SHORTCUTS) {
      expect(shortcut.label.trim()).not.toBe("");
      expect(shortcut.keys.trim()).not.toBe("");
      expect(shortcut.ariaKeys.trim()).not.toBe("");
    }
    expect(SHORTCUTS.find((shortcut) => shortcut.command === "redo")?.ariaKeys.split(" ")).toEqual([
      "Control+Shift+z",
      "Meta+Shift+z",
      "Control+y",
    ]);
  });
});

function clip(id: string, frameCount: number): Clip {
  return {
    id,
    asset_id: "asset",
    source_start: rational(0),
    frame_count: frameCount,
    speed: rational(1),
    fit: "fit",
    curves: {},
    captions: [],
  };
}

function availability(overrides: Partial<Parameters<typeof commandAvailability>[0]> = {}) {
  return commandAvailability({
    document: { ...defaultDocument(), clips: [clip("a", 5), clip("b", 3)] },
    frame: 2,
    selectedId: "a",
    canUndo: true,
    canRedo: true,
    canSave: true,
    blocked: false,
    ...overrides,
  });
}

describe("editor command availability", () => {
  it("allows valid media, selection and history commands", () => {
    expect(Object.values(availability()).every(Boolean)).toBe(true);
  });

  it("suppresses every command while a project/recovery decision is pending", () => {
    expect(Object.values(availability({ blocked: true })).every((value) => !value)).toBe(true);
  });

  it("keeps empty timelines inert while preserving independent save/history guards", () => {
    expect(availability({ document: defaultDocument(), selectedId: "stale" })).toEqual({
      save: true,
      undo: true,
      redo: true,
      togglePlayback: false,
      stepBackward: false,
      stepForward: false,
      jumpBackward: false,
      jumpForward: false,
      first: false,
      last: false,
      split: false,
      duplicate: false,
      remove: false,
    });
  });

  it("uses the first and final project frames for navigation boundaries", () => {
    const first = availability({ frame: 0 });
    expect([first.stepBackward, first.jumpBackward, first.first, first.split]).toEqual([
      false,
      false,
      false,
      false,
    ]);
    expect([first.stepForward, first.jumpForward, first.last, first.togglePlayback]).toEqual([
      true,
      true,
      true,
      true,
    ]);
    const last = availability({ frame: 7, selectedId: "b" });
    expect([last.stepForward, last.jumpForward, last.last]).toEqual([false, false, false]);
    expect([last.stepBackward, last.jumpBackward, last.first, last.split]).toEqual([
      true,
      true,
      true,
      true,
    ]);
  });

  it("supports playback but no seeking or split in a one-frame timeline", () => {
    const state = availability({
      document: { ...defaultDocument(), clips: [clip("a", 1)] },
      frame: 0,
    });
    expect(state.togglePlayback).toBe(true);
    for (const command of [...navigation, "split"] as EditorCommand[]) {
      expect(state[command]).toBe(false);
    }
    expect(state.duplicate).toBe(true);
    expect(state.remove).toBe(true);
  });

  it.each([
    { frame: 0, selectedId: "a", split: false },
    { frame: 4, selectedId: "a", split: true },
    { frame: 5, selectedId: "a", split: false },
    { frame: 5, selectedId: "b", split: false },
    { frame: 6, selectedId: "b", split: true },
    { frame: 8, selectedId: "b", split: false },
    { frame: 2, selectedId: null, split: false },
    { frame: 2, selectedId: "missing", split: false },
  ])("only splits inside the selected clip: $frame/$selectedId", ({ frame, selectedId, split }) => {
    expect(availability({ frame, selectedId }).split).toBe(split);
  });

  it.each([null, "missing"])("rejects missing selections for clip mutations: %s", (selectedId) => {
    const state = availability({ selectedId });
    expect([state.split, state.duplicate, state.remove]).toEqual([false, false, false]);
  });

  it("permits selected-clip mutations while the playhead is in another clip", () => {
    const state = availability({ frame: 6, selectedId: "a" });
    expect([state.split, state.duplicate, state.remove]).toEqual([false, true, true]);
  });

  it("respects save and history guards independently of document actions", () => {
    const state = availability({ canUndo: false, canRedo: false, canSave: false });
    expect([state.save, state.undo, state.redo]).toEqual([false, false, false]);
    expect(state.split).toBe(true);
    expect(availability({ canUndo: false }).redo).toBe(true);
    expect(availability({ canRedo: false }).undo).toBe(true);
  });
});
