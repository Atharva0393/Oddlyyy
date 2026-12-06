"use client";

import React, { useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { projectsData } from "@/content/projects";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  GSAP_EASE,
  TiltedPaper,
} from "@/components/motion";
import PerspectiveTunnelHero, {
  type TunnelProjectItem,
} from "@/components/ui/perspective-tunnel-hero";
import { InnerClosingCta } from "./InnerClosingCta";

const PROJECT_THEME: Record<
  string,
  { cardBg: string; text: string; badgeBg: string }
> = {
  "the-chess-project": {
    cardBg: "bg-[#FFF6EC]",
    text: "text-[#2B1810]",
    badgeBg: "bg-[#FFF4E8] text-[#771D14]",
  },
  "meraki-designs": {
    cardBg: "bg-[#F4B99D]",
    text: "text-[#2B1810]",
    badgeBg: "bg-[#FFF6EC]/85 text-[#771D14]",
  },
  "chicago-yachts": {
    cardBg: "bg-[#FFF6EC]",
    text: "text-[#2B1810]",
    badgeBg: "bg-[#D53F2D]/12 text-[#A82D1E]",
  },
  payzero: {
    cardBg: "bg-[#F4B99D]",
    text: "text-[#2B1810]",
    badgeBg: "bg-[#FFF6EC]/85 text-[#771D14]",
  },
};

/**
 * Stage E Curated Portfolio Exhibition (/work).
 * Features a 3D perspective tunnel hero showcase, scroll-driven clip-path reveals,
 * cursor depth, and project-specific color treatments.
 */
export const RedesignWorkOverview: React.FC = () => {
  const prefersReduced = !!useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReduced || !pageRef.current) return;

      const images = gsap.utils.toArray<HTMLElement>("[data-exhibition-image]");
      if (images.length) {
        gsap.fromTo(
          images,
          { clipPath: "inset(8% 0% 8% 0% round 16px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            duration: 0.85,
            stagger: 0.1,
            ease: GSAP_EASE.editorial,
            scrollTrigger: {
              trigger: "[data-exhibition-grid]",
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: pageRef, dependencies: [prefersReduced] }
  );

  const tunnelItems: TunnelProjectItem[] = useMemo(
    () => [
      {
        src: "/images/projects/the-chess-project-cover.png",
        title: "The Chess Project",
        category: "EDTECH PLATFORM",
        href: "/work/the-chess-project",
      },
      {
        src: "/images/projects/tunnel-editorial-01.jpg",
        title: "Chroma Study I",
        category: "ART DIRECTION",
      },
      {
        src: "/images/projects/meraki-designs-cover.webp",
        title: "Meraki Designs",
        category: "ARCHITECTURE",
        href: "/work/meraki-designs",
      },
      {
        src: "/images/projects/tunnel-editorial-02.jpg",
        title: "Spatial Pavilion",
        category: "DIGITAL SPACE",
      },
      {
        src: "/images/projects/chicago-yachts-cover.png",
        title: "Chicago Yachts",
        category: "BOOKING ENGINE",
        href: "/work/chicago-yachts",
      },
      {
        src: "/images/projects/tunnel-editorial-03.jpg",
        title: "Kinetic Object",
        category: "PRODUCT CRAFT",
      },
      {
        src: "/images/projects/payzero-cover.png",
        title: "Payzero",
        category: "CLEAN ENERGY",
        href: "/work/payzero",
      },
      {
        src: "/images/projects/tunnel-editorial-04.jpg",
        title: "Liquid Form IV",
        category: "VISUAL IDENTITY",
      },
      {
        src: "/images/projects/meraki-designs-interior.webp",
        title: "Meraki Interior",
        category: "SPATIAL STORY",
        href: "/work/meraki-designs",
      },
    ],
    []
  );

  return (
    <div ref={pageRef} className="bg-transparent text-[#2B1810]">
      {/* 1. 3D PERSPECTIVE TUNNEL HERO & COMPLETE SCROLL SHOWCASE */}
      <PerspectiveTunnelHero items={tunnelItems} />

      {/* 2. DIMENSIONAL EXHIBITION GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10">
          <h2 className="font-display text-[clamp(2.5rem,4.5vw,3.75rem)] uppercase tracking-[-0.02em] leading-[0.95] text-[#2B1810]">
            CLIENT{" "}
            <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#D53F2D]">
              case studies.
            </span>
          </h2>
        </div>
        <div
          data-exhibition-grid
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {projectsData.map((project, index) => {
            const theme = PROJECT_THEME[project.slug] ?? {
              cardBg: "bg-[#FFF6EC]",
              text: "text-[#2B1810]",
              badgeBg: "bg-[#FFF4E8] text-[#771D14]",
            };

            return (
              <TiltedPaper key={project.slug} maxTilt={4.5} className="h-full">
                <Link
                  href={`/work/${project.slug}`}
                  className={`group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#771D14]/14 p-5 shadow-[0_24px_60px_rgba(119,29,20,0.09)] transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${theme.cardBg} ${theme.text}`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span
                        className={`rounded-full px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${theme.badgeBg}`}
                      >
                        {project.projectCategory}
                      </span>
                      <span className="font-mono text-xs opacity-60">
                        0{index + 1} · {project.year}
                      </span>
                    </div>

                    <div
                      data-exhibition-image
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-black/10 bg-black/10"
                    >
                      <Image
                        src={project.images.cover || "/images/projects/the-chess-project-cover.png"}
                        alt={`${project.title} case study cover`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-65">
                          {project.industry}
                        </p>
                        <h2 className="mt-1 font-sans text-2xl font-black tracking-tight sm:text-3xl">
                          {project.title}
                        </h2>
                      </div>
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-current/25 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed opacity-85 sm:text-base">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-current/15 pt-4">
                      {project.technologiesUsed.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-current/20 bg-black/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </TiltedPaper>
            );
          })}
        </div>
      </section>

      {/* 3. CLOSING CTA */}
      <InnerClosingCta
        variant="primary"
        surface="gallery"
        headline={
          <>
            Have a project that demands{" "}
            <span className="font-serif italic font-semibold tracking-[-0.02em] text-[#D53F2D] underline decoration-[#E76A5C] decoration-2 underline-offset-[8px]">
              unconventional craft?
            </span>
          </>
        }
        primaryLabel="Start an engagement"
        primaryHref="/contact"
        secondaryLabel="Review studio disciplines"
        secondaryHref="/services"
      />
    </div>
  );
};
