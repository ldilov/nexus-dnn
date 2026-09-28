import { style } from "@vanilla-extract/css";
import { c, d, font, r } from "../tokens.css";

export const panel = style({
  display: "flex",
  flexDirection: "column",
  gap: d[3],
  padding: d[3],
  borderRadius: r.card,
  background: c.base,
});

export const head = style({ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: d[3] });

export const readout = style({ fontFamily: font.mono, fontSize: "12px", color: c.text, fontVariantNumeric: "tabular-nums" });

export const readoutMuted = style({ color: c.textMuted });

export const controls = style({ display: "flex", alignItems: "flex-start", gap: d[3], flexWrap: "wrap" });
