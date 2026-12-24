import { describe, expect, it } from "vitest";
import { alignWords, GONE, withChangedWords } from "./word_alignment";

const split = (text: string): string[] => text.split(" ").filter((word) => word !== "");

function matchedWords(before: string, after: string): string {
  const alignment = alignWords(split(before), split(after));
  const matched = alignment.filter((index) => index !== GONE);
  expect([...matched].sort((a, b) => a - b)).toEqual(matched);
  expect(new Set(matched).size).toBe(matched.length);
  alignment.forEach((target, index) => {
    if (target !== GONE) {
      expect(split(after)[target]).toBe(split(before)[index]);
    }
  });
  return matched.map((index) => split(after)[index]).join(" ");
}

/** Length of the longest common subsequence, the slow and obvious way. */
function longestCommon(a: string[], b: string[]): number {
  let previous = new Array<number>(b.length + 1).fill(0);
  for (const word of a) {
    const row = [0];
    b.forEach((other, column) => {
      const skipped = Math.max(previous[column + 1] ?? 0, row[column] ?? 0);
      if (word === other) {
        row.push((previous[column] ?? 0) + 1);
      } else {
        row.push(skipped);
      }
    });
    previous = row;
  }
  return previous[b.length] ?? 0;
}

describe("alignWords", () => {
  it.each([
    ["", "", ""],
    ["a b c", "a b c", "a b c"],
    ["a b c", "", ""],
    ["", "a b", ""],
    ["a b c d", "a x c d", "a c d"],
    ["a b c", "x a b y c z", "a b c"],
    ["a b c", "d e f", ""],
  ])("matches %j with %j as %j", (before, after, expected) => {
    expect(matchedWords(before, after)).toBe(expected);
  });

  it("finds as many matches as possible in random texts", () => {
    let state = 3;
    const random = (below: number): number => {
      state = (state * 1103515245 + 12345) % 2147483648;
      return Math.floor((state / 2147483648) * below);
    };
    const text = (): string =>
      Array.from({ length: random(14) }, () => "abcd"[random(4)] ?? "a").join(" ");
    for (let round = 0; round < 2000; round += 1) {
      const before = text();
      const after = text();
      const found = split(matchedWords(before, after)).length;
      expect(found).toBe(longestCommon(split(before), split(after)));
    }
  });

  it("treats a completely different long text as rewritten", () => {
    const before = Array.from({ length: 3000 }, (_, index) => `old${index}`);
    const after = Array.from({ length: 3000 }, (_, index) => `new${index}`);
    expect(alignWords(before, after).every((index) => index === GONE)).toBe(true);
  });
});

describe("withChangedWords", () => {
  function changed(before: string, after: string): number[] {
    const [from, to] = [split(before), split(after)];
    return withChangedWords(alignWords(from, to), from, to);
  }

  it("pairs a word with its changed spelling and leaves added words alone", () => {
    expect(changed("end She ran", "end Suddenly she ran")).toEqual([0, 2, 3]);
    expect(changed("looked up", "looked, up")).toEqual([0, 1]);
  });

  it("pairs short stretches of equal length but not longer rewrites", () => {
    expect(changed("a cat sat z", "a dog ran z")).toEqual([0, 1, 2, 3]);
    expect(changed("a cat z", "a big dog z")).toEqual([0, GONE, 3]);
    expect(changed("one two six ten", "bird fox yak elm")).toEqual([GONE, GONE, GONE, GONE]);
  });
});
