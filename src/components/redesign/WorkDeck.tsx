"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  TiltedGridHero,
  type TiltedGridImage,
} from "@/components/ui/tilted-grid-hero";
import ShinyButton from "@/components/ui/shiny-button";

const WORK_BAND_IMAGES: TiltedGridImage[] = [
  {
    src: "/images/projects/the-chess-project-cover.png",
    alt: "The Chess Project flagship platform",
  },
  {
    src: "/images/projects/meraki-designs-cover.webp",
    alt: "Meraki Designs architectural showcase",
  },
  {
    src: "/images/projects/chicago-yachts-cover.png",
    alt: "Chicago Yachts charter platform",
  },
  {
    src: "/images/projects/payzero-cover.png",
    alt: "Payzero solar energy website",
  },
  {
    src: "/images/projects/meraki-designs-interior.webp",
    alt: "Meraki Designs interior architecture detail",
  },
  {
    src: "/images/projects/chicago-yachts-lake.png",
    alt: "Chicago Yachts Lake Michigan fleet",
  },
  {
    src: "/images/projects/chicago-yachts-river.png",
    alt: "Chicago Yachts Chicago River charter",
  },
];

const FEATURED_PROJECTS = [
  {
    title: "The Chess Project",
    category: "EdTech Platform",
    href: "/work/the-chess-project",
  },
  {
    title: "Meraki Designs",
    category: "Editorial Architecture",
    href: "/work/meraki-designs",
  },
  {
    title: "Chicago Yachts",
    category: "Charter Booking Engine",
    href: "/work/chicago-yachts",
  },
  {
    title: "Payzero",
    category: "Solar EPC Web",
    href: "/work/payzero",
  },
] as const;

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

            {/* Bottom Project Quick Links & Work CTA */}
            <div className="flex w-full max-w-4xl flex-col items-center gap-4">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {FEATURED_PROJECTS.map((proj) => (
                  <Link
                    key={proj.href}
                    href={proj.href}
                    className="group inline-flex items-center gap-2 rounded-full border border-[#480B20]/18 bg-[#FFFDF9]/90 px-3.5 py-1.5 text-xs font-medium text-[#480B20] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D90832] hover:bg-[#D90832] hover:text-[#FFF3DF]"
                  >
                    <span>{proj.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>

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
