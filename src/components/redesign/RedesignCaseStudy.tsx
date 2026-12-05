"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import ShinyButton from "@/components/ui/shiny-button";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { useReducedMotion } from "framer-motion";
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
}

const CASE_ART_DIRECTION: Record<string, CaseStudyArtDirection> = {
  "the-chess-project": {
    heroBg:
      "bg-[radial-gradient(circle_at_50%_18%,rgba(234,162,229,0.45)_0%,#EFEFEF_58%,#E8F9A2_100%)]",
    accentText: "text-[#5F0032]",
    pillBg: "bg-[#5F0032] text-[#E8F9A2]",
    surfaceCard: "border-[#5F0032]/15 bg-[#EFEFEF] text-[#240012]",
    editorialTag: "EDTECH ECOSYSTEM / LIVEKIT + VIDEO LEARNING",
  },
  "meraki-designs": {
    heroBg:
      "bg-[radial-gradient(circle_at_50%_18%,rgba(232,249,162,0.5)_0%,#EFEFEF_62%,#EAA2E5_100%)]",
    accentText: "text-[#5F0032]",
    pillBg: "bg-[#5F0032] text-[#EFEFEF]",
    surfaceCard: "border-[#5F0032]/15 bg-[#EFEFEF] text-[#240012]",
    editorialTag: "SPATIAL ARCHITECTURE / EDITORIAL EXPERIENCE",
  },
  "chicago-yachts": {
    heroBg:
      "bg-[radial-gradient(circle_at_50%_18%,rgba(234,162,229,0.38)_0%,#EFEFEF_60%,#E8F9A2_100%)]",
    accentText: "text-[#5F0032]",
    pillBg: "bg-[#5F0032] text-[#E8F9A2]",
    surfaceCard: "border-[#5F0032]/15 bg-[#EFEFEF] text-[#240012]",
    editorialTag: "LUXURY MARITIME / CHARTER BOOKING ENGINE",
  },
  payzero: {
    heroBg:
      "bg-[radial-gradient(circle_at_50%_18%,rgba(232,249,162,0.55)_0%,#EFEFEF_62%,#EAA2E5_100%)]",
    accentText: "text-[#5F0032]",
    pillBg: "bg-[#5F0032] text-[#EFEFEF]",
    surfaceCard: "border-[#5F0032]/15 bg-[#EFEFEF] text-[#240012]",
    editorialTag: "RENEWABLE ENERGY / CORPORATE PLATFORM",
  },
};

