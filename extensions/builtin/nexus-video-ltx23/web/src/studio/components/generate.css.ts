import { style } from "@vanilla-extract/css";
import { c, d, motion, r } from "../tokens.css";

export const bar = style({
  position: "sticky",
  bottom: `calc(${d[3]} + env(safe-area-inset-bottom, 0px))`,
  zIndex: 2,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: d[4],
  flexWrap: "wrap",
  padding: `${d[3]} ${d[3]} ${d[3]} ${d[5]}`,
  borderRadius: r.panel,
  background: "rgba(29, 32, 35, 0.72)",
  backdropFilter: "blur(20px) saturate(1.2)",
  boxShadow: "var(--shadow-md, 0 12px 32px rgba(0, 0, 0, 0.4))",
  "@media": { "(max-width: 480px)": { padding: d[3] } },
});

export const barStatic = style({ position: "static" });

export const text = style({ display: "flex", flexDirection: "column", gap: "2px", minWidth: 0, flex: "1 1 200px" });

export const summary = style({
  fontSize: "12px",
  color: c.text,
  "@media": {
    "(max-width: 480px)": { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  },
});

export const eta = style({
  fontSize: "12px",
  color: c.accent,
  "@media": { "(max-width: 480px)": { display: "none" } },
});

export const ready = style({
  fontSize: "12px",
  color: c.textMuted,
  "@media": { "(max-width: 480px)": { display: "none" } },
});

export const actions = style({
  display: "flex",
  alignItems: "center",
  gap: d[2],
  flexWrap: "wrap",
  "@media": { "(max-width: 480px)": { flex: "1 1 100%" } },
});

export const blocker = style({ fontSize: "12px", color: c.warnText });

export const generate = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: d[2],
  minHeight: "var(--control-lg, 40px)",
  padding: `0 ${d[6]}`,
  border: "none",
  borderRadius: r.control,
  background: c.magma,
  color: c.onMagma,
  fontFamily: "inherit",
  fontSize: "14px",
  fontWeight: 600,
  cursor: "pointer",
  outline: "none",
  transition: `box-shadow ${motion.fast} ${motion.ease}, background ${motion.fast} ${motion.ease}`,
  selectors: {
    "&:hover:not(:disabled):not([aria-disabled='true'])": { boxShadow: `0 0 18px ${c.magmaGlow}` },
    "&:active:not(:disabled):not([aria-disabled='true'])": { background: c.magmaDim },
    "&:focus-visible": { boxShadow: `0 0 0 2px ${c.surface}, 0 0 0 4px ${c.magma}` },
    "&:disabled, &[aria-disabled='true']": { opacity: 0.4, cursor: "not-allowed" },
  },
  "@media": {
    "(max-width: 640px)": { minHeight: "44px" },
    "(max-width: 480px)": { flex: "1 1 100%" },
  },
});
