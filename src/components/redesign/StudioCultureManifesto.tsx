"use client";

import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { gsap, ScrollTrigger, useGSAP, GSAP_EASE } from "@/components/motion";

const CULTURE_PRINCIPLES = [
  {
    num: "1",
    title: "CURIOUS BY DEFAULT",
    copy: "We question assumptions, explore possibilities and treat every brief as a fresh challenge.",
  },
  {
    num: "2",
    title: "MADE TO BE EXPERIENCED",
    copy: "We prototype, experiment and build ideas that work beyond the screen.",
  },
  {
    num: "3",
    title: "SMALL DETAILS. BIG DIFFERENCE.",
    copy: "We care about the details that turn good work into memorable work.",
  },
] as const;

/**
 * Editorial Typography-Led Studio Culture Section ("SERIOUS CRAFT. zero stiffness.") for /about.
 * Replaces the old peach container + pill tabs with an asymmetric editorial manifesto.
 */
export function StudioCultureManifesto() {
  const prefersReduced = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced || !sectionRef.current) return;

      const tl = gsap.timeline({
        defaults: { ease: GSAP_EASE.editorial },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      tl.fromTo(
        "[data-culture-line-1]",
        { y: 26, opacity: 0, clipPath: "inset(0 0 100% 0)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.55,
          clearProps: "transform,clipPath",
        }
      )
        .fromTo(
          "[data-culture-line-2]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, clearProps: "transform" },
          "-=0.35"
        )
        .fromTo(
          "[data-culture-rule]",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.45,
            stagger: 0.07,
            transformOrigin: "left center",
            clearProps: "transform",
          },
          "-=0.38"
        )
        .fromTo(
          "[data-culture-item]",
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            clearProps: "transform",
          },
          "-=0.38"
        );

      ScrollTrigger.refresh();
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="studio-culture-heading"
      data-studio-culture
      className="relative mx-auto max-w-7xl px-4 py-14 text-[#480B20] sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Subtle registration marks at outer editorial corners */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-8 hidden h-3 w-3 border-l border-t border-[#480B20]/25 lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-8 hidden h-3 w-3 border-b border-r border-[#480B20]/25 lg:block"
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* LEFT COLUMN: Asymmetric Oversized Headline */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <div>
            <h2
              id="studio-culture-heading"
              className="font-display text-[clamp(2.6rem,4.8vw,4.35rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#480B20]"
            >
              <span data-culture-line-1 className="block">
                SERIOUS CRAFT.
              </span>
              <span
                data-culture-line-2
                className="mt-1 inline-block font-serif italic font-semibold lowercase tracking-[-0.02em] text-[#D90832]"
              >
                zero stiffness.
                {/* Subtle hand-drawn underline accent */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  className="mt-1.5 h-2.5 w-full max-w-[230px]"
                  fill="none"
                >
                  <path
                    d="M2 8C54 2 146 2 218 7"
                    stroke="#FF414D"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>
        </div>

        {/* RIGHT COLUMN: Three Numbered Editorial Principles */}
        <div className="lg:col-span-7">
          <div>
            {CULTURE_PRINCIPLES.map((item) => (
              <div key={item.num} className="group">
                <div
                  data-culture-rule
                  className="h-px w-full bg-[#480B20]/22"
                />
                <div
                  data-culture-item
                  className="grid grid-cols-1 gap-3 py-7 transition-transform duration-300 group-hover:translate-x-1.5 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-8"
                >
                  <div className="flex items-center justify-between sm:col-span-5">
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#D90832]">
                        {item.num}
                      </span>
                      <h3 className="font-display text-xl uppercase tracking-[-0.015em] text-[#480B20] transition-colors duration-300 group-hover:text-[#D90832] sm:text-2xl">
                        {item.title}
                      </h3>
                    </div>

                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#D90832] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:hidden"
                    />
                  </div>

                  <div className="flex items-start justify-between gap-4 sm:col-span-7">
                    <p className="font-primary text-[16px] leading-[1.62] text-[#480B20]/84 sm:text-[17px]">
                      {item.copy}
                    </p>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 hidden h-4 w-4 shrink-0 text-[#D90832] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:block"
                    />
                  </div>
                </div>
              </div>
            ))}
            <div data-culture-rule className="h-px w-full bg-[#480B20]/22" />
          </div>
        </div>
      </div>
    </section>
  );
}
