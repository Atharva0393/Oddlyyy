"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import ShinyButton from "@/components/ui/shiny-button";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ProjectItem } from "@/types";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  GSAP_EASE,
  SplitText,
  TiltedPaper,
  Magnetic,
} from "@/components/motion";
import { InnerClosingCta } from "./InnerClosingCta";

export interface RedesignCaseStudyProps {
  project: ProjectItem;
  nextProject: ProjectItem;
  relatedProjects: ProjectItem[];
}

interface CaseStudyArtDirection {
  heroBg: string;
  accentText: string;
  pillBg: string;
  surfaceCard: string;
  editorialTag: string;
  statement: string;
}

const CASE_ART_DIRECTION: Record<string, CaseStudyArtDirection> = {
  "the-chess-project": {
    heroBg:
      "bg-[radial-gradient(circle_at_72%_18%,rgba(255,193,157,0.34)_0%,rgba(255,243,223,0.92)_48%,#FFF4E8_100%)]",
    accentText: "text-[#D90832]",
    pillBg: "border-[#480B20]/15 bg-[#FFFDF9]/90 text-[#480B20]",
    surfaceCard: "border-[#480B20]/12 bg-[#FFF3DF] text-[#480B20]",
    editorialTag: "EdTech Ecosystem · Digital Platforms",
    statement: "Unifying masterclass courses & live coaching.",
  },
  "meraki-designs": {
    heroBg:
      "bg-[radial-gradient(circle_at_72%_18%,rgba(255,193,157,0.34)_0%,rgba(255,243,223,0.92)_48%,#FFF4E8_100%)]",
    accentText: "text-[#D90832]",
    pillBg: "border-[#480B20]/15 bg-[#FFFDF9]/90 text-[#480B20]",
    surfaceCard: "border-[#480B20]/12 bg-[#FFF3DF] text-[#480B20]",
    editorialTag: "Spatial Architecture · Corporate Websites",
    statement: "Thoughtful spaces, framed in editorial clarity.",
  },
  "chicago-yachts": {
    heroBg:
      "bg-[radial-gradient(circle_at_72%_18%,rgba(255,193,157,0.34)_0%,rgba(255,243,223,0.92)_48%,#FFF4E8_100%)]",
    accentText: "text-[#D90832]",
    pillBg: "border-[#480B20]/15 bg-[#FFFDF9]/90 text-[#480B20]",
    surfaceCard: "border-[#480B20]/12 bg-[#FFF3DF] text-[#480B20]",
    editorialTag: "Luxury Maritime · Booking & Commerce",
    statement: "Direct-fleet luxury on Lake Michigan.",
  },
  payzero: {
    heroBg:
      "bg-[radial-gradient(circle_at_72%_18%,rgba(255,193,157,0.34)_0%,rgba(255,243,223,0.92)_48%,#FFF4E8_100%)]",
    accentText: "text-[#D90832]",
    pillBg: "border-[#480B20]/15 bg-[#FFFDF9]/90 text-[#480B20]",
    surfaceCard: "border-[#480B20]/12 bg-[#FFF3DF] text-[#480B20]",
    editorialTag: "Renewable Energy · Solar EPC",
    statement: "Powering a brighter energy future.",
  },
};

const editorialEase = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial Case Study Layout (/work/[slug]).
 * Opens with a publication-grade hero: Top info bar, project identity + italic statement,
 * framed flagship visual showcase, and 4-column metadata strip — with zero external live-site CTAs.
 */
