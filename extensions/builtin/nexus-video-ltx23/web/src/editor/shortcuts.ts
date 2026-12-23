import { atFrame, totalFrames } from "./model";
import type { EditorDocument } from "./types";

export type EditorCommand =
  | "save"
  | "undo"
  | "redo"
  | "togglePlayback"
  | "stepBackward"
  | "stepForward"
  | "jumpBackward"
  | "jumpForward"
  | "first"
  | "last"
  | "split"
  | "duplicate"
  | "remove";

export type ShortcutContext = "surface" | "clip" | null;
export type ShortcutEvent = {
  key: string;
  code: string;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  repeat: boolean;
  isComposing: boolean;
  defaultPrevented: boolean;
  altGraph?: boolean;
};

export const SHORTCUTS: readonly {
  command: EditorCommand;
  label: string;
  keys: string;
  ariaKeys: string;
}[] = [
  { command: "save", label: "Save", keys: "Ctrl/Cmd+S", ariaKeys: "Control+s Meta+s" },
  { command: "undo", label: "Undo", keys: "Ctrl/Cmd+Z", ariaKeys: "Control+z Meta+z" },
  {
    command: "redo",
    label: "Redo",
    keys: "Ctrl/Cmd+Shift+Z; Ctrl+Y",
    ariaKeys: "Control+Shift+z Meta+Shift+z Control+y",
  },
  { command: "togglePlayback", label: "Play / pause", keys: "Space", ariaKeys: "Space" },
  { command: "stepBackward", label: "Previous frame", keys: "Left", ariaKeys: "ArrowLeft" },
  { command: "stepForward", label: "Next frame", keys: "Right", ariaKeys: "ArrowRight" },
  {
    command: "jumpBackward",
    label: "Back 10 frames",
    keys: "Shift+Left",
    ariaKeys: "Shift+ArrowLeft",
  },
  {
    command: "jumpForward",
    label: "Forward 10 frames",
    keys: "Shift+Right",
    ariaKeys: "Shift+ArrowRight",
  },
  { command: "first", label: "First frame", keys: "Home", ariaKeys: "Home" },
  { command: "last", label: "Last frame", keys: "End", ariaKeys: "End" },
  { command: "split", label: "Split clip", keys: "S", ariaKeys: "s" },
  {
    command: "duplicate",
    label: "Duplicate clip",
    keys: "Ctrl/Cmd+D",
    ariaKeys: "Control+d Meta+d",
  },
  { command: "remove", label: "Delete clip", keys: "Delete", ariaKeys: "Delete" },
];

const repeatableCommands = new Set<EditorCommand>([
  "stepBackward",
  "stepForward",
  "jumpBackward",
  "jumpForward",
  "first",
  "last",
]);

export function resolveShortcut(
  event: ShortcutEvent,
  context: ShortcutContext,
): { command: EditorCommand; execute: boolean } | null {
  if (
    context === null ||
    event.defaultPrevented ||
    event.isComposing ||
    event.altKey ||
    event.altGraph ||
    (event.ctrlKey && event.metaKey)
  )
    return null;

  const key = event.key.toLowerCase();
  let command: EditorCommand | undefined;
  if (event.ctrlKey || event.metaKey) {
    if (event.shiftKey) {
      if (key === "z") command = "redo";
    } else {
      if (key === "s") command = "save";
      if (key === "z") command = "undo";
      if (key === "y" && event.ctrlKey) command = "redo";
      if (key === "d") command = "duplicate";
    }
  } else if (event.shiftKey) {
    if (key === "arrowleft") command = "jumpBackward";
    if (key === "arrowright") command = "jumpForward";
  } else {
    if ((key === " " || event.code === "Space") && context === "surface")
      command = "togglePlayback";
    if (key === "arrowleft") command = "stepBackward";
    if (key === "arrowright") command = "stepForward";
    if (key === "home") command = "first";
    if (key === "end") command = "last";
    if (key === "s") command = "split";
    if (key === "delete") command = "remove";
  }
  return command ? { command, execute: !event.repeat || repeatableCommands.has(command) } : null;
}

export function commandAvailability(state: {
  document: EditorDocument;
  frame: number;
  selectedId: string | null;
  canUndo: boolean;
  canRedo: boolean;
  canSave: boolean;
  blocked: boolean;
}): Record<EditorCommand, boolean> {
  const { document, frame, selectedId, canUndo, canRedo, canSave, blocked } = state;
  const frames = totalFrames(document);
  const hasFrames = !blocked && frames > 0;
  const backward = hasFrames && frame > 0;
  const forward = hasFrames && frame < frames - 1;
  const audio = document.audio_clips?.find((clip) => clip.id === selectedId);
  const selected =
    !blocked &&
    (Boolean(audio) || (hasFrames && document.clips.some((clip) => clip.id === selectedId)));
  const current = atFrame(document, frame);
  return {
    save: !blocked && canSave,
    undo: !blocked && canUndo,
    redo: !blocked && canRedo,
    togglePlayback: hasFrames,
    stepBackward: backward,
    stepForward: forward,
    jumpBackward: backward,
    jumpForward: forward,
    first: backward,
    last: forward,
    split:
      hasFrames &&
      (audio
        ? (document.audio_clips?.length ?? 0) < 32 &&
          frame > audio.start_frame &&
          frame < audio.start_frame + audio.frame_count
        : current?.clip.id === selectedId && current.local > 0),
    duplicate: selected && (!audio || (document.audio_clips?.length ?? 0) < 32),
    remove: selected,
  };
}
