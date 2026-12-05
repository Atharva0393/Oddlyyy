"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, Play } from "lucide-react";
import ShinyButton from "@/components/ui/shiny-button";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Reveal,
  SplitText,
  Magnetic,
  MOTION_EASINGS,
  gsap,
  useGSAP,
  GSAP_MEDIA,
} from "@/components/motion";

const SilkSpiderCursor = dynamic(
  () => import("@/components/ui/silk-spider-cursor"),
  { ssr: false }
);

const CYCLING_WORDS = ["digital", "websites", "brands", "systems"];

const MOBILE_PROOF = [
  { title: "07 Disciplines", sub: "Web, AI, Brand & Apps", bg: "bg-[#EFEFEF] text-[#240012]" },
  { title: "Direct Makers", sub: "Zero account layers", bg: "bg-[#EAA2E5] text-[#240012]" },
  { title: "04 Flagships", sub: "Live client builds", bg: "bg-[#E8F9A2] text-[#240012]" },
  { title: "Remote-First", sub: "Independent studio", bg: "bg-[#3D0020] text-[#EFEFEF]" },
];

export const RedesignHero: React.FC = () => {
  const prefersReduced = !!useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [enableInteractiveSpider, setEnableInteractiveSpider] = useState(false);
  const [spiderSupported, setSpiderSupported] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setEnableInteractiveSpider(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % CYCLING_WORDS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [prefersReduced]);

  useGSAP(
    () => {
      if (!sectionRef.current || !cardRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(GSAP_MEDIA.motionAllowed, () => {
        gsap.to(cardRef.current, {
          scale: 0.965,
          y: -16,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const activeWord = CYCLING_WORDS[wordIndex];

  return (
    <section
      ref={sectionRef}
      data-hero-section
      className="relative bg-transparent px-2.5 sm:px-5 pb-4 sm:pb-6 pt-1 overflow-hidden"
    >
      <div
        ref={cardRef}
        className="relative max-w-[1440px] mx-auto rounded-[28px] md:rounded-[36px] bg-[radial-gradient(circle_at_78%_16%,rgba(234,162,229,0.34)_0%,rgba(232,249,162,0.96)_48%,#E8F9A2_100%)] border border-[#5F0032]/20 overflow-hidden px-5 py-6 sm:px-10 sm:py-9 lg:px-14 lg:py-11 text-[#240012] min-h-[calc(100svh-5.75rem)] flex flex-col justify-between will-change-transform shadow-[0_24px_80px_rgba(95,0,50,0.14)]"
      >
        {/* Delicate White Architectural Web & Thread Graphics */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 860"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Upper-right web strands */}
          <path
            d="M840 0 Q1030 160 1240 60 T1440 180"
            stroke="#5F0032"
            strokeWidth="1"
            strokeOpacity="0.35"
          />
          <path
            d="M930 0 Q1080 220 1320 210 T1440 310"
            stroke="#5F0032"
            strokeWidth="0.85"
            strokeOpacity="0.28"
          />
          <path
            d="M1110 0 Q1160 150 1190 290 Q1260 220 1440 245"
            stroke="#5F0032"
            strokeWidth="0.75"
            strokeOpacity="0.25"
          />
          <path
            d="M1010 120 Q1125 145 1235 95"
            stroke="#5F0032"
            strokeWidth="0.9"
            strokeOpacity="0.4"
          />
          <path
            d="M1065 185 Q1180 205 1310 165"
            stroke="#5F0032"
            strokeWidth="0.75"
            strokeOpacity="0.28"
          />
          {/* Lower-left delicate thread */}
          <path
            d="M0 640 Q190 560 320 710 T560 860"
            stroke="#5F0032"
            strokeWidth="0.85"
            strokeOpacity="0.25"
          />
          <circle cx="1190" cy="148" r="2.2" fill="#5F0032" fillOpacity="0.55" />
          <circle cx="1072" cy="134" r="1.8" fill="#5F0032" fillOpacity="0.7" />
          <circle cx="1296" cy="172" r="1.6" fill="#5F0032" fillOpacity="0.55" />
        </svg>

        {/* Interactive 3D Jumping Spider + Verlet Silk Strands (Desktop & Tablet, WebGL) */}
        {enableInteractiveSpider && spiderSupported && (
          <SilkSpiderCursor
            position="absolute"
            zIndex={15}
            anchorSelector="[data-silk-anchor]"
            silkColor="#5F0032"
            bounceColor="#EAA2E5"
            shadowColor="#240012"
            seedWebs={3}
            maxThreads={45}
            maxDpr={1.5}
            fly={false}
            enter={!prefersReduced}
            onUnsupported={() => setSpiderSupported(false)}
          />
        )}

        {/* Fallback SVG Spider Character (Mobile or when WebGL is unavailable) */}
        {(!enableInteractiveSpider || !spiderSupported) && (
          <motion.div
            aria-hidden="true"
            animate={
              prefersReduced
                ? undefined
                : {
                    y: [0, 8, 0],
                    rotate: [0, 1.5, -1, 0],
                  }
            }
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex flex-col items-center pointer-events-none absolute right-14 lg:right-24 top-0 z-10 select-none"
          >
          {/* Silk drop thread */}
          <div className="w-px h-14 lg:h-20 bg-gradient-to-b from-[#5F0032]/75 to-[#5F0032]/30" />
          {/* Stylised 3D-shaded Jumping Spider SVG */}
          <svg
            width="86"
            height="78"
            viewBox="0 0 86 78"
            fill="none"
            className="drop-shadow-[0_14px_20px_rgba(36,0,18,0.55)]"
          >
            {/* Legs Left */}
            <path d="M35 34 L16 20 L8 31" stroke="#240012" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M33 39 L12 36 L6 49" stroke="#240012" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M34 44 L15 51 L11 65" stroke="#240012" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M36 48 L22 61 L20 73" stroke="#240012" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            {/* Legs Right */}
            <path d="M51 34 L70 20 L78 31" stroke="#240012" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M53 39 L74 36 L80 49" stroke="#240012" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M52 44 L71 51 L75 65" stroke="#240012" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M50 48 L64 61 L66 73" stroke="#240012" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            {/* Abdomen */}
            <ellipse cx="43" cy="24" rx="11.5" ry="13.5" fill="url(#spiderAbdomen)" />
            {/* Cephalothorax */}
            <ellipse cx="43" cy="43" rx="11" ry="9.5" fill="#3D0020" />
            {/* Gallery/Lavender Rose markings */}
            <path d="M38 20 Q43 16 48 20" stroke="#EFEFEF" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
            <circle cx="43" cy="26" r="2.3" fill="#E8F9A2" opacity="0.85" />
            {/* Jumping spider glossy eyes */}
            <circle cx="38.5" cy="48" r="3.4" fill="#240012" stroke="#EAA2E5" strokeWidth="0.7" />
            <circle cx="47.5" cy="48" r="3.4" fill="#240012" stroke="#EAA2E5" strokeWidth="0.7" />
            <circle cx="37.7" cy="47" r="1.1" fill="#EFEFEF" />
            <circle cx="46.7" cy="47" r="1.1" fill="#EFEFEF" />
            <circle cx="33.5" cy="46.5" r="1.6" fill="#240012" />
            <circle cx="52.5" cy="46.5" r="1.6" fill="#240012" />
            <defs>
              <radialGradient id="spiderAbdomen" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(40 20) rotate(60) scale(18)">
                <stop stopColor="#5F0032" />
                <stop offset="1" stopColor="#240012" />
              </radialGradient>
            </defs>
          </svg>
        </motion.div>
        )}

        {/* TOP ROW: Editorial Tagline */}
        <div className="relative z-20 flex items-start justify-between gap-4 mb-3 md:mb-0">
          <Reveal immediate delay={0.08} y={10} className="pt-1">
            <p
              data-silk-anchor
              className="font-serif italic text-base sm:text-lg lg:text-xl text-[#5F0032] leading-snug"
            >
              Creative direction.
              <br />
              Engineering that lasts.
            </p>
          </Reveal>
        </div>

        {/* CENTER HEADLINE COMPOSITION */}
        <div className="relative z-20 my-auto py-4 md:py-2 md:text-center">
          {/* Restrained Floating Service Labels (Desktop) */}
          <div className="hidden lg:flex items-center justify-center gap-3 mb-5">
            {["WEB & DIGITAL", "AI & AUTOMATION", "BRAND SYSTEMS"].map((tag) => (
              <span
                key={tag}
                data-silk-anchor
                className="rounded-full border border-[#5F0032]/25 bg-[#EFEFEF]/85 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5F0032] backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display uppercase tracking-[-0.02em] leading-[0.92] text-[#5F0032] select-none">
            <span className="flex flex-col md:flex-row md:items-center md:justify-center gap-2 md:gap-5 text-[clamp(2.85rem,11vw,5.25rem)] md:text-7xl lg:text-[6.25rem] xl:text-[7.25rem]">
              <SplitText text="WE MAKE" immediate stagger={0.05} />
              <span className="inline-flex items-center justify-center self-start md:self-auto px-5 py-1 md:px-8 md:py-2 rounded-full bg-[#5F0032] text-[#E8F9A2] shadow-[0_12px_32px_rgba(95,0,50,0.28)] font-serif italic font-normal lowercase tracking-[-0.02em] text-[clamp(2.1rem,8vw,4rem)] md:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] min-w-[165px] md:min-w-[270px] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeWord}
                    initial={prefersReduced ? { opacity: 1 } : { y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { y: -14, opacity: 0 }}
                    transition={{ duration: 0.2, ease: MOTION_EASINGS.editorial }}
                    className="inline-block"
                  >
                    {activeWord}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>

            <span className="block text-[clamp(2.4rem,9.5vw,4.75rem)] md:text-7xl lg:text-[6.25rem] xl:text-[7.5rem] text-[#5F0032] mt-2 md:mt-3">
              <SplitText text="FEEL DIFFERENT." immediate delay={0.16} stagger={0.045} />
            </span>
          </h1>
        </div>

        {/* MOBILE 2x2 STUDIO PROOF GRID */}
        <div className="relative z-20 grid grid-cols-2 gap-2 my-4 md:hidden">
          {MOBILE_PROOF.map((item) => (
            <div
              key={item.title}
              className={`${item.bg} p-3 rounded-2xl border border-[#5F0032]/15`}
            >
              <span className="block font-primary font-bold text-xs uppercase tracking-tight">
                {item.title}
              </span>
              <span className="block font-primary text-[11px] opacity-80 mt-0.5">
                {item.sub}
              </span>
            </div>
          ))}
        </div>

        {/* BOTTOM ROW: Studio Pitch + Dual Pill CTAs */}
        <div className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-5 pt-2 border-t border-[#5F0032]/18">
          <Reveal immediate delay={0.3} y={12} className="max-w-md pt-3">
            <p className="font-primary text-sm sm:text-base text-[#240012]/85 leading-relaxed">
              An independent creative-tech studio crafting bespoke digital platforms,
              intelligent AI automations, and distinctive brand systems that refuse to blend in.
            </p>
          </Reveal>

          <Reveal immediate delay={0.36} y={12} className="flex flex-wrap items-center gap-3 w-full md:w-auto pt-3">
            <Magnetic strength={0.2}>
              <ShinyButton href="/contact" variant="blue" size="md" className="flex-1 md:flex-initial">
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 text-[#E8F9A2]" />
              </ShinyButton>
            </Magnetic>

            <Magnetic strength={0.16}>
              <ShinyButton href="/work" variant="cream" size="md" className="flex-1 md:flex-initial">
                <span>View Our Work</span>
                <Play className="w-3.5 h-3.5 fill-current text-[#5F0032]" />
              </ShinyButton>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
