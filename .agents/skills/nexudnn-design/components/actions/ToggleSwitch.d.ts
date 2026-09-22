/**
 * 36×20 toggle. On-state fills with --accent and glows. Used for
 * enabling extensions, boolean filters ("Show unsupported").
 */
export interface ToggleSwitchProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  /** Optional inline label to the right. */
  label?: string;
  disabled?: boolean;
}
