/**
 * Square-ish mono micro-caps tag: capability strings (FILESYSTEM.READ,
 * GPU.COMPUTE), file formats (PYTORCH_BIN), stage tags. Not a status —
 * stays neutral unless `accent`.
 */
export interface CapabilityChipProps {
  variant?: "default" | "accent" | "ghost";
  children?: React.ReactNode;
}
