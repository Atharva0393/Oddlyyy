"use client";

import React, { useEffect, useRef, useState } from "react";
import InteractiveXRay from "@/components/ui/InteractiveXRay";
import { RadialGlowBackground } from "@/components/ui/background-components";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Reveal,
  SplitText,
  MOTION_EASINGS,
  gsap,
  useGSAP,
  GSAP_MEDIA,
} from "@/components/motion";

const CYCLING_WORDS = ["digital", "websites", "brands", "systems"];

const MOBILE_PROOF = [
  { title: "7 Disciplines", sub: "Web, AI, Brand & Apps", bg: "bg-[#FFF3DF] text-[#480B20]" },
  { title: "Direct Makers", sub: "Zero account layers", bg: "bg-[#FFC19D] text-[#480B20]" },
  { title: "4 Flagships", sub: "Live client builds", bg: "bg-[#FFF3DF] text-[#480B20]" },
  { title: "Remote-First", sub: "Independent studio", bg: "bg-[#FFC19D] text-[#480B20]" },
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
        gsap.fromTo(
          "[data-hero-capsule]",
          { clipPath: "inset(0 100% 0 0 round 9999px)" },
          {
            clipPath: "inset(0 0% 0 0 round 9999px)",
            duration: 0.85,
            delay: 0.12,
            ease: "power3.out",
            clearProps: "clipPath",
          }
        );

        gsap.to("[data-hero-capsule-sheen]", {
          xPercent: 420,
          duration: 3.8,
          repeat: -1,
          repeatDelay: 4.2,
          ease: "sine.inOut",
        });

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

      mm.add(GSAP_MEDIA.desktopMotion, () => {
        gsap.to("[data-hero-ambient]", {
          xPercent: 3.5,
          yPercent: -2.5,
          scale: 1.04,
          duration: 16,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to("[data-hero-texture]", {
          opacity: 0.055,
          duration: 12,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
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
        className="relative max-w-[1440px] mx-auto rounded-[28px] md:rounded-[36px] bg-[#FFF3DF] border border-[#480B20]/14 overflow-hidden px-5 py-6 sm:px-10 sm:py-9 lg:px-14 lg:py-11 text-[#480B20] min-h-[calc(100svh-5.75rem)] flex flex-col justify-between will-change-transform shadow-[0_24px_80px_rgba(72, 11, 32,0.08)]"
      >
        <RadialGlowBackground
          glowColor="#FFC19D"
          midGlowColor="rgba(255, 65, 77, 0.14)"
          opacity={0.85}
          mixBlendMode="multiply"
        />

        {/* Subtle ambient peach radial light shift (Desktop motion-allowed) */}
        <div
          data-hero-ambient
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 z-0 will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse 52% 46% at 50% 44%, rgba(255, 193, 157, 0.28) 0%, rgba(255, 65, 77, 0.06) 48%, transparent 76%)",
          }}
        />

        {/* Imperceptible fine print dot texture variation */}
        <div
          data-hero-texture
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(#480B20 0.75px, transparent 0.75px)",
            backgroundSize: "24px 24px",
          }}
        />

        <InteractiveXRay
          containerRef={cardRef}
          activeWord={activeWord}
          mobileProof={MOBILE_PROOF}
        />

        {/* CENTER HEADLINE COMPOSITION */}
        <div className="relative z-20 my-auto py-4 md:py-2 md:text-center">
          <h1 className="font-display uppercase tracking-[-0.02em] leading-[0.92] text-[#480B20] select-none">
            <span className="flex flex-col md:flex-row md:items-center md:justify-center gap-2 md:gap-5 text-[clamp(2.85rem,11vw,5.25rem)] md:text-7xl lg:text-[6.25rem] xl:text-[7.25rem]">
              <SplitText text="WE MAKE" immediate stagger={0.05} />
              <span
                data-hero-capsule
                className="relative inline-flex items-center justify-center self-start md:self-auto px-5 pt-1.5 pb-2.5 md:px-8 md:pt-2 md:pb-3.5 rounded-full bg-[#D90832] text-[#FFF3DF] shadow-[0_12px_32px_rgba(72, 11, 32,0.22)] font-serif italic font-semibold tracking-[-0.02em] lowercase leading-[1.15] text-[clamp(2.1rem,8vw,4rem)] md:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] min-w-[165px] md:min-w-[270px] overflow-hidden"
              >
                <span
                  data-hero-capsule-sheen
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] will-change-transform"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255, 243, 223, 0.16) 50%, transparent 100%)",
                  }}
                />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeWord}
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { y: 10, opacity: 0, clipPath: "inset(0 0 100% 0)" }
                    }
                    animate={{
                      y: 0,
                      opacity: 1,
                      clipPath: "inset(0 0 -14% 0)",
                    }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { y: -10, opacity: 0, clipPath: "inset(100% 0 0 0)" }
                    }
                    transition={{ duration: 0.32, ease: MOTION_EASINGS.editorial }}
                    className="inline-block pb-[0.06em]"
                  >
                    {activeWord}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>

            <span className="block text-[clamp(2.4rem,9.5vw,4.75rem)] md:text-7xl lg:text-[6.25rem] xl:text-[7.5rem] text-[#480B20] mt-2 md:mt-3">
              <SplitText text="FEEL DIFFERENT." immediate delay={0.16} stagger={0.045} />
            </span>
          </h1>
        </div>

        {/* MOBILE 2x2 STUDIO PROOF GRID */}
        <div className="relative z-20 grid grid-cols-2 gap-2 my-4 md:hidden">
          {MOBILE_PROOF.map((item) => (
            <div
              key={item.title}
              className={`${item.bg} p-3 rounded-2xl border border-[#480B20]/14`}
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

        {/* BOTTOM ROW: Studio Pitch */}
        <div className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-5 pt-2 border-t border-[#480B20]/14">
          <Reveal immediate delay={0.3} y={12} className="max-w-md pt-3">
            <p className="font-primary text-sm sm:text-base text-[#480B20]/80 leading-relaxed">
              An independent creative-tech studio crafting bespoke digital platforms,
              intelligent AI automations, and distinctive brand systems that refuse to blend in.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
