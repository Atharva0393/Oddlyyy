"use client";

import React from "react";
import Link from "next/link";
import ShinyButton from "@/components/ui/shiny-button";
import { ArrowUpRight } from "lucide-react";
import { AboutPhilosophyHero } from "./AboutPhilosophyHero";
import { AboutHeroManifesto } from "./AboutHeroManifesto";
import { OddlyyyCodeManifesto } from "./OddlyyyCodeManifesto";
import { StudioCultureManifesto } from "./StudioCultureManifesto";
import { InnerClosingCta } from "./InnerClosingCta";
import HowItWorks from "@/components/ui/how-it-works";

const HOW_WE_WORK = [
  {
    step: "1",
    title: "Sharp Discovery",
    desc: "We align directly with founders and product leads on goals, constraints, and what actually needs to ship.",
  },
  {
    step: "2",
    title: "Art Direction + Architecture",
    desc: "Visual identity and technical system design happen together so nothing gets lost in handoff.",
  },
  {
    step: "3",
    title: "Focused Sprint Builds",
    desc: "Weekly live staging links, async walkthroughs, and direct Slack/hub access to the people building your product.",
  },
  {
    step: "4",
    title: "Launch & Polish",
    desc: "Performance tuning, SEO metadata, responsive QA, and clean ownership handoff.",
  },
];

export const RedesignAboutView: React.FC = () => {
  return (
    <div className="bg-transparent text-[#480B20]">
      {/* 1. CHERRY-RED PHILOSOPHY HERO */}
      <AboutPhilosophyHero />

      {/* 2. THE ODDLYYY STUDIO DOSSIER */}
      <AboutHeroManifesto />

      {/* 2. WHY WE STARTED (CRISP GALLERY EDITORIAL CONTRAST) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-8 rounded-[28px] border border-[#480B20]/15 bg-[#FFF3DF] p-7 text-[#480B20] shadow-[0_24px_60px_rgba(72, 11, 32,0.14)] sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] uppercase tracking-[-0.02em] leading-[0.95] text-[#480B20]">
              THE INTERNET GOT{" "}
              <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20]">
                too polite.
              </span>
            </h2>
          </div>
          <div className="space-y-4 text-[17px] leading-[1.65] text-[#480B20]/85 lg:col-span-7 sm:text-[18px]">
            <p>
              Too many ambitious businesses end up with websites that look like
              the exact same SaaS template, softened by generic copy and slowed
              down by agency layers.
            </p>
            <p>
              We started Oddlyyy to pair expressive editorial craft with
              production-grade engineering under one roof, so founders can ship
              work that feels unmistakably theirs.
            </p>
          </div>
        </div>
      </section>

      {/* 3. THE ODDLYYY CODE — EDITORIAL MANIFESTO */}
      <OddlyyyCodeManifesto />

      {/* 4. STUDIO CULTURE MANIFESTO */}
      <StudioCultureManifesto />

      {/* 5. HOW WE WORK */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6 lg:px-8 lg:pt-16 lg:pb-8">
        <div className="mb-8">
          <h2 className="font-display text-4xl uppercase tracking-[-0.02em] text-[#480B20] sm:text-5xl">
            BUILT IN{" "}
            <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20]">
              focused sprints.
            </span>
          </h2>
        </div>

        <HowItWorks
          features={HOW_WE_WORK.map((item) => ({
            title: item.title,
            description: item.desc,
          }))}
        />
      </section>

      {/* 6. OUR PEOPLE (FACTUAL REMOTE-FIRST MAKERS) */}
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-8 lg:pb-16">
        <div className="flex flex-col justify-between gap-8 rounded-[26px] border border-[#480B20]/15 bg-[#FFF3DF] p-7 sm:p-12 text-[#480B20] lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl uppercase tracking-[-0.02em] text-[#480B20] sm:text-5xl">
              DESIGNED &amp; ENGINEERED{" "}
              <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20]">
                directly by makers.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#480B20]/80">
              Oddlyyy operates as a remote-first creative technology studio.
              Every engagement is led directly by senior builders across
              design, full-stack engineering, and AI automation, with zero
              middleman handoffs.
            </p>
          </div>

          <ShinyButton href="/work" variant="blue" size="md" className="w-fit shrink-0">
            <span>See what we have shipped</span>
            <ArrowUpRight className="h-4 w-4 text-[#FFF3DF]" />
          </ShinyButton>
        </div>
      </section>

      {/* 7. FINAL INVITATION */}
      <InnerClosingCta
        variant="primary"
        surface="gallery"
        headline={
          <>
            READY TO MAKE SOMETHING{" "}
            <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20] underline decoration-[#FFC19D] decoration-2 underline-offset-[8px]">
              memorable?
            </span>
          </>
        }
        description="Bring us your brief, your rough idea, or your toughest technical challenge."
        primaryLabel="Start a conversation"
        primaryHref="/contact"
        secondaryLabel="Explore services"
        secondaryHref="/services"
      />
    </div>
  );
};

