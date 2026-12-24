import { followStory, moveLines, toBase, type BaseStory, type Story } from "./line_following";
import { detach, isPlaced, isRangeFree, type Line, type TextRange } from "./lines";

/** A moment in the story's history, without the word list of its base. */
interface EditState extends Story {
  base: Story;
  /** What the last edit changed, in the current text. */
  touched: TextRange | null;
  /** A lost line is back, but its last word may still be half typed. */
  hasTypedReturn: boolean;
}

export interface StoryDraft extends EditState {
  /** The text the lines are worked out from. Until an edit is finished it stays
   * put, so half-typed words cannot decide where a line belongs. */
  base: BaseStory;
  /** Earlier states of this story, oldest first. Undo goes back to them exactly. */
  past: readonly EditState[];
}

const MAX_PAST_CHARACTERS = 10_000_000;
const MAX_PAST_STATES = 500;

export function startDraft(text: string, lines: Line[]): StoryDraft {
  const base = toBase(text, lines);
  return { text, lines, base, touched: null, hasTypedReturn: false, past: [] };
}

interface Step {
  /** The changed stretch in the text before and after. */
  before: TextRange;
  after: TextRange;
}

function stepBetween(before: string, after: string): Step {
  const shorter = Math.min(before.length, after.length);
  let start = 0;
  while (start < shorter && before[start] === after[start]) {
    start += 1;
  }
  let tail = 0;
  while (tail < shorter - start && before.at(-1 - tail) === after.at(-1 - tail)) {
    tail += 1;
  }
  return {
    before: { start, end: before.length - tail },
    after: { start, end: after.length - tail },
  };
}

/** Two changes belong together when no whole word lies between them. */
function isSameSpot(text: string, one: TextRange, other: TextRange): boolean {
  const from = Math.min(one.end, other.end);
  const to = Math.max(one.start, other.start);
  if (to <= from) {
    return true;
  }
  return text.slice(from, to).trim() === "";
}

function placedIds(lines: readonly Line[]): Set<string> {
  return new Set(lines.filter(isPlaced).map((line) => line.id));
}

function hasLostLine(before: readonly Line[], after: readonly Line[]): boolean {
  const placed = placedIds(after);
  return before.some((line) => isPlaced(line) && !placed.has(line.id));
}

