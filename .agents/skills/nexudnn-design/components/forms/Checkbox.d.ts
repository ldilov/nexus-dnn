/**
 * 18px square checkbox with accent fill + check glyph. Use ToggleSwitch
 * for on/off state of a live thing; Checkbox for selections and opt-ins.
 */
export interface CheckboxProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}
