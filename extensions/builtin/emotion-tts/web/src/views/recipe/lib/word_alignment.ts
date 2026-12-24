/** For each word before an edit, the index of that word afterwards, or `GONE`. */
export type Alignment = number[];

export const GONE = -1;

/** Beyond this many inserted and deleted words a text counts as rewritten. */
const MAX_EDITS = 1000;
const MAX_FUZZY_PAIRS = 4000;
const MAX_RENAMED_WORDS = 3;
const SIMILAR = 0.5;

type Words = readonly string[];

function commonStart(a: Words, b: Words): number {
  const limit = Math.min(a.length, b.length);
  let length = 0;
  while (length < limit && a[length] === b[length]) {
    length += 1;
  }
  return length;
}

function commonEnd(a: Words, b: Words, limit: number): number {
  let length = 0;
  while (length < limit && a[a.length - 1 - length] === b[b.length - 1 - length]) {
    length += 1;
  }
  return length;
}

/** Reads the furthest-reaching table of Myers' O(ND) diff at diagonal `k`. */
function reachedFrom(table: Int32Array, center: number, k: number, d: number): number {
  const below = table[center + k + 1] ?? 0;
  const left = table[center + k - 1] ?? 0;
  if (k === -d || (k !== d && left < below)) {
    return below;
  }
  return left + 1;
}

/** One table per edit count until both texts are used up; null when too different. */
function searchEdits(a: Words, b: Words): Int32Array[] | null {
  const limit = Math.min(a.length + b.length, MAX_EDITS);
  const center = limit + 1;
  const table = new Int32Array(2 * limit + 3);
  const history: Int32Array[] = [];
  for (let d = 0; d <= limit; d += 1) {
    history.push(table.slice());
    for (let k = -d; k <= d; k += 2) {
      let x = reachedFrom(table, center, k, d);
      while (x < a.length && x - k < b.length && a[x] === b[x - k]) {
        x += 1;
      }
      table[center + k] = x;
      if (x >= a.length && x - k >= b.length) {
        return history;
      }
    }
  }
  return null;
}

/** Longest common subsequence as an alignment; all `GONE` when too different. */
function alignMiddle(a: Words, b: Words): Alignment {
  const alignment: Alignment = new Array<number>(a.length).fill(GONE);
  const history = searchEdits(a, b);
  if (!history) {
    return alignment;
  }
  const center = Math.min(a.length + b.length, MAX_EDITS) + 1;
  let x = a.length;
  let y = b.length;
  for (let d = history.length - 1; d >= 0; d -= 1) {
    const table = history[d] as Int32Array;
    const k = x - y;
    const reached = reachedFrom(table, center, k, d);
    while (x > reached && x > 0 && y > 0 && a[x - 1] === b[y - 1]) {
      x -= 1;
      y -= 1;
      alignment[x] = y;
    }
    const cameFromLeft = reached !== (table[center + k + 1] ?? 0) || k === d;
    if (cameFromLeft && k !== -d) {
      x = reached - 1;
      y = x - (k - 1);
    } else {
      x = reached;
      y = x - (k + 1);
    }
  }
  return alignment;
}

/** Matches the words that are exactly the same in both texts, in order. */
export function alignWords(before: Words, after: Words): Alignment {
  const head = commonStart(before, after);
  const shorter = Math.min(before.length, after.length);
  const tail = commonEnd(before, after, shorter - head);
  const middle = alignMiddle(
    before.slice(head, before.length - tail),
    after.slice(head, after.length - tail),
  );
  return before.map((_word, index) => {
    if (index < head) {
      return index;
    }
    if (index >= before.length - tail) {
      return index + after.length - before.length;
    }
    const matched = middle[index - head] ?? GONE;
    if (matched === GONE) {
      return GONE;
    }
    return matched + head;
  });
}

function plain(word: string): string {
  return word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

/** 1 for the same letters, down to 0 for nothing shared at either end. */
function similarity(a: string, b: string): number {
  const one = [...plain(a)];
  const other = [...plain(b)];
  const longer = Math.max(one.length, other.length);
  if (longer === 0) {
    return 0;
  }
  const start = commonStart(one, other);
  const end = commonEnd(one, other, Math.min(one.length, other.length) - start);
  return (start + end) / longer;
}

interface Gap {
  before: number;
  beforeEnd: number;
  after: number;
  afterEnd: number;
}

/** The stretches where words on both sides have no counterpart. */
function gapsOf(alignment: Alignment, afterLength: number): Gap[] {
  const gaps: Gap[] = [];
  let before = 0;
  let after = 0;
  for (let index = 0; index <= alignment.length; index += 1) {
    const matched = alignment[index] ?? afterLength;
    if (matched === GONE) {
      continue;
    }
    if (index > before && matched > after) {
      gaps.push({ before, beforeEnd: index, after, afterEnd: matched });
    }
    before = index + 1;
    after = matched + 1;
  }
  return gaps;
}

/** Best in-order pairing of similar words inside one gap. */
function pairSimilar(gap: Gap, before: Words, after: Words, alignment: Alignment): void {
  const rows = gap.beforeEnd - gap.before;
  const columns = gap.afterEnd - gap.after;
  if (rows * columns > MAX_FUZZY_PAIRS) {
    return;
  }
  const likeness = (row: number, column: number): number => {
    const value = similarity(before[gap.before + row] ?? "", after[gap.after + column] ?? "");
    if (value < SIMILAR) {
      return 0;
    }
    return value;
  };
  const best = Array.from({ length: rows + 1 }, () => new Array<number>(columns + 1).fill(0));
  const scoreAt = (row: number, column: number): number => best[row]?.[column] ?? 0;
  for (let row = rows - 1; row >= 0; row -= 1) {
    for (let column = columns - 1; column >= 0; column -= 1) {
      const paired = likeness(row, column) + scoreAt(row + 1, column + 1);
      const skipped = Math.max(scoreAt(row + 1, column), scoreAt(row, column + 1));
      (best[row] as number[])[column] = Math.max(paired, skipped);
    }
  }
  let row = 0;
  let column = 0;
  while (row < rows && column < columns) {
    const score = scoreAt(row, column);
    if (score === scoreAt(row + 1, column)) {
      row += 1;
    } else if (score === scoreAt(row, column + 1)) {
      column += 1;
    } else {
      alignment[gap.before + row] = gap.after + column;
      row += 1;
      column += 1;
    }
  }
}

/** Adds words that were changed rather than replaced: similar ones first, then
 * short stretches with as many words before as after. */
export function withChangedWords(exact: Alignment, before: Words, after: Words): Alignment {
  const alignment = [...exact];
  for (const gap of gapsOf(alignment, after.length)) {
    pairSimilar(gap, before, after, alignment);
  }
  for (const gap of gapsOf(alignment, after.length)) {
    const count = gap.beforeEnd - gap.before;
    if (count > MAX_RENAMED_WORDS || count !== gap.afterEnd - gap.after) {
      continue;
    }
    for (let offset = 0; offset < count; offset += 1) {
      alignment[gap.before + offset] = gap.after + offset;
    }
  }
  return alignment;
}
