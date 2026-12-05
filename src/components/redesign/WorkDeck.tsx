"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ShinyButton from "@/components/ui/shiny-button";
import { useReducedMotion } from "framer-motion";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  GSAP_EASE,
  TiltedPaper,
} from "@/components/motion";

interface FlagshipProject {
  slug: string;
  title: string;
  category: string;
  summary: string;
  coverImage: string;
  cardBg: string;
  cardText: string;
  badgeBg: string;
  restRotation: number;
  restOffsetY: number;
}

const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: "the-chess-project",
    title: "The Chess Project",
    category: "EDTECH / DIGITAL PLATFORM",
    summary:
      "Tactile, structured digital learning platform turning chess mastery into a modern interactive curriculum.",
    coverImage: "/images/projects/the-chess-project-cover.png",
    cardBg: "bg-[#FFF6EC]",
    cardText: "text-[#2B1810]",
    badgeBg: "bg-[#FFF4E8] text-[#771D14]",
    restRotation: -3.5,
    restOffsetY: 16,
  },
  {
    slug: "meraki-designs",
    title: "Meraki Designs",
    category: "ARCHITECTURE / DIGITAL EXPERIENCE",
    summary:
      "Spatial editorial web experience translating bespoke interior architecture into calm digital storytelling.",
    coverImage: "/images/projects/meraki-designs-cover.webp",
    cardBg: "bg-[#F4B99D]",
    cardText: "text-[#2B1810]",
    badgeBg: "bg-[#FFF6EC]/85 text-[#771D14]",
    restRotation: -1.2,
    restOffsetY: 4,
  },
  {
    slug: "chicago-yachts",
    title: "Chicago Yachts",
    category: "LUXURY HOSPITALITY / BOOKING PLATFORM",
    summary:
      "High-contrast charter and booking experience engineered for effortless private yacht reservations on Lake Michigan.",
    coverImage: "/images/projects/chicago-yachts-cover.png",
    cardBg: "bg-[#FFF6EC]",
    cardText: "text-[#2B1810]",
    badgeBg: "bg-[#D53F2D]/12 text-[#A82D1E]",
    restRotation: 1.4,
    restOffsetY: 8,
  },
  {
    slug: "payzero",
    title: "Payzero",
    category: "RENEWABLE ENERGY / CORPORATE WEBSITE",
    summary:
      "Clean, authoritative corporate identity and web platform accelerating commercial solar adoption.",
    coverImage: "/images/projects/payzero-cover.png",
    cardBg: "bg-[#F4B99D]",
    cardText: "text-[#2B1810]",
    badgeBg: "bg-[#FFF6EC]/85 text-[#771D14]",
    restRotation: 3.2,
    restOffsetY: 20,
  },
];

/**
 * 3D fanned showcase for the 4 flagship Oddlyyy case studies.
 * Uses scroll-driven fan-out, clip-path image reveal, and cursor depth.
 */
export function WorkDeck() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-work-card]");
      const images = gsap.utils.toArray<HTMLElement>("[data-work-image]");

      if (cards.length) {
        gsap.fromTo(
          cards,
          {
            y: 60,
            opacity: 0,
            rotateZ: (idx: number) => (idx % 2 === 0 ? -6 : 6),
          },
          {
            y: (idx: number) => FLAGSHIP_PROJECTS[idx]?.restOffsetY ?? 0,
            opacity: 1,
            rotateZ: (idx: number) => FLAGSHIP_PROJECTS[idx]?.restRotation ?? 0,
            duration: 0.9,
            stagger: 0.12,
            ease: GSAP_EASE.editorial,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );

        // Scroll-scrubbed subtle straightening as user reads through the deck
        gsap.to(cards, {
          rotateZ: 0,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-work-grid]",
            start: "top 65%",
            end: "bottom 40%",
            scrub: 0.7,
          },
        });
      }

      if (images.length) {
        gsap.fromTo(
          images,
          { clipPath: "inset(10% 0% 10% 0% round 14px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 14px)",
            duration: 0.85,
            stagger: 0.1,
            ease: GSAP_EASE.editorial,
            scrollTrigger: {
              trigger: "[data-work-grid]",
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
      aria-labelledby="work-deck-heading"
      className="relative bg-transparent px-4 py-20 text-[#2B1810] sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="work-deck-heading"
              className="font-display text-[clamp(2.75rem,5vw,4.5rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#2B1810]"
            >
              CRAFTED TO{" "}
              <span className="inline-block rounded-full bg-[#D53F2D] px-4 py-0.5 font-serif italic font-normal lowercase text-[#FFF6EC]">
                be remembered.
              </span>
            </h2>
          </div>

          <ShinyButton href="/work" variant="blue" size="sm" className="w-fit">
            <span>View all case studies</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ShinyButton>
        </div>

        {/* 3D Fanned Card Deck Grid */}
        <div
          data-work-grid
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {FLAGSHIP_PROJECTS.map((project, index) => (
            <div
              key={project.slug}
              data-work-card
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transform: `translateY(${project.restOffsetY}px) rotate(${project.restRotation}deg)`,
                    }
              }
              className="will-change-transform"
            >
              <TiltedPaper
                maxTilt={5}
                className="h-full"
              >
                <Link
                  href={`/work/${project.slug}`}
                  className={`group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#771D14]/14 p-5 shadow-[0_20px_50px_rgba(119,29,20,0.08)] transition-shadow duration-300 hover:shadow-[0_28px_70px_rgba(119,29,20,0.14)] sm:p-6 ${project.cardBg} ${project.cardText}`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] ${project.badgeBg}`}
                      >
                        {project.category}
                      </span>
                      <span className="font-mono text-xs opacity-60">
                        0{index + 1}
                      </span>
                    </div>

                    <div
                      data-work-image
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-black/10 bg-black/10"
                    >
                      <Image
                        src={project.coverImage}
                        alt={`${project.title} flagship case study preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-sans text-2xl font-black tracking-tight sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed opacity-80">
                        {project.summary}
                      </p>
                    </div>

                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-current/20 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              </TiltedPaper>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

