"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import ShinyButton from "@/components/ui/shiny-button";
import { gsap, useGSAP, GSAP_EASE } from "@/components/motion";
import { useStudioRotation } from "@/components/studio/useStudioRotation";
import { StudioScene } from "@/components/studio/StudioScene";
import { StudioControls } from "@/components/studio/StudioControls";

/**
 * Interactive Rotating Miniature Creative Studio section (replaces the old 4-column StudioProof grid).
 * Asymmetrical editorial composition: preserved Oddlyyy copy on the left (~53%)
 * and an unboxed, interactive 3D miniature creative studio on the right (~47%).
 */
export function StudioProof() {
  const prefersReduced = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const rotation = useStudioRotation(prefersReduced);
  const [hotspotLabel, setHotspotLabel] = useState<string | null>(null);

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

  return (
    <section
      ref={sectionRef}
      aria-labelledby="miniature-studio-heading"
      className="bg-transparent px-4 py-12 text-[#2B1810] sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-12">
          {/* LEFT COLUMN (~53%): Preserved Editorial Copy & CTAs */}
          <div className="w-full lg:w-[53%]">
            <p
              data-studio-reveal
              className="font-serif italic text-base text-[#2B1810] sm:text-lg lg:text-xl leading-snug"
            >
              Creative direction.
              <br />
              Engineering that lasts.
            </p>

            <h2
              id="miniature-studio-heading"
              data-studio-reveal
              className="mt-6 font-display uppercase tracking-[-0.02em] leading-[0.92] text-[#2B1810]"
            >
              <span className="flex flex-wrap items-center gap-3 sm:gap-4 text-[clamp(2.85rem,7.2vw,5.4rem)] lg:text-[4.75rem] xl:text-[5.5rem]">
                <span>WE MAKE</span>
                <span className="inline-flex items-center justify-center rounded-full bg-[#D53F2D] px-5 py-1 md:px-7 md:py-1.5 font-serif italic font-semibold tracking-[-0.02em] lowercase tracking-[-0.02em] text-[#FFF8EC] shadow-[0_12px_32px_rgba(119,29,20,0.20)] text-[clamp(2.1rem,5.5vw,3.9rem)] lg:text-[3.5rem] xl:text-[4.1rem]">
                  digital
                </span>
              </span>
              <span className="mt-2 block text-[clamp(2.6rem,6.8vw,5.25rem)] lg:text-[4.65rem] xl:text-[5.4rem] text-[#2B1810]">
                FEEL DIFFERENT.
              </span>
            </h2>

            <p
              data-studio-reveal
              className="mt-6 max-w-lg font-primary text-base leading-relaxed text-[#633C2E] sm:text-lg"
            >
              An independent creative-tech studio crafting bespoke digital
              platforms, intelligent AI automations, and distinctive brand
              systems that refuse to blend in.
            </p>

            <div
              data-studio-reveal
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <ShinyButton href="/contact" variant="cherry" size="md">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 text-[#FFF8EC]" aria-hidden="true" />
              </ShinyButton>

              <ShinyButton href="/work" variant="ivory" size="md">
                <span>View Our Work</span>
                <Play className="h-3.5 w-3.5 fill-current text-[#D53F2D]" aria-hidden="true" />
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
            <StudioControls
              activeDepartment={rotation.activeDepartment}
              onPrev={rotation.rotatePrev}
              onNext={rotation.rotateNext}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
