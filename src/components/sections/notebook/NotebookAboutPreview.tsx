"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { WashiTape } from "@/components/ui/notebook";
import {
  Reveal,
  Magnetic,
  MOTION_EASINGS,
  VIEWPORT_ONCE,
  gsap,
  useGSAP,
  GSAP_MEDIA,
} from "@/components/motion";
import { cn } from "@/lib/utils";

const CODE_ITEMS = [
  {
    num: "01",
    title: "✦ 01. QUESTION EVERYTHING.",
    note: "Because obvious is overrated.",
  },
  {
    num: "02",
    title: "✦ 02. BREAK THE PATTERN.",
    note: "Different isn't a risk. It's the point.",
  },
  {
    num: "03",
    title: "✦ 03. SWEAT THE SMALL STUFF.",
    note: "The little details make the big difference.",
  },
  {
    num: "04",
    title: "✦ 04. LESS BLAH. MORE AHA!",
    note: "No fluff. Just ideas that work.",
  },
];

export const NotebookAboutPreview: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(GSAP_MEDIA.desktopMotion, () => {
        gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86px",
            end: "+=680",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(3, Math.floor(self.progress * 4));
              setActiveIndex(idx);
            },
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative py-16 sm:py-24 border-b border-[#480B20]/12 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal y={24}>
          <div className="bg-white border border-[#480B20] rounded-xl p-8 sm:p-12 lg:p-16 shadow-[5px_6px_0px_#480B20] relative">
            {/* Decorative washi tape on corners */}
            <WashiTape color="mint" className="absolute -top-3 left-10" angle={-3} />
            <WashiTape color="pink" className="absolute -top-3 right-10" angle={2} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-6">
                {/* Bold Headline with Berthold x Recoleta pairing and crossed-out NORMAL */}
                <h2 className="text-4xl sm:text-5xl md:text-6xl text-[#480B20] leading-[0.95] tracking-tight uppercase">
                  <span className="font-primary font-black">WE WERE </span>
                  <span className="font-recoleta italic font-normal text-terracotta normal-case">
                    never really into{" "}
                  </span>
                  <span className="relative inline-block font-primary font-black px-3 py-1 bg-[#480B20] text-[#FFF3DF] rounded mx-1 -rotate-1 uppercase text-3xl sm:text-4xl md:text-5xl">
                    NORMAL
                    <motion.span
                      className="absolute left-0 top-1/2 w-full h-[3px] bg-terracotta -translate-y-1/2 origin-left"
                      initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.55, delay: 0.3, ease: MOTION_EASINGS.editorial }
                      }
                    />
                  </span>
                </h2>

                <p className="font-primary text-base sm:text-lg text-[#480B20]/85 leading-relaxed font-normal">
                  We&apos;ve seen enough ordinary to last a lifetime. Predictable designs,
                  recycled ideas, and brands that all look the same. We figured the world
                  could use a little less of that.
                </p>

                <p className="font-primary text-base sm:text-lg text-[#480B20]/85 leading-relaxed font-normal">
                  So we created Oddlyyy. A creative-tech studio where bold thinking meets
                  thoughtful execution. We turn unconventional ideas into distinctive brands
                  and digital experiences worth remembering.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Magnetic strength={0.18}>
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#480B20] text-[#FFF3DF] font-bold text-xs sm:text-sm uppercase tracking-wider rounded border border-[#480B20] shadow-[3px_3px_0px_#FFD84D] hover:-translate-y-0.5 transition-all select-none group"
                    >
                      <span>READ OUR FULL STORY</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#FFD84D]" />
                    </Link>
                  </Magnetic>
                </div>
              </div>

              {/* Right: Scroll-Driven Scrapbook Pinned Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-sm">
                  <div className="bg-[#FFF3DF] border border-[#480B20] p-6 rounded-lg shadow-[3px_3px_0px_#480B20] rotate-1 lg:rotate-2 transition-transform duration-300 space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-[#480B20]/15">
                      <span className="font-mono text-xs uppercase font-bold text-[#480B20] flex items-center gap-1.5">
                        THE ODDLYYY CODE. <span className="text-terracotta">✳</span>
                      </span>
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#FFD84D] border border-[#480B20] text-[#480B20] hidden lg:inline-block">
                        {String(activeIndex + 1).padStart(2, "0")} / 04
                      </span>
                    </div>

                    <div className="space-y-2.5 text-[#480B20] leading-snug">
                      {CODE_ITEMS.map((item, idx) => {
                        const isActive = !prefersReduced && activeIndex === idx;
                        return (
                          <div
                            key={item.num}
                            className={cn(
                              "rounded-md px-3 py-2.5 border transition-all duration-300",
                              isActive
                                ? "lg:bg-[#FFF8D6] lg:border-[#480B20] lg:shadow-[2px_2px_0px_#480B20] lg:translate-x-1"
                                : "border-transparent lg:opacity-55"
                            )}
                          >
                            <p className="font-primary font-bold text-xs sm:text-[13px] tracking-wide uppercase text-[#480B20]">
                              {item.title}
                            </p>
                            <p className="font-accent text-base sm:text-lg text-[#480B20]/85 mt-0.5">
                              {item.note}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
