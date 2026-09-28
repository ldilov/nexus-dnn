import { style } from "@vanilla-extract/css";
import { c, d, font, motion, r, shadow } from "../tokens.css";

export const shell = style({ background: c.low, borderRadius: r.panel, overflow: "hidden" });

export const head = style({
  display: "flex",
  alignItems: "center",
  gap: d[3],
  width: "100%",
  padding: `${d[4]} var(--pad-card, 22px)`,
  border: "none",
  background: "transparent",
  color: c.text,
  fontFamily: "inherit",
  textAlign: "start",
  cursor: "pointer",
  outline: "none",
  transition: `background ${motion.fast} ${motion.ease}`,
  selectors: {
    "&:hover": { background: "rgba(255,255,255,0.03)" },
    "&:focus-visible": { boxShadow: `inset 0 0 0 2px ${c.accent}` },
  },
});

export const headTitle = style({ flex: 1, fontSize: "15px", fontWeight: 600, letterSpacing: "-0.01em" });

export const body = style({
  display: "flex",
  flexDirection: "column",
  gap: d[5],
  padding: "0 var(--pad-card, 22px) var(--pad-card, 22px)",
  selectors: { "&[hidden]": { display: "none" } },
  "@media": { "(max-width: 640px)": { padding: `0 ${d[4]} ${d[4]}` } },
});

export const presetRow = style({ display: "flex", gap: d[5], flexWrap: "wrap", alignItems: "flex-end" });

export const preset = style({
  display: "inline-flex",
  alignItems: "center",
  gap: d[2],
  minHeight: "36px",
  padding: `0 ${d[3]}`,
  borderRadius: r.control,
  background: c.base,
  fontSize: "12.5px",
  color: c.textSoft,
});

export const seed = style({ width: "140px" });

export const pair = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: d[4],
  alignItems: "start",
});

export const knobs = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
  gap: `${d[4]} ${d[5]}`,
});

export const knob = style({ display: "flex", flexDirection: "column", gap: d[2] });

export const knobHead = style({ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: d[2] });

export const knobValue = style({ fontSize: "12.5px", color: c.text });

export const knobValueDrift = style({ fontSize: "12.5px", color: c.magma });

export const knobFoot = style({ fontSize: "10.5px", color: c.textMuted });

export const knobHint = style({ fontSize: "11.5px", lineHeight: 1.4, color: c.textSoft });

export const range = style({
  appearance: "none",
  width: "100%",
  height: "20px",
  margin: 0,
  background: "transparent",
  cursor: "pointer",
  outline: "none",
  selectors: {
    "&::-webkit-slider-runnable-track": {
      height: "4px",
      borderRadius: r.pill,
      background: `linear-gradient(to right, ${c.accentDim} var(--fill), ${c.highest} var(--fill))`,
    },
    "&::-moz-range-track": { height: "4px", borderRadius: r.pill, background: c.highest },
    "&::-moz-range-progress": { height: "4px", borderRadius: r.pill, background: c.accentDim },
    "&::-webkit-slider-thumb": {
      appearance: "none",
      width: "14px",
      height: "14px",
      marginTop: "-5px",
      borderRadius: "50%",
      background: c.text,
      boxShadow: "0 1px 4px rgba(0,0,0,0.5)",
    },
    "&::-moz-range-thumb": { width: "14px", height: "14px", border: "none", borderRadius: "50%", background: c.text },
    "&:focus-visible::-webkit-slider-thumb": { boxShadow: shadow.focus },
    "&:focus-visible::-moz-range-thumb": { boxShadow: shadow.focus },
  },
});

export const foot = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: d[3],
  flexWrap: "wrap",
  fontFamily: font.ui,
});
