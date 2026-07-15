import React from "react";
import { cn } from "@/lib/utils";

/**
 * Landing-page glass primitives.
 *
 * These reproduce the layered "liquid glass" technique from
 * `@/components/ui/liquid-glass` (backdrop blur + distortion filter + tint +
 * inner specular highlight) without modifying that file. They rely on the
 * same `#glass-distortion` SVG filter, rendered once by <LandingBackground />.
 */

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Route the backdrop through the #glass-distortion SVG filter (heavier). */
  distort?: boolean;
  /** Tailwind classes for the tint layer. */
  tint?: string;
  contentClassName?: string;
}

export function GlassPanel({
  children,
  className,
  contentClassName,
  distort = false,
  tint = "bg-white/10",
  style,
  ...rest
}: GlassPanelProps) {
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{
        boxShadow: "0 6px 6px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.1)",
        ...style,
      }}
      {...rest}
    >
      <div
        className="absolute inset-0 z-0"
        style={
          distort
            ? {
                backdropFilter: "blur(3px)",
                filter: "url(#glass-distortion)",
                isolation: "isolate",
              }
            : { backdropFilter: "blur(16px)" }
        }
      />
      <div className={cn("absolute inset-0 z-10", tint)} />
      <div
        className="absolute inset-0 z-20"
        style={{
          boxShadow:
            "inset 2px 2px 1px 0 rgba(255, 255, 255, 0.4), inset -1px -1px 1px 1px rgba(255, 255, 255, 0.12)",
        }}
      />
      <div className={cn("relative z-30", contentClassName)}>{children}</div>
    </div>
  );
}

/** Small frosted chip used for badges and floating labels. */
export function GlassChip({
  children,
  className,
  contentClassName,
}: {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}) {
  return (
    <GlassPanel
      className={cn("rounded-full", className)}
      contentClassName={cn(
        "flex items-center gap-2 px-4 py-2 text-sm font-medium text-white",
        contentClassName,
      )}
      tint="bg-white/15"
    >
      {children}
    </GlassPanel>
  );
}
