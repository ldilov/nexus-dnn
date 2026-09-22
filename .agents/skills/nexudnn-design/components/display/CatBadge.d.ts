/**
 * Pill category badge (recipe categories, "Core", AI/manual origin).
 * variants: default (violet tint) | core (neutral) | manual (magma) | ai (indigo).
 */
export interface CatBadgeProps {
  variant?: "core" | "manual" | "ai";
  children?: React.ReactNode;
}
