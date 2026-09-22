/**
 * Grid of key/value facts with hairline tops (INPUT / OUTPUT / RUNTIME /
 * P95 LATENCY rows on blueprints). Set mono per item for machine values.
 */
export interface KeyValueRowProps {
  items: Array<{ k: string; v: React.ReactNode; mono?: boolean }>;
  columns?: number;
}
