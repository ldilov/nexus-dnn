/**
 * Status pill with 6px dot. The ONLY legal home for status color.
 * kinds: live (green) | idle | warn (amber) | error | accent (running)
 * | ai (indigo gradient, no dot).
 */
export interface StatusChipProps {
  kind?: "live" | "idle" | "warn" | "error" | "accent" | "ai";
  /** Animate the dot (running/streaming). */
  pulse?: boolean;
  children?: React.ReactNode;
}
