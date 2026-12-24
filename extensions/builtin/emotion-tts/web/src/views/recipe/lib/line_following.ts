import {
  detach,
  detachedLines,
  placeAt,
  placedLines,
  type Line,
  type TextRange,
} from "./lines";
import { alignWords, GONE, withChangedWords, type Alignment } from "./word_alignment";

export interface Story {
  text: string;
  lines: Line[];
}

interface StoryWord extends TextRange {
  spoken: string;
}

/** A story with its words looked up once, to compare later texts with. */
export interface BaseStory extends Story {
  words: StoryWord[];
}

/** Word positions, first and last included. */
interface WordSpan {
  first: number;
  last: number;
}

interface CastSpan extends WordSpan {
  line: Line;
}

function storyWords(text: string): StoryWord[] {
  return Array.from(text.matchAll(/\S+/g), (match) => ({
    spoken: match[0],
    start: match.index,
    end: match.index + match[0].length,
  }));
}

function spokenWords(words: readonly StoryWord[]): string[] {
  return words.map((word) => word.spoken);
}

export function toBase(text: string, lines: Line[]): BaseStory {
  return { text, lines, words: storyWords(text) };
}

/** The first position from `from` on whose word is not to be skipped. */
function skipWords(
  words: readonly StoryWord[],
  from: number,
  shouldSkip: (word: StoryWord) => boolean,
): number {
  let position = from;
  let word = words[position];
  while (word && shouldSkip(word)) {
    position += 1;
    word = words[position];
  }
  return position;
}

/** The words each placed line covers, in script order. */
function castSpans(words: readonly StoryWord[], lines: readonly Line[]): CastSpan[] {
  const spans: CastSpan[] = [];
  let position = 0;
  for (const line of placedLines(lines)) {
    const { start, end } = line.anchor;
    const first = skipWords(words, position, (word) => word.end <= start);
    position = skipWords(words, first, (word) => word.start < end);
    if (position > first) {
      spans.push({ line, first, last: position - 1 });
    }
  }
  return spans;
}

/** For each word, whether it and the word before it belong to the same line. */
function joinedWords(spans: readonly WordSpan[], wordCount: number): boolean[] {
  const joined = new Array<boolean>(wordCount + 1).fill(false);
  for (const { first, last } of spans) {
    joined.fill(true, first + 1, last + 1);
  }
  return joined;
}

/** A word typed next to its own repetition can be read as either copy. Prefers
 * the reading that puts new words between lines instead of inside one. */
function moveInsertionsOut(exact: Alignment, words: Words, joined: readonly boolean[]): Alignment {
  const alignment = [...exact];
  for (let index = 1; index < alignment.length; index += 1) {
    const before = alignment[index - 1] ?? GONE;
    const added = (alignment[index] ?? GONE) - before - 1;
    if (!joined[index] || before === GONE || added < 1) {
      continue;
    }
    slideLeft(alignment, words, joined, index, added);
  }
  return alignment;
}

interface Words {
  before: readonly string[];
  after: readonly string[];
}

/** Moves words left of an insertion over to its far side until it leaves the line. */
function slideLeft(
  alignment: Alignment,
  words: Words,
  joined: readonly boolean[],
  index: number,
  added: number,
): void {
  let boundary = index;
  while (joined[boundary]) {
    const from = alignment[boundary - 1] ?? GONE;
    const isNextTo = boundary === index || from === (alignment[boundary] ?? GONE) - added - 1;
    if (from === GONE || !isNextTo || words.after[from + added] !== words.before[boundary - 1]) {
      return;
    }
    boundary -= 1;
  }
  for (let moved = boundary; moved < index; moved += 1) {
    alignment[moved] = (alignment[moved] ?? GONE) + added;
  }
}

function countCast(isCast: readonly boolean[], { first, last }: WordSpan): number {
  return isCast.slice(first, last + 1).filter(Boolean).length;
}

/** How far left a deletion among repeated words has to move to take the fewest
 * cast words. */
