"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export const xrayConfig = {
  defaultRadius: 72,
  expandedRadius: 135,
  mobileDefaultRadius: 56,
  mobileExpandedRadius: 96,

  positionEase: 0.16,
  radiusEase: 0.13,

  idlePositionX: 0.76,
  idlePositionY: 0.35,

  gridSize: 22,

  surfaceBackground: "#FFF3DF",
  surfaceText: "#480B20",

  accentColor: "#D90832",

  xrayBackground: "#480B20",
  xrayText: "#FFC19D",
  xrayOutline: "#FFF3DF",

  lensBorderWidth: 1,
  lensOuterRingWidth: 4,
} as const;

export interface MobileProofItem {
  title: string;
  sub: string;
}

export interface InteractiveXRayProps {
  containerRef: React.RefObject<HTMLElement | null>;
  activeWord: string;
  mobileProof: readonly MobileProofItem[];
}

/**
 * Cursor-responsive X-Ray reveal layer and synchronized optical lens outline.
 * Mirrors the exact geometry of RedesignHero's surface layer so outlined
 * typography, structural guides, and technical annotations align pixel-for-pixel.
 */
export const InteractiveXRay: React.FC<InteractiveXRayProps> = ({
  containerRef,
  activeWord,
  mobileProof,
}) => {
  const xrayLayerRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const prefersReduced = !!useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const xrayLayer = xrayLayerRef.current;
    const lens = lensRef.current;
    if (!container || !xrayLayer || !lens) return;

    let width = container.clientWidth || 1;
    let height = container.clientHeight || 1;
    let isMobile = width < 768;

    const getDefaultRadius = () =>
      isMobile ? xrayConfig.mobileDefaultRadius : xrayConfig.defaultRadius;
    const getExpandedRadius = () =>
      isMobile ? xrayConfig.mobileExpandedRadius : xrayConfig.expandedRadius;

    let currentX = width * xrayConfig.idlePositionX;
    let currentY = height * xrayConfig.idlePositionY;
    let targetX = currentX;
    let targetY = currentY;

    let currentRadius: number = getDefaultRadius();
    let targetRadius: number = currentRadius;

    let isPointerInside = false;
    let isPressed = false;
    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let rafId: number | null = null;
    let lastTime = performance.now();

    const applyVisuals = (x: number, y: number, r: number) => {
      xrayLayer.style.setProperty("--lens-x", `${x.toFixed(2)}px`);
      xrayLayer.style.setProperty("--lens-y", `${y.toFixed(2)}px`);
      xrayLayer.style.setProperty("--lens-radius", `${r.toFixed(2)}px`);

      lens.style.left = `${x.toFixed(2)}px`;
      lens.style.top = `${y.toFixed(2)}px`;
      lens.style.width = `${(r * 2).toFixed(2)}px`;
      lens.style.height = `${(r * 2).toFixed(2)}px`;
    };

    applyVisuals(currentX, currentY, currentRadius);

    if (prefersReduced) {
      const resizeObserver = new ResizeObserver(() => {
        width = container.clientWidth || 1;
        height = container.clientHeight || 1;
        isMobile = width < 768;
        applyVisuals(
          width * xrayConfig.idlePositionX,
          height * xrayConfig.idlePositionY,
          getDefaultRadius(),
        );
      });
      resizeObserver.observe(container);
      return () => resizeObserver.disconnect();
    }

    const step = (now: number) => {
      rafId = null;
      if (!isInViewport || !isTabVisible) return;

      const dt = Math.min(now - lastTime, 64);
      lastTime = now;
      const frameScale = dt / 16.6667;

      const posFactor = 1 - Math.pow(1 - xrayConfig.positionEase, frameScale);
      const radFactor = 1 - Math.pow(1 - xrayConfig.radiusEase, frameScale);

      currentX += (targetX - currentX) * posFactor;
      currentY += (targetY - currentY) * posFactor;
      currentRadius += (targetRadius - currentRadius) * radFactor;

      applyVisuals(currentX, currentY, currentRadius);

      const settled =
        Math.abs(targetX - currentX) < 0.08 &&
        Math.abs(targetY - currentY) < 0.08 &&
        Math.abs(targetRadius - currentRadius) < 0.08;

      if (!settled) {
        rafId = requestAnimationFrame(step);
      }
    };

    const ensureAnimating = () => {
      if (rafId === null && isInViewport && isTabVisible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const updatePointerTarget = (clientX: number, clientY: number) => {
      const bounds = container.getBoundingClientRect();
      targetX = Math.max(0, Math.min(bounds.width, clientX - bounds.left));
      targetY = Math.max(0, Math.min(bounds.height, clientY - bounds.top));
      ensureAnimating();
    };

    const resetToIdle = () => {
      isPointerInside = false;
      isPressed = false;
      targetX = width * xrayConfig.idlePositionX;
      targetY = height * xrayConfig.idlePositionY;
      targetRadius = getDefaultRadius();
      ensureAnimating();
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      isPointerInside = true;
      updatePointerTarget(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" && !isPressed) return;
      isPointerInside = true;
      updatePointerTarget(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl?.closest(
          'a, button, input, textarea, select, [role="button"], [data-interactive]',
        )
      ) {
        return;
      }
      isPressed = true;
      isPointerInside = true;
      updatePointerTarget(e.clientX, e.clientY);
      targetRadius = getExpandedRadius();
      ensureAnimating();
    };

    const onPointerUpOrCancel = (e: PointerEvent) => {
      if (!isPressed) return;
      isPressed = false;
      targetRadius = getDefaultRadius();
      if (e.pointerType === "touch") {
        resetToIdle();
      } else {
        ensureAnimating();
      }
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      resetToIdle();
    };

    const onWindowBlur = () => {
      resetToIdle();
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        ensureAnimating();
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      width = container.clientWidth || 1;
      height = container.clientHeight || 1;
      isMobile = width < 768;
      if (!isPointerInside) {
        targetX = width * xrayConfig.idlePositionX;
        targetY = height * xrayConfig.idlePositionY;
      }
      if (!isPressed) {
        targetRadius = getDefaultRadius();
      }
      ensureAnimating();
    });

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
        if (isInViewport) {
          ensureAnimating();
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.01 },
    );

    resizeObserver.observe(container);
    intersectionObserver.observe(container);

    container.addEventListener("pointerenter", onPointerEnter);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerup", onPointerUpOrCancel);
    window.addEventListener("pointercancel", onPointerUpOrCancel);
    window.addEventListener("blur", onWindowBlur);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerup", onPointerUpOrCancel);
      window.removeEventListener("pointercancel", onPointerUpOrCancel);
      window.removeEventListener("blur", onWindowBlur);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [containerRef, prefersReduced]);

  return (
    <>
      {/* Layer 2 — Hidden Cherry-Red Engineering Blueprint */}
      <div
        ref={xrayLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between overflow-hidden rounded-[inherit] px-5 py-6 text-[#FFF3DF] select-none sm:px-10 sm:py-9 lg:px-14 lg:py-11"
        style={{
          backgroundColor: xrayConfig.xrayBackground,
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.13) 1px, transparent 1px)`,
          backgroundSize: `${xrayConfig.gridSize}px ${xrayConfig.gridSize}px`,
          clipPath: "circle(var(--lens-radius, 72px) at var(--lens-x, 76%) var(--lens-y, 35%))",
        }}
      >
        {/* Structural Blueprint Guides & Corner Anchors */}
        <div className="pointer-events-none absolute inset-5 rounded-2xl border border-dashed border-white/25 sm:inset-8 lg:inset-10">
          <span className="absolute -left-[3px] -top-[3px] size-1.5 bg-[#FFF3DF]" />
          <span className="absolute -right-[3px] -top-[3px] size-1.5 bg-[#FFF3DF]" />
          <span className="absolute -bottom-[3px] -left-[3px] size-1.5 bg-[#FFF3DF]" />
          <span className="absolute -bottom-[3px] -right-[3px] size-1.5 bg-[#FFF3DF]" />
        </div>

        {/* Center Crosshair Guides */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px border-l border-dashed border-white/20 md:block" />
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px border-t border-dashed border-white/20" />

        {/* TOP ROW: Aligned Tagline + Technical Code Annotation */}
        <div className="relative z-10 mb-3 flex items-start justify-between gap-4 md:mb-0">
          <div className="relative pt-1">
            <p className="font-serif italic text-base leading-snug text-[#FFF3DF]/90 sm:text-lg lg:text-xl">
              Creative direction.
              <br />
              Engineering that lasts.
            </p>
            <span className="pointer-events-none absolute left-0 top-full mt-1 whitespace-nowrap font-mono text-[10px] tracking-[0.14em] text-[#FFF3DF]/70">
              {"// layer: blueprint.v2"}
            </span>
          </div>

          <div className="hidden text-right font-mono text-[11px] leading-relaxed tracking-[0.06em] text-[#FFF3DF]/85 sm:block">
            <p className="text-[#FFF3DF]">&lt;oddlyyy.studio /&gt;</p>
            <p className="text-white/60">GRID: 22px · TRACK: 0.16</p>
          </div>
        </div>

        {/* CENTER HEADLINE COMPOSITION — Pixel-Aligned Outlined Typography */}
        <div className="relative z-10 my-auto py-4 md:py-2 md:text-center">
          {/* Code Annotation Block (Desktop Left/Right) */}
          <div className="pointer-events-none absolute -top-6 left-2 hidden font-mono text-[11px] leading-snug text-[#FFF3DF]/80 lg:block">
            <p>display: creative;</p>
            <p>innovation: true;</p>
            <p>ordinary: false;</p>
          </div>
          <div className="pointer-events-none absolute -top-6 right-2 hidden text-right font-mono text-[11px] leading-snug text-[#FFF3DF]/80 lg:block">
            <p>render(idea);</p>
            <p>build(experience);</p>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-x-3 -inset-y-2 border border-dashed border-white/35">
              <span className="absolute -left-[3px] -top-[3px] size-1.5 bg-[#FFF3DF]" />
              <span className="absolute -right-[3px] -top-[3px] size-1.5 bg-[#FFF3DF]" />
              <span className="absolute -bottom-[3px] -left-[3px] size-1.5 bg-[#FFF3DF]" />
              <span className="absolute -bottom-[3px] -right-[3px] size-1.5 bg-[#FFF3DF]" />
            </div>

            <div className="font-display uppercase tracking-[-0.02em] leading-[0.92]">
              <span className="flex flex-col gap-2 text-[clamp(2.85rem,11vw,5.25rem)] md:flex-row md:items-center md:justify-center md:gap-5 md:text-7xl lg:text-[6.25rem] xl:text-[7.25rem]">
                <span
                  style={{
                    color: "transparent",
                    WebkitTextStroke: `1px ${xrayConfig.xrayOutline}`,
                  }}
                >
                  WE MAKE
                </span>
                <span className="relative inline-flex min-w-[165px] items-center justify-center self-start overflow-hidden rounded-full border border-dashed border-[#FFF3DF]/75 bg-transparent px-5 py-1 font-serif text-[clamp(2.1rem,8vw,4rem)] font-semibold italic lowercase tracking-[-0.02em] text-[#FFF3DF] md:min-w-[270px] md:self-auto md:px-8 md:py-2 md:text-6xl lg:text-[4.5rem] xl:text-[5.25rem]">
                  <span
                    style={{
                      color: "transparent",
                      WebkitTextStroke: `1px ${xrayConfig.xrayOutline}`,
                    }}
                  >
                    {activeWord}
                  </span>
                </span>
              </span>

              <span
                className="mt-2 block text-[clamp(2.4rem,9.5vw,4.75rem)] md:mt-3 md:text-7xl lg:text-[6.25rem] xl:text-[7.5rem]"
                style={{
                  color: "transparent",
                  WebkitTextStroke: `1px ${xrayConfig.xrayOutline}`,
                }}
              >
                FEEL DIFFERENT.
              </span>
            </div>
          </div>
        </div>

        {/* MOBILE 2x2 PROOF WIREFRAME */}
        <div className="relative z-10 my-4 grid grid-cols-2 gap-2 md:hidden">
          {mobileProof.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-dashed border-white/45 bg-transparent p-3 text-[#FFF3DF]"
            >
              <span className="block font-mono text-xs font-bold uppercase tracking-tight">
                {item.title}
              </span>
              <span className="mt-0.5 block font-mono text-[11px] text-[#FFF3DF]/80">
                {item.sub}
              </span>
            </div>
          ))}
        </div>

        {/* BOTTOM ROW: Aligned Pitch Outline + Wireframe CTAs */}
        <div className="relative z-10 flex flex-col justify-between gap-5 border-t border-dashed border-white/40 pt-2 md:flex-row md:items-end">
          <div className="max-w-md pt-3">
            <p className="font-primary text-sm leading-relaxed text-[#FFF3DF]/85 sm:text-base">
              An independent creative-tech studio crafting bespoke digital
              platforms, intelligent AI automations, and distinctive brand
              systems that refuse to blend in.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 pt-3 md:w-auto">
            <div className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-dashed border-[#FFF3DF]/80 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF3DF] md:flex-initial">
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4 text-[#FFF3DF]" />
            </div>
            <div className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-dashed border-[#FFF3DF]/60 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF3DF] md:flex-initial">
              <span>View Our Work</span>
              <Play className="h-3.5 w-3.5 text-[#FFF3DF]" />
            </div>
          </div>
        </div>
      </div>

      {/* Layer 3 — Synchronized Circular Optical Lens Outline */}
      <div
        ref={lensRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: "76%",
          top: "35%",
          width: `${xrayConfig.defaultRadius * 2}px`,
          height: `${xrayConfig.defaultRadius * 2}px`,
          border: `${xrayConfig.lensBorderWidth}px solid ${xrayConfig.accentColor}`,
          boxShadow: `0 0 0 ${xrayConfig.lensOuterRingWidth}px rgba(255, 243, 223, 0.33)`,
        }}
      />
    </>
  );
};

export default InteractiveXRay;
