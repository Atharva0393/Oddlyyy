"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import ShinyButton from "@/components/ui/shiny-button";
import { ArrowLeft, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { ServiceDetailConfig } from "@/content/service-details";
import { servicesData } from "@/content/services";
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
import HowItWorks from "@/components/ui/how-it-works";

export interface RedesignServiceDetailProps {
  service: ServiceDetailConfig;
  relatedProjects: ProjectItem[];
}

interface DisciplineTheme {
  heroGradient: string;
  accentHex: string;
  badgeBg: string;
  heroInteractive: boolean;
  experimentalCards?: boolean;
  deliverablesCols: string;
}

const SLUG_THEMES: Record<string, DisciplineTheme> = {
  "digital-platforms": {
    heroGradient:
      "bg-[radial-gradient(circle_at_75%_18%,rgba(255, 193, 157,0.38)_0%,#FFFFFF_55%,#FFF4E8_100%)]",
    accentHex: "#480B20",
    badgeBg: "bg-[#D90832] text-[#FFF3DF]",
    heroInteractive: false,
    deliverablesCols: "md:grid-cols-2 lg:grid-cols-3",
  },
  "ai-automation": {
    heroGradient:
      "bg-[radial-gradient(circle_at_75%_18%,rgba(255, 243, 223,0.55)_0%,#FFFFFF_60%,#F4B99D_100%)]",
    accentHex: "#480B20",
    badgeBg: "bg-[#D90832] text-[#FFF3DF]",
    heroInteractive: false,
    deliverablesCols: "md:grid-cols-2",
  },
  "brand-identity": {
    heroGradient:
      "bg-[radial-gradient(circle_at_75%_18%,rgba(255, 193, 157,0.45)_0%,#FFFFFF_65%,#FFF4E8_100%)]",
    accentHex: "#480B20",
    badgeBg: "bg-[#D90832] text-[#FFF3DF]",
    heroInteractive: true,
    deliverablesCols: "md:grid-cols-2 lg:grid-cols-3",
  },
  "content-campaigns": {
    heroGradient:
      "bg-[radial-gradient(circle_at_75%_18%,rgba(255, 193, 157,0.45)_0%,#FFFFFF_58%,#FFF4E8_100%)]",
    accentHex: "#480B20",
    badgeBg: "bg-[#D90832] text-[#FFF3DF]",
    heroInteractive: false,
    deliverablesCols: "md:grid-cols-2",
  },
  "the-odd-jobs": {
    heroGradient:
      "bg-[radial-gradient(circle_at_75%_18%,rgba(255, 193, 157,0.35)_0%,#FFF4E8_55%,#FFFFFF_100%)]",
    accentHex: "#480B20",
    badgeBg: "bg-[#D90832] text-[#FFF3DF]",
    heroInteractive: false,
    experimentalCards: true,
    deliverablesCols: "md:grid-cols-2 lg:grid-cols-3",
  },
  "business-systems": {
    heroGradient:
      "bg-[radial-gradient(circle_at_75%_18%,rgba(255, 243, 223,0.4)_0%,#FFFFFF_60%,#F4B99D_100%)]",
    accentHex: "#480B20",
    badgeBg: "bg-[#D90832] text-[#FFF3DF]",
    heroInteractive: false,
    deliverablesCols: "md:grid-cols-2",
  },
  "mobile-app-development": {
    heroGradient:
      "bg-[radial-gradient(circle_at_75%_18%,rgba(255, 193, 157,0.4)_0%,#FFFFFF_60%,#FFF4E8_100%)]",
    accentHex: "#480B20",
    badgeBg: "bg-[#D90832] text-[#FFF3DF]",
    heroInteractive: true,
    deliverablesCols: "md:grid-cols-2 lg:grid-cols-3",
  },
};

/**
 * Stage E.1 differentiated individual service detail view (/services/[slug]).
 * Each of the 7 disciplines adapts hero composition, interactive module
 * placement, and deliverables layout while preserving all verified content.
 */
export const RedesignServiceDetail: React.FC<RedesignServiceDetailProps> = ({
  service,
}) => {
  const prefersReduced = !!useReducedMotion();
  const pageRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const theme =
    SLUG_THEMES[service.slug] ?? SLUG_THEMES["digital-platforms"];
  const legacyItem = servicesData.find((s) => s.slug === service.slug);
  const problemsSolved = legacyItem?.problemsSolved ?? [];
  const relatedServices = servicesData
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  useGSAP(
    () => {
      if (prefersReduced || !pageRef.current) return;

      const deliverables = gsap.utils.toArray<HTMLElement>(
        "[data-deliverable-card]"
      );
      if (deliverables.length) {
        gsap.fromTo(
          deliverables,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: GSAP_EASE.editorial,
            clearProps: "transform",
            scrollTrigger: {
              trigger: "[data-deliverables-grid]",
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      const steps = gsap.utils.toArray<HTMLElement>("[data-process-step]");
      if (steps.length) {
        gsap.fromTo(
          steps,
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: GSAP_EASE.editorial,
            clearProps: "transform",
            scrollTrigger: {
              trigger: "[data-process-list]",
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: pageRef, dependencies: [prefersReduced, service.slug] }
  );

  return (
    <div ref={pageRef} className="bg-transparent text-[#480B20]">
      {/* 1. DISCIPLINE-TAILORED HERO */}
      <section className="px-3 sm:px-5 pt-2 pb-10">
        <div
          className={`relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] border border-[#480B20]/20 px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 shadow-[0_24px_70px_rgba(72, 11, 32,0.12)] ${theme.heroGradient}`}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(72, 11, 32,0.12) 1px, transparent 1px)",
              backgroundSize: "100% 36px",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#480B20]/25 bg-[#FFF3DF]/85 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#480B20] transition-colors hover:bg-[#D90832] hover:text-[#FFF3DF]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Services</span>
              </Link>

              {theme.experimentalCards && (
                <span className="rounded-full border border-[#480B20] bg-[#FFC19D] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#480B20] -rotate-2">
                  EXPERIMENTAL SANDBOX
                </span>
              )}
            </div>

            <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="font-display text-[clamp(2.75rem,5.5vw,5rem)] uppercase tracking-[-0.02em] leading-[0.92] text-[#480B20]">
                  <SplitText text={service.name} immediate stagger={0.04} />
                </h1>
                <p
                  style={{ color: theme.accentHex }}
                  className="mt-4 font-serif text-xl italic sm:text-2xl"
                >
                  {service.tagline}
                </p>
              </div>

              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Magnetic strength={0.18}>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#D90832] px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FFF3DF] shadow-[4px_4px_0px_#480B20] transition-transform hover:-translate-y-0.5"
                  >
                    <span>
                      {service.primaryCtaLabel.replace("↗", "").trim()}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#FFF3DF]" />
                  </Link>
                </Magnetic>
              </div>
            </div>

            <p className="mt-6 max-w-3xl text-[17px] leading-[1.6] text-[#480B20]/90 sm:text-[19px]">
              {service.introDescription}
            </p>
          </div>
        </div>
      </section>

      {/* 3. PROBLEMS WE SOLVE (MERINO EDITORIAL CONTRAST BAND) */}
      {problemsSolved.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="rounded-[26px] border border-[#480B20]/15 bg-[#FFF3DF] p-6 text-[#480B20] shadow-[0_24px_60px_rgba(9,36,52,0.35)] sm:p-10">
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
              When standard templates{" "}
              <span className="font-serif italic font-semibold tracking-[-0.02em] text-[#480B20]">
                fall short.
              </span>
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {problemsSolved.map((problem, idx) => (
                <div
                  key={problem}
                  className="flex items-start gap-4 rounded-2xl border border-[#480B20]/12 bg-white/85 p-5 shadow-[3px_3px_0px_#480B20]"
                >
                  <span className="font-mono text-xs font-black text-[#480B20]">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#480B20]/85 sm:text-base">
                    {problem}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. WHAT WE DELIVER */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-10 max-w-3xl">
          <h2 className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] uppercase tracking-[-0.02em] leading-[0.95] text-[#480B20]">
            {service.deliverablesSectionTitle || "What we deliver"}
          </h2>
          {service.deliverablesSectionSubtitle && (
            <p className="mt-3 text-[17px] leading-[1.6] text-[#480B20]/85 sm:text-[18px]">
              {service.deliverablesSectionSubtitle}
            </p>
          )}
        </div>

        <div
          data-deliverables-grid
          className={`grid grid-cols-1 gap-5 ${theme.deliverablesCols}`}
        >
          {service.deliverables.map((item, idx) => (
            <div
              key={item.title}
              data-deliverable-card
              className={`rounded-[22px] border p-6 transition-all ${
                theme.experimentalCards
                  ? idx % 2 === 0
                    ? "border-[#480B20]/25 bg-[#FFC19D] text-[#480B20] lg:-rotate-1 hover:rotate-0"
                    : "border-[#480B20]/25 bg-[#FFF3DF] text-[#480B20] lg:rotate-1 hover:rotate-0"
                  : "border-[#480B20]/15 bg-[#FFF3DF] text-[#480B20] hover:border-[#480B20]/45"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#480B20]">
                  {idx + 1}
                </span>
                <Check className="h-4 w-4 text-[#480B20]" />
              </div>
              <h3 className="mt-4 font-sans text-[22px] font-bold text-[#480B20]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#480B20]/85 sm:text-[16px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. OUR PROCESS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-10 max-w-3xl">
          <h2 className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] uppercase tracking-[-0.02em] leading-[0.95] text-[#480B20]">
            {service.processSectionTitle || "Our process"}
          </h2>
          {service.processSectionSubtitle && (
            <p className="mt-3 text-[17px] leading-[1.6] text-[#480B20]/85 sm:text-[18px]">
              {service.processSectionSubtitle}
            </p>
          )}
        </div>

        <HowItWorks
          features={service.process.map((step) => ({
            title: step.title,
            description: step.description,
          }))}
        />
      </section>

      {/* 7. FAQ ACCORDION */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <h2 className="font-display text-4xl uppercase tracking-[-0.02em] text-[#480B20] sm:text-4xl">
            Common{" "}
            <span className="font-serif italic font-semibold tracking-[-0.02em] text-[#480B20]">
              questions.
            </span>
          </h2>

          <div className="mt-8 divide-y divide-[#480B20]/20 border-y border-[#480B20]/20">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-sans text-lg font-bold text-[#480B20]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#480B20] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#480B20]/80 sm:text-base">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. RELATED SERVICES */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#480B20]/75">
            EXPLORE OTHER DISCIPLINES
          </p>
          <Link
            href="/services"
            className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#480B20] hover:underline"
          >
            View all 7
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {relatedServices.map((rel) => (
            <Link
              key={rel.slug}
              href={`/services/${rel.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-[#480B20]/15 bg-[#FFF3DF] p-5 transition-colors hover:border-[#480B20]"
            >
              <div>
                <span className="font-mono text-[11px] font-bold text-[#480B20]">
                  {rel.index}
                </span>
                <h3 className="mt-1 font-sans text-lg font-bold text-[#480B20]">
                  {rel.name}
                </h3>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#480B20]/65 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#480B20]" />
            </Link>
          ))}
        </div>
      </section>

      {/* 9. CLOSING CTA */}
      <InnerClosingCta
        variant="service"
        surface="gallery"
        headline={
          (
            {
              "digital-platforms": (
                <>
                  READY FOR A WEBSITE THAT{" "}
                  <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20] underline decoration-[#FFC19D] decoration-2 underline-offset-[8px]">
                    works as hard as you do?
                  </span>
                </>
              ),
              "ai-automation": (
                <>
                  LET&apos;S MAKE THE REPETITIVE WORK{" "}
                  <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20] underline decoration-[#FFC19D] decoration-2 underline-offset-[8px]">
                    disappear.
                  </span>
                </>
              ),
              "brand-identity": (
                <>
                  LET&apos;S GIVE YOUR BRAND A{" "}
                  <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20] underline decoration-[#FFC19D] decoration-2 underline-offset-[8px]">
                    recognisable point of view.
                  </span>
                </>
              ),
              "content-campaigns": (
                <>
                  HAVE A STORY WORTH{" "}
                  <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20] underline decoration-[#FFC19D] decoration-2 underline-offset-[8px]">
                    putting out there?
                  </span>
                </>
              ),
              "the-odd-jobs": (
                <>
                  HAVE AN IDEA THAT DOESN&apos;T{" "}
                  <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20] underline decoration-[#FFC19D] decoration-2 underline-offset-[8px]">
                    fit a category?
                  </span>
                </>
              ),
              "business-systems": (
                <>
                  LET&apos;S MAKE YOUR BUSINESS WORK BETTER{" "}
                  <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20] underline decoration-[#FFC19D] decoration-2 underline-offset-[8px]">
                    behind the scenes.
                  </span>
                </>
              ),
              "mobile-app-development": (
                <>
                  HAVE AN APP IDEA?{" "}
                  <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#480B20] underline decoration-[#FFC19D] decoration-2 underline-offset-[8px]">
                    let&apos;s bring it to life.
                  </span>
                </>
              ),
            } as Record<string, React.ReactNode>
          )[service.slug] ?? (
            <>
              {service.ctaTitle}{" "}
              <span className="font-serif italic font-semibold tracking-[-0.02em] text-[#480B20] underline decoration-[#FFC19D] decoration-2 underline-offset-[8px]">
                {service.ctaHighlightWord}
              </span>
            </>
          )
        }
        description={service.ctaDescription}
        primaryLabel={service.ctaButtonLabel}
        primaryHref={`/contact?service=${service.slug}`}
        secondaryLabel={service.slug === "the-odd-jobs" ? undefined : "View all services"}
        secondaryHref={service.slug === "the-odd-jobs" ? undefined : "/services"}
      />
    </div>
  );
};
