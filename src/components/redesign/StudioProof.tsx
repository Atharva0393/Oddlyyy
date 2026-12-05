"use client";

import React, { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  GSAP_EASE,
  SplitText,
} from "@/components/motion";

interface ProofPoint {
  num: string;
  title: string;
  description: string;
}

const PROOF_POINTS: ProofPoint[] = [
  {
    num: "01",
    title: "07 DISCIPLINES",
    description:
      "From digital platforms and AI automation to brand identity, campaigns, business systems and mobile apps, we bring connected capabilities under one roof.",
  },
  {
    num: "02",
    title: "DIRECT COLLABORATION",
    description:
      "Work directly with the people shaping and building your project. No unnecessary layers between the idea, the decisions and the execution.",
  },
  {
    num: "03",
    title: "SELECTED WORK",
    description:
      "Explore four published projects across digital products, architecture, luxury hospitality and renewable energy.",
  },
  {
    num: "04",
    title: "REMOTE-FIRST STUDIO",
    description:
      "A globally accessible studio working through focused project milestones, clear communication and asynchronous collaboration.",
  },
];

/**
 * Editorial Studio Proof & Differentiation section ("SMALL STUDIO. sharp output.").
 * Presents 4 factual studio credentials in a unified Gallery (#EFEFEF) editorial grid
 * with Mulberry Wood (#5F0032) typography and subtle Tidal (#E8F9A2) / Lavender Rose (#EAA2E5) accents.
 */
export function StudioProof() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const items = gsap.utils.toArray<HTMLElement>("[data-proof-item]");
      const numbers = gsap.utils.toArray<HTMLElement>("[data-proof-num]");
      const dividers = gsap.utils.toArray<HTMLElement>("[data-proof-divider]");

      if (dividers.length) {
        gsap.fromTo(
          dividers,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: GSAP_EASE.editorial,
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      if (numbers.length) {
        gsap.fromTo(
          numbers,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: GSAP_EASE.editorial,
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      if (items.length) {
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: GSAP_EASE.editorial,
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="studio-proof-heading"
      className="bg-transparent px-2.5 sm:px-5 py-6"
    >
      <div className="mx-auto max-w-[1440px] rounded-[28px] md:rounded-[36px] border border-[#5F0032]/15 bg-[#EFEFEF] px-6 py-14 text-[#240012] sm:px-10 sm:py-18 lg:px-14 lg:py-24 shadow-[0_24px_80px_rgba(95,0,50,0.1)]">
        {/* Upper Editorial Headline */}
        <div className="border-b border-[#5F0032]/15 pb-12 text-center lg:pb-14">
          <h2
            id="studio-proof-heading"
            className="font-display text-[clamp(3rem,7.2vw,5.75rem)] uppercase tracking-[-0.02em] leading-[0.9] text-[#5F0032]"
          >
            <span className="block">
              <SplitText text="SMALL STUDIO." stagger={0.04} />
            </span>
            <span className="mt-2 block whitespace-nowrap font-serif italic font-normal lowercase text-[#5F0032] decoration-[#EAA2E5] underline decoration-2 underline-offset-8">
              sharp output.
            </span>
          </h2>
        </div>

        {/* Unified 4-Point Editorial Credentials Grid */}
        <div className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:mt-14 lg:grid-cols-4 lg:gap-x-0">
          {PROOF_POINTS.map((point, idx) => (
            <article
              key={point.num}
              data-proof-item
              className={`group flex flex-col justify-between ${
                idx > 0
                  ? "lg:border-l lg:border-[#5F0032]/15 lg:pl-8"
                  : ""
              } ${idx < PROOF_POINTS.length - 1 ? "lg:pr-8" : ""}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    data-proof-num
                    className="inline-flex items-center gap-2 font-display text-4xl tracking-[-0.02em] text-[#5F0032] sm:text-5xl"
                  >
                    {point.num}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-2.5 rounded-full bg-[#E8F9A2] ring-1 ring-[#5F0032]/30 transition-colors duration-300 group-hover:bg-[#EAA2E5]"
                  />
                </div>

                {/* Horizontal drawing rule */}
                <div
                  data-proof-divider
                  className="mt-5 h-px w-full bg-[#5F0032]/20 transition-colors duration-300 group-hover:bg-[#5F0032]"
                />

                <h3 className="mt-5 font-display text-[26px] uppercase tracking-[-0.015em] text-[#5F0032] sm:text-[28px]">
                  {point.title}
                </h3>

                <p className="mt-3 font-primary text-[16px] leading-[1.6] text-[#240012]/90 sm:text-[17px]">
                  {point.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
