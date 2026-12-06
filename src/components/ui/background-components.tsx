"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface RadialGlowBackgroundProps {
  /** Primary center glow color (defaults to Cherry Riot Peach #FFC19D). */
  glowColor?: string;
  /** Optional secondary mid-stop glow color (defaults to Cherry Riot Poppy #FF414D at low alpha). */
  midGlowColor?: string;
  /** Glow opacity (0-1). */
  opacity?: number;
  /** CSS mix-blend-mode for the radial glow layer. */
  mixBlendMode?: React.CSSProperties["mixBlendMode"];
  /** Additional classes for the glow overlay. */
  className?: string;
}

/**
 * Reusable centered radial glow background overlay adapted from
 * background-components.tsx and tuned for the Cherry Riot palette.
 */
export const RadialGlowBackground: React.FC<RadialGlowBackgroundProps> = ({
  glowColor = "#FFC19D",
  midGlowColor = "rgba(255, 65, 77, 0.16)",
  opacity = 0.85,
  mixBlendMode = "multiply",
  className,
}) => {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 z-0", className)}
      style={{
        backgroundImage: `radial-gradient(circle at center, ${glowColor} 0%, ${midGlowColor} 38%, transparent 72%)`,
        opacity,
        mixBlendMode,
      }}
    />
  );
};

export interface ComponentProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: string;
  midGlowColor?: string;
  opacity?: number;
  mixBlendMode?: React.CSSProperties["mixBlendMode"];
}

export const Component: React.FC<ComponentProps> = ({
  className,
  glowColor,
  midGlowColor,
  opacity,
  mixBlendMode,
  children,
  ...props
}) => {
  return (
    <div
      className={cn("min-h-screen w-full relative overflow-hidden bg-[#FFF3DF]", className)}
      {...props}
    >
      <RadialGlowBackground
        glowColor={glowColor}
        midGlowColor={midGlowColor}
        opacity={opacity}
        mixBlendMode={mixBlendMode}
      />
      {children}
    </div>
  );
};

export default Component;

