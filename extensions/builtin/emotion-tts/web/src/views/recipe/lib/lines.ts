import { isRecord } from "../../../services/browser_store";

export interface TextRange {
  start: number;
  end: number;
}

export type PlacedAnchor = { kind: "placed" } & TextRange;

/** Where a line sits in the story, or the words it had when it lost its place. */
export type LineAnchor = PlacedAnchor | { kind: "detached"; text: string };

/** One cast piece of the story. Its identity survives edits, recasts and renders. */
export interface Line {
  id: string;
  anchor: LineAnchor;
  voiceId: string;
  emotion: string;
  seed: number;
  keptTakeId: string | null;
}

export type PlacedLine = Line & { anchor: PlacedAnchor };

export interface Word extends TextRange {
  index: number;
  /** The word with its trailing whitespace, ready to render. */
  text: string;
  kind: "narration" | "dialogue";
}

export interface Paragraph {
  id: string;
  words: Word[];
}

const MAX_SEED = 2 ** 31 - 1;
const LABEL_DIGITS = 3;
const PARAGRAPH_BREAK = /\n\s*\n/g;
const WORD = /\S+\s*/g;
const QUOTE = /[“”"]/;

let lineSequence = 0;

/** Unique across reloads, because lines and their takes outlive the page. */
export function newLineId(): string {
  lineSequence += 1;
  return `line-${Date.now().toString(36)}-${lineSequence}`;
}

export function newSeed(): number {
  return Math.floor(Math.random() * MAX_SEED);
}

export function isSpace(character: string | undefined): boolean {
  return character === undefined || /\s/.test(character);
}

/** Tracks whether a word leaves an open quotation behind. */
function isQuoteOpenAfter(word: string, isOpen: boolean): boolean {
  let open = isOpen;
  for (const character of word) {
    if (character === "“") {
      open = true;
    } else if (character === "”") {
      open = false;
    } else if (character === '"') {
      open = !open;
    }
  }
  return open;
}

function wordKind(word: string, isQuoteOpen: boolean): Word["kind"] {
  if (isQuoteOpen || QUOTE.test(word)) {
    return "dialogue";
  }
  return "narration";
}

function paragraphWords(chunk: string, offset: number, firstIndex: number): Word[] {
  const words: Word[] = [];
  let isQuoteOpen = false;
  for (const match of chunk.matchAll(WORD)) {
    const text = match[0];
    const start = offset + match.index;
    words.push({
      index: firstIndex + words.length,
      text,
      start,
      end: start + text.trimEnd().length,
      kind: wordKind(text, isQuoteOpen),
    });
    isQuoteOpen = isQuoteOpenAfter(text, isQuoteOpen);
  }
  return words;
}

function paragraphChunks(text: string): { chunk: string; offset: number }[] {
  const chunks: { chunk: string; offset: number }[] = [];
  let offset = 0;
  for (const match of text.matchAll(PARAGRAPH_BREAK)) {
    chunks.push({ chunk: text.slice(offset, match.index), offset });
    offset = match.index + match[0].length;
  }
  chunks.push({ chunk: text.slice(offset), offset });
  return chunks;
}

/** Splits the story into paragraphs of clickable words with exact positions. */
export function splitScript(text: string): Paragraph[] {
  const paragraphs: Paragraph[] = [];
  let nextIndex = 0;
  for (const { chunk, offset } of paragraphChunks(text)) {
    const words = paragraphWords(chunk, offset, nextIndex);
    if (words.length === 0) {
      continue;
    }
    paragraphs.push({ id: `p${paragraphs.length}`, words });
    nextIndex += words.length;
  }
  return paragraphs;
}

export function wordsOf(paragraphs: readonly Paragraph[]): Word[] {
  return paragraphs.flatMap((paragraph) => paragraph.words);
}

/** The text range between two words, whichever was picked first. */
export function wordRange(words: readonly Word[], from: number, to: number): TextRange {
  const first = words[Math.min(from, to)];
  const last = words[Math.max(from, to)];
  if (!first || !last) {
    return { start: 0, end: 0 };
  }
  return { start: first.start, end: last.end };
}

export function isPlaced(line: Line): line is PlacedLine {
  return line.anchor.kind === "placed";
}

/** Lines that have a place in the story, in script order. */
export function placedLines(lines: readonly Line[]): PlacedLine[] {
  return lines.filter(isPlaced).sort((a, b) => a.anchor.start - b.anchor.start);
}

export function detachedLines(lines: readonly Line[]): Line[] {
  return lines.filter((line) => !isPlaced(line));
}

export function lineText(storyText: string, line: Line): string {
  if (line.anchor.kind === "detached") {
    return line.anchor.text;
  }
  return storyText.slice(line.anchor.start, line.anchor.end);
}

export function overlaps(a: TextRange, b: TextRange): boolean {
  return a.start < b.end && b.start < a.end;
}

/** The line each cast word belongs to, by word index. Both lists are in script order. */
export function linesByWord(
  words: readonly Word[],
  sorted: readonly PlacedLine[],
): Map<number, PlacedLine> {
  const byWord = new Map<number, PlacedLine>();
  let position = 0;
  for (const word of words) {
    while (position < sorted.length && sorted[position]!.anchor.end <= word.start) {
      position += 1;
    }
    const line = sorted[position];
    if (line && overlaps(line.anchor, word)) {
      byWord.set(word.index, line);
    }
  }
  return byWord;
}

export function isRangeFree(lines: readonly Line[], range: TextRange): boolean {
  return lines.every((line) => !isPlaced(line) || !overlaps(line.anchor, range));
}

/** SEG-001… labels in script order. */
export function lineLabels(sorted: readonly PlacedLine[]): Map<string, string> {
  const labels = new Map<string, string>();
  sorted.forEach((line, index) => {
    labels.set(line.id, `SEG-${String(index + 1).padStart(LABEL_DIGITS, "0")}`);
  });
  return labels;
}

/** Moves a line to a range; the same object when it is already there. */
export function placeAt(line: Line, range: TextRange): Line {
  const { anchor } = line;
  if (anchor.kind === "placed" && anchor.start === range.start && anchor.end === range.end) {
    return line;
  }
  return { ...line, anchor: { kind: "placed", start: range.start, end: range.end } };
}

/** Takes a line out of the story but keeps the words it had. */
export function detach(storyText: string, line: Line): Line {
  return { ...line, anchor: { kind: "detached", text: lineText(storyText, line) } };
}

/** Swaps in a new version of the line with the same id. */
export function replaceLine(lines: readonly Line[], next: Line): Line[] {
  return lines.map((line) => {
    if (line.id === next.id) {
      return next;
    }
    return line;
  });
}

/** Casts a free range. Casting the words of a detached line again revives that
 * line, so it keeps its identity and takes. */
export function castRange(
  storyText: string,
  lines: readonly Line[],
  range: TextRange,
  cast: Pick<Line, "voiceId" | "emotion">,
): { lines: Line[]; lineId: string } {
  const words = storyText.slice(range.start, range.end);
  const lost = lines.find((line) => line.anchor.kind === "detached" && line.anchor.text === words);
  if (lost) {
    const revived = placeAt({ ...lost, ...cast }, range);
    return { lines: replaceLine(lines, revived), lineId: revived.id };
  }
  const anchor: PlacedAnchor = { kind: "placed", start: range.start, end: range.end };
  const line: Line = { id: newLineId(), anchor, ...cast, seed: newSeed(), keptTakeId: null };
  return { lines: [...lines, line], lineId: line.id };
}

function parseAnchor(storyText: string, raw: unknown): LineAnchor | null {
  if (!isRecord(raw)) {
    return null;
  }
  if (raw.kind === "detached" && typeof raw.text === "string") {
    return { kind: "detached", text: raw.text };
  }
  const { start, end } = raw;
  if (raw.kind !== "placed" || !Number.isInteger(start) || !Number.isInteger(end)) {
    return null;
  }
  const range = { start: start as number, end: end as number };
  if (range.start < 0 || range.end <= range.start || range.end > storyText.length) {
    return null;
  }
  return { kind: "placed", ...range };
}

function parseSeed(raw: unknown): number {
  if (typeof raw === "number" && Number.isInteger(raw) && raw >= 0 && raw <= MAX_SEED) {
    return raw;
  }
  return newSeed();
}

function parseLine(storyText: string, raw: unknown): Line | null {
  if (!isRecord(raw) || typeof raw.id !== "string") {
    return null;
  }
  const anchor = parseAnchor(storyText, raw.anchor);
  if (!anchor || typeof raw.voiceId !== "string" || typeof raw.emotion !== "string") {
    return null;
  }
  let keptTakeId: string | null = null;
  if (typeof raw.keptTakeId === "string") {
    keptTakeId = raw.keptTakeId;
  }
  const { id, voiceId, emotion } = raw as { id: string; voiceId: string; emotion: string };
  return { id, anchor, voiceId, emotion, seed: parseSeed(raw.seed), keptTakeId };
}

function canAdd(lines: readonly Line[], line: Line): boolean {
  if (lines.some((other) => other.id === line.id)) {
    return false;
  }
  return !isPlaced(line) || isRangeFree(lines, line.anchor);
}

/** Reads saved lines; damaged, repeated or overlapping ones are left out. */
export function parseLines(storyText: string, raw: unknown): Line[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const lines: Line[] = [];
  for (const entry of raw) {
    const line = parseLine(storyText, entry);
    if (line && canAdd(lines, line)) {
      lines.push(line);
    }
  }
  return lines;
}

function wordsByLegacyId(storyText: string): Map<unknown, Word> {
  const byId = new Map<unknown, Word>();
  for (const paragraph of splitScript(storyText)) {
    paragraph.words.forEach((word, index) => byId.set(`${paragraph.id}s${index}`, word));
  }
  return byId;
}

/** The range of the first unbroken run of words, since old casts could drift apart. */
function firstRun(words: readonly Word[]): TextRange | null {
  const sorted = [...words].sort((a, b) => a.index - b.index);
  const [first] = sorted;
  if (!first) {
    return null;
  }
  let last = first;
  for (const word of sorted.slice(1)) {
    if (word.index !== last.index + 1) {
      break;
    }
    last = word;
  }
  return { start: first.start, end: last.end };
}

/** Converts casts saved as word positions, using the story text saved with them. */
export function linesFromCastJobs(storyText: string, raw: unknown): Line[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const byId = wordsByLegacyId(storyText);
  const lines: Line[] = [];
  for (const job of raw) {
    if (!isRecord(job) || !Array.isArray(job.segIds)) {
      continue;
    }
    const words = job.segIds.map((id: unknown) => byId.get(id)).filter((word) => word !== undefined);
    const range = firstRun(words);
    if (!range) {
      continue;
    }
    const line = parseLine(storyText, { ...job, anchor: { kind: "placed", ...range } });
    if (line && canAdd(lines, line)) {
      lines.push(line);
    }
  }
  return lines;
}
