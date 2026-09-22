/**
 * Mono uppercase pipeline-state label (installer rows). One status
 * signal per row — never stack multiple status colors.
 */
export interface DepStatusProps {
  kind: "pending" | "running" | "ok" | "failed" | "paused";
}
