import type { ReactNode } from "react";

type GlassVariant = "default" | "elevated" | "dock";

interface GlassPanelProps {
  children: ReactNode;
  variant?: GlassVariant;
  className?: string;
}

const variantClassMap: Record<GlassVariant, string> = {
  default: "glass-panel",
  elevated: "glass-elevated",
  dock: "glass-dock",
};

/**
 * Reusable frosted glass container following Spatial Library OS v2.1 daylight tokens.
 */
export function GlassPanel({
  children,
  variant = "default",
  className = "",
}: GlassPanelProps) {
  return (
    <div className={`${variantClassMap[variant]} ${className}`.trim()}>
      {children}
    </div>
  );
}
