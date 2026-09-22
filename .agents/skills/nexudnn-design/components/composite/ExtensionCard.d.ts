/**
 * Reworked extension gallery card (spec 035). Rules: ONE status chip in
 * the head; capabilities as one quiet mono line (no chip boxes); ONE
 * orange signal max per card — when dependencies are missing the footer
 * shows the magma "Set up · N missing" pill instead of the toggle.
 * @startingPoint section="Composite" subtitle="Extension card — toggle or Set up CTA, one orange signal" viewport="380x240"
 */
export interface ExtensionCardProps {
  /** 1–2 letter mono monogram, e.g. "LL". */
  initials: string;
  name: string;
  /** Shows the quiet CORE tag. */
  core?: boolean;
  version: string;
  publisher?: string;
  /** Appends "· ✓ ready" to the version line. */
  ready?: boolean;
  /** Shows the green Active chip in the head. */
  active?: boolean;
  /** Toggle position when no setup is required. */
  enabled?: boolean;
  /** Missing dependency count — replaces the toggle with Set up CTA. */
  missing?: number;
  /** Capability strings, e.g. ["FILESYSTEM.READ", "GPU.COMPUTE"]. */
  caps?: string[];
  /** Optional runtime metrics. */
  metrics?: { mem: string; lat: string };
  onToggle?: () => void;
  onSetup?: () => void;
  onSettings?: () => void;
  onFolder?: () => void;
}
