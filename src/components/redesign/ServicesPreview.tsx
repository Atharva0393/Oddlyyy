"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ShinyButton from "@/components/ui/shiny-button";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  GSAP_MEDIA,
} from "@/components/motion";

interface ServiceItem {
  slug: string;
  num: string;
  title: string;
  tagline: string;
  deliverables: string[];
  accentBg: string;
}

const SERVICES_INDEX: ServiceItem[] = [
  {
    slug: "digital-platforms",
    num: "1",
    title: "Web Development & Digital Products",
    tagline:
      "Bespoke Next.js, WebGL, and interactive product websites engineered for speed and memorability.",
    deliverables: ["Design Systems", "3D & Motion Web", "Custom CMS & E-commerce"],
    accentBg: "bg-[#FFF3DF] text-[#480B20]",
  },
  {
    slug: "ai-automation",
    num: "2",
    title: "AI & Automation",
    tagline:
      "Practical AI agents, internal knowledge tools, and workflow pipelines that remove repetitive manual work.",
    deliverables: ["Custom AI Agents", "RAG & Knowledge Bases", "API Orchestration"],
    accentBg: "bg-[#FFC19D] text-[#480B20]",
  },
  {
    slug: "brand-identity",
    num: "3",
    title: "Brand Identity",
    tagline:
      "Distinctive visual systems, typography, logos, and art direction that refuse to blend into category templates.",
    deliverables: ["Visual Identity", "Logo & Marks", "Brand Guidelines"],
    accentBg: "bg-[#FFF3DF] text-[#480B20]",
  },
  {
    slug: "content-campaigns",
    num: "4",
    title: "Content & Campaigns",
    tagline:
      "Launch narratives, editorial copywriting, and campaign assets built to earn attention without generic noise.",
    deliverables: ["Launch Campaigns", "Art Direction", "Editorial Copy"],
    accentBg: "bg-[#FFC19D] text-[#480B20]",
  },
  {
    slug: "the-odd-jobs",
    num: "5",
    title: "The Odd Jobs",
    tagline:
      "Experimental prototypes, interactive microsites, and unconventional creative engineering challenges.",
    deliverables: ["R&D Prototypes", "Interactive Stunts", "Custom Integrations"],
    accentBg: "bg-[#FFF3DF] text-[#480B20]",
  },
  {
    slug: "business-systems",
    num: "6",
    title: "Business Systems",
    tagline:
      "Tailored internal dashboards, portals, and operational tooling designed around how your team actually works.",
    deliverables: ["Client Portals", "Internal Dashboards", "Workflow Tooling"],
    accentBg: "bg-[#FFC19D] text-[#480B20]",
  },
  {
    slug: "mobile-app-development",
    num: "7",
    title: "Mobile App Development",
    tagline:
      "Fast, tactile iOS and Android applications crafted with native-feeling motion and clean backend architecture.",
    deliverables: ["iOS & Android", "Product UX", "API & Sync"],
    accentBg: "bg-[#FFF3DF] text-[#480B20]",
  },
];

/**
 * Interactive 7-service showcase ("SEVEN WAYS TO STAND OUT").
 * Pins the entire section on desktop while vertical scroll steps through
 * disciplines 01 through 07, and falls back to natural vertical touch flow on mobile.
 */
