"use client";

import type React from "react";
import Link from "next/link";
import { useId, useSyncExternalStore } from "react";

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
    getServerReducedMotionSnapshot,
  );
}

export type ShinyButtonVariant = "cream" | "dark" | "blue" | "ghost" | "cherry" | "ivory";
export type ShinyButtonSize = "xs" | "sm" | "md" | "lg";

const VARIANT_PRESETS: Record<
  ShinyButtonVariant,
  {
    fillColor: string;
    insetColor: string;
    labelColor: string;
    accentColor: string;
    accentSoftColor: string;
  }
> = {
  cream: {
    fillColor: "#FFF6EC",
    insetColor: "rgba(119, 29, 20, 0.16)",
    labelColor: "#2B1810",
    accentColor: "#D53F2D",
    accentSoftColor: "#F4B99D",
  },
  dark: {
    fillColor: "#771D14",
    insetColor: "rgba(255, 246, 236, 0.2)",
    labelColor: "#FFF6EC",
    accentColor: "#F4B99D",
    accentSoftColor: "#F19A7F",
  },
  blue: {
    fillColor: "#D53F2D",
    insetColor: "rgba(255, 246, 236, 0.22)",
    labelColor: "#FFF6EC",
    accentColor: "#F19A7F",
    accentSoftColor: "#F4B99D",
  },
  ghost: {
    fillColor: "#F4B99D",
    insetColor: "rgba(119, 29, 20, 0.16)",
    labelColor: "#2B1810",
    accentColor: "#D53F2D",
    accentSoftColor: "#E76A5C",
  },
  cherry: {
    fillColor: "#D53F2D",
    insetColor: "rgba(255, 246, 236, 0.22)",
    labelColor: "#FFF6EC",
    accentColor: "#F19A7F",
    accentSoftColor: "#FFF6EC",
  },
  ivory: {
    fillColor: "#FFF6EC",
    insetColor: "rgba(119, 29, 20, 0.16)",
    labelColor: "#2B1810",
    accentColor: "#D53F2D",
    accentSoftColor: "#E76A5C",
  },
};

const SIZE_PRESETS: Record<
  ShinyButtonSize,
  { padding: string; fontSize: string; letterSpacing: string }
