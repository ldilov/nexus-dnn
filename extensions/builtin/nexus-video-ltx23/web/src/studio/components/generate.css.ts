import { style } from "@vanilla-extract/css";
import { c, d, motion, r } from "../tokens.css";

export const bar = style({
  position: "sticky",
  bottom: d[3],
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

export const text = style({ display: "flex", flexDirection: "column", gap: "2px", minWidth: 0, flex: "1 1 200px" });

export const summary = style({ fontSize: "12px", color: c.text });

export const ready = style({ fontSize: "12px", color: c.textMuted });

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
    "&:hover:not(:disabled)": { boxShadow: "0 0 18px rgba(255, 132, 57, 0.35)" },
    "&:active:not(:disabled)": { background: c.magmaDim },
    "&:focus-visible": { boxShadow: `0 0 0 2px ${c.surface}, 0 0 0 4px ${c.magma}` },
    "&:disabled": { opacity: 0.4, cursor: "not-allowed" },
  },
  "@media": { "(max-width: 480px)": { flex: "1 1 100%" } },
});
