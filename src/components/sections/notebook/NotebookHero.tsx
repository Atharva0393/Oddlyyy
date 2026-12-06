"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Reveal,
  SplitText,
  Magnetic,
  MOTION_EASINGS,
  gsap,
  useGSAP,
  GSAP_MEDIA,
} from "@/components/motion";

export const NotebookHero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const topLineRef = useRef<HTMLSpanElement>(null);
  const bottomLineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !contentRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(GSAP_MEDIA.desktopMotion, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        tl.to(contentRef.current, { y: -36, scale: 0.96, opacity: 0.55, ease: "none" }, 0);
        if (topLineRef.current) {
          tl.to(topLineRef.current, { x: -42, ease: "none" }, 0);
        }
        if (bottomLineRef.current) {
          tl.to(bottomLineRef.current, { x: 42, ease: "none" }, 0);
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-center pt-6 xs:pt-8 sm:py-8 lg:py-10 pb-12 sm:pb-16 overflow-hidden border-b border-[#480B20]/12"
    >
      <div
        ref={contentRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center w-full my-auto will-change-transform"
      >
        {/* 1. TOP HANDWRITTEN ANNOTATION */}
        <Reveal immediate delay={0.04} y={12} className="mb-2.5 xs:mb-3 sm:mb-4">
          <span className="font-accent text-terracotta text-base xs:text-lg sm:text-xl md:text-2xl select-none -rotate-1 inline-flex items-center gap-1.5">
            <span>good things happen here</span>
            <span className="text-base xs:text-lg sm:text-xl md:text-2xl leading-none font-accent">&#x2198;&#xFE0E;</span>
          </span>
        </Reveal>

        {/* 2. MAIN CENTER HERO HEADLINE: Bold Berthold x Expressive Recoleta Typography */}
        <div className="relative w-full max-w-4xl xl:max-w-5xl mx-auto flex items-center justify-center mb-3.5 xs:mb-4 sm:mb-6">
          <div className="w-full px-2 sm:px-4 text-center">
            <h1 className="text-[clamp(2.25rem,9.5vw,3.75rem)] sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[6.75rem] 2xl:text-[7.75rem] text-[#480B20] leading-[0.92] sm:leading-[0.88] tracking-tight uppercase select-none">
              <span ref={topLineRef} className="font-primary font-black block sm:whitespace-nowrap will-change-transform">
                <SplitText text="GOOD IDEAS" immediate delay={0.08} stagger={0.07} duration={0.65} />
              </span>
              <span
                ref={bottomLineRef}
                className="relative inline-block font-recoleta italic font-normal text-terracotta mt-1 sm:mt-2 sm:whitespace-nowrap max-w-full will-change-transform"
              >
                <SplitText text="DON'T SIT STILL." immediate delay={0.22} stagger={0.06} duration={0.72} />
                {/* Hand-drawn marker yellow underline stroke */}
                <svg
                  className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-2.5 xs:h-3 sm:h-4 text-[#FFD84D] pointer-events-none overflow-visible"
                  viewBox="0 0 400 16"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M 4 10 Q 100 3, 200 8 T 396 7"
                    stroke="currentColor"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.75, delay: 0.45, ease: MOTION_EASINGS.editorial }
                    }
                  />
                </svg>
              </span>
            </h1>
          </div>
        </div>

        {/* 3. SMALL EDITORIAL ANNOTATION BELOW HEADLINE */}
        <Reveal immediate delay={0.36} y={10} className="mb-4 xs:mb-5 sm:mb-6">
          <span className="font-accent text-sm xs:text-base sm:text-lg md:text-xl text-[#480B20]/60 select-none inline-flex items-center gap-1.5">
            <span>a little different, on purpose</span>
            <span className="text-sm xs:text-base sm:text-lg leading-none font-accent">&#x2192;&#xFE0E;</span>
          </span>
        </Reveal>

        {/* 4. DESCRIPTION: Centered, readable, comfortable line-height */}
        <Reveal immediate delay={0.44} y={14}>
          <p className="font-primary text-[14px] xs:text-[15px] sm:text-base lg:text-[19px] text-[#480B20]/85 max-w-[320px] xs:max-w-md sm:max-w-xl lg:max-w-2xl mx-auto leading-relaxed xs:leading-[1.65] font-normal mb-6 xs:mb-7 sm:mb-8 text-center px-2">
            We&apos;re Oddlyyy. A creative studio building distinctive brands,
            digital experiences and clever little things that refuse to blend in.
          </p>
        </Reveal>

        {/* 5. CTA BUTTON: Perfectly center-aligned */}
        <Reveal immediate delay={0.5} y={14} className="flex items-center justify-center w-full">
          <Magnetic strength={0.22}>
            <Link
              href="/work"
              className="group inline-flex items-center justify-center gap-2 h-11 xs:h-12 sm:h-13 px-7 xs:px-8 sm:px-10 bg-[#480B20] text-[#FFF3DF] font-bold text-xs xs:text-[13px] sm:text-sm uppercase tracking-wider rounded-lg border border-[#480B20] shadow-[3px_3px_0px_#FFD84D] hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#FFD84D] active:translate-y-0 transition-all select-none"
            >
              <span>SEE WHAT WE COOK</span>
              <ArrowUpRight className="w-3.5 h-3.5 xs:w-4 xs:h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#FFD84D]" />
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
};
