/**
 * Dashboard stat tile: mono micro-caps key, 28px tabular number, hint.
 * Empty values are an em-dash "—", never "N/A". Lay out in a
 * `repeat(3-4, 1fr)` grid.
 */
export interface StatTileProps {
  /** Micro-caps label, e.g. "RECIPES". */
  label: string;
  /** Big number or "—". */
  value?: string | number;
  /** Small line under the number, e.g. "available to run". */
  hint?: string;
  /** ok = green number; warn = magma hint. */
  tone?: "ok" | "warn";
}
