"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import ShinyButton from "@/components/ui/shiny-button";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  GSAP_EASE,
  SplitText,
  TiltedPaper,
} from "@/components/motion";
import { InnerClosingCta } from "./InnerClosingCta";

const PHILOSOPHY_PILLARS = [
  {
    num: "01",
    title: "Question Everything",
    note: "Obvious is overrated. We challenge category defaults before opening a design tool.",
    bg: "bg-[#5F0032] text-[#EFEFEF]",
  },
  {
    num: "02",
    title: "Break The Pattern",
    note: "Blending in is the riskiest move a brand can make. Distinctiveness is the point.",
    bg: "bg-[#EFEFEF] text-[#240012]",
  },
  {
    num: "03",
    title: "Sweat The Small Stuff",
    note: "Typography rhythm, hover physics, and micro-interactions separate craft from templates.",
    bg: "bg-[#EAA2E5] text-[#240012]",
  },
  {
    num: "04",
    title: "Less Blah. More Aha!",
    note: "No bloated decks or buzzword filler. Clear thinking and shipped software.",
    bg: "bg-[#3D0020] text-[#EFEFEF]",
  },
];

const HOW_WE_WORK = [
  {
    step: "01",
    title: "Sharp Discovery",
    desc: "We align directly with founders and product leads on goals, constraints, and what actually needs to ship.",
  },
  {
    step: "02",
    title: "Art Direction + Architecture",
    desc: "Visual identity and technical system design happen together so nothing gets lost in handoff.",
  },
  {
    step: "03",
    title: "Focused Sprint Builds",
    desc: "Weekly live staging links, async walkthroughs, and direct Slack/hub access to the people building your product.",
  },
  {
    step: "04",
    title: "Launch & Polish",
    desc: "Performance tuning, SEO metadata, responsive QA, and clean ownership handoff.",
  },
];

const PERSONALITY_TRAITS = [
  {
    id: "curious",
    label: "Curious Builders",
    statement:
      "We prototype early, test real interactions in the browser, and treat every brief as an original puzzle.",
  },
  {
    id: "direct",
    label: "Direct Makers",
    statement:
      "Zero account manager layers. You talk directly to the designers and engineers writing the code.",
  },
  {
    id: "remote",
    label: "Remote-First",
    statement:
      "Operating globally across time zones via focused milestone sprints and transparent async hubs.",
  },
];

/**
 * Stage E About Page (/about).
 * Covers: About Oddlyyy, Why we started, Our philosophy, Studio personality,
 * How we work, Our people (factual remote-first makers), and Final invitation.
 */
