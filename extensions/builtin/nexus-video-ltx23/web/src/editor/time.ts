import type { Rational } from "./types";

function gcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y) [x, y] = [y, x % y];
  return x || 1n;
}
export function rational(n: bigint | number | string, d: bigint | number | string = 1): Rational {
  let a = BigInt(n);
  let b = BigInt(d);
  if (!b) throw new Error("A time denominator cannot be zero.");
  if (b < 0n) {
    a = -a;
    b = -b;
  }
  const divisor = gcd(a, b);
  return { n: String(a / divisor), d: String(b / divisor) };
}
export function decimal(value: string | number): Rational {
  const text = String(value).trim();
  if (text.includes("/")) {
    if (!/^-?\d+\/-?\d+$/.test(text)) throw new Error("Enter a decimal number or n/d fraction.");
    const [n = "0", d = "1"] = text.split("/");
    return rational(n, d);
  }
  if (!/^-?\d+(\.\d+)?$/.test(text)) throw new Error("Enter a decimal number or n/d fraction.");
  const [whole = "0", fraction = ""] = text.split(".");
  return rational(`${whole}${fraction}`, 10n ** BigInt(fraction.length));
}
export const add = (a: Rational, b: Rational): Rational =>
  rational(BigInt(a.n) * BigInt(b.d) + BigInt(b.n) * BigInt(a.d), BigInt(a.d) * BigInt(b.d));
export const sub = (a: Rational, b: Rational): Rational => add(a, rational(-BigInt(b.n), b.d));
export const mul = (a: Rational, b: Rational): Rational =>
  rational(BigInt(a.n) * BigInt(b.n), BigInt(a.d) * BigInt(b.d));
export const div = (a: Rational, b: Rational): Rational => mul(a, rational(b.d, b.n));
export const compare = (a: Rational, b: Rational): number => {
  const difference = BigInt(a.n) * BigInt(b.d) - BigInt(b.n) * BigInt(a.d);
  return difference < 0n ? -1 : difference > 0n ? 1 : 0;
};
export const number = (a: Rational): number => Number(a.n) / Number(a.d);
export const floor = (a: Rational): number => {
  const n = BigInt(a.n);
  const d = BigInt(a.d);
  const value = n / d - (n < 0n && n % d !== 0n ? 1n : 0n);
  if (value > BigInt(Number.MAX_SAFE_INTEGER) || value < BigInt(Number.MIN_SAFE_INTEGER))
    throw new Error("Time is outside the supported range.");
  return Number(value);
};
export const min = (a: Rational, b: Rational): Rational => (compare(a, b) <= 0 ? a : b);
export const max = (a: Rational, b: Rational): Rational => (compare(a, b) >= 0 ? a : b);
export const secondsLabel = (a: Rational): string => number(a).toFixed(3);
export function frameLabel(frame: number, fps: Rational): string {
  const value = number(div(rational(frame), fps));
  const minutes = Math.floor(value / 60);
  return `${String(minutes).padStart(2, "0")}:${(value % 60).toFixed(3).padStart(6, "0")}`;
}