function gentlestShift(
  alignment: Alignment,
  before: readonly string[],
  isCast: readonly boolean[],
  { first, last }: WordSpan,
): number {
  let best = 0;
  let fewest = countCast(isCast, { first, last });
  for (let shift = 1; shift <= first && fewest > 0; shift += 1) {
    const freed = first - shift;
    if (alignment[freed] === GONE || before[freed] !== before[last - shift + 1]) {
      break;
    }
    const taken = countCast(isCast, { first: freed, last: last - shift });
    if (taken < fewest) {
      fewest = taken;
      best = shift;
    }
  }
  return best;
}

/** Lets each word right of the moved deletion take over its left copy's place. */
function shiftDeletion(alignment: Alignment, deleted: WordSpan, shift: number): void {
  for (let step = 1; step <= shift; step += 1) {
    const freed = deleted.first - step;
    alignment[deleted.last - step + 1] = alignment[freed] ?? GONE;
    alignment[freed] = GONE;
  }
}

/** When one of several repeated words is deleted, keeps the ones that are cast. */
function moveDeletionsOut(exact: Alignment, words: Words, isCast: readonly boolean[]): Alignment {
  const alignment = [...exact];
  for (let index = 1; index < alignment.length; index += 1) {
    const isStart = alignment[index] === GONE && alignment[index - 1] !== GONE;
    if (!isStart) {
      continue;
    }
    let end = index;
    while (end + 1 < alignment.length && alignment[end + 1] === GONE) {
      end += 1;
    }
    const next = alignment[end + 1] ?? words.after.length;
    if (next === (alignment[index - 1] ?? GONE) + 1) {
      const deleted = { first: index, last: end };
      shiftDeletion(alignment, deleted, gentlestShift(alignment, words.before, isCast, deleted));
    }
    index = end;
  }
  return alignment;
}

/** The nearest matched word before a position; -1 at the start of the text. */
function matchedBefore(alignment: Alignment, position: number): number {
  let index = position - 1;
  while (index >= 0 && alignment[index] === GONE) {
    index -= 1;
  }
  return index;
}

function matchedAfter(alignment: Alignment, position: number): number {
  let index = position + 1;
  while (index < alignment.length && alignment[index] === GONE) {
    index += 1;
  }
  return index;
}

/** Where a line's words went. Words written in place of the line's own words
 * belong to it, unless words outside the line were replaced along with them. */
function followSpan(span: WordSpan, alignment: Alignment, afterLength: number): WordSpan | null {
  const before = matchedBefore(alignment, span.first);
  const after = matchedAfter(alignment, span.last);
  const from = (alignment[before] ?? GONE) + 1;
  const to = (alignment[after] ?? afterLength) - 1;
  const firstKept = matchedAfter(alignment, span.first - 1);
  const lastKept = matchedBefore(alignment, span.last + 1);
  const isAlone = { before: before === span.first - 1, after: after === span.last + 1 };
  if (firstKept > span.last) {
    if (isAlone.before && isAlone.after && from <= to) {
      return { first: from, last: to };
    }
    return null;
  }
  let first = alignment[firstKept] ?? from;
  let last = alignment[lastKept] ?? to;
  if (firstKept > span.first && isAlone.before) {
    first = from;
  }
  if (lastKept < span.last && isAlone.after) {
    last = to;
  }
  return { first, last };
}

function rangeOf(words: readonly StoryWord[], span: WordSpan): TextRange {
  return { start: words[span.first]?.start ?? 0, end: words[span.last]?.end ?? 0 };
}

/** Places where a detached line's words now stand, using at least one new word. */
function findPlaces(
  wanted: readonly string[],
  after: readonly string[],
  isNew: readonly boolean[],
  isTaken: readonly boolean[],
): WordSpan[] {
  const places: WordSpan[] = [];
  let first = after.indexOf(wanted[0] ?? "");
  while (first >= 0) {
    const last = first + wanted.length - 1;
    const isSame = wanted.every((word, offset) => after[first + offset] === word);
    const isFree = !isTaken.slice(first, last + 1).includes(true);
    if (isSame && isFree && isNew.slice(first, last + 1).includes(true)) {
      places.push({ first, last });
      first = last;
    }
    first = after.indexOf(wanted[0] ?? "", first + 1);
  }
  return places;
}

