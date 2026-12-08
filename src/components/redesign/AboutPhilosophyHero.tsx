"use client";

import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import ShinyButton from "@/components/ui/shiny-button";
import { gsap, useGSAP, GSAP_EASE } from "@/components/motion";

/**
 * Bold Cherry-Red Editorial Hero for /about.
 * Statement-led centerpiece: "NORMAL IS NOT OUR default setting."
 */
export function AboutPhilosophyHero() {
  const prefersReduced = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced || !sectionRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: GSAP_EASE.editorial } });

      tl.fromTo(
        "[data-philo-eyebrow]",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, clearProps: "transform" }
      )
        .fromTo(
          "[data-philo-display]",
          { y: 38, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.72,
            clearProps: "transform,clipPath",
          },
          "-=0.28"
        )
        .fromTo(
          "[data-philo-serif]",
          { y: 26, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.82,
            clearProps: "transform,clipPath",
          },
          "-=0.45"
        )
        .fromTo(
          "[data-philo-body]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.58, clearProps: "transform" },
          "-=0.42"
        )
        .fromTo(
          "[data-philo-cta]",
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: 0.08,
            clearProps: "transform",
          },
          "-=0.25"
        )
        .fromTo(
          "[data-philo-deco]",
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            clearProps: "transform",
          },
          "-=0.45"
        );
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-philosophy-heading"
      className="relative flex min-h-[86svh] flex-col justify-center overflow-hidden border-b border-[#480B20]/20 px-4 pb-16 pt-28 text-[#FFF3DF] sm:px-8 sm:pt-32 lg:px-14 lg:pb-20 lg:pt-36"
      style={{
        background: [
          "radial-gradient(ellipse 70% 55% at 50% 24%, rgba(255, 65, 77, 0.24) 0%, transparent 70%)",
          "radial-gradient(ellipse 60% 60% at 88% 88%, rgba(72, 11, 32, 0.28) 0%, transparent 65%)",
          "linear-gradient(158deg, #E20B36 0%, #D90832 48%, #B4062A 100%)",
        ].join(", "),
      }}
    >
      {/* Subtle animated editorial print texture */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { backgroundPosition: ["0px 0px", "24px 24px"] }
        }
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "radial-gradient(#FFF3DF 0.85px, transparent 0.85px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Decorative Orbital Graphic (Tablet & Desktop right-side negative space) */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { opacity: [0.18, 0.28, 0.18] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-12 top-24 z-0 hidden h-44 w-44 md:block lg:right-6 lg:top-20 lg:h-64 lg:w-64"
      >
        {/* Outer dashed orbital ring + traveling particle */}
        <motion.svg
          viewBox="0 0 240 240"
          className="absolute inset-0 h-full w-full"
          fill="none"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="120"
            cy="120"
            r="104"
            stroke="#FFF3DF"
            strokeWidth="1.2"
            strokeDasharray="5 7"
          />
          <circle cx="120" cy="16" r="4.5" fill="#FFF3DF" />
          <circle cx="224" cy="120" r="3" fill="#FFC19D" />
        </motion.svg>

        {/* Inner solid ring counter-rotating */}
        <motion.svg
          viewBox="0 0 240 240"
          className="absolute inset-0 h-full w-full"
          fill="none"
          animate={prefersReduced ? undefined : { rotate: -360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="120"
            cy="120"
            r="68"
            stroke="#FFC19D"
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          <circle cx="120" cy="52" r="2.8" fill="#FFC19D" />
        </motion.svg>
      </motion.div>

      {/* Decorative Graphic Symbols (Asterisk, Plus Marks, Outlined Circles) */}
      <motion.div
        aria-hidden="true"
        data-philo-deco
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-6 top-28 z-0 hidden h-7 w-7 opacity-40 sm:block lg:left-14 lg:top-32"
      >
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none">
          <path
            d="M12 2V22M2 12H22M4.9 4.9L19.1 19.1M19.1 4.9L4.9 19.1"
            stroke="#FFC19D"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      <motion.span
        aria-hidden="true"
        data-philo-deco
        animate={prefersReduced ? undefined : { scale: [1, 1.18, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-10 bottom-20 z-0 hidden font-mono text-sm text-[#FFC19D]/45 md:block lg:left-24"
      >
        +
      </motion.span>

      {/* Floating Editorial Annotations (Desktop empty margin areas only) */}
      <motion.div
        aria-hidden="true"
        data-philo-deco
        animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-10 top-44 z-0 hidden flex-col items-start lg:flex xl:left-16"
      >
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#FFC19D]/75">
          NO BORROWED FORMULAS
        </span>
        <svg viewBox="0 0 96 10" className="mt-1 h-2 w-24" fill="none">
          <path
            d="M2 7C28 2 64 2 94 6"
            stroke="#FFC19D"
            strokeOpacity="0.6"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      <motion.div
        aria-hidden="true"
        data-philo-deco
        animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="pointer-events-none absolute bottom-14 left-12 z-0 hidden lg:block xl:left-20"
      >
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#FFF3DF]/55">
          MADE TO BE DIFFERENT
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        {/* Eyebrow */}
        <p
          data-philo-eyebrow
          className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#FFC19D] sm:text-xs"
        >
          THE ODDLYYY PHILOSOPHY
        </p>

        {/* Dominant Typographic Headline */}
        <h1
          id="about-philosophy-heading"
          className="mt-5 text-[#FFF3DF]"
        >
          <span
            data-philo-display
            className="block font-display text-[clamp(2.65rem,7.2vw,6.25rem)] uppercase tracking-[-0.02em] leading-[0.92]"
          >
            NORMAL IS NOT OUR
          </span>
          <span
            data-philo-serif
            className="mt-1 block font-serif text-[clamp(2.5rem,6.9vw,5.85rem)] italic font-semibold lowercase tracking-[-0.02em] leading-[0.98] text-[#FFF3DF]"
          >
            default setting.
          </span>
        </h1>

        {/* Supporting Introductory Paragraph */}
        <p
          data-philo-body
          className="mx-auto mt-7 max-w-2xl font-primary text-[16px] leading-[1.68] text-[#FFF3DF]/90 sm:text-[18px]"
        >
          ODDLYYY is an independent creative digital studio bringing together
          branding, digital experiences and intelligent technology. We turn
          ambitious ideas into distinctive identities, thoughtfully engineered
          products and smarter ways of working. No borrowed formulas. No
          unnecessary complexity. Just considered work built to make a
          difference.
        </p>

        {/* Two Calls to Action */}
        <div
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <div data-philo-cta>
            <ShinyButton
              href="/work"
              variant="ivory"
              size="md"
              className="group border-[#FFF3DF] bg-[#FFF3DF] text-[#480B20] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#FFC19D] hover:text-[#480B20] active:translate-y-0"
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#D90832] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </ShinyButton>
          </div>

          <div data-philo-cta>
            <ShinyButton
              href="/contact"
              variant="dark"
              size="md"
              className="group border-[#FFF3DF]/30 bg-[#480B20] text-[#FFF3DF] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#480B20]/85 active:translate-y-0"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#FFC19D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </ShinyButton>
          </div>
        </div>
      </div>
    </section>
  );
}

