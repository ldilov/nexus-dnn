/**
 * NexuDNN Button. Violet primary for the page's one main action; secondary
 * (outlined) for everything else; `write` (magma) strictly for user
 * write-actions (deploy, install, commit); `danger` is a ghost that warms
 * to error on hover (uninstall, delete).
 * @startingPoint section="Actions" subtitle="Primary / secondary / ghost / write / danger, 3 sizes" viewport="700x260"
 */
export interface ButtonProps {
  /** Visual intent. Default "secondary". */
  variant?: "primary" | "secondary" | "ghost" | "write" | "danger";
  /** Control height: sm=28, md=32, lg=40 (default). */
  size?: "sm" | "md" | "lg";
  /** Leading Material Symbols ligature name, e.g. "play_arrow". */
  icon?: string;
  /** Trailing Material Symbols ligature name, e.g. "arrow_forward". */
  trailingIcon?: string;
  /** Replaces the leading icon with a spinner and blocks input. */
  loading?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
  title?: string;
}