/** The letters of the words at both ends of a line. */
function edgeLetters(text: string, { start, end }: TextRange): string {
  const words = text.slice(start, end).split(/\s+/);
  const edges = [words[0] ?? "", words.at(-1) ?? ""];
  return edges.map((word) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")).join(" ");
}

/** False while a word at the edge of a line is still being typed on. */
function areEdgesKept(from: Story, to: Story): boolean {
  const before = new Map(from.lines.map((line) => [line.id, line]));
  return to.lines.every((line) => {
    const earlier = before.get(line.id);
    if (!earlier || !isPlaced(earlier)) {
      return true;
    }
    if (!isPlaced(line)) {
      return false;
    }
    return edgeLetters(from.text, earlier.anchor) === edgeLetters(to.text, line.anchor);
  });
}

/** The text to work the next change out from: the current one once the previous
 * edit is finished, otherwise the one from before that edit. */
function baseFor(draft: StoryDraft, step: Step, next: string): BaseStory {
  const current = toBase(draft.text, draft.lines);
  if (draft.hasTypedReturn) {
    const followed = { text: next, lines: followStory(current, next).lines };
    if (areEdgesKept(draft, followed)) {
      return current;
    }
    return draft.base;
  }
  const isElsewhere = !isSameSpot(draft.text, draft.touched ?? step.before, step.before);
  if (isElsewhere && !hasLostLine(draft.base.lines, draft.lines)) {
    return current;
  }
  return draft.base;
}

function joinRanges(text: string, one: TextRange | null, other: TextRange): TextRange {
  if (!one || !isSameSpot(text, one, other)) {
    return other;
  }
  return { start: Math.min(one.start, other.start), end: Math.max(one.end, other.end) };
}

/** Moves a range of the old text to the new one; the change itself is added later. */
function afterStep(range: TextRange | null, step: Step): TextRange | null {
  if (!range) {
    return null;
  }
  const shift = step.after.end - step.before.end;
  const move = (position: number): number => {
    if (position >= step.before.end) {
      return position + shift;
    }
    return Math.min(position, step.after.start);
  };
  return { start: move(range.start), end: move(range.end) };
}

function toState({ text, lines, base, touched, hasTypedReturn }: StoryDraft): EditState {
  return { text, lines, base: { text: base.text, lines: base.lines }, touched, hasTypedReturn };
}

function remember(past: readonly EditState[], state: EditState): EditState[] {
  const kept = [...past, state].slice(-MAX_PAST_STATES);
  let characters = kept.reduce((sum, entry) => sum + entry.text.length, 0);
  while (characters > MAX_PAST_CHARACTERS && kept.length > 1) {
    characters -= kept.shift()?.text.length ?? 0;
  }
  return kept;
}

/** Today's lines at the places they had in an earlier story. Lines that were
 * added since are looked up by their words. */
function linesAt(earlier: Story, today: Story): Line[] {
  const byId = new Map(earlier.lines.map((line) => [line.id, line]));
  const known = today.lines.filter((line) => byId.has(line.id));
  let lines = known.map((line) => ({ ...line, anchor: byId.get(line.id)?.anchor ?? line.anchor }));
  for (const added of today.lines.filter((line) => !byId.has(line.id))) {
    lines = addFollowed({ text: earlier.text, lines }, added, today.text);
  }
  return lines;
}

/** Adds a line whose place is known in another version of the story. */
function addFollowed(story: Story, line: Line, textThen: string): Line[] {
  const [moved = line] = moveLines({ text: textThen, lines: [line] }, story.text);
  if (isPlaced(moved) && !isRangeFree(story.lines, moved.anchor)) {
    return [...story.lines, detach(story.text, moved)];
  }
  return [...story.lines, moved];
}

function returnTo(draft: StoryDraft, state: EditState, past: readonly EditState[]): StoryDraft {
  return {
    ...state,
    lines: linesAt(state, draft),
    base: toBase(state.base.text, linesAt(state.base, draft)),
    past,
  };
}

/** Follows one change of the story text, whether typed, pasted or undone. */
export function editDraft(draft: StoryDraft, next: string): StoryDraft {
  if (next === draft.text) {
    return draft;
  }
  const past = remember(draft.past, toState(draft));
  const seen = draft.past.filter((state) => state.text === next).at(-1);
  if (seen) {
    return returnTo(draft, seen, past);
  }
  const step = stepBetween(draft.text, next);
  const base = baseFor(draft, step, next);
  const { lines, isWhole, returnedIds } = followStory(base, next);
  const touched = joinRanges(next, afterStep(draft.touched, step), step.after);
  const placedBefore = placedIds(draft.lines);
  const hasReturned = [...returnedIds].some((id) => !placedBefore.has(id));
  const isPasted = step.after.end - step.after.start > 1;
  if (isWhole || (hasReturned && isPasted)) {
    return { ...startDraft(next, lines), touched, past };
  }
  const hasTypedReturn = hasReturned || (draft.hasTypedReturn && base === draft.base);
  return { text: next, lines, base, touched, hasTypedReturn, past };
}

/** Changes the lines but not the text. Placing a line finishes the edit in
 * progress; anything else leaves it as it is. */
export function changeLines(draft: StoryDraft, lines: Line[]): StoryDraft {
  if (lines === draft.lines) {
    return draft;
  }
  const currentById = new Map(draft.lines.map((line) => [line.id, line]));
  const isSamePlacing = lines.every((line) => currentById.get(line.id)?.anchor === line.anchor);
  if (!isSamePlacing) {
    return { ...startDraft(draft.text, lines), past: draft.past };
  }
  const baseLines = linesAt(draft.base, { text: draft.text, lines });
  return { ...draft, lines, base: { ...draft.base, lines: baseLines } };
}

/** Puts a removed line back, following any edits made since it was removed. */
export function restoreLine(draft: StoryDraft, removed: Line, textThen: string): StoryDraft {
  if (draft.lines.some((line) => line.id === removed.id)) {
    return draft;
  }
  const baseLines = addFollowed(draft.base, removed, textThen);
  return {
    ...draft,
    lines: addFollowed(draft, removed, textThen),
    base: { ...draft.base, lines: baseLines },
  };
}