> = {
  xs: {
    padding: "0.55rem 1.05rem",
    fontSize: "0.6875rem",
    letterSpacing: "0.14em",
  },
  sm: {
    padding: "0.75rem 1.35rem",
    fontSize: "0.75rem",
    letterSpacing: "0.14em",
  },
  md: {
    padding: "0.9rem 1.65rem",
    fontSize: "0.75rem",
    letterSpacing: "0.16em",
  },
  lg: {
    padding: "1rem 2rem",
    fontSize: "0.8125rem",
    letterSpacing: "0.16em",
  },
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
  insetColor,
  labelColor,
  accentColor,
  accentSoftColor,
  sweepDuration = 3,
  easeDuration = 0.8,
  arcWidth = 5,
  cornerRadius = 999,
  showSpeckle = true,
  showSheen = true,
  speckleOpacity = 0.35,
  ariaLabel,
}: ShinyButtonProps) {
  const reducedMotion = usePrefersReducedMotion();
  const instanceId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const scope = `gleam-edge-${instanceId}`;

  const preset = VARIANT_PRESETS[variant];
  const sizePreset = SIZE_PRESETS[size];
  const resolvedFill = fillColor ?? preset.fillColor;
  const resolvedInset = insetColor ?? preset.insetColor;
  const resolvedLabel = labelColor ?? preset.labelColor;
  const resolvedAccent = accentColor ?? preset.accentColor;
  const resolvedAccentSoft = accentSoftColor ?? preset.accentSoftColor;

  const css = `
    @property --gradient-angle-${instanceId} {
      syntax: "<angle>";
      initial-value: 0deg;
      inherits: false;
    }
    @property --gradient-angle-offset-${instanceId} {
      syntax: "<angle>";
      initial-value: 0deg;
      inherits: false;
    }
    @property --gradient-percent-${instanceId} {
      syntax: "<percentage>";
      initial-value: ${arcWidth}%;
      inherits: false;
    }
    @property --gradient-shine-${instanceId} {
      syntax: "<color>";
      initial-value: white;
      inherits: false;
    }

    .${scope} {
      --gleam-base: ${resolvedFill};
      --gleam-inset: ${resolvedInset};
      --gleam-label: ${resolvedLabel};
      --gleam-accent: ${resolvedAccent};
      --gleam-accent-soft: ${resolvedAccentSoft};
      --animation: gradient-angle-${instanceId} linear infinite;
      --duration: ${sweepDuration}s;
      --shadow-size: 2px;
      --transition: ${easeDuration}s cubic-bezier(0.25, 1, 0.5, 1);

      isolation: isolate;
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      cursor: pointer;
      outline-offset: 4px;
      padding: ${sizePreset.padding};
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: ${sizePreset.fontSize};
      line-height: 1.15;
      font-weight: 700;
      letter-spacing: ${sizePreset.letterSpacing};
      text-transform: uppercase;
      text-decoration: none;
      white-space: nowrap;
      border: 1px solid transparent;
      border-radius: ${cornerRadius}px;
      color: var(--gleam-label);
      background:
        linear-gradient(var(--gleam-base), var(--gleam-base)) padding-box,
        conic-gradient(
          from calc(var(--gradient-angle-${instanceId}) - var(--gradient-angle-offset-${instanceId})),
          transparent,
          var(--gleam-accent) var(--gradient-percent-${instanceId}),
          var(--gradient-shine-${instanceId}) calc(var(--gradient-percent-${instanceId}) * 2),
          var(--gleam-accent) calc(var(--gradient-percent-${instanceId}) * 3),
          transparent calc(var(--gradient-percent-${instanceId}) * 4)
        ) border-box;
      box-shadow: inset 0 0 0 1px var(--gleam-inset), 0 10px 28px rgba(17, 17, 17, 0.22);
      transition: var(--transition);
      transition-property:
        --gradient-angle-offset-${instanceId},
        --gradient-percent-${instanceId},
        --gradient-shine-${instanceId},
        transform;
    }

    .${scope}::before,
    .${scope}::after,
    .${scope} > .shiny-btn-label::before {
      content: "";
      pointer-events: none;
      position: absolute;
      inset-inline-start: 50%;
      inset-block-start: 50%;
      translate: -50% -50%;
      z-index: -1;
    }

    .${scope}:active {
      translate: 0 1px;
    }

    .${scope}:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .${scope}::before {
      --size: calc(100% - var(--shadow-size) * 3);
      --position: 2px;
      --space: calc(var(--position) * 2);
      width: var(--size);
      height: var(--size);
      background: radial-gradient(
        circle at var(--position) var(--position),
        ${variant === "cream" ? "rgba(22, 88, 123, 0.55)" : "rgba(245, 238, 221, 0.85)"} calc(var(--position) / 4),
        transparent 0
      ) padding-box;
      background-size: var(--space) var(--space);
      background-repeat: space;
      mask-image: conic-gradient(
        from calc(var(--gradient-angle-${instanceId}) + 45deg),
        black,
        transparent 10% 90%,
        black
      );
      border-radius: inherit;
      opacity: ${showSpeckle ? speckleOpacity : 0};
      z-index: -1;
    }

    .${scope}::after {
      --animation: shimmer-${instanceId} linear infinite;
      width: 100%;
      aspect-ratio: 1;
      background: linear-gradient(
        -50deg,
        transparent,
        var(--gleam-accent),
        transparent
      );
      mask-image: radial-gradient(circle at bottom, transparent 40%, black);
      opacity: ${showSheen ? 0.55 : 0};
    }

    .${scope} > .shiny-btn-label {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .${scope} > .shiny-btn-label::before {
      --size: calc(100% + 1rem);
      width: var(--size);
      height: var(--size);
      box-shadow: inset 0 -1ex 2rem 4px var(--gleam-accent);
      opacity: 0;
      transition: opacity var(--transition);
      animation: calc(var(--duration) * 1.5) breathe-${instanceId} linear infinite;
    }

    .${scope},
    .${scope}::before,
    .${scope}::after {
      animation:
        var(--animation) var(--duration),
        var(--animation) calc(var(--duration) / 0.4) reverse paused;
      animation-composition: add;
    }

    .${scope}:is(:hover, :focus-visible) {
      --gradient-percent-${instanceId}: 20%;
      --gradient-angle-offset-${instanceId}: 95deg;
      --gradient-shine-${instanceId}: var(--gleam-accent-soft);
    }

    .${scope}:is(:hover, :focus-visible),
    .${scope}:is(:hover, :focus-visible)::before,
    .${scope}:is(:hover, :focus-visible)::after {
      animation-play-state: running;
    }

    .${scope}:is(:hover, :focus-visible) > .shiny-btn-label::before {
      opacity: ${variant === "cream" ? 0.25 : 0.9};
    }

    @keyframes gradient-angle-${instanceId} {
      to {
        --gradient-angle-${instanceId}: 360deg;
      }
    }

    @keyframes shimmer-${instanceId} {
      to {
        rotate: 360deg;
      }
    }

    @keyframes breathe-${instanceId} {
      from,
      to {
        scale: 1;
      }
      50% {
        scale: 1.2;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .${scope},
      .${scope}::before,
      .${scope}::after,
      .${scope} > .shiny-btn-label::before {
        animation: none !important;
      }

      .${scope}:is(:hover, :focus-visible),
      .${scope}:is(:hover, :focus-visible)::before,
      .${scope}:is(:hover, :focus-visible)::after {
        animation-play-state: paused !important;
      }

      .${scope}:is(:hover, :focus-visible) > .shiny-btn-label::before {
        opacity: 0;
      }

      .${scope} {
        transition: none;
      }
    }
  `;

  const content = (
    <span className="shiny-btn-label">{children ?? label}</span>
  );

  const sharedProps = {
    className: `${scope} ${className}`.trim(),
    "aria-label": ariaLabel ?? (typeof children === "string" ? children : label),
    "data-reduced-motion": reducedMotion ? "true" : undefined,
    onClick,
  };

  return (
    <>
      <style>{css}</style>
      {href ? (
        href.startsWith("/") ? (
          <Link href={href} {...sharedProps}>
            {content}
          </Link>
        ) : (
          <a
            href={href}
            target={target ?? "_blank"}
            rel={rel ?? "noopener noreferrer"}
            {...sharedProps}
          >
            {content}
          </a>
        )
      ) : (
        <button type={type} disabled={disabled} {...sharedProps}>
          {content}
        </button>
      )}
    </>
  );
}

export default ShinyButton;

