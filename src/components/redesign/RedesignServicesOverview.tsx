"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { servicesData } from "@/content/services";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion";
import { InnerClosingCta } from "./InnerClosingCta";

const SERVICE_CARD_COPY: Record<
  string,
  {
    headline: string;
    introHeadline: string;
    introDescription: string;
    tagline: string;
    description: string;
    sectionLabel: string;
    capabilities: string[];
    ctaLabel: string;
    glowColor: string;
  }
> = {
  "digital-platforms": {
    headline: "WEB & DIGITAL PLATFORMS",
    introHeadline: "YOUR WEBSITE SHOULD DO MORE THAN LOOK GOOD.",
    introDescription:
      "Turn your digital presence into a business asset. We help businesses replace outdated websites and generic online experiences with platforms designed to build trust, engage visitors and support growth.",
    tagline: "Digital experiences designed to turn visitors into customers.",
    description:
      "We design and develop custom websites, e-commerce stores and digital products tailored to your business goals and your users' needs.",
    sectionLabel: "WHAT WE BUILD",
    capabilities: [
      "Business Websites",
      "E-commerce",
      "Web Applications",
      "Custom Platforms",
    ],
    ctaLabel: "EXPLORE WEB & DIGITAL",
    glowColor: "#FFC19D",
  },
  "ai-automation": {
    headline: "AI & AUTOMATION",
    introHeadline: "GIVE YOUR TEAM ITS TIME BACK.",
    introDescription:
      "Stop losing hours to repetitive admin, disconnected tools and manual processes. We create intelligent systems that take care of routine work, so your team can focus on decisions, customers and growth.",
    tagline: "Less repetitive work. More room to move forward.",
    description:
      "We build AI assistants and automated workflows that connect your business tools and streamline everyday operations.",
    sectionLabel: "WHAT WE BUILD",
    capabilities: [
      "AI Assistants",
      "Automated Workflows",
      "CRM Integrations",
      "Custom AI Pipelines",
    ],
    ctaLabel: "EXPLORE AI & AUTOMATION",
    glowColor: "#FFF3DF",
  },
  "brand-identity": {
    headline: "BRAND IDENTITY",
    introHeadline: "BE THE BRAND PEOPLE REMEMBER.",
    introDescription:
      "In a crowded market, looking like everyone else makes it harder to stand out. We help businesses develop a distinctive identity that communicates their value and builds recognition with the right audience.",
    tagline: "Make your brand recognisable, memorable and unmistakably yours.",
    description:
      "We develop strategic brand identities that bring together your positioning, visual language and brand communication.",
    sectionLabel: "WHAT WE CREATE",
    capabilities: [
      "Brand Strategy",
      "Logo Systems",
      "Visual Identity",
      "Brand Guidelines",
    ],
    ctaLabel: "EXPLORE BRAND IDENTITY",
    glowColor: "#FFF3DF",
  },
  "content-campaigns": {
    headline: "CONTENT & CAMPAIGNS",
    introHeadline: "MAKE YOUR BRAND HARD TO IGNORE.",
    introDescription:
      "Having something to say is not enough if nobody notices. We help brands communicate consistently through purposeful content and creative campaigns that capture attention and keep audiences engaged.",
    tagline: "Give people a reason to stop, look and remember.",
    description:
      "We create digital content and campaign assets that communicate your message across the channels where your audience spends time.",
    sectionLabel: "WHAT WE CREATE",
    capabilities: [
      "Social Content",
      "Creative Campaigns",
      "Digital Storytelling",
      "Launch Assets",
    ],
    ctaLabel: "EXPLORE CONTENT & CAMPAIGNS",
    glowColor: "#FFC19D",
  },
  "the-odd-jobs": {
    headline: "THE ODD JOBS",
    introHeadline: "SOME IDEAS NEED THEIR OWN RULES.",
    introDescription:
      "Not every ambitious idea fits into a conventional service category. Bring us the unusual brief, experimental concept or unexpected challenge. We'll find a creative way to make it happen.",
    tagline: "For the ideas that don't fit inside a service category.",
    description:
      "We take on unconventional creative and digital projects that need original thinking, custom solutions and a willingness to experiment.",
    sectionLabel: "WHAT WE EXPLORE",
    capabilities: [
      "Creative Experiments",
      "Interactive Concepts",
      "Custom Builds",
      "Unusual Briefs",
    ],
    ctaLabel: "EXPLORE THE ODD JOBS",
    glowColor: "#FFF3DF",
  },
  "business-systems": {
    headline: "BUSINESS SYSTEMS",
    introHeadline: "MAKE YOUR BUSINESS WORK AS ONE.",
    introDescription:
      "When your tools don't communicate, your team ends up doing the connecting manually. We bring your business systems together to simplify operations and make everyday work more organised.",
    tagline: "Bring your tools, teams and processes together.",
    description:
      "We connect existing business platforms, build internal tools and create integrated workflows that help information move across your organisation.",
    sectionLabel: "WHAT WE CONNECT",
    capabilities: [
      "CRM Systems",
      "API Integrations",
      "Internal Dashboards",
      "Business Workflows",
    ],
    ctaLabel: "EXPLORE BUSINESS SYSTEMS",
    glowColor: "#FFF3DF",
  },
  "mobile-app-development": {
    headline: "MOBILE APP DEVELOPMENT",
    introHeadline: "PUT YOUR NEXT BIG IDEA IN PEOPLE'S HANDS.",
    introDescription:
      "When your product needs more than a website, a dedicated mobile experience can bring it closer to your customers. We turn product ideas into intuitive applications built around real user needs.",
    tagline: "Take your product from an idea to someone's everyday screen.",
    description:
      "We design and develop mobile applications with intuitive interfaces and reliable functionality, built around the needs of your users.",
    sectionLabel: "WHAT WE BUILD",
    capabilities: [
      "iOS Applications",
      "Android Applications",
      "UI/UX Design",
      "App Integrations",
    ],
    ctaLabel: "EXPLORE MOBILE APPS",
    glowColor: "#FFC19D",
  },
};