export const RedesignAboutView: React.FC = () => {
  const prefersReduced = !!useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeTrait, setActiveTrait] = useState(0);

  useGSAP(
    () => {
      if (prefersReduced || !pageRef.current) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-about-pillar]");
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 36, opacity: 0, rotateZ: (i: number) => (i % 2 === 0 ? -3 : 3) },
          {
            y: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: GSAP_EASE.editorial,
            clearProps: "transform",
            scrollTrigger: {
              trigger: "[data-about-pillars]",
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: pageRef, dependencies: [prefersReduced] }
  );

  const currentTrait =
    PERSONALITY_TRAITS[activeTrait] ?? PERSONALITY_TRAITS[0];

  return (
    <div ref={pageRef} className="bg-transparent text-[#240012]">
      {/* 1. FULL-BLEED ABOUT ODDLYYY MANIFESTO HERO */}
      <section className="relative min-h-[72svh] overflow-hidden border-b border-[#5F0032]/15 bg-[radial-gradient(circle_at_72%_18%,rgba(234,162,229,0.34)_0%,rgba(239,239,239,0.85)_48%,#E8F9A2_100%)] px-4 pb-14 pt-10 sm:px-8 sm:pt-14 lg:px-14 lg:pb-20 flex flex-col justify-end">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(95,0,50,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(95,0,50,0.12) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px]">
          <h1 className="max-w-5xl font-display text-6xl uppercase tracking-[-0.02em] leading-[0.92] text-[#5F0032] sm:text-7xl lg:text-[6.25rem]">
            <SplitText text="WE WERE NEVER" immediate stagger={0.05} />{" "}
            <span className="inline-block rounded-full bg-[#5F0032] px-5 py-0.5 font-serif italic font-normal lowercase text-[#E8F9A2]">
              really into normal.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-[#240012]/90 sm:text-[19px]">
            Oddlyyy is an independent creative digital studio crafting
            distinctive brand systems, bespoke web platforms, and intelligent AI
            workflows for companies that refuse to look like everyone else.
          </p>
        </div>
      </section>

      {/* 2. WHY WE STARTED (CRISP GALLERY EDITORIAL CONTRAST) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-8 rounded-[28px] border border-[#5F0032]/15 bg-[#EFEFEF] p-7 text-[#240012] shadow-[0_24px_60px_rgba(95,0,50,0.14)] sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] uppercase tracking-[-0.02em] leading-[0.95] text-[#5F0032]">
              THE INTERNET GOT{" "}
              <span className="font-serif italic font-normal lowercase text-[#240012]">
                too polite.
              </span>
            </h2>
          </div>
          <div className="space-y-4 text-[17px] leading-[1.65] text-[#240012]/85 lg:col-span-7 sm:text-[18px]">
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

      {/* 3. OUR PHILOSOPHY */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-10">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] uppercase tracking-[-0.02em] leading-[0.95] text-[#5F0032]">
            THE ODDLYYY{" "}
            <span className="font-serif italic font-normal lowercase text-[#240012]">
              code.
            </span>
          </h2>
        </div>

        <div
          data-about-pillars
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PHILOSOPHY_PILLARS.map((item) => (
            <TiltedPaper key={item.num} maxTilt={4.5}>
              <div
                data-about-pillar
                className={`flex h-full flex-col justify-between rounded-[22px] border border-white/15 p-6 shadow-xl ${item.bg}`}
              >
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] opacity-70">
                    {item.num}
                  </span>
                  <h3 className="mt-4 font-sans text-2xl font-black tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] opacity-90 sm:text-[16px]">
                    {item.note}
                  </p>
                </div>
                <div className="mt-6 h-px w-full bg-current/20" />
              </div>
            </TiltedPaper>
          ))}
        </div>
      </section>

      {/* 4. STUDIO PERSONALITY (INTERACTIVE) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-[26px] border border-[#EAA2E5]/20 bg-[#5F0032] p-7 sm:p-12 shadow-[0_24px_60px_rgba(36,0,18,0.4)]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#EFEFEF] sm:text-5xl">
                Serious craft.{" "}
                <span className="font-serif italic font-normal text-[#EAA2E5]">
                  zero stiffness.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {PERSONALITY_TRAITS.map((trait, idx) => (
                <button
                  key={trait.id}
                  type="button"
                  onClick={() => setActiveTrait(idx)}
                  className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                    activeTrait === idx
                      ? "border-[#EFEFEF] bg-[#EFEFEF] font-bold text-[#240012]"
                      : "border-[#EFEFEF]/25 bg-[#240012]/25 text-[#EFEFEF]/85 hover:border-[#EAA2E5]"
                  }`}
                >
                  {trait.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#EAA2E5]/20 bg-[#240012] p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#EAA2E5]">
              <Sparkles className="h-4 w-4" />
              <span>{currentTrait.label}</span>
            </div>
            <p className="mt-3 font-serif text-xl italic leading-relaxed text-[#EFEFEF] sm:text-2xl">
              &ldquo;{currentTrait.statement}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-10">
          <h2 className="font-display text-4xl uppercase tracking-[-0.02em] text-[#5F0032] sm:text-5xl">
            BUILT IN{" "}
            <span className="font-serif italic font-normal lowercase text-[#240012]">
              focused sprints.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {HOW_WE_WORK.map((item) => (
            <div
              key={item.step}
              className="rounded-[22px] border border-[#5F0032]/15 bg-[#EFEFEF] p-6 text-[#240012]"
            >
              <span className="font-mono text-2xl font-black text-[#5F0032]">
                {item.step}
              </span>
              <h3 className="mt-4 font-sans text-xl font-bold text-[#240012]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#240012]/80">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. OUR PEOPLE (FACTUAL REMOTE-FIRST MAKERS) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-8 rounded-[26px] border border-[#5F0032]/15 bg-[#EFEFEF] p-7 sm:p-12 text-[#240012] lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl uppercase tracking-[-0.02em] text-[#5F0032] sm:text-5xl">
              DESIGNED &amp; ENGINEERED{" "}
              <span className="font-serif italic font-normal lowercase text-[#240012]">
                directly by makers.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#240012]/80">
              Oddlyyy operates as a remote-first creative technology studio.
              Every engagement is led directly by senior builders across
              design, full-stack engineering, and AI automation, with zero
              middleman handoffs.
            </p>
          </div>

          <ShinyButton href="/work" variant="blue" size="md" className="w-fit shrink-0">
            <span>See what we have shipped</span>
            <ArrowUpRight className="h-4 w-4 text-[#E8F9A2]" />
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
            <span className="font-serif italic font-normal lowercase text-[#5F0032] underline decoration-[#EAA2E5] decoration-2 underline-offset-[8px]">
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

