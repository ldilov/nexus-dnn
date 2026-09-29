import { style } from "@vanilla-extract/css";
import { c, d, font, r, shadow } from "../tokens.css";

export const controls = style({ display: "flex", alignItems: "center", gap: d[4], flexWrap: "wrap" });

export const custom = style({ display: "inline-flex", alignItems: "center", gap: d[2] });

export const customInput = style({ width: "84px" });

export const unit = style({ fontFamily: font.mono, fontSize: "12px", color: c.textMuted });

export const readout = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(112px, 1fr))",
  gap: "2px",
  margin: 0,
  borderRadius: r.card,
  overflow: "hidden",
});

export const stat = style({
  display: "flex",
  flexDirection: "column",
  gap: d[1],
  padding: `${d[3]} ${d[3]}`,
  background: c.base,
});

export const statValue = style({ margin: 0, fontSize: "15px", color: c.text });

export const statStrong = style({ margin: 0, fontSize: "15px", fontWeight: 600, color: c.accent });

export const seedRow = style({
  display: "flex",
  alignItems: "flex-end",
  gap: `${d[3]} ${d[5]}`,
  flexWrap: "wrap",
  paddingTop: d[4],
  boxShadow: `inset 0 1px 0 ${c.hairline}`,
});

export const seedInput = style({ width: "132px" });

export const seedHint = style({ flexBasis: "100%", margin: 0, fontSize: "12.5px", color: c.textMuted });

export const seedError = style([seedHint, { color: c.errorText }]);

export const joinRow = style([seedRow]);

export const joinQuiet = style([seedHint, { fontFamily: font.mono, fontSize: "11.5px" }]);

export const note = style({ margin: 0, fontSize: "12.5px", color: c.warnText });

export const rangeRow = style({
  display: "flex",
  alignItems: "center",
  gap: `${d[1]} ${d[3]}`,
  flexWrap: "wrap",
  margin: 0,
  padding: 0,
  listStyle: "none",
  fontFamily: font.mono,
  fontVariantNumeric: "tabular-nums",
  fontSize: "12px",
  color: c.text,
});

export const rangeGap = style({ color: c.textMuted });

export const moreButton = style({
  minHeight: "24px",
  padding: `0 ${d[3]}`,
  border: "none",
  borderRadius: r.pill,
  background: c.highest,
  color: c.textSoft,
  fontFamily: font.mono,
  fontSize: "11px",
  letterSpacing: "0.04em",
  cursor: "pointer",
  outline: "none",
  selectors: { "&:focus-visible": { boxShadow: shadow.focus }, "&:hover": { color: c.text } },
  "@media": { "(max-width: 640px)": { minHeight: "44px" } },
});

export const recipeGroup = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: d[3],
  "@media": { "(max-width: 640px)": { gridTemplateColumns: "minmax(0, 1fr)" } },
});

export const recipeCard = style({
  display: "flex",
  flexDirection: "column",
  gap: d[1],
  minHeight: "44px",
  padding: d[3],
  border: "none",
  borderRadius: r.card,
  background: c.base,
  color: c.text,
  fontFamily: "inherit",
  textAlign: "start",
  cursor: "pointer",
  outline: "none",
  selectors: {
    "&:hover": { background: c.high },
    "&:focus-visible": { boxShadow: shadow.focus },
    '&[aria-checked="true"]': { background: c.highest, boxShadow: `inset 0 0 0 2px ${c.accent}` },
    '&[aria-checked="true"]:focus-visible': { boxShadow: `inset 0 0 0 2px ${c.accent}, ${shadow.focus}` },
  },
});

export const recipeName = style({
  fontSize: "13.5px",
  fontWeight: 500,
  selectors: { [`${recipeCard}[aria-checked="true"] &`]: { color: c.accent } },
});

export const recipeGloss = style({ fontSize: "12px", color: c.textMuted });

export const recipeEta = style({ fontFamily: font.mono, fontSize: "11px", color: c.textSoft });