/**
 * Stage E Case Study Layout (/work/[slug]).
 * Each flagship project receives tailored art direction, scroll-driven image
 * clipping reveals, structured challenge/approach/solution storytelling,
 * and verified deliverables/outcomes.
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
          }
        );
      });

      ScrollTrigger.refresh();
    },
    { scope: pageRef, dependencies: [prefersReduced, project.slug] }
  );

  const coverImage =
    project.images.cover || "/images/projects/the-chess-project-cover.png";
  const galleryImages = (
    project.images.gallery && project.images.gallery.length > 0
      ? project.images.gallery
      : [coverImage]
  ).filter((src): src is string => Boolean(src));

  return (
    <div ref={pageRef} className="bg-transparent text-[#240012]">
      {/* 1. ART-DIRECTED CASE STUDY HERO */}
      <section className="px-3 sm:px-5 pt-2 pb-10">
        <div
          className={`relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] border border-[#5F0032]/20 px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 shadow-[0_24px_70px_rgba(95,0,50,0.12)] ${art.heroBg}`}
        >
          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-[#5F0032]/25 bg-[#EFEFEF]/85 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#5F0032] transition-colors hover:bg-[#5F0032] hover:text-[#E8F9A2]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Work</span>
              </Link>

              <span
                className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${art.pillBg}`}
              >
                {art.editorialTag}
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="font-display text-[clamp(2.75rem,5.5vw,5.25rem)] uppercase tracking-[-0.02em] leading-[0.92] text-[#5F0032]">
                  <SplitText text={project.title} immediate stagger={0.05} />
                </h1>
                <p className="mt-5 max-w-2xl text-[17px] leading-[1.6] text-[#240012]/90 sm:text-[19px]">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                {project.liveUrl && (
                  <ShinyButton href={project.liveUrl} variant="cream" size="sm">
                    <span>Visit Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </ShinyButton>
                )}
                <Magnetic strength={0.18}>
                  <ShinyButton href={`/contact?project=${project.slug}`} variant="blue" size="sm">
                    <span>Build Similar</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E8F9A2]" />
                  </ShinyButton>
                </Magnetic>
              </div>
            </div>

            {/* Metadata Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#5F0032]/15 pt-6 sm:grid-cols-4">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#5F0032]/70">
                  CLIENT
                </p>
                <p className="mt-1 font-sans text-sm font-bold text-[#240012] sm:text-base">
                  {project.client}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#5F0032]/70">
                  INDUSTRY
                </p>
                <p className="mt-1 font-sans text-sm font-bold text-[#240012] sm:text-base">
                  {project.industry}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#5F0032]/70">
                  CATEGORY
                </p>
                <p className="mt-1 font-sans text-sm font-bold text-[#240012] sm:text-base">
                  {project.projectCategory}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#5F0032]/70">
                  YEAR
                </p>
                <p className="mt-1 font-sans text-sm font-bold text-[#240012] sm:text-base">
                  {project.year}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HERO COVER VISUAL */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div
          data-case-media
          className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-[#5F0032]/20 bg-[#EFEFEF] shadow-2xl"
        >
          <Image
            src={coverImage}
            alt={`${project.title} flagship visual`}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>
      </section>

      {/* 3. OVERVIEW, CHALLENGE, APPROACH & SOLUTION */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl uppercase tracking-[-0.02em] text-[#5F0032] sm:text-4xl">
              OVERVIEW &amp;{" "}
              <span className="font-serif italic font-normal lowercase text-[#240012]">
                direction.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#240012]/85">
              {project.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:col-span-7">
            <div className={`rounded-[22px] border p-6 sm:p-8 ${art.surfaceCard}`}>
              <span
                className={`font-mono text-[11px] font-bold uppercase tracking-[0.18em] ${art.accentText}`}
              >
                01 / THE CHALLENGE
              </span>
              <p className="mt-3 text-base leading-relaxed text-[#240012]/85">
                {project.challenge}
              </p>
            </div>

            <div className={`rounded-[22px] border p-6 sm:p-8 ${art.surfaceCard}`}>
              <span
                className={`font-mono text-[11px] font-bold uppercase tracking-[0.18em] ${art.accentText}`}
              >
                02 / STRATEGY &amp; APPROACH
              </span>
              <p className="mt-3 text-base leading-relaxed text-[#240012]/85">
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
                  03 / ENGINEERED SOLUTION
                </span>
                <p className="mt-3 text-base leading-relaxed text-[#240012]/85">
                  {project.solution}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. VISUAL GALLERY (if additional gallery images exist) */}
      {galleryImages.length > 1 && (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {galleryImages.slice(1).map((imgSrc, idx) => (
              <div
                key={`${imgSrc}-${idx}`}
                data-case-media
                className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-[#5F0032]/20 bg-[#EFEFEF]"
              >
                <Image
                  src={imgSrc}
                  alt={`${project.title} detail view ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. DELIVERABLES, STACK & OUTCOMES */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[24px] border border-[#5F0032]/20 bg-[#5F0032] p-6 sm:p-8 text-[#EFEFEF]">
            <h2 className="font-display text-2xl uppercase tracking-[-0.015em] text-[#E8F9A2] sm:text-[26px]">
              DELIVERABLES
            </h2>
            <ul className="mt-5 space-y-3">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] leading-[1.55] text-[#EFEFEF]/95 sm:text-[16px]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E8F9A2]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-[24px] border border-[#5F0032]/15 bg-[#EFEFEF] p-6 sm:p-8 text-[#240012]">
            <div>
              <h2 className="font-display text-2xl uppercase tracking-[-0.015em] text-[#5F0032] sm:text-[26px]">
                TECHNOLOGIES &amp; ARCHITECTURE
              </h2>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {project.technologiesUsed.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#5F0032]/20 bg-white px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#5F0032]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.outcome && (
              <div className="mt-8 border-t border-[#5F0032]/15 pt-6">
                <h3 className="font-display text-2xl uppercase tracking-[-0.015em] text-[#5F0032]">
                  OUTCOME
                </h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-[#240012]/90 sm:text-[17px]">
                  {project.outcome}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. RELATED PROJECTS & NEXT PROJECT */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-display text-3xl uppercase tracking-[-0.02em] text-[#5F0032] sm:text-4xl">
            MORE WORK
          </h2>
          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#5F0032] hover:underline"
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
                className="group flex flex-col overflow-hidden rounded-[22px] border border-[#5F0032]/15 bg-[#EFEFEF] p-5 text-[#240012] transition-colors hover:border-[#5F0032]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#240012]/10">
                  <Image
                    src={rel.images.cover || "/images/projects/the-chess-project-cover.png"}
                    alt={rel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#5F0032]">
                      {rel.projectCategory}
                    </span>
                    <h3 className="mt-1 font-sans text-xl font-bold text-[#240012]">
                      {rel.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#5F0032]/70 group-hover:text-[#5F0032]" />
                </div>
              </Link>
            </TiltedPaper>
          ))}
        </div>
      </section>

      {/* 7. CLOSING CTA */}
      <InnerClosingCta
        variant="primary"
        surface="gallery"
        headline={
          <>
            Inspired by{" "}
            <span className="font-serif italic font-normal text-[#5F0032] underline decoration-[#EAA2E5] decoration-2 underline-offset-[8px]">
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
