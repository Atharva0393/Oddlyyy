"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion";

const CAPABILITIES = [
  "Digital Products",
  "AI & Automation",
  "Brand Identity",
  "Content & Campaigns",
  "Business Systems",
  "Mobile Experiences",
  "Experimental Projects",
];

/**
 * Velocity-aware horizontal capability marquee for the redesigned homepage.
 * Displays all 7 Oddlyyy disciplines with hydration-safe reduced-motion support.
 */
export function RedesignCapabilityTicker() {
  const prefersReducedMotion = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const isReduced = hasMounted && !!prefersReducedMotion;

  useGSAP(
    () => {
      if (isReduced || !trackRef.current || !sectionRef.current) return;

      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 28,
        repeat: -1,
      });

      let resetTimer: ReturnType<typeof setTimeout> | null = null;
      const st = ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const boost = Math.min(2.6, Math.abs(self.getVelocity()) / 900);
          tween.timeScale(1 + boost);
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            gsap.to(tween, { timeScale: 1, duration: 0.45, ease: "power2.out" });
          }, 120);
        },
      });

      return () => {
        if (resetTimer) clearTimeout(resetTimer);
        st.kill();
        tween.kill();
      };
    },
    { scope: sectionRef, dependencies: [isReduced] }
  );

  const repeated = [...CAPABILITIES, ...CAPABILITIES];

  return (
    <section
      ref={sectionRef}
      aria-label="Oddlyyy capabilities"
      className="overflow-hidden border-y border-[#480B20]/20 bg-[#D90832] py-5 text-[#FFF3DF] sm:py-6"
    >
      {isReduced ? (
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-5 sm:px-8">
          {CAPABILITIES.map((item) => (
            <div key={item} className="flex items-center gap-4">
              <span
                className="h-2 w-2 rounded-full bg-[#FFC19D]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFF3DF]">
                {item}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div
          ref={trackRef}
          className="flex w-max items-center whitespace-nowrap will-change-transform"
        >
          {repeated.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center">
              <span className="px-6 font-mono text-xs uppercase tracking-[0.22em] text-[#FFF3DF] sm:px-8 sm:text-sm">
                {item}
              </span>
              <span
                className="inline-flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-full bg-[#FFC19D]"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
