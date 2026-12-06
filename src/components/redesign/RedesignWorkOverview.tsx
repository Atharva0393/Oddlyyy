"use client";

import React, { useMemo } from "react";
import { projectsData } from "@/content/projects";
import PerspectiveTunnelHero, {
  type TunnelProjectItem,
} from "@/components/ui/perspective-tunnel-hero";
import {
  CoverflowCarousel,
  type CoverflowSlide,
} from "@/components/ui/coverflow-carousel";
import { InnerClosingCta } from "./InnerClosingCta";

/**
 * Stage E Curated Portfolio Exhibition (/work).
 * Features a 3D perspective tunnel hero showcase and a 3D Coverflow
 * client case studies explorer matching the homepage Selected Work style.
 */
export const RedesignWorkOverview: React.FC = () => {
  const caseStudySlides: CoverflowSlide[] = useMemo(
    () =>
      projectsData.map((project) => ({
        src: project.images.cover || "/images/projects/the-chess-project-cover.png",
        alt: `${project.title} case study preview`,
        title: project.title,
        subtitle: project.projectCategory.toUpperCase(),
        href: `/work/${project.slug}`,
        meta: [{ label: "Year", value: project.year }],
      })),
    []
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
    <div className="bg-transparent text-[#480B20]">
      {/* 1. 3D PERSPECTIVE TUNNEL HERO & COMPLETE SCROLL SHOWCASE */}
      <PerspectiveTunnelHero items={tunnelItems} />

      {/* 2. 3D COVERFLOW CLIENT CASE STUDIES */}
      <section
        aria-labelledby="client-case-studies-heading"
        className="relative bg-transparent px-4 py-10 text-[#480B20] sm:px-6 md:py-6 lg:px-8 lg:py-4 xl:py-5"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-1.5 flex justify-center text-center lg:mb-2">
            <div className="max-w-3xl">
              <h2
                id="client-case-studies-heading"
                className="font-display text-[clamp(1.65rem,2.75vw,2.65rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#480B20]"
              >
                CLIENT{" "}
                <span className="inline-block rounded-full bg-[#D90832] px-3 py-0.5 font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#FFF3DF] sm:px-3.5">
                  case studies.
                </span>
              </h2>
            </div>
          </div>

          <CoverflowCarousel
            slides={caseStudySlides}
            showCaption
            showPagination
            showNavigation
            cardWidth="clamp(220px, min(58vw, 39.5svh), 385px)"
            label="Client case studies"
          />
        </div>
      </section>

      {/* 3. CLOSING CTA */}
      <InnerClosingCta
        variant="primary"
        surface="gallery"
        headline={
          <>
            Have a project that demands{" "}
            <span className="font-serif italic font-semibold tracking-[-0.02em] text-[#D90832] underline decoration-[#FF414D] decoration-2 underline-offset-[8px]">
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
