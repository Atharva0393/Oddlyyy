"use client";

import React from "react";
import {
  CoverflowCarousel,
  type CoverflowSlide,
} from "@/components/ui/coverflow-carousel";

const WORK_SLIDES: CoverflowSlide[] = [
  {
    src: "/images/projects/the-chess-project-cover.png",
    alt: "The Chess Project flagship case study preview",
    title: "The Chess Project",
    subtitle: "EDTECH / DIGITAL PLATFORM",
    href: "/work/the-chess-project",
    meta: [
      { label: "Focus", value: "Interactive Curriculum" },
      { label: "Index", value: "01 / 04" },
    ],
  },
  {
    src: "/images/projects/meraki-designs-cover.webp",
    alt: "Meraki Designs flagship case study preview",
    title: "Meraki Designs",
    subtitle: "ARCHITECTURE / DIGITAL EXPERIENCE",
    href: "/work/meraki-designs",
    meta: [
      { label: "Focus", value: "Spatial Editorial Web" },
      { label: "Index", value: "02 / 04" },
    ],
  },
  {
    src: "/images/projects/chicago-yachts-cover.png",
    alt: "Chicago Yachts flagship case study preview",
    title: "Chicago Yachts",
    subtitle: "LUXURY HOSPITALITY / BOOKING PLATFORM",
    href: "/work/chicago-yachts",
    meta: [
      { label: "Focus", value: "Charter Booking Engine" },
      { label: "Index", value: "03 / 04" },
    ],
  },
  {
    src: "/images/projects/payzero-cover.png",
    alt: "Payzero flagship case study preview",
    title: "Payzero",
    subtitle: "RENEWABLE ENERGY / CORPORATE WEBSITE",
    href: "/work/payzero",
    meta: [
      { label: "Focus", value: "Solar Identity & Web" },
      { label: "Index", value: "04 / 04" },
    ],
  },
];

/**
 * 3D Coverflow showcase for the 4 flagship Oddlyyy case studies.
 */
export function WorkDeck() {
  return (
    <section
      aria-labelledby="work-deck-heading"
      className="relative bg-transparent px-4 py-10 text-[#2B1810] sm:px-6 md:py-6 lg:px-8 lg:py-4 xl:py-5"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-1.5 flex justify-center text-center lg:mb-2">
          <div className="max-w-3xl">
            <h2
              id="work-deck-heading"
              className="font-display text-[clamp(1.65rem,2.75vw,2.65rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#2B1810]"
            >
              CRAFTED TO{" "}
              <span className="inline-block rounded-full bg-[#D53F2D] px-3 py-0.5 font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#FFF6EC] sm:px-3.5">
                be remembered.
              </span>
            </h2>
          </div>
        </div>

        {/* 3D Coverflow Carousel */}
        <CoverflowCarousel
          slides={WORK_SLIDES}
          showCaption
          showPagination
          showNavigation
          cardWidth="clamp(220px, min(58vw, 39.5svh), 385px)"
          label="Featured Oddlyyy case studies"
        />
      </div>
    </section>
  );
}
