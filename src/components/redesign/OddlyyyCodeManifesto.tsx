"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  GSAP_MEDIA,
  MOTION_EASINGS,
} from "@/components/motion";

export interface CodePrinciple {
  num: string;
  title: string;
  description: string;
  caption: string;
}

export const ODDLYYY_CODE_PRINCIPLES: CodePrinciple[] = [
  {
    num: "1",
    title: "Question Everything",
    description:
      "Obvious is overrated. We challenge category defaults before opening a design tool.",
    caption: "FIRST PRINCIPLE // INQUIRY",
  },
  {
    num: "2",
    title: "Break The Pattern",
    description:
      "Blending in is the riskiest move a brand can make. Distinctiveness is the point.",
    caption: "SECOND PRINCIPLE // DISRUPTION",
  },
  {
    num: "3",
    title: "Sweat The Small Stuff",
    description:
      "Typography rhythm, hover physics, and micro-interactions separate craft from templates.",
    caption: "THIRD PRINCIPLE // PRECISION",
  },
  {
    num: "4",
    title: "Less Blah. More Aha!",
    description:
      "No bloated decks or buzzword filler. Clear thinking and shipped software.",
    caption: "FOURTH PRINCIPLE // CLARITY",
  },
];

function PrincipleVisualStage({
  num,
  prefersReduced,
  compact = false,
}: {
  num: string;
  prefersReduced: boolean;
  compact?: boolean;
}) {
  const heightClass = compact
    ? "min-h-[220px] p-5"
    : "min-h-[360px] sm:min-h-[400px] p-7 sm:p-9";

  switch (num) {
    case "1":
      return (
        <div
          aria-hidden="true"
          className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#480B20]/15 bg-[#FFF3DF] shadow-[0_22px_54px_rgba(72,11,32,0.09)] ${heightClass}`}
        >
          {/* Subtle dot grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "radial-gradient(#480B20 0.75px, transparent 0.75px)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative z-10 flex items-center justify-between border-b border-[#480B20]/12 pb-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#480B20]/65">
              ASK WHY FIRST
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D90832]">
              DEFAULT ≠ BEST
            </span>
          </div>

          {/* Giant typographic question mark with orbital dot */}
          <div className="relative z-10 my-auto flex items-center justify-center py-4">
            <motion.div
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute h-44 w-44 rounded-full border border-dashed border-[#D90832]/40 sm:h-56 sm:w-56"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#D90832]" />
            </motion.div>

            <div className="relative flex items-center justify-center">
              <span className="select-none font-serif text-[8.5rem] italic font-semibold leading-none text-[#D90832] sm:text-[11.5rem]">
                ?
              </span>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-[#480B20]/12 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/65">
            <span>CHALLENGE ASSUMPTIONS</span>
            <span className="text-[#D90832]">1</span>
          </div>
        </div>
      );

    case "2":
      return (
        <div
          aria-hidden="true"
          className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#480B20]/15 bg-[#FFF3DF] shadow-[0_22px_54px_rgba(72,11,32,0.09)] ${heightClass}`}
        >
          {/* Underlying architectural grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(72,11,32,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(72,11,32,0.14) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative z-10 flex items-center justify-between border-b border-[#480B20]/12 pb-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#480B20]/65">
              GRID // DISPLACED
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D90832]">
              OFF-AXIS
            </span>
          </div>

          {/* Intentionally broken-alignment typographic & geometric blocks */}
          <div className="relative z-10 my-auto flex flex-col gap-3 py-4">
            <div className="-translate-x-2 border-l-2 border-[#480B20]/30 pl-3 sm:-translate-x-3">
              <span className="font-display text-3xl uppercase tracking-[-0.02em] text-[#480B20]/30 line-through decoration-[#D90832] decoration-2 sm:text-5xl">
                SAMENESS
              </span>
            </div>

            <div className="translate-x-4 rotate-[-2deg] self-center rounded-xl border border-[#D90832]/30 bg-[#FFC19D]/55 px-5 py-3 shadow-sm sm:translate-x-8">
              <span className="font-display text-3xl uppercase tracking-[-0.02em] text-[#D90832] sm:text-5xl">
                BREAK THE GRID
              </span>
            </div>

            <div className="mt-1 flex items-center gap-3 self-end pr-2">
              <span className="h-[2px] w-16 bg-[#D90832]" />
              <span className="font-serif text-lg italic text-[#480B20] sm:text-xl">
                distinctiveness wins.
              </span>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-[#480B20]/12 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/65">
            <span>REFUSE TEMPLATES</span>
            <span className="text-[#D90832]">2</span>
          </div>
        </div>
      );

    case "3":
      return (
        <div
          aria-hidden="true"
          className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#480B20]/15 bg-[#FFF3DF] shadow-[0_22px_54px_rgba(72,11,32,0.09)] ${heightClass}`}
        >
          <div className="relative z-10 flex items-center justify-between border-b border-[#480B20]/12 pb-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#480B20]/65">
              TYPE &amp; RHYTHM STUDY
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D90832]">
              ±0.5PX TOLERANCE
            </span>
          </div>

          {/* Macro typography specimen with measurement guides */}
          <div className="relative z-10 my-auto py-4">
            {/* Cap height guide */}
            <div className="flex items-center justify-between border-b border-dashed border-[#D90832]/50 pb-1">
              <span className="font-mono text-[8px] uppercase tracking-widest text-[#D90832]">
                CAP HEIGHT
              </span>
              <span className="font-mono text-[8px] text-[#480B20]/60">
                128PX
              </span>
            </div>

            <div className="relative flex items-baseline justify-center gap-4 py-2">
              <span className="font-display text-[5.5rem] leading-[0.86] tracking-[-0.03em] text-[#480B20] sm:text-[7.25rem]">
                Aa
              </span>
              <span className="font-serif text-[5.25rem] italic leading-[0.86] text-[#D90832] sm:text-[7rem]">
                g
              </span>
            </div>

            {/* Baseline guide */}
            <div className="flex items-center justify-between border-t border-dashed border-[#480B20]/45 pt-1">
              <span className="font-mono text-[8px] uppercase tracking-widest text-[#480B20]/70">
                BASELINE // KERNING -0.02EM
              </span>
              <span className="font-mono text-[8px] font-bold text-[#D90832]">
                60 FPS
              </span>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-[#480B20]/12 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/65">
            <span>CRAFT OVER SHORTCUTS</span>
            <span className="text-[#D90832]">3</span>
          </div>
        </div>
      );

    case "4":
    default:
      return (
        <div
          aria-hidden="true"
          className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#480B20]/15 bg-[#FFF3DF] shadow-[0_22px_54px_rgba(72,11,32,0.09)] ${heightClass}`}
        >
          <div className="relative z-10 flex items-center justify-between border-b border-[#480B20]/12 pb-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#480B20]/65">
              SIGNAL VS NOISE
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D90832]">
              CLARITY
            </span>
          </div>

          {/* Scattered buzzword fragments collapsing into one sharp statement */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center py-5 text-center">
            <div className="pointer-events-none mb-4 flex flex-wrap justify-center gap-2 opacity-30">
              {["SYNERGY", "40-SLIDE DECK", "BUZZWORDS", "FLUFF", "BLOAT"].map(
                (noise) => (
                  <span
                    key={noise}
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#480B20] line-through"
                  >
                    {noise}
                  </span>
                )
              )}
            </div>

            <div className="h-5 w-px bg-[#D90832]/40" />

            <div className="mt-3 rounded-2xl border border-[#D90832]/25 bg-[#FFC19D]/30 px-6 py-4">
              <span className="block font-display text-2xl uppercase tracking-[-0.015em] leading-[0.96] text-[#480B20] sm:text-4xl">
                CLEAR THINKING.
              </span>
              <span className="mt-1 block font-serif text-xl italic font-semibold text-[#D90832] sm:text-2xl">
                shipped software.
              </span>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-[#480B20]/12 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/65">
            <span>EXECUTION FIRST</span>
            <span className="text-[#D90832]">4</span>
          </div>
        </div>
      );
  }
}

/**
 * Editorial Manifesto redesign of "THE ODDLYYY code." on /about.
 * Desktop (>=1024px): Pinned GSAP ScrollTrigger manifesto stage transitioning across 01–04.
 * Tablet & Mobile (<1024px) & reduced-motion: Clean vertical editorial chapters.
 */
export function OddlyyyCodeManifesto() {
  const prefersReduced = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndexRef = useRef(0);

  // Restrained desktop pointer parallax on the visual stage
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateY = useSpring(rawX, { stiffness: 140, damping: 24 });
  const rotateX = useSpring(rawY, { stiffness: 140, damping: 24 });

  useGSAP(
    () => {
      if (!sectionRef.current || prefersReduced) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.desktopMotion, () => {
        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 68px",
          end: () => `+=${Math.round(window.innerHeight * 2.8)}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              ODDLYYY_CODE_PRINCIPLES.length - 1,
              Math.floor(self.progress * ODDLYYY_CODE_PRINCIPLES.length)
            );
            if (idx !== lastIndexRef.current) {
              lastIndexRef.current = idx;
              setActiveIndex(idx);
            }
          },
        });
        return () => st.kill();
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  const activePrinciple =
    ODDLYYY_CODE_PRINCIPLES[activeIndex] ?? ODDLYYY_CODE_PRINCIPLES[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 6);
    rawY.set(-ny * 5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="oddlyyy-code-heading"
      data-oddlyyy-code-section
      className="relative bg-transparent px-4 py-12 text-[#480B20] sm:px-6 lg:px-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#480B20]/15 pb-5 sm:flex-row sm:items-end">
          <h2
            id="oddlyyy-code-heading"
            className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] uppercase tracking-[-0.02em] leading-[0.95] text-[#480B20]"
          >
            THE ODDLYYY{" "}
            <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#D90832]">
              code.
            </span>
          </h2>
        </div>

        {/* DESKTOP (>= 1024px): Pinned Asymmetrical Editorial Stage */}
        <div className="hidden pt-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column: Active Principle Typography + Index Controls */}
          <div className="lg:col-span-6">
            <div className="min-h-[290px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePrinciple.num}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: 20 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: -18 }
                  }
                  transition={{ duration: 0.3, ease: MOTION_EASINGS.editorial }}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-5xl leading-none text-[#D90832]">
                      {activePrinciple.num}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#480B20]/60">
                      {activePrinciple.caption}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[clamp(2.35rem,3.8vw,3.45rem)] uppercase tracking-[-0.02em] leading-[0.96] text-[#480B20]">
                    {activePrinciple.title}
                  </h3>

                  <motion.div
                    initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.45,
                      ease: MOTION_EASINGS.editorial,
                    }}
                    style={{ transformOrigin: "left center" }}
                    className="mt-3 h-[2px] w-20 bg-[#D90832]"
                  />

                  <p className="mt-5 max-w-lg font-primary text-[18px] leading-[1.65] text-[#480B20]/85">
                    {activePrinciple.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Principle Index Strip */}
            <div className="mt-8 grid grid-cols-4 border-t border-[#480B20]/15 pt-4">
              {ODDLYYY_CODE_PRINCIPLES.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => {
                      lastIndexRef.current = idx;
                      setActiveIndex(idx);
                    }}
                    className={`group flex flex-col items-start gap-1 pr-3 text-left transition-colors focus:outline-none ${
                      isSelected
                        ? "text-[#D90832]"
                        : "text-[#480B20]/50 hover:text-[#480B20]"
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold tracking-[0.18em]">
                      {item.num}
                    </span>
                    <span className="line-clamp-1 font-sans text-xs font-semibold tracking-tight">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Pointer-Responsive Principle Visual Composition */}
          <div
            className="lg:col-span-6"
            style={{ perspective: "1200px" }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePrinciple.num}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: 18, scale: 0.985 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: -16, scale: 0.985 }
                  }
                  transition={{ duration: 0.32, ease: MOTION_EASINGS.editorial }}
                >
                  <PrincipleVisualStage
                    num={activePrinciple.num}
                    prefersReduced={prefersReduced}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* TABLET & MOBILE (< 1024px): Natural Vertical Editorial Chapters */}
        <div className="divide-y divide-[#480B20]/15 lg:hidden">
          {ODDLYYY_CODE_PRINCIPLES.map((item) => (
            <article
              key={item.num}
              className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-center md:gap-8"
            >
              <div className="md:col-span-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl leading-none text-[#D90832]">
                    {item.num}
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#480B20]/60">
                    {item.caption}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-3xl uppercase tracking-[-0.02em] leading-[0.96] text-[#480B20]">
                  {item.title}
                </h3>
                <div className="mt-2.5 h-[2px] w-14 bg-[#D90832]" />
                <p className="mt-3 font-primary text-[16px] leading-[1.6] text-[#480B20]/85">
                  {item.description}
                </p>
              </div>

              <div className="md:col-span-6">
                <PrincipleVisualStage
                  num={item.num}
                  prefersReduced={prefersReduced}
                  compact
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
