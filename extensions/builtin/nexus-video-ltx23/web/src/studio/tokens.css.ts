import { keyframes } from "@vanilla-extract/css";

/** Spectral Graphite tokens, resolved from the host's custom properties (they pierce the shadow root). */
export const c = {
  floor: "var(--surface-floor, #000000)",
  surface: "var(--surface, #0c0e10)",
  low: "var(--surface-low, #111416)",
  base: "var(--surface-default, #171a1c)",
  high: "var(--surface-high, #1d2023)",
  highest: "var(--surface-highest, #232629)",
  bright: "var(--surface-bright, #292c30)",
  text: "var(--on-surface, #f0f0f3)",
  textSoft: "var(--on-surface-variant, #aaabae)",
  textMuted: "var(--on-surface-muted, #8c8e92)",
  outline: "var(--outline, #747578)",
  hairline: "rgba(70, 72, 74, 0.35)",
  accent: "var(--accent, #ba9eff)",
  accentDim: "var(--accent-dim, #8455ef)",
  accentGlow: "var(--accent-glow, rgba(132, 85, 239, 0.27))",
  accentWash: "color-mix(in oklab, var(--accent, #ba9eff) 12%, transparent)",
  magma: "var(--tertiary, #ff8439)",
  magmaDim: "var(--tertiary-dim, #fd761a)",
  onMagma: "var(--on-tertiary, #471a00)",
  magmaGlow: "var(--tertiary-glow, rgba(255, 132, 57, 0.35))",
  magmaWash: "color-mix(in oklab, var(--tertiary, #ff8439) 10%, transparent)",
  live: "var(--acid-green, #22c55e)",
  warn: "var(--warning, #f59e0b)",
  warnText: "var(--warning-text, #fef3c7)",
  error: "var(--error, #ff6e84)",
  errorText: "var(--error-text, #fecaca)",
} as const;

export const font = {
  ui: `var(--font-ui, "Inter", system-ui, -apple-system, "Segoe UI", sans-serif)`,
  mono: `var(--font-mono, "JetBrains Mono", ui-monospace, monospace)`,
} as const;

export const d = {
  1: "var(--d-1, 4px)",
  2: "var(--d-2, 8px)",
  3: "var(--d-3, 12px)",
  4: "var(--d-4, 16px)",
  5: "var(--d-5, 20px)",
  6: "var(--d-6, 24px)",
  7: "var(--d-7, 32px)",
  8: "var(--d-8, 44px)",
} as const;

export const r = {
  control: "var(--r-control, 6px)",
  card: "var(--r-card, 10px)",
  panel: "var(--r-panel, 14px)",
  container: "var(--r-container, 16px)",
  pill: "var(--r-pill, 999px)",
} as const;

export const motion = {
  fast: "var(--dur-fast, 150ms)",
  normal: "var(--dur-normal, 250ms)",
  ease: "var(--ease-default, cubic-bezier(0.2, 0, 0, 1))",
  spring: "var(--ease-spring, cubic-bezier(0.34, 1.56, 0.64, 1))",
} as const;

export const shadow = {
  md: "var(--shadow-md, 0 12px 32px rgba(0, 0, 0, 0.4))",
  glow: `0 0 16px ${c.accentGlow}`,
  focus: `0 0 0 2px ${c.surface}, 0 0 0 4px ${c.accent}`,
} as const;

export const pulseDot = keyframes({
  "0%, 100%": { opacity: 1, transform: "scale(1)" },
  "50%": { opacity: 0.55, transform: "scale(0.92)" },
});