export const RedesignCaseStudy: React.FC<RedesignCaseStudyProps> = ({
  project,
  nextProject,
  relatedProjects,
}) => {
  const prefersReduced = !!useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);
  const art =
    CASE_ART_DIRECTION[project.slug] ?? CASE_ART_DIRECTION["the-chess-project"];

  useGSAP(
    () => {
      if (prefersReduced || !pageRef.current) return;

      const mediaFrames = gsap.utils.toArray<HTMLElement>("[data-case-media]");
      mediaFrames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: "inset(6% 0% 6% 0% round 20px)", scale: 0.98 },
          {
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            scale: 1,
            duration: 0.9,
            ease: GSAP_EASE.editorial,
            scrollTrigger: {
              trigger: frame,
              start: "top 82%",
              once: true,
            },
          },
        );
      });

      ScrollTrigger.refresh();
    },
    { scope: pageRef, dependencies: [prefersReduced, project.slug] },
  );

  const coverImage =
    project.images.cover || "/images/projects/the-chess-project-cover.png";
  const secondaryImages = (project.images.gallery || []).filter(
    (src): src is string => Boolean(src) && src !== coverImage,
  );

  const metadataItems = [
    { label: "CLIENT", value: project.client },
    { label: "INDUSTRY", value: project.industry },
    { label: "SCOPE", value: project.badge || project.projectCategory },
    { label: "YEAR", value: project.year },
  ];

  return (
    <div ref={pageRef} className="bg-transparent text-[#480B20]">
      {/* 1. EDITORIAL PROJECT FEATURE HERO */}
      <section className="px-3 sm:px-5 pt-2 pb-10">
        <div
          className={`relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] border border-[#480B20]/15 px-5 py-7 sm:px-10 sm:py-10 lg:px-14 lg:py-12 shadow-[0_24px_70px_rgba(72,11,32,0.08)] ${art.heroBg}`}
        >
          {/* Subtle editorial grid texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(72,11,32,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(72,11,32,0.1) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />

          <div className="relative z-10">
            {/* A. Top Information Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#480B20]/12 pb-5">
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 rounded-full border border-[#480B20]/20 bg-[#FFFDF9]/85 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#480B20] transition-colors hover:border-[#D90832] hover:bg-[#D90832] hover:text-[#FFF3DF]"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                <span>ALL PROJECTS</span>
              </Link>

              <span
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${art.pillBg}`}
              >
                {art.editorialTag}
              </span>
            </div>

            {/* B. Project Identity */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="font-display text-[clamp(2.75rem,5.4vw,4.9rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#480B20]">
                  <span className="block">
                    <SplitText text={project.title} immediate stagger={0.04} />
                  </span>
                  <motion.span
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.6,
                      delay: prefersReduced ? 0 : 0.16,
                      ease: editorialEase,
                    }}
                    className="mt-1.5 block font-serif italic font-semibold tracking-[-0.02em] lowercase leading-[1.06] text-[#D90832] text-[0.52em] sm:text-[0.5em]"
                  >
                    {art.statement}
                  </motion.span>
                </h1>

                <motion.p
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.6,
                    delay: prefersReduced ? 0 : 0.24,
                    ease: editorialEase,
                  }}
                  className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[#480B20]/85 sm:text-[18px]"
                >
                  {project.summary}
                </motion.p>
              </div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.6,
                  delay: prefersReduced ? 0 : 0.3,
                  ease: editorialEase,
                }}
                className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end"
              >
                <Magnetic strength={0.18}>
                  <ShinyButton
                    href={`/contact?project=${project.slug}`}
                    variant="blue"
                    size="sm"
                  >
                    <span>BUILD SOMETHING SIMILAR</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FFF3DF]" />
                  </ShinyButton>
                </Magnetic>
              </motion.div>
            </div>

            {/* C. Main Project Visual — Framed Showcase */}
            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, scale: 0.985, y: 18 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.75,
                delay: prefersReduced ? 0 : 0.22,
                ease: editorialEase,
              }}
              className="group mt-8 sm:mt-10 rounded-[22px] border border-[#480B20]/18 bg-[#FFFDF9] p-2 sm:p-3 shadow-[0_24px_64px_rgba(72,11,32,0.14)]"
            >
              {/* Subtle Studio Window Header */}
              <div className="flex items-center justify-between px-2 pb-2 pt-0.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#480B20]/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D90832]/55" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFC19D]" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#480B20]/55">
                  {`${project.title.toUpperCase()} // CASE STUDY`}
                </span>
                <span className="w-8" aria-hidden="true" />
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[14px] border border-[#480B20]/10 bg-[#FFF3DF]">
                <Image
                  src={coverImage}
                  alt={`${project.title} flagship visual`}
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
            </motion.div>

            {/* D. Project Metadata Strip */}
            <div className="mt-8 grid grid-cols-2 gap-y-5 border-t border-[#480B20]/15 pt-6 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-[#480B20]/12">
              {metadataItems.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.45,
                    delay: prefersReduced ? 0 : 0.34 + idx * 0.06,
                    ease: editorialEase,
                  }}
                  className={idx > 0 ? "sm:pl-6 pr-3" : "pr-3"}
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#480B20]/65">
                    {item.label}
                  </p>
                  <p className="mt-1 font-sans text-sm font-bold text-[#480B20] sm:text-base">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW, CHALLENGE, APPROACH & SOLUTION */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl uppercase tracking-[-0.02em] text-[#480B20] sm:text-4xl">
              OVERVIEW &amp;{" "}
              <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20]">
                direction.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#480B20]/85">
              {project.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:col-span-7">
            <div className={`rounded-[22px] border p-6 sm:p-8 ${art.surfaceCard}`}>
              <span
                className={`font-mono text-[11px] font-bold uppercase tracking-[0.18em] ${art.accentText}`}
              >
                1 / THE CHALLENGE
              </span>
              <p className="mt-3 text-base leading-relaxed text-[#480B20]/85">
                {project.challenge}
              </p>
            </div>

            <div className={`rounded-[22px] border p-6 sm:p-8 ${art.surfaceCard}`}>
              <span
                className={`font-mono text-[11px] font-bold uppercase tracking-[0.18em] ${art.accentText}`}
              >
                2 / STRATEGY &amp; APPROACH
              </span>
              <p className="mt-3 text-base leading-relaxed text-[#480B20]/85">
                {project.approach}
              </p>
            </div>

            {project.solution && (
              <div
                className={`rounded-[22px] border p-6 sm:p-8 ${art.surfaceCard}`}
              >
                <span
                  className={`font-mono text-[11px] font-bold uppercase tracking-[0.18em] ${art.accentText}`}
                >
                  3 / ENGINEERED SOLUTION
                </span>
                <p className="mt-3 text-base leading-relaxed text-[#480B20]/85">
                  {project.solution}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. VISUAL GALLERY (if additional distinct gallery images exist) */}
      {secondaryImages.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div
            className={`grid grid-cols-1 gap-6 ${
              secondaryImages.length > 1 ? "md:grid-cols-2" : "md:grid-cols-1"
            }`}
          >
            {secondaryImages.map((imgSrc, idx) => (
              <div
                key={`${imgSrc}-${idx}`}
                data-case-media
                className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-[#480B20]/20 bg-[#FFF3DF]"
              >
                <Image
                  src={imgSrc}
                  alt={`${project.title} detail view ${idx + 1}`}
                  fill
                  sizes={
                    secondaryImages.length > 1
                      ? "(max-width: 768px) 100vw, 50vw"
                      : "(max-width: 1280px) 100vw, 1280px"
                  }
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. DELIVERABLES, STACK & OUTCOMES */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[24px] border border-[#480B20]/15 bg-[#480B20] p-6 sm:p-8 text-[#FFF3DF]">
            <h2 className="font-display text-2xl uppercase tracking-[-0.015em] text-[#FFF3DF] sm:text-[26px]">
              DELIVERABLES
            </h2>
            <ul className="mt-5 space-y-3">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] leading-[1.55] text-[#FFF3DF]/95 sm:text-[16px]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFF3DF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-[24px] border border-[#480B20]/15 bg-[#FFF3DF] p-6 sm:p-8 text-[#480B20]">
            <div>
              <h2 className="font-display text-2xl uppercase tracking-[-0.015em] text-[#480B20] sm:text-[26px]">
                TECHNOLOGIES &amp; ARCHITECTURE
              </h2>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {project.technologiesUsed.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#480B20]/20 bg-white px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#480B20]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.outcome && (
              <div className="mt-8 border-t border-[#480B20]/15 pt-6">
                <h3 className="font-display text-2xl uppercase tracking-[-0.015em] text-[#480B20]">
                  OUTCOME
                </h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-[#480B20]/90 sm:text-[17px]">
                  {project.outcome}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. RELATED PROJECTS & NEXT PROJECT */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-display text-3xl uppercase tracking-[-0.02em] text-[#480B20] sm:text-4xl">
            MORE WORK
          </h2>
          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#480B20] hover:underline"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {relatedProjects.map((rel) => (
            <TiltedPaper key={rel.slug} maxTilt={4}>
              <Link
                href={`/work/${rel.slug}`}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-[#480B20]/15 bg-[#FFF3DF] p-5 text-[#480B20] transition-colors hover:border-[#480B20]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#480B20]/10">
                  <Image
                    src={
                      rel.images.cover ||
                      "/images/projects/the-chess-project-cover.png"
                    }
                    alt={rel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#480B20]">
                      {rel.projectCategory}
                    </span>
                    <h3 className="mt-1 font-sans text-xl font-bold text-[#480B20]">
                      {rel.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#480B20]/70 group-hover:text-[#480B20]" />
                </div>
              </Link>
            </TiltedPaper>
          ))}
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <InnerClosingCta
        variant="primary"
        surface="gallery"
        headline={
          <>
            Inspired by{" "}
            <span className="font-serif italic font-semibold tracking-[-0.02em] text-[#480B20] underline decoration-[#FFC19D] decoration-2 underline-offset-[8px]">
              {project.title}?
            </span>
          </>
        }
        description="Tell us what you are building and let us craft something unmistakably yours."
        primaryLabel="Start a similar project"
        primaryHref={`/contact?project=${project.slug}`}
        secondaryLabel="View all case studies"
        secondaryHref="/work"
      />
    </div>
  );
};
