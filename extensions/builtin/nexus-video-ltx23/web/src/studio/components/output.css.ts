import { style } from "@vanilla-extract/css";
import { c, d, font, r } from "../tokens.css";

export const grid = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: d[3],
});

export const option = style({ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: d[2] });

export const cost = style({
  marginLeft: `calc(${d[3]} * 2 + 34px)`,
  fontFamily: font.mono,
  fontSize: "11px",
  fontVariantNumeric: "tabular-nums",
  color: c.textSoft,
});

export const specBar = style({
  display: "flex",
  alignItems: "center",
  gap: d[4],
  flexWrap: "wrap",
  padding: `${d[3]} ${d[4]}`,
  borderRadius: r.card,
  background: c.floor,
});

export const specEyebrow = style({
  fontFamily: font.mono,
  fontSize: "10px",
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: c.accent,
});

export const specList = style({ display: "flex", flexWrap: "wrap", alignItems: "center", margin: 0, gap: d[3] });

export const specItem = style({
  display: "flex",
  alignItems: "center",
  gap: d[3],
  selectors: {
    "& + &::before": {
      content: '""',
      width: "3px",
      height: "3px",
      borderRadius: "50%",
      background: "var(--outline-variant, #46484a)",
    },
  },
});

export const specValue = style({
  margin: 0,
  fontFamily: font.mono,
  fontSize: "12.5px",
  fontVariantNumeric: "tabular-nums",
  color: c.text,
});
