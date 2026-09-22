/**
 * Segmented plan strip (dependency installer): one 4px cell per step.
 * Segment states: "ok" | "run" | "fail" | "part" | 0/undefined (pending).
 */
export interface PlanStripProps {
  segments: Array<"ok" | "run" | "fail" | "part" | 0 | undefined>;
}
