"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  SmileyStamp,
  HandAnnotation,
} from "@/components/ui/notebook";
import {
  Reveal,
  SplitText,
  Magnetic,
  MOTION_SPRINGS,
  gsap,
  useGSAP,
  GSAP_MEDIA,
} from "@/components/motion";

export const NotebookLetsTalk: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !stampRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(GSAP_MEDIA.desktopMotion, () => {
        gsap.fromTo(
          stampRef.current,
          { rotate: -24, scale: 0.85 },
          {
            rotate: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "top 40%",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative py-20 sm:py-28 overflow-hidden bg-notebook-ruled">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Yellow Smiley Face Stamp from reference */}
        <div ref={stampRef} className="flex justify-center mb-8 will-change-transform">
          <motion.div
            whileHover={prefersReduced ? undefined : { rotate: 10, scale: 1.08, transition: MOTION_SPRINGS.tactile }}
          >
            <SmileyStamp size="lg" />
          </motion.div>
        </div>

        {/* Huge Display Heading in Bold Berthold */}
        <h2 className="font-primary font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-[#222126] tracking-tight uppercase leading-[0.88] select-none mb-6">
          <SplitText text="LET'S TALK." stagger={0.07} />
        </h2>

        {/* Handwritten subtitle note in Recoleta */}
        <Reveal delay={0.12} y={12} className="mb-8 flex justify-center">
          <HandAnnotation arrow="none" color="text-terracotta" rotate={-1} className="font-recoleta italic text-xl sm:text-2xl font-normal">
            no pitch decks, just honest conversations ✦
          </HandAnnotation>
        </Reveal>

        {/* Supporting description */}
        <Reveal delay={0.18} y={14}>
          <p className="font-primary text-base sm:text-lg text-[#222126]/80 max-w-xl mx-auto leading-relaxed mb-10">
            Got a project, a hard problem, a half-formed idea, or just want to say
            hi? Tell us what you&apos;re thinking. We read and reply to every note.
          </p>
        </Reveal>

        {/* Action Button */}
        <Reveal delay={0.24} y={14} className="flex items-center justify-center">
          <Magnetic strength={0.18}>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-[#222126] text-[#F7F6F0] font-bold text-sm sm:text-base uppercase tracking-wider rounded-md border border-[#222126] shadow-[4px_4px_0px_#FFD84D] hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#FFD84D] active:translate-y-0 transition-all select-none"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#FFD84D]" />
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
};
