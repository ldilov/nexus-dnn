/**
 * Search input with leading glyph. `mono` renders the query in
 * JetBrains Mono (registry/technical searches like Model Foundry).
 */
export interface SearchFieldProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  /** Mono query text for technical registries. */
  mono?: boolean;
}
