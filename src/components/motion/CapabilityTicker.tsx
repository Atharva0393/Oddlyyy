"use client";

import React, { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap, useGSAP, GSAP_MEDIA } from "./gsap";
import { cn } from "@/lib/utils";

const CAPABILITIES = [
  "Creative Direction",
  "Digital Experiences",
  "Brand Identity",
  "Web Development",
  "AI & Automation",
  "Digital Products",
  "Creative Technology",
];

export interface CapabilityTickerProps {
  className?: string;
}

/**
 * Accessible, seamless horizontal capability ticker.
 * Pauses on hover/focus and switches to a static wrapped strip under prefers-reduced-motion.
 */
export const CapabilityTicker: React.FC<CapabilityTickerProps> = ({ className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (!trackRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(GSAP_MEDIA.motionAllowed, () => {
        const track = trackRef.current;
        if (!track) return;

        tweenRef.current = gsap.to(track, {
          xPercent: -50,
          duration: 32,
          ease: "none",
          repeat: -1,
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const handlePause = () => {
    tweenRef.current?.pause();
  };

  const handleResume = () => {
    tweenRef.current?.resume();
  };

  if (prefersReduced) {
    return (
      <div
        className={cn(
          "w-full border-b border-[#480B20]/12 bg-[#480B20] text-[#FFF3DF] py-3.5 px-4",
          className
        )}
        aria-label="Oddlyyy capabilities"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {CAPABILITIES.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest"
            >
              <span className="text-[#FFD84D]" aria-hidden="true">
                ✦
              </span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      onFocus={handlePause}
      onBlur={handleResume}
      className={cn(
        "relative w-full overflow-hidden border-b border-[#480B20]/12 bg-[#480B20] text-[#FFF3DF] py-3.5 select-none",
        className
      )}
      aria-label="Oddlyyy capabilities"
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            className="flex items-center shrink-0"
            aria-hidden={dupIndex === 1 ? "true" : undefined}
          >
            {CAPABILITIES.map((item, idx) => (
              <span
                key={`${dupIndex}-${idx}`}
                className="inline-flex items-center gap-4 px-4 sm:px-6 font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#FFF3DF]/90 whitespace-nowrap"
              >
                <span className="text-[#FFD84D] text-xs" aria-hidden="true">
                  ✦
                </span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

