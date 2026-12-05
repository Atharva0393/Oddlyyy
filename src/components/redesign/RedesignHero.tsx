"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import ShinyButton from "@/components/ui/shiny-button";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Reveal,
  SplitText,
  Magnetic,
  MOTION_EASINGS,
  gsap,
  useGSAP,
  GSAP_MEDIA,
} from "@/components/motion";

const CYCLING_WORDS = ["digital", "websites", "brands", "systems"];

const MOBILE_PROOF = [
  { title: "07 Disciplines", sub: "Web, AI, Brand & Apps", bg: "bg-[#FAF8F3] text-[#020D33]" },
  { title: "Direct Makers", sub: "Zero account layers", bg: "bg-[#EAE4D8] text-[#020D33]" },
  { title: "04 Flagships", sub: "Live client builds", bg: "bg-[#F3EFE6] text-[#020D33]" },
  { title: "Remote-First", sub: "Independent studio", bg: "bg-[#FAF8F3] text-[#020D33]" },
];

export const RedesignHero: React.FC = () => {
  const prefersReduced = !!useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % CYCLING_WORDS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [prefersReduced]);

  useGSAP(
    () => {
      if (!sectionRef.current || !cardRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(GSAP_MEDIA.motionAllowed, () => {
        gsap.to(cardRef.current, {
          scale: 0.965,
          y: -16,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const activeWord = CYCLING_WORDS[wordIndex];

  return (
    <section
      ref={sectionRef}
      data-hero-section
      className="relative bg-transparent px-2.5 sm:px-5 pb-4 sm:pb-6 pt-1 overflow-hidden"
    >
      <div
        ref={cardRef}
        className="relative max-w-[1440px] mx-auto rounded-[28px] md:rounded-[36px] bg-[radial-gradient(circle_at_78%_16%,rgba(234,228,216,0.48)_0%,rgba(250,248,243,0.92)_48%,#F3EFE6_100%)] border border-[#020D33]/12 overflow-hidden px-5 py-6 sm:px-10 sm:py-9 lg:px-14 lg:py-11 text-[#020D33] min-h-[calc(100svh-5.75rem)] flex flex-col justify-between will-change-transform shadow-[0_24px_80px_rgba(2,13,51,0.10)]"
      >
        {/* Delicate White Architectural Web & Thread Graphics */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 860"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Upper-right web strands */}
          <path
            d="M840 0 Q1030 160 1240 60 T1440 180"
            stroke="#020D33"
            strokeWidth="1"
            strokeOpacity="0.35"
          />
          <path
            d="M930 0 Q1080 220 1320 210 T1440 310"
            stroke="#020D33"
            strokeWidth="0.85"
            strokeOpacity="0.28"
          />
          <path
            d="M1110 0 Q1160 150 1190 290 Q1260 220 1440 245"
            stroke="#020D33"
            strokeWidth="0.75"
            strokeOpacity="0.25"
          />
          <path
            d="M1010 120 Q1125 145 1235 95"
            stroke="#020D33"
            strokeWidth="0.9"
            strokeOpacity="0.4"
          />
          <path
            d="M1065 185 Q1180 205 1310 165"
            stroke="#020D33"
            strokeWidth="0.75"
            strokeOpacity="0.28"
          />
          {/* Lower-left delicate thread */}
          <path
            d="M0 640 Q190 560 320 710 T560 860"
            stroke="#020D33"
            strokeWidth="0.85"
            strokeOpacity="0.2"
          />
          <circle cx="1190" cy="148" r="2.2" fill="#116AF8" fillOpacity="0.55" />
          <circle cx="1072" cy="134" r="1.8" fill="#20BCED" fillOpacity="0.7" />
          <circle cx="1296" cy="172" r="1.6" fill="#020D33" fillOpacity="0.45" />
        </svg>

        {/* TOP ROW: Editorial Tagline */}
        <div className="relative z-20 flex items-start justify-between gap-4 mb-3 md:mb-0">
          <Reveal immediate delay={0.08} y={10} className="pt-1">
            <p
              data-silk-anchor
              className="font-serif italic text-base sm:text-lg lg:text-xl text-[#020D33] leading-snug"
            >
              Creative direction.
              <br />
              Engineering that lasts.
            </p>
          </Reveal>
        </div>

        {/* CENTER HEADLINE COMPOSITION */}
        <div className="relative z-20 my-auto py-4 md:py-2 md:text-center">
          <h1 className="font-display uppercase tracking-[-0.02em] leading-[0.92] text-[#020D33] select-none">
            <span className="flex flex-col md:flex-row md:items-center md:justify-center gap-2 md:gap-5 text-[clamp(2.85rem,11vw,5.25rem)] md:text-7xl lg:text-[6.25rem] xl:text-[7.25rem]">
              <SplitText text="WE MAKE" immediate stagger={0.05} />
              <span className="inline-flex items-center justify-center self-start md:self-auto px-5 py-1 md:px-8 md:py-2 rounded-full bg-[#116AF8] text-[#FFFFFF] shadow-[0_12px_32px_rgba(17,106,248,0.28)] font-serif italic font-normal lowercase tracking-[-0.02em] text-[clamp(2.1rem,8vw,4rem)] md:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] min-w-[165px] md:min-w-[270px] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeWord}
                    initial={prefersReduced ? { opacity: 1 } : { y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { y: -14, opacity: 0 }}
                    transition={{ duration: 0.2, ease: MOTION_EASINGS.editorial }}
                    className="inline-block"
                  >
                    {activeWord}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>

            <span className="block text-[clamp(2.4rem,9.5vw,4.75rem)] md:text-7xl lg:text-[6.25rem] xl:text-[7.5rem] text-[#020D33] mt-2 md:mt-3">
              <SplitText text="FEEL DIFFERENT." immediate delay={0.16} stagger={0.045} />
            </span>
          </h1>
        </div>

        {/* MOBILE 2x2 STUDIO PROOF GRID */}
        <div className="relative z-20 grid grid-cols-2 gap-2 my-4 md:hidden">
          {MOBILE_PROOF.map((item) => (
            <div
              key={item.title}
              className={`${item.bg} p-3 rounded-2xl border border-[#020D33]/12`}
            >
              <span className="block font-primary font-bold text-xs uppercase tracking-tight">
                {item.title}
              </span>
              <span className="block font-primary text-[11px] opacity-80 mt-0.5">
                {item.sub}
              </span>
            </div>
          ))}
        </div>

        {/* BOTTOM ROW: Studio Pitch + Dual Pill CTAs */}
        <div className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-5 pt-2 border-t border-[#020D33]/12">
          <Reveal immediate delay={0.3} y={12} className="max-w-md pt-3">
            <p className="font-primary text-sm sm:text-base text-[#35445F] leading-relaxed">
              An independent creative-tech studio crafting bespoke digital platforms,
              intelligent AI automations, and distinctive brand systems that refuse to blend in.
            </p>
          </Reveal>

          <Reveal immediate delay={0.36} y={12} className="flex flex-wrap items-center gap-3 w-full md:w-auto pt-3">
            <Magnetic strength={0.2}>
              <ShinyButton href="/contact" variant="blue" size="md" className="flex-1 md:flex-initial">
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 text-[#EAE4D8]" />
              </ShinyButton>
            </Magnetic>

            <Magnetic strength={0.16}>
              <ShinyButton href="/work" variant="cream" size="md" className="flex-1 md:flex-initial">
                <span>View Our Work</span>
                <Play className="w-3.5 h-3.5 fill-current text-[#116AF8]" />
              </ShinyButton>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
