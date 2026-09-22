import { style } from "@vanilla-extract/css";
import { vars } from "../theme/tokens.css";

export const wrapper = style({
  display: "inline-flex",
  alignItems: "center",
  gap: vars.space.md,
  cursor: "pointer",
  userSelect: "none",
  selectors: {
    "&[data-disabled='true']": {
      cursor: "not-allowed",
      opacity: 0.45,
    },
  },
});

export const wrapperEmphasised = style({});

export const input = style({
  position: "absolute",
  opacity: 0,
  pointerEvents: "none",
  width: 0,
  height: 0,
});

export const box = style({
  display: "grid",
  placeItems: "center",
  // audit-allow: px — design-system-spec'd checkbox dimension
  width: "18px",
  // audit-allow: px — design-system-spec'd checkbox dimension
  height: "18px",
  flex: "0 0 auto",
  background: "var(--surface-floor, #000000)",
  border: `1px solid ${vars.color.textFaint}`,
  borderRadius: "var(--r-xs, 4px)",
  color: "transparent",
  transition:
    "background 160ms cubic-bezier(0.2, 0, 0, 1), border-color 160ms cubic-bezier(0.2, 0, 0, 1), color 160ms cubic-bezier(0.2, 0, 0, 1), box-shadow 160ms cubic-bezier(0.2, 0, 0, 1)",
  selectors: {
    [`${wrapper}:hover &`]: {
      borderColor: vars.color.accent,
    },
    [`${input}:focus-visible + &`]: {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: "2px",
    },
    [`${input}:checked + &`]: {
      background: vars.color.accent,
      borderColor: vars.color.accent,
      color: vars.color.surface,
    },
  },
});

export const glyph = style({
  // audit-allow: px — design-system-spec'd glyph size
  fontSize: "14px",
  fontWeight: 700,
  pointerEvents: "none",
});

export const labelBlock = style({
  display: "inline-flex",
  alignItems: "baseline",
  gap: vars.space.sm,
  flexWrap: "wrap",
  fontSize: "0.8125rem",
  color: vars.color.text,
});

export const label = style({
  fontFamily: vars.font.body,
  fontWeight: 400,
  // audit-allow: px — sub-token tracking
  letterSpacing: "-0.01em",
  fontSize: "0.8125rem",
  color: vars.color.text,
  selectors: {
    [`${wrapperEmphasised} &`]: {
      color: vars.color.accent,
    },
  },
});

export const hint = style({
  fontFamily: vars.font.mono,
  fontSize: vars.text.caption,
  color: vars.color.textMuted,
  letterSpacing: 0,
  textTransform: "none",
});
