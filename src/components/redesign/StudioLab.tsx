"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ShinyButton from "@/components/ui/shiny-button";
import { projectsData } from "@/content/projects";
import { MOTION_EASINGS } from "@/components/motion";

type StageId = "challenge" | "thinking" | "build" | "outcome";

interface ProjectStageSpec {
  id: StageId;
  num: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

/**
 * Interactive "FROM IDEA TO IMPACT." homepage section.
 * Demonstrates Oddlyyy's 4-stage delivery approach using verified case-study data
 * and real project imagery from Chicago Yachts.
 */
export function StudioLab() {
  const prefersReduced = !!useReducedMotion();
  const [activeStage, setActiveStage] = useState<StageId>("challenge");

  const project = useMemo(
    () =>
      projectsData.find((p) => p.slug === "chicago-yachts") ?? projectsData[0],
    []
  );

  const stages: ProjectStageSpec[] = useMemo(() => {
    const coverImg =
      project.images.cover || "/images/projects/chicago-yachts-cover.png";
    const lakeImg =
      project.images.gallery?.[0] || "/images/projects/chicago-yachts-lake.png";
    const riverImg =
      project.images.gallery?.[1] || "/images/projects/chicago-yachts-river.png";

    return [
      {
        id: "challenge",
        num: "01",
        label: "THE CHALLENGE",
        title: "Complexity Behind Luxury",
        description: project.challenge,
        image: coverImg,
        imageAlt: `${project.title} direct-to-consumer charter platform overview`,
        highlights: [project.industry, project.projectCategory],
      },
      {
        id: "thinking",
        num: "02",
        label: "THE THINKING",
        title: "Effortless Charter Flow",
        description: project.approach,
        image: lakeImg,
        imageAlt: `${project.title} interactive fleet discovery and calendar experience`,
        highlights: ["Multi-Step Booking Wizard", "Server-Side Availability Holds"],
      },
      {
        id: "build",
        num: "03",
        label: "THE BUILD",
        title: "Full-Stack Reservation Engine",
        description: project.solution ?? project.overview,
        image: riverImg,
        imageAlt: `${project.title} vessel detail and dynamic pricing engine`,
        highlights: project.technologiesUsed.slice(0, 4),
      },
      {
        id: "outcome",
        num: "04",
        label: "THE OUTCOME",
        title: "Direct-Fleet Operating System",
        description: project.outcome ?? project.summary,
        image: coverImg,
        imageAlt: `${project.title} delivered live reservation architecture`,
        highlights: project.deliverables.slice(0, 3),
      },
    ];
  }, [project]);

  const currentStage =
    stages.find((s) => s.id === activeStage) ?? stages[0];

  return (
    <section
      aria-labelledby="studio-lab-heading"
      className="bg-transparent px-2.5 sm:px-5 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[28px] md:rounded-[36px] border border-[#480B20]/14 bg-[#FFF3DF] p-6 text-[#480B20] shadow-[0_24px_80px_rgba(72, 11, 32,0.08)] sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Editorial Approach Statement + Primary CTA */}
          <div className="flex h-full flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#D90832]">
                THE ODDLYYY APPROACH / 01–04
              </p>

              <h2
                id="studio-lab-heading"
                className="mt-4 font-display text-5xl uppercase tracking-[-0.02em] leading-[0.92] text-[#480B20] sm:text-6xl lg:text-[4.25rem]"
              >
                FROM IDEA TO{" "}
                <span className="mt-1 inline-block rounded-full bg-[#FFC19D] px-4 py-0.5 font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20] ring-1 ring-[#480B20]/20">
                  impact.
                </span>
              </h2>

              <p className="mt-6 max-w-md font-primary text-base leading-relaxed text-[#480B20]/80 sm:text-lg">
                Every project starts with a challenge. We bring together
                strategy, design and technology to turn that challenge into
                something people can use, remember and grow with.
              </p>

              <div className="mt-7">
                <ShinyButton href="/work" variant="blue" size="md">
                  <span>EXPLORE OUR WORK</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#FFF3DF]"
                    aria-hidden="true"
                  />
                </ShinyButton>
              </div>
            </div>

            {/* Featured Case Study Context + Closing Prompt */}
            <div className="mt-10 border-t border-[#480B20]/14 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#480B20]/80">
                <span>Featured Case Study: {project.title}</span>
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1 font-bold text-[#D90832] hover:underline"
                >
                  <span>Full Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#480B20]/14 bg-[#FFF3DF]/65 px-5 py-4">
                <span className="font-primary text-sm font-medium text-[#480B20]">
                  Have a challenge of your own?
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#D90832] hover:underline"
                >
                  <span>LET&apos;S BUILD SOMETHING</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 4-Stage Real Project Walkthrough */}
          <div className="lg:col-span-7">
            {/* Horizontal Stage Selector */}
            <div
              role="tablist"
              aria-label="Project delivery stages"
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
            >
              {stages.map((stage) => {
                const isActive = stage.id === activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-lab-mode={stage.id}
                    onClick={() => setActiveStage(stage.id)}
                    className={`group flex flex-col items-start rounded-2xl border px-4 py-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D90832] ${
                      isActive
                        ? "border-[#D90832] bg-[#D90832] text-[#FFF3DF] shadow-[0_10px_24px_rgba(217, 8, 50,0.22)]"
                        : "border-[#480B20]/16 bg-[#FFF3DF]/45 text-[#480B20] hover:border-[#D90832] hover:bg-[#FFC19D]/60"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${
                        isActive ? "text-[#FFF3DF]" : "text-[#D90832]"
                      }`}
                    >
                      {stage.num}
                    </span>
                    <span className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Showcase Card */}
            <div
              data-lab-preview
              data-active-mode={activeStage}
              className="mt-4 overflow-hidden rounded-[24px] border border-[#480B20]/16 bg-[#FFC19D] p-5 text-[#480B20] shadow-xl sm:p-7"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentStage.id}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: 0.24, ease: MOTION_EASINGS.editorial }}
                >
                  {/* Real Project Visual */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#480B20]/18 bg-[#480B20]">
                    <Image
                      src={currentStage.image}
                      alt={currentStage.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Stage Details */}
                  <div className="mt-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#480B20]">
                        {currentStage.num} / {currentStage.label}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#480B20]/80">
                        {project.title} · {project.year}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl uppercase tracking-wide text-[#480B20] sm:text-3xl">
                      {currentStage.title}
                    </h3>

                    <p className="mt-2.5 font-primary text-sm leading-relaxed text-[#480B20]/85 sm:text-base">
                      {currentStage.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[#480B20]/16 pt-4">
                      {currentStage.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#480B20]/18 bg-[#FFF3DF] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#480B20]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