export function ServicesPreview() {
  const prefersReduced = !!useReducedMotion();
  const [selectedSlug, setSelectedSlug] = useState<string>(
    SERVICES_INDEX[0].slug
  );
  const sectionRef = useRef<HTMLElement>(null);
  const lastIndexRef = useRef<number>(0);

  const activeIndex = Math.max(
    0,
    SERVICES_INDEX.findIndex((s) => s.slug === selectedSlug)
  );
  const activeService = SERVICES_INDEX[activeIndex] ?? SERVICES_INDEX[0];

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(
        `(min-width: 1024px) and ${GSAP_MEDIA.motionAllowed}`,
        () => {
          const st = ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top 68px",
            end: () => `+=${Math.round(window.innerHeight * 5.2)}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                SERVICES_INDEX.length - 1,
                Math.max(0, Math.floor(self.progress * SERVICES_INDEX.length))
              );
              if (nextIdx !== lastIndexRef.current) {
                lastIndexRef.current = nextIdx;
                setSelectedSlug(SERVICES_INDEX[nextIdx].slug);
              }
            },
          });

          return () => {
            st.kill();
          };
        }
      );

      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-preview-heading"
      data-pinned-services
      className="bg-transparent px-4 py-12 text-[#480B20] sm:px-6 lg:px-8 lg:py-6 xl:py-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center lg:mb-4 xl:mb-5">
          <div className="max-w-3xl lg:max-w-none">
            <h2
              id="services-preview-heading"
              className="font-display text-[clamp(2.35rem,4.1vw,3.85rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#480B20]"
            >
              SEVEN WAYS TO{" "}
              <span className="inline-block rounded-full bg-[#D90832] px-4 py-0.5 font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#FFF3DF]">
                stand out.
              </span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Interactive 7-Service List */}
          <div className="lg:col-span-7">
            <div className="flex flex-col divide-y divide-[#480B20]/14 border-y border-[#480B20]/14">
            {SERVICES_INDEX.map((service, idx) => {
              const isSelected = service.slug === activeService.slug;
              return (
                <div
                  key={service.slug}
                  data-pinned-service-row={service.slug}
                  data-active={isSelected ? "true" : "false"}
                  className="group flex items-center justify-between gap-4 py-3 lg:py-2.5 xl:py-3"
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      lastIndexRef.current = idx;
                      setSelectedSlug(service.slug);
                    }}
                    className={`flex flex-1 items-baseline gap-4 text-left transition-transform duration-300 focus:outline-none ${
                      isSelected ? "translate-x-2" : "translate-x-0"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold transition-colors duration-300 ${
                        isSelected ? "text-[#D90832]" : "text-[#480B20]/80"
                      }`}
                    >
                      {service.num}
                    </span>
                    <span
                      className={`font-sans text-lg font-bold tracking-tight transition-colors duration-300 sm:text-xl lg:text-[1.35rem] ${
                        isSelected
                          ? "text-[#480B20]"
                          : "text-[#480B20]/80 group-hover:text-[#D90832]"
                      }`}
                    >
                      {service.title}
                    </span>
                  </button>

                  <Link
                    href={`/services/${service.slug}`}
                    aria-label={`View ${service.title} service page`}
                    className={`inline-flex h-10 w-10 lg:h-9 lg:w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? "scale-105 border-[#D90832] bg-[#D90832] text-[#FFF3DF]"
                        : "border-[#480B20]/20 text-[#480B20] hover:border-[#D90832] hover:text-[#D90832]"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
            </div>

            <div className="mt-4">
              <ShinyButton href="/services" variant="blue" size="sm" className="w-fit shrink-0">
                <span>Explore all services</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ShinyButton>
            </div>
          </div>

          {/* Live Selected Service Dossier Card */}
          <div className="lg:col-span-5">
            <div
              data-pinned-service-panel={activeService.slug}
              className={`min-h-[310px] rounded-[24px] border border-[#480B20]/14 p-6 shadow-[0_20px_50px_rgba(72, 11, 32,0.09)] transition-colors duration-500 sm:p-7 ${activeService.accentBg}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeService.slug}
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }
                  }
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display text-2xl uppercase tracking-[-0.015em] leading-[0.98] sm:text-3xl">
                      {activeService.title}
                    </h3>

                    <p className="mt-3 text-[16px] leading-[1.55] opacity-90 sm:text-[17px]">
                      {activeService.tagline}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {activeService.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#480B20]/14 bg-[#FFF3DF] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#480B20]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-current/15 pt-5">
                    <ShinyButton href={`/services/${activeService.slug}`} variant="blue" size="sm">
                      <span>Open {activeService.title}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </ShinyButton>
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
