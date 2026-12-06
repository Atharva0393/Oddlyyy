"use client";

import type React from "react";
import Link from "next/link";
import { useId, useSyncExternalStore } from "react";
import { GlassFilter } from "@/components/ui/liquid-glass-button";
import { cn } from "@/lib/utils";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener("change", callback);
  return () => mediaQueryList.removeEventListener("change", callback);
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    prefersReducedMotion,
    getServerReducedMotionSnapshot
  );
}

export type ShinyButtonVariant =
  | "cream"
  | "dark"
  | "blue"
  | "ghost"
  | "cherry"
  | "ivory";
export type ShinyButtonSize = "xs" | "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ShinyButtonVariant, string> = {
  cream:
    "bg-[#FFF3DF]/75 text-[#480B20] border border-[#480B20]/15 hover:bg-[#FFF3DF]/92",
  ivory:
    "bg-[#FFF3DF]/75 text-[#480B20] border border-[#480B20]/15 hover:bg-[#FFF3DF]/92",
  cherry:
    "bg-[#D90832]/88 text-[#FFF3DF] border border-[#FFF3DF]/25 hover:bg-[#FF414D]/92",
  blue:
    "bg-[#D90832]/88 text-[#FFF3DF] border border-[#FFF3DF]/25 hover:bg-[#FF414D]/92",
  dark:
    "bg-[#480B20]/90 text-[#FFF3DF] border border-[#FFF3DF]/22 hover:bg-[#480B20]",
  ghost:
    "bg-[#FFC19D]/70 text-[#480B20] border border-[#480B20]/15 hover:bg-[#FFC19D]/90",
};

const SIZE_CLASSES: Record<ShinyButtonSize, string> = {
  xs: "px-4 py-2 text-[11px] tracking-[0.14em]",
  sm: "px-5 py-2.5 text-xs tracking-[0.14em]",
  md: "px-6 py-3 text-xs tracking-[0.16em]",
  lg: "px-8 py-3.5 text-[13px] tracking-[0.16em]",
};

export interface ShinyButtonProps {
  label?: string;
  children?: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
  className?: string;
  variant?: ShinyButtonVariant;
  size?: ShinyButtonSize;
  fillColor?: string;
  insetColor?: string;
  labelColor?: string;
  accentColor?: string;
  accentSoftColor?: string;
  sweepDuration?: number;
  easeDuration?: number;
  arcWidth?: number;
  cornerRadius?: number;
  showSpeckle?: boolean;
  showSheen?: boolean;
  speckleOpacity?: number;
  ariaLabel?: string;
}

/**
 * Primary site-wide CTA button powered by the Liquid Glass distortion filter
 * and specular multi-layered glass highlight system in the Cherry Riot palette.
 */
export function ShinyButton({
  label = "Get Started",
  children,
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  onClick,
  className = "",
  variant = "cream",
  size = "md",
  fillColor,
  labelColor,
  ariaLabel,
}: ShinyButtonProps) {
  const reducedMotion = usePrefersReducedMotion();
  const instanceId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const filterId = `container-glass-${instanceId}`;

  const classes = cn(
    "group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-mono font-semibold uppercase whitespace-nowrap select-none",
    "transition-[transform,background-color,box-shadow] duration-300 ease-out",
    !reducedMotion && "hover:scale-[1.03] active:scale-[0.98]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90832] focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const customStyle: React.CSSProperties | undefined =
    fillColor || labelColor
      ? {
          ...(fillColor ? { backgroundColor: fillColor } : {}),
          ...(labelColor ? { color: labelColor } : {}),
        }
      : undefined;

  const inner = (
    <>
      {/* Liquid glass specular rim & inner refraction shadow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-full shadow-[0_0_6px_rgba(72,11,32,0.04),0_4px_14px_rgba(72,11,32,0.12),inset_3px_3px_0.5px_-3px_rgba(255,243,223,0.9),inset_-3px_-3px_0.5px_-3px_rgba(255,243,223,0.85),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.5),inset_0_0_6px_6px_rgba(255,243,223,0.14),0_0_12px_rgba(255,243,223,0.2)] transition-all duration-300"
      />
      {/* SVG turbulence backdrop displacement layer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 isolate -z-10 overflow-hidden rounded-full"
        style={{ backdropFilter: `url("#${filterId}")` }}
      />
      <span className="pointer-events-none relative z-10 inline-flex items-center justify-center gap-2">
        {children ?? label}
      </span>
      <GlassFilter id={filterId} />
    </>
  );

  const sharedProps = {
    className: classes,
    style: customStyle,
    "aria-label": ariaLabel ?? (typeof children === "string" ? children : label),
    "data-reduced-motion": reducedMotion ? "true" : undefined,
    onClick,
  };

  if (href) {
    if (href.startsWith("/")) {
      return (
        <Link href={href} {...sharedProps}>
          {inner}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target={target ?? "_blank"}
        rel={rel ?? "noopener noreferrer"}
        {...sharedProps}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} {...sharedProps}>
      {inner}
    </button>
  );
}

export default ShinyButton;
