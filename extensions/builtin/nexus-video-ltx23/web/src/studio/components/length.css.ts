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
