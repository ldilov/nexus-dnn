import { useCallback, useState, type Dispatch, type SetStateAction } from "react";
import type { Line } from "../lib/lines";
import {
  changeLines,
  editDraft,
  restoreLine as withRestoredLine,
  startDraft,
  type StoryDraft,
} from "../lib/story_draft";

export interface StoryDraftHandle {
  storyText: string;
  lines: Line[];
  /** Changes the text and moves the lines with it. */
  editStory: (next: string) => void;
  setLines: Dispatch<SetStateAction<Line[]>>;
  /** Undoes a removal; `textThen` is the story as it was when the line was removed. */
  restoreLine: (removed: Line, textThen: string) => void;
  /** Replaces both at once, for a recipe loaded from elsewhere. */
  replaceStory: (text: string, lines: Line[]) => void;
}

function resolveLines(action: SetStateAction<Line[]>, current: Line[]): Line[] {
  if (typeof action === "function") {
    return action(current);
  }
  return action;
}

/** Holds story text and its lines together so no edit can separate them. */
export function useStoryDraft(initialText: string, initialLines: Line[]): StoryDraftHandle {
  const [draft, setDraft] = useState<StoryDraft>(() => startDraft(initialText, initialLines));

  const editStory = useCallback((next: string) => {
    setDraft((current) => editDraft(current, next));
  }, []);

  const setLines = useCallback<Dispatch<SetStateAction<Line[]>>>((action) => {
    setDraft((current) => changeLines(current, resolveLines(action, current.lines)));
  }, []);

  const restoreLine = useCallback((removed: Line, textThen: string) => {
    setDraft((current) => withRestoredLine(current, removed, textThen));
  }, []);

  const replaceStory = useCallback((text: string, lines: Line[]) => {
    setDraft(startDraft(text, lines));
  }, []);

  return { storyText: draft.text, lines: draft.lines, editStory, setLines, restoreLine, replaceStory };
}
