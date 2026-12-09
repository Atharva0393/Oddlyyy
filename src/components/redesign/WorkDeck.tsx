"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  TiltedGridHero,
  type TiltedGridImage,
} from "@/components/ui/tilted-grid-hero";
import ShinyButton from "@/components/ui/shiny-button";

const WORK_BAND_IMAGES: TiltedGridImage[] = [
  {
    src: "/images/projects/the-chess-project-cover.png",
    title: "The Chess Project",
    alt: "The Chess Project flagship platform",
  },
  {
    src: "/images/projects/meraki-designs-cover.webp",
    title: "Meraki Designs",
    alt: "Meraki Designs architectural showcase",
  },
  {
    src: "/images/projects/chicago-yachts-cover.png",
    title: "Chicago Yachts",
    alt: "Chicago Yachts charter platform",
  },
  {
    src: "/images/projects/payzero-cover.png",
    title: "Payzero",
    alt: "Payzero solar energy website",
  },
];

/**
 * Curved 3D cylindrical showcase for the flagship Oddlyyy case studies.
 */
export function WorkDeck() {
  return (
    <section
      aria-labelledby="work-deck-heading"
      className="relative bg-transparent px-3 py-8 text-[#480B20] sm:px-5 lg:py-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <TiltedGridHero
          images={WORK_BAND_IMAGES}
          speed={4.5}
          tileHeight={34}
          aspectRatio={16 / 10}
          gap={22}
          axis={52}
          curve={64}
          fade={12}
          className="h-[460px] w-full rounded-[28px] border border-[#480B20]/15 bg-[#FFF3DF]/65 shadow-[0_24px_70px_rgba(72,11,32,0.08)] sm:h-[540px] lg:h-[580px]"
        >
          <div className="relative z-10 flex h-full flex-col items-center justify-between px-4 py-7 text-center sm:px-8 sm:py-9">
            {/* Top Heading */}
            <div className="pt-10 sm:pt-12 lg:pt-14">
              <h2
                id="work-deck-heading"
                className="font-display text-[clamp(1.75rem,3vw,2.85rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#480B20]"
              >
                IDEAS MADE{" "}
                <span className="inline-block rounded-full bg-[#D90832] px-3.5 py-0.5 font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#FFF3DF]">
                  real.
                </span>
              </h2>
            </div>

            {/* Bottom Work CTA */}
            <div className="flex w-full max-w-4xl flex-col items-center">
              <ShinyButton href="/work" variant="blue" size="sm">
                <span>Explore All Work</span>
                <ArrowUpRight className="h-4 w-4 text-[#FFF3DF]" />
              </ShinyButton>
            </div>
          </div>
        </TiltedGridHero>
      </div>
    </section>
  );
}
