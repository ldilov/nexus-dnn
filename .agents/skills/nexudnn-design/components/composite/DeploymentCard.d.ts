/**
 * Deployment card — a saved working state. Title + saved chip, mono
 * slug in dim violet, mono FROM/RUNS/UPDATED facts, and a module chip
 * linking back to its source module.
 */
export interface DeploymentCardProps {
  title: string;
  /** Full mono slug, e.g. "local-chat-683179…". */
  slug: string;
  from?: string;
  runs?: number;
  /** Locale timestamp, e.g. "5/6/2026, 10:39:24 PM". */
  updated?: string;
  /** Source module display name for the chip. */
  module?: string;
  moduleMonogram?: string;
}