const SERVICE_WHEEL_ITEMS: WorksWheelItem[] = servicesData.map((service) => {
  const copy = SERVICE_CARD_COPY[service.slug];
  return {
    title: copy?.headline ?? service.name,
    index: service.index,
    introHeadline: copy?.introHeadline,
    introDescription: copy?.introDescription,
    tagline: copy?.tagline ?? service.tagline,
    description: copy?.description ?? service.shortDescription,
    sectionLabel: copy?.sectionLabel ?? "WHAT WE BUILD",
    capabilitiesLabel: "CORE CAPABILITIES",
    highlights: copy?.capabilities ?? service.servicesIncluded ?? [],
    ctaLabel: copy?.ctaLabel ?? `EXPLORE ${service.name.toUpperCase()}`,
    href: `/services/${service.slug}`,
    tone: "cream",
  };
});

export const RedesignServicesOverview: React.FC = () => {
  const prefersReduced = !!useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const scrollTurnRef = useRef<number | null>(0);
  const [isPinnedViewport, setIsPinnedViewport] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsPinnedViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (!pinSectionRef.current) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (prefersReduced) {
          scrollTurnRef.current = null;
          return;
        }

        const st = ScrollTrigger.create({
          trigger: pinSectionRef.current,
          start: () => {
            const header = document.querySelector("header");
            const bottom = header ? Math.round(header.getBoundingClientRect().bottom) : 74;
            return `top ${bottom}px`;
          },
          end: () => `+=${SERVICE_WHEEL_ITEMS.length * 480}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const maxTurn = SERVICE_WHEEL_ITEMS.length;
            const normalized = Math.min(1, self.progress / 0.9);
            scrollTurnRef.current = normalized * maxTurn;
          },
        });

        ScrollTrigger.refresh();

        return () => {
          st.kill();
          scrollTurnRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [prefersReduced] },
  );

  return (
    <div ref={rootRef} className="bg-transparent text-[#480B20]">
      {/* 1. FULL-STAGE 3D INTERACTIVE SERVICES WHEEL (Pinned on Desktop & Tablet) */}
      <div
        ref={pinSectionRef}
        data-services-wheel-pin
        className="mx-auto max-w-[1440px] px-2.5 pt-2 pb-6 sm:px-5"
      >
        <div className="relative w-full overflow-hidden rounded-[28px] md:rounded-[36px] border border-[#480B20]/16 bg-[radial-gradient(circle_at_50%_45%,rgba(255, 243, 223,0.94)_0%,rgba(255, 243, 223,0.88)_72%,rgba(255, 193, 157,0.35)_100%)] shadow-[0_24px_60px_rgba(72, 11, 32,0.10)] md:h-[calc(100svh-5.75rem)] md:min-h-[38rem]">
          <WorksWheel
            items={SERVICE_WHEEL_ITEMS}
            label="Services '26"
            action="Explore"
            hint="Scroll or drag to explore"
            externalTurnRef={isPinnedViewport && !prefersReduced ? scrollTurnRef : undefined}
            disableWheel={isPinnedViewport && !prefersReduced}
          />
        </div>
      </div>

      {/* 2. CLOSING CTA */}
      <InnerClosingCta
        variant="primary"
        surface="gallery"
        headline={
          <>
            NOT SURE WHICH{" "}
            <span className="font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#D90832] underline decoration-[#FF414D] decoration-2 underline-offset-[8px]">
              discipline fits?
            </span>
          </>
        }
        description="Tell us what you are building or trying to solve. We will map the right scope across strategy, design, and engineering."
        primaryLabel="Start a Project"
        primaryHref="/contact"
      />
    </div>
  );
};
