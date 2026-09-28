import { style } from "@vanilla-extract/css";
import { c, d, font, r, shadow } from "../tokens.css";

export const strip = style({
  position: "sticky",
  top: 0,
  zIndex: 3,
  display: "flex",
  alignItems: "center",
  gap: d[3],
  marginBottom: d[4],
  padding: `${d[2]} ${d[2]} ${d[2]} ${d[4]}`,
  borderRadius: r.panel,
  background: "rgba(29, 32, 35, 0.86)",
  backdropFilter: "blur(20px) saturate(1.2)",
  boxShadow: shadow.md,
  "@media": { "(min-width: 1120px)": { display: "none" } },
});

export const text = style({
  flex: 1,
  minWidth: 0,
  fontFamily: font.mono,
  fontSize: "12px",
  fontVariantNumeric: "tabular-nums",
  color: c.text,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});
