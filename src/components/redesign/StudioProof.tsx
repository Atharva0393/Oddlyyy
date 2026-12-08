"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ShinyButton from "@/components/ui/shiny-button";
import { gsap, useGSAP, GSAP_EASE, MOTION_EASINGS } from "@/components/motion";
import { useStudioRotation } from "@/components/studio/useStudioRotation";
import { StudioScene } from "@/components/studio/StudioScene";
import { StudioControls } from "@/components/studio/StudioControls";
import { DEPARTMENTS } from "@/components/studio/studioConfig";

/**
 * Interactive Rotating Miniature Creative Studio section (replaces the old 4-column StudioProof grid).
 * Asymmetrical editorial composition: preserved Oddlyyy copy on the left (~53%)
 * and an unboxed, interactive 3D miniature creative studio on the right (~47%).
 */
export function StudioProof() {
  const prefersReduced = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(true);
  const rotation = useStudioRotation(prefersReduced, !isInView);
  const [hotspotLabel, setHotspotLabel] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (prefersReduced || !sectionRef.current) return;

      const targets = gsap.utils.toArray<HTMLElement>("[data-studio-reveal]");
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: GSAP_EASE.editorial,
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  const activeDept = DEPARTMENTS[rotation.activeDepartment] ?? DEPARTMENTS[0];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="miniature-studio-heading"
      className="bg-transparent px-4 py-12 text-[#480B20] sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Centered Fixed Section Heading */}
        <div className="mb-10 flex justify-center text-center lg:mb-12">
          <h2
            id="miniature-studio-heading"
            data-studio-reveal
            className="font-display text-[clamp(2rem,3.6vw,3.35rem)] uppercase tracking-[-0.02em] leading-[0.98] text-[#480B20]"
          >
            BEYOND DESIGN,{" "}
            <span className="inline-block rounded-full bg-[#D90832] px-4 py-0.5 font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#FFF3DF] shadow-[0_12px_32px_rgba(72,11,32,0.18)]">
              beyond the expected.
            </span>
          </h2>
        </div>

        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-12">
          {/* LEFT COLUMN (~53%): Single Synchronised Dynamic Service Headline, Copy & CTAs */}
          <div className="w-full lg:w-[53%]">
            <div
              data-studio-reveal
              className="relative min-h-[2.85rem] overflow-hidden sm:min-h-[3.25rem]"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.h3
                  key={activeDept.index}
                  initial={
                    prefersReduced
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 28, clipPath: "inset(0 0 100% 0)" }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    clipPath: "inset(0 0 0% 0)",
                  }}
                  exit={
                    prefersReduced
                      ? { opacity: 0, y: 0 }
                      : { opacity: 0, y: -26, clipPath: "inset(100% 0 0 0)" }
                  }
                  transition={{ duration: 0.36, ease: MOTION_EASINGS.editorial }}
                  className="font-display text-[clamp(1.85rem,3.1vw,2.75rem)] uppercase tracking-[-0.02em] leading-[1.02] text-[#D90832]"
                >
                  {activeDept.label}
                </motion.h3>
              </AnimatePresence>
            </div>

            <div
              data-studio-reveal
              className="mt-4 min-h-[124px] max-w-lg"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeDept.index}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: MOTION_EASINGS.editorial }}
                >
                  <p className="font-primary text-base leading-relaxed text-[#480B20]/80 sm:text-lg">
                    {activeDept.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              data-studio-reveal
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <ShinyButton href="/contact" variant="cherry" size="md">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 text-[#FFF3DF]" aria-hidden="true" />
              </ShinyButton>

              <ShinyButton href="/work" variant="ivory" size="md">
                <span>View Our Work</span>
                <Play className="h-3.5 w-3.5 fill-current text-[#D90832]" aria-hidden="true" />
              </ShinyButton>
            </div>
          </div>

          {/* RIGHT COLUMN (~47%): Unboxed Interactive 3D Miniature Studio */}
          <div className="w-full lg:w-[47%]">
            <StudioScene
              rotation={rotation}
              prefersReduced={prefersReduced}
              onHotspotHover={setHotspotLabel}
              hotspotLabel={hotspotLabel}
            />
            <StudioControls activeDepartment={rotation.activeDepartment} />
          </div>
        </div>
      </div>
    </section>
  );
}
