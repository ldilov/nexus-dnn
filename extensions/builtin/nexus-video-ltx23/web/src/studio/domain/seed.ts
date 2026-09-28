import type { SeedMode, StudioState } from "./types";

export const MAX_SEED = 2 ** 31 - 1;
export const SEED_MODES: readonly SeedMode[] = ["keep", "new"];

export function isValidSeed(v: unknown): v is number {
  return typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX_SEED;
}

/** Uniform integer in [0, MAX_SEED]; `rng` must return [0, 1) like Math.random. */
export function randomSeed(rng: () => number = Math.random): number {
  const r = rng();
  const unit = Number.isFinite(r) ? Math.min(Math.max(r, 0), 1 - Number.EPSILON) : 0;
  return Math.floor(unit * (MAX_SEED + 1));
}

/** Parse the seed field; null for anything that is not a whole number in range. */
export function parseSeed(text: string): number | null {
  const trimmed = text.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const value = Number(trimmed);
  return isValidSeed(value) ? value : null;
}

/** Seed a Generate click actually sends: a fresh draw in "new" mode, else the kept seed. */
export function seedForSubmit(s: Pick<StudioState, "seed" | "seedMode">, rng: () => number = Math.random): number {
  if (s.seedMode === "new") return randomSeed(rng);
  return isValidSeed(s.seed) ? s.seed : 0;
}
