import { style } from "@vanilla-extract/css";
import { c, d, font, r, shadow } from "../tokens.css";

export const tabs = style({
  display: "flex", gap: d[2], padding: `${d[3]} ${d[6]}`,
  background: c.low, fontFamily: font.ui,
  "@media": { "(max-width: 640px)": { padding: `${d[3]} ${d[3]}` } },
});

export const tab = style({
  display: "inline-flex", alignItems: "center", justifyContent: "center", gap: d[2],
  border: 0, borderRadius: r.control, padding: `${d[2]} ${d[4]}`, font: "inherit",
  color: c.textSoft, background: "transparent", cursor: "pointer", minHeight: "40px",
  selectors: {
    '&[aria-selected="true"]': { background: c.accentWash, color: c.accent },
    "&:hover": { background: c.base },
    "&:focus-visible": { outline: "none", boxShadow: shadow.focus },
  },
});
