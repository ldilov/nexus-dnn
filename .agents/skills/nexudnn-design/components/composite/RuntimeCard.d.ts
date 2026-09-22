/**
 * Inference runtime card (Backends). Green outlined READY tag, mono
 * build facts (build · platform · cuda), short description, action
 * row, hairline-topped usage note.
 */
export interface RuntimeCardProps {
  name: string;
  ready?: boolean;
  /** Ghost mono tag "UNAVAILABLE IN THIS BUILD". */
  unavailable?: boolean;
  /** Mono build facts, e.g. ["b8827", "windows-x64", "cuda13"]. */
  build?: string[];
  desc?: string;
  /** Footer note under a hairline. */
  note?: string;
  /** Action buttons row. */
  actions?: React.ReactNode;
}
