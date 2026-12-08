"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { gsap, useGSAP, GSAP_EASE } from "@/components/motion";

const STUDIO_CAPABILITIES = [
  {
    num: "1",
    title: "DIGITAL EXPERIENCES",
    description:
      "Websites, digital platforms and products built around usability, performance and memorable experiences.",
  },
  {
    num: "2",
    title: "DISTINCTIVE IDENTITIES",
    description:
      "Brand strategy and visual systems that give businesses a recognisable and consistent identity.",
  },
  {
    num: "3",
    title: "INTELLIGENT SYSTEMS",
    description:
      "AI automation, integrations and custom business tools that make everyday operations smarter.",
  },
] as const;

/**
 * The Oddlyyy Studio Dossier — Editorial Hero Section for /about.
 * Left: Condensed bold + italic serif studio introduction.
 * Right: Layered interactive studio dossier housing 3 cohesive capability panels.
 */
export function AboutHeroManifesto() {
  const prefersReduced = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activePanel, setActivePanel] = useState<number>(0);

  // Subtle pointer-responsive 3D depth for the studio dossier on desktop
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 140, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 140, damping: 24 });

  useGSAP(
    () => {
      if (prefersReduced || !sectionRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: GSAP_EASE.editorial } });

      tl.fromTo(
        "[data-dossier-line]",
        { y: 34, opacity: 0, clipPath: "inset(0 0 100% 0)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.72,
          stagger: 0.08,
          clearProps: "transform,clipPath",
        }
      )
        .fromTo(
          "[data-dossier-copy]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.56, clearProps: "transform" },
          "-=0.4"
        )
        .fromTo(
          "[data-dossier-shell]",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, clearProps: "transform" },
          "-=0.48"
        )
        .fromTo(
          "[data-dossier-panel]",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.1,
            clearProps: "transform",
          },
          "-=0.42"
        );
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(nx * 7);
    rawRotateX.set(-ny * 5);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-labelledby="about-dossier-heading"
      className="relative overflow-hidden border-b border-[#480B20]/15 bg-[radial-gradient(circle_at_78%_20%,rgba(255,193,157,0.34)_0%,rgba(255,243,223,0.92)_52%,#FFF3DF_100%)] px-4 pb-14 pt-24 sm:px-8 sm:pt-28 lg:px-12 lg:pb-20 lg:pt-32"
    >
      {/* Subtle architectural paper grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(72,11,32,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(72,11,32,0.12) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE: Asymmetrical Editorial Introduction */}
          <div className="lg:col-span-5">
            <h2
              id="about-dossier-heading"
              className="font-display text-[clamp(2.45rem,4.2vw,3.85rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#480B20]"
            >
              <span data-dossier-line className="block">
                WE TURN IDEAS INTO
              </span>
              <span
                data-dossier-line
                className="mt-1 block font-serif italic font-semibold lowercase tracking-[-0.02em] text-[#D90832] underline decoration-[#FF414D]/75 decoration-[2px] underline-offset-[8px]"
              >
                something real.
              </span>
            </h2>

            <div data-dossier-copy>
              <p className="mt-6 max-w-lg font-primary text-[16px] leading-[1.65] text-[#480B20]/85 sm:text-[17px]">
                ODDLYYY is an independent creative digital studio bringing
                together brand thinking, digital craftsmanship and intelligent
                technology to help ambitious businesses move forward.
              </p>

              <div className="mt-7 flex flex-col items-start gap-3.5 sm:flex-row sm:flex-nowrap sm:items-center sm:gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] bg-[#D90832] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFF3DF] shadow-[0_8px_20px_-6px_rgba(217,8,50,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B80629] hover:shadow-[0_12px_24px_-6px_rgba(217,8,50,0.48)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#480B20] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF4E8] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#FFF3DF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/work"
                  className="group inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border border-[#480B20]/25 bg-[#FFFDF9]/80 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#480B20] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#480B20]/50 hover:bg-[#FFC19D]/25 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#480B20] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF4E8] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span>View Our Work</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#480B20]/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D90832] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Layered Interactive Studio Dossier */}
          <div
            data-dossier-shell
            className="lg:col-span-7"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
              className="relative mx-auto w-full max-w-[660px]"
            >
              {/* Subtle layered backing sheet for physical dossier depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 inset-0 rounded-[22px] border border-[#480B20]/12 bg-[#FFC19D]/45"
              />

              {/* Primary Dossier Document */}
              <div className="relative overflow-hidden rounded-[22px] border border-[#480B20]/16 bg-[#FFF3DF] shadow-[0_24px_56px_rgba(72,11,32,0.10)]">
                {/* Three Coherent Capability Panels */}
                <div className="divide-y divide-[#480B20]/12">
                  {STUDIO_CAPABILITIES.map((cap, idx) => {
                    const isActive = activePanel === idx;
                    return (
                      <div
                        key={cap.num}
                        data-dossier-panel
                        onMouseEnter={() => setActivePanel(idx)}
                        onFocus={() => setActivePanel(idx)}
                        tabIndex={0}
                        className={`group relative px-5 py-5 transition-colors duration-300 focus:outline-none sm:px-7 sm:py-6 ${
                          isActive
                            ? "bg-[#FFC19D]/22"
                            : "bg-transparent hover:bg-[#FFC19D]/14"
                        }`}
                      >
                        {/* Restrained left Cherry Red indicator bar */}
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-[#D90832] transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                          }`}
                        />

                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                          <div className="flex items-baseline gap-3 sm:col-span-5">
                            <span
                              className={`font-mono text-xs font-bold tracking-[0.16em] transition-colors duration-300 ${
                                isActive ? "text-[#D90832]" : "text-[#480B20]/55"
                              }`}
                            >
                              {cap.num}
                            </span>
                            <h2
                              className={`font-display text-lg uppercase tracking-[-0.01em] transition-colors duration-300 sm:text-xl ${
                                isActive
                                  ? "text-[#D90832]"
                                  : "text-[#480B20] group-hover:text-[#D90832]"
                              }`}
                            >
                              {cap.title}
                            </h2>
                          </div>

                          <p className="font-primary text-[14px] leading-[1.6] text-[#480B20]/82 sm:col-span-7 sm:text-[15px]">
                            {cap.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