function groupByWords(lines: readonly Line[]): Map<string, Line[]> {
  const groups = new Map<string, Line[]>();
  for (const line of lines) {
    if (line.anchor.kind === "detached") {
      const words = spokenWords(storyWords(line.anchor.text)).join(" ");
      groups.set(words, [...(groups.get(words) ?? []), line]);
    }
  }
  return groups;
}

/** Puts detached lines back where their exact words were written. When the words
 * appear more or less often than there are lines, the user has to choose. */
function reattach(lines: readonly Line[], words: readonly StoryWord[], isNew: readonly boolean[]): Line[] {
  const isTaken = words.map(() => false);
  for (const span of castSpans(words, lines)) {
    isTaken.fill(true, span.first, span.last + 1);
  }
  const after = spokenWords(words);
  const placeById = new Map<string, TextRange>();
  for (const [wanted, group] of groupByWords(lines)) {
    const places = findPlaces(wanted.split(" "), after, isNew, isTaken);
    if (wanted === "" || places.length !== group.length) {
      continue;
    }
    group.forEach((line, index) => {
      const place = places[index] as WordSpan;
      isTaken.fill(true, place.first, place.last + 1);
      placeById.set(line.id, rangeOf(words, place));
    });
  }
  return lines.map((line) => {
    const place = placeById.get(line.id);
    if (!place) {
      return line;
    }
    return placeAt(line, place);
  });
}

function alignStory(base: BaseStory, spans: readonly CastSpan[], after: readonly string[]): Alignment {
  const words: Words = { before: spokenWords(base.words), after };
  const joined = joinedWords(spans, base.words.length);
  const isCast = base.words.map(() => false);
  for (const { first, last } of spans) {
    isCast.fill(true, first, last + 1);
  }
  const exact = alignWords(words.before, words.after);
  return moveDeletionsOut(moveInsertionsOut(exact, words, joined), words, isCast);
}

export interface FollowedStory {
  lines: Line[];
  /** True when every line that had a place still has exactly its words. */
  isWhole: boolean;
  /** Lines without a place whose exact words were written somewhere. */
  returnedIds: ReadonlySet<string>;
}

/** Works out where the lines of `base` are in a later text. */
export function followStory(base: BaseStory, next: string): FollowedStory {
  const words = storyWords(next);
  const after = spokenWords(words);
  const spans = castSpans(base.words, base.lines);
  const exact = alignStory(base, spans, after);
  const alignment = withChangedWords(exact, spokenWords(base.words), after);
  const moved = spans.map((span) => {
    const landed = followSpan(span, alignment, after.length);
    if (!landed) {
      return detach(base.text, span.line);
    }
    return placeAt(span.line, rangeOf(words, landed));
  });
  const isNew = words.map(() => true);
  for (const index of exact) {
    if (index !== GONE) {
      isNew[index] = false;
    }
  }
  const waiting = detachedLines(base.lines);
  const followed = [...moved, ...waiting];
  const lines = reattach(followed, words, isNew);
  const lostIds = new Set(detachedLines(followed).map((line) => line.id));
  const returned = placedLines(lines).filter((line) => lostIds.has(line.id));
  const isWhole =
    spans.every((span) => !exact.slice(span.first, span.last + 1).includes(GONE)) &&
    detachedLines(lines).length === waiting.length;
  return { lines, isWhole, returnedIds: new Set(returned.map((line) => line.id)) };
}

/** Keeps every line on its words when the story text changes. A line that loses
 * its words is detached rather than dropped. */
export function moveLines(story: Story, next: string): Line[] {
  if (story.text === next || story.lines.length === 0) {
    return story.lines;
  }
  return followStory(toBase(story.text, story.lines), next).lines;
}
