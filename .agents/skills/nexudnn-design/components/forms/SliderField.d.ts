/**
 * Slider with glowing accent fill and mono readout. `manual` recolors
 * to magma (user-tuned parameter duty). value is normalized 0–1.
 */
export interface SliderFieldProps {
  label?: string;
  /** Normalized 0–1 position. */
  value: number;
  /** Formatted readout, e.g. "0.42" or "256 tok". */
  display?: string;
  /** Magma fill (manual parameter duty). */
  manual?: boolean;
  onChange?: (value: number) => void;
}
