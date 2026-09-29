import { style } from "@vanilla-extract/css";
import { c, d, font, r } from "../tokens.css";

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

export const rounded = style({ margin: 0, fontSize: "12.5px", color: c.textSoft });
