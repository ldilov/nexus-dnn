import { style } from "@vanilla-extract/css";
import { c, d, font, motion, r, shadow } from "../tokens.css";

const corner = (x: "left" | "right", y: "top" | "bottom"): string =>
  [
    `linear-gradient(to ${x === "left" ? "right" : "left"}, ${c.accent} 18px, transparent 18px) ${x} ${y} / 100% 1.5px no-repeat`,
    `linear-gradient(to ${y === "top" ? "bottom" : "top"}, ${c.accent} 18px, transparent 18px) ${x} ${y} / 1.5px 100% no-repeat`,
  ].join(", ");

export const frameSpec = style({ fontSize: "11px", color: c.textMuted });

export const stage = style({
  position: "relative",
  display: "grid",
  placeItems: "center",
  alignSelf: "center",
  width: "100%",
  maxWidth: "100%",
  aspectRatio: "1536 / 896",
  padding: 0,
  border: "none",
  borderRadius: r.card,
  background: c.floor,
  color: c.textSoft,
  overflow: "hidden",
  cursor: "pointer",
  outline: "none",
  transition: `box-shadow ${motion.fast} ${motion.ease}`,
  selectors: {
    "&:hover": { boxShadow: `inset 0 0 0 1px ${c.hairline}` },
    "&:focus-visible": { boxShadow: shadow.focus },
    '&[aria-busy="true"]': { cursor: "progress" },
  },
});

export const stageDragging = style({ boxShadow: `inset 0 0 0 2px ${c.accent}`, background: c.accentWash });

export const image = style({ width: "100%", height: "100%", objectFit: "cover", display: "block" });

export const frameGuide = style({
  position: "absolute",
  inset: d[3],
  pointerEvents: "none",
  opacity: 0.55,
  background: [
    corner("left", "top"),
    corner("right", "top"),
    corner("left", "bottom"),
    corner("right", "bottom"),
  ].join(", "),
  transition: `opacity ${motion.fast} ${motion.ease}`,
  selectors: { [`${stage}:hover &, ${stage}:focus-visible &`]: { opacity: 1 } },
});

export const placeholder = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: d[2],
  padding: d[4],
  textAlign: "center",
  fontSize: "14px",
});

export const placeholderHint = style({ fontFamily: font.mono, fontSize: "11px", color: c.textMuted });

export const metaRow = style({ display: "flex", alignItems: "center", gap: d[3], flexWrap: "wrap" });

export const metaText = style({
  flex: "1 1 200px",
  minWidth: 0,
  fontSize: "11.5px",
  color: c.textSoft,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});
