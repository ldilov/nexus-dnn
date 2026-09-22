/**
 * Recessed text input (well on --surface-floor, accent underline on
 * focus). Set `manual` for user-typed creative input — switches the
 * focus to magma per the palette duty rules.
 */
export interface TextInputProps {
  /** Micro-caps label above the field. */
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  /** Render a textarea instead. */
  multiline?: boolean;
  rows?: number;
  /** Magma focus ring (user-input duty). */
  manual?: boolean;
  invalid?: boolean;
  /** Hint below the field. */
  help?: string;
  /** Error message below the field (overrides help). */
  error?: string;
  disabled?: boolean;
  type?: string;
}
