"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { ServiceDetailConfig } from "@/content/service-details";
import { cn } from "@/lib/utils";

interface ServiceEditorialHeroProps {
  service: ServiceDetailConfig;
}

const STANDARD_SERVICE_TITLES: Record<string, string> = {
  "digital-platforms": "Web Development & Digital Products",
  "ai-automation": "AI & Automation",
  "brand-identity": "Brand Identity",
  "content-campaigns": "Content & Campaigns",
  "the-odd-jobs": "The Odd Jobs",
  "business-systems": "Business Systems",
  "mobile-app-development": "Mobile App Development",
};

function ServiceVisualComposition({
  slug,
  reducedMotion,
}: {
  slug: string;
  reducedMotion: boolean;
}) {
  const ease = [0.22, 1, 0.36, 1] as const;
  const baseMotion = (delay: number, y = 16) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease },
        };

  switch (slug) {
    case "digital-platforms":
      // Layered browser windows & responsive interface fragments
      return (
        <div className="relative mx-auto w-full max-w-[440px] h-[300px] sm:h-[340px]">
          {/* Primary desktop browser layer */}
          <motion.div
            {...baseMotion(0.12, 18)}
            className="absolute inset-x-0 top-2 bottom-8 rounded-xl border border-[#480B20]/15 bg-[#FFFDF9] shadow-[0_18px_40px_rgba(72,11,32,0.08)] overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#480B20]/10 bg-[#FAF1E4]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#D90832]" />
                <span className="w-2 h-2 rounded-full bg-[#480B20]/20" />
                <span className="w-2 h-2 rounded-full bg-[#480B20]/20" />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#480B20]/50">
                flagship.oddlyyy
              </span>
              <span className="font-mono text-[9px] font-semibold text-[#D90832]">
                0.4s
              </span>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#D90832]">
                  Responsive Grid
                </span>
                <span className="font-mono text-[9px] text-[#480B20]/45">
                  12-Col
                </span>
              </div>
              <div className="font-display text-2xl sm:text-3xl leading-[0.95] text-[#480B20]">
                Built for speed &amp; craft.
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="h-16 rounded-lg bg-[#FFF3DF] border border-[#480B20]/10 p-2.5 flex flex-col justify-between">
                  <span className="w-5 h-1 rounded-full bg-[#D90832]" />
                  <span className="font-mono text-[8px] text-[#480B20]/60">
                    Next.js
                  </span>
                </div>
                <div className="h-16 rounded-lg bg-[#FFF3DF] border border-[#480B20]/10 p-2.5 flex flex-col justify-between">
                  <span className="w-5 h-1 rounded-full bg-[#480B20]/30" />
                  <span className="font-mono text-[8px] text-[#480B20]/60">
                    Edge CDN
                  </span>
                </div>
                <div className="h-16 rounded-lg bg-[#480B20] text-[#FFF3DF] p-2.5 flex flex-col justify-between">
                  <span className="font-mono text-[8px] uppercase text-[#FFC19D]">
                    Live
                  </span>
                  <span className="font-mono text-[9px]">99.9%</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Overlapping mobile viewport fragment */}
          <motion.div
            {...baseMotion(0.24, 24)}
            className="absolute right-2 sm:right-4 bottom-0 w-[138px] rounded-xl border border-[#480B20]/20 bg-[#FFFDF9] shadow-[0_16px_34px_rgba(72,11,32,0.14)] overflow-hidden"
          >
            <div className="px-3 py-1.5 border-b border-[#480B20]/10 bg-[#FAF1E4] flex items-center justify-between">
              <span className="font-mono text-[8px] text-[#480B20]/55">
                390px
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D90832]" />
            </div>
            <div className="p-3 space-y-2">
              <div className="font-serif italic text-xs text-[#D90832]">
                Mobile-first
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#480B20]/10" />
              <div className="h-1.5 w-3/4 rounded-full bg-[#480B20]/10" />
              <div className="h-6 rounded bg-[#D90832] flex items-center justify-center font-mono text-[8px] uppercase tracking-wider text-[#FFF3DF]">
                Launch ↗
              </div>
            </div>
          </motion.div>
        </div>
      );

    case "ai-automation":
      // Connected-node workflow visualization
      return (
        <div className="relative mx-auto w-full max-w-[440px] h-[300px] sm:h-[340px] rounded-xl border border-[#480B20]/15 bg-[#FFFDF9] p-5 sm:p-6 shadow-[0_18px_40px_rgba(72,11,32,0.07)] flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#480B20]/55">
              Autonomous Pipeline
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-semibold text-[#D90832]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D90832]" />
              ACTIVE
            </span>
          </div>

          {/* SVG Node Graph */}
          <div className="relative flex-1 my-3 flex items-center justify-center">
            <svg
              viewBox="0 0 360 180"
              className="w-full h-full max-h-[190px]"
              aria-hidden="true"
            >
              <path
                d="M 65 45 C 120 45, 130 90, 180 90"
                fill="none"
                stroke="#480B20"
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d="M 65 135 C 120 135, 130 90, 180 90"
                fill="none"
                stroke="#480B20"
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d="M 180 90 C 230 90, 240 45, 295 45"
                fill="none"
                stroke="#D90832"
                strokeWidth="2"
              />
              <path
                d="M 180 90 C 230 90, 240 135, 295 135"
                fill="none"
                stroke="#D90832"
                strokeOpacity="0.55"
                strokeWidth="1.75"
              />
            </svg>

            {/* Input Nodes */}
            <motion.div
              {...baseMotion(0.1, 10)}
              className="absolute left-0 top-4 rounded-lg border border-[#480B20]/15 bg-[#FFF3DF] px-3 py-2 shadow-sm"
            >
              <div className="font-mono text-[8px] uppercase text-[#480B20]/50">
                Trigger
              </div>
              <div className="font-primary text-xs font-semibold text-[#480B20]">
                Lead Inbox
              </div>
            </motion.div>

            <motion.div
              {...baseMotion(0.18, 10)}
              className="absolute left-0 bottom-4 rounded-lg border border-[#480B20]/15 bg-[#FFF3DF] px-3 py-2 shadow-sm"
            >
              <div className="font-mono text-[8px] uppercase text-[#480B20]/50">
                Context
              </div>
              <div className="font-primary text-xs font-semibold text-[#480B20]">
                CRM Data
              </div>
            </motion.div>

            {/* Center AI Core */}
            <motion.div
              {...baseMotion(0.24, 12)}
              className="rounded-xl border-2 border-[#D90832] bg-[#480B20] px-4 py-3 text-center text-[#FFF3DF] shadow-[0_12px_28px_rgba(217,8,50,0.22)]"
            >
              <div className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#FFC19D]">
                AI Agent
              </div>
              <div className="font-display text-sm tracking-wide uppercase mt-0.5">
                Orchestrate
              </div>
            </motion.div>

            {/* Output Nodes */}
            <motion.div
              {...baseMotion(0.3, 10)}
              className="absolute right-0 top-4 rounded-lg border border-[#D90832]/30 bg-[#FAF1E4] px-3 py-2 shadow-sm"
            >
              <div className="font-mono text-[8px] uppercase text-[#D90832]">
                Action
              </div>
              <div className="font-primary text-xs font-semibold text-[#480B20]">
                Auto-Reply
              </div>
            </motion.div>

            <motion.div
              {...baseMotion(0.36, 10)}
              className="absolute right-0 bottom-4 rounded-lg border border-[#480B20]/15 bg-[#FAF1E4] px-3 py-2 shadow-sm"
            >
              <div className="font-mono text-[8px] uppercase text-[#480B20]/50">
                Sync
              </div>
              <div className="font-primary text-xs font-semibold text-[#480B20]">
                Task Routed
              </div>
            </motion.div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#480B20]/10 font-mono text-[9px] text-[#480B20]/60">
            <span>24/7 Execution</span>
            <span className="text-[#D90832] font-semibold">
              End-to-End Automated Flow
            </span>
          </div>
        </div>
      );

    case "brand-identity":
      // Art-direction board: typography specimen, logo application, swatches & stationery detail
      return (
        <div className="relative mx-auto w-full max-w-[440px] h-[300px] sm:h-[340px]">
          {/* Typography Specimen Card */}
          <motion.div
            {...baseMotion(0.12, 16)}
            className="absolute left-0 top-2 w-[72%] rounded-xl border border-[#480B20]/15 bg-[#FFFDF9] p-5 sm:p-6 shadow-[0_18px_40px_rgba(72,11,32,0.08)]"
          >
            <div className="flex items-center justify-between border-b border-[#480B20]/10 pb-2.5">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#480B20]/50">
                Type Specimen
              </span>
              <span className="font-mono text-[9px] text-[#D90832]">
                Display × Serif
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-6xl sm:text-7xl leading-none text-[#480B20]">
                Aa
              </span>
              <span className="font-serif italic text-3xl sm:text-4xl text-[#D90832]">
                Voice
              </span>
            </div>
            <p className="mt-3 font-mono text-[10px] tracking-[0.12em] text-[#480B20]/60 uppercase">
              Distinctive · Memorable · Ownable
            </p>
          </motion.div>

          {/* Stationery / Logo Mark Card */}
          <motion.div
            {...baseMotion(0.18, 12)}
            className="absolute right-0 top-5 w-[40%] rounded-lg border border-[#480B20]/20 bg-[#480B20] text-[#FFF3DF] p-3.5 shadow-[0_14px_28px_rgba(72,11,32,0.16)] rotate-2"
          >
            <div className="font-mono text-[7px] uppercase tracking-[0.2em] text-[#FFC19D]">
              Mark &amp; Print
            </div>
            <div className="mt-2 font-serif italic text-lg leading-none">
              oddlyyy<span className="text-[#D90832]">.</span>
            </div>
            <div className="mt-2 h-px w-full bg-[#FFF3DF]/15" />
            <div className="mt-1.5 font-mono text-[7px] text-[#FFF3DF]/65 uppercase tracking-wider">
              350gsm Cotton Stock
            </div>
          </motion.div>

          {/* Swatch Palette Board */}
          <motion.div
            {...baseMotion(0.24, 22)}
            className="absolute right-2 bottom-2 w-[60%] rounded-xl border border-[#480B20]/20 bg-[#FFF3DF] p-4 shadow-[0_16px_34px_rgba(72,11,32,0.12)]"
          >
            <div className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#480B20]/60 mb-3">
              Identity Palette
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[
                { hex: "#D90832", label: "Red" },
                { hex: "#480B20", label: "Ink" },
                { hex: "#FFC19D", label: "Peach" },
                { hex: "#FFFDF9", label: "Cream" },
              ].map((swatch) => (
                <div key={swatch.hex} className="space-y-1">
                  <div
                    className="h-10 rounded-md border border-[#480B20]/15"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="font-mono text-[8px] text-[#480B20]/70">
                    {swatch.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      );

    case "content-campaigns":
      // Intentional arrangement of campaign artwork formats: editorial poster + social reel format
      return (
        <div className="relative mx-auto w-full max-w-[440px] h-[300px] sm:h-[340px]">
          <motion.div
            {...baseMotion(0.12, 16)}
            className="absolute left-0 top-3 w-[74%] rounded-xl border border-[#480B20]/15 bg-[#480B20] text-[#FFF3DF] p-5 sm:p-6 shadow-[0_20px_44px_rgba(72,11,32,0.16)]"
          >
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-[#FFC19D]">
              <span>Campaign Poster</span>
              <span>Issue 1</span>
            </div>
            <div className="mt-5 font-display text-3xl sm:text-4xl leading-[0.92] uppercase">
              Stop the scroll.
              <span className="block font-serif italic lowercase text-[#FFC19D] text-2xl mt-1">
                start a conversation.
              </span>
            </div>
            <div className="mt-6 flex items-center gap-3 pt-3 border-t border-[#FFF3DF]/15 font-mono text-[9px] text-[#FFF3DF]/70">
              <span>Art Direction</span>
              <span>·</span>
              <span>Copywriting</span>
              <span>·</span>
              <span>Films</span>
            </div>
          </motion.div>

          {/* Supporting 9:16 Social Campaign Creative */}
          <motion.div
            {...baseMotion(0.24, 22)}
            className="absolute right-1 bottom-2 w-[42%] rounded-xl border border-[#480B20]/20 bg-[#FFFDF9] p-4 shadow-[0_16px_32px_rgba(72,11,32,0.14)]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#D90832] font-semibold">
                Social Cut
              </span>
              <span className="font-mono text-[8px] text-[#480B20]/45">
                9:16
              </span>
            </div>
            <div className="mt-3 rounded-lg bg-[#FFC19D]/45 border border-[#480B20]/10 p-3 space-y-1.5">
              <div className="font-serif italic text-base leading-tight text-[#480B20]">
                Made to be shared.
              </div>
              <div className="font-mono text-[8px] uppercase tracking-wider text-[#480B20]/60">
                Launch Carousel
              </div>
            </div>
          </motion.div>
        </div>
      );

    case "business-systems":
      // Structured 5-function operations diagram (CRM, Inventory, Orders, Finance, Reporting)
      return (
        <div className="relative mx-auto w-full max-w-[440px] h-[300px] sm:h-[340px] rounded-xl border border-[#480B20]/15 bg-[#FFFDF9] p-5 sm:p-6 shadow-[0_18px_40px_rgba(72,11,32,0.08)] flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#480B20]/10 pb-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#480B20]/60">
              Connected Operations
            </span>
            <span className="font-mono text-[9px] font-semibold text-[#D90832]">
              UNIFIED CORE
            </span>
          </div>

          <div className="space-y-3 my-auto">
            {/* Top 3 connected nodes */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { name: "CRM", sub: "Accounts" },
                { name: "Inventory", sub: "Stock Sync" },
                { name: "Orders", sub: "Fulfillment" },
              ].map((node, idx) => (
                <motion.div
                  key={node.name}
                  {...baseMotion(0.08 + idx * 0.05, 10)}
                  className="rounded-lg border border-[#480B20]/15 bg-[#FFF3DF]/70 p-2.5 text-center"
                >
                  <div className="font-primary text-xs font-bold text-[#480B20]">
                    {node.name}
                  </div>
                  <div className="font-mono text-[8px] uppercase tracking-wider text-[#480B20]/55 mt-0.5">
                    {node.sub}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Central Synchronization Bus */}
            <motion.div
              {...baseMotion(0.2, 8)}
              className="rounded-lg bg-[#480B20] text-[#FFF3DF] py-2 px-4 flex items-center justify-between"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#FFC19D]">
                Oddlyyy System Bus
              </span>
              <span className="w-2 h-2 rounded-full bg-[#D90832]" />
            </motion.div>

            {/* Bottom 2 connected nodes */}
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { name: "Finance & Billing", sub: "Automated Ledger" },
                { name: "Executive Reporting", sub: "Live Operations" },
              ].map((node, idx) => (
                <motion.div
                  key={node.name}
                  {...baseMotion(0.26 + idx * 0.05, 10)}
                  className="rounded-lg border border-[#D90832]/25 bg-[#FAF1E4]/75 p-2.5"
                >
                  <div className="font-primary text-xs font-bold text-[#480B20]">
                    {node.name}
                  </div>
                  <div className="font-mono text-[8px] uppercase tracking-wider text-[#D90832] mt-0.5">
                    {node.sub}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#480B20]/10 font-mono text-[9px] text-[#480B20]/60">
            <span>Zero manual re-entry</span>
            <span className="text-[#D90832]">1 Source of Truth</span>
          </div>
        </div>
      );

    case "mobile-app-development":
      // Overlapping mobile interface screens with subtle depth
      return (
        <div className="relative mx-auto w-full max-w-[440px] h-[300px] sm:h-[340px] flex items-center justify-center">
          {/* Back screen */}
          <motion.div
            {...baseMotion(0.18, 20)}
            className="w-[155px] h-[250px] rounded-[24px] border border-[#480B20]/20 bg-[#480B20] text-[#FFF3DF] p-4 shadow-[0_16px_34px_rgba(72,11,32,0.18)] translate-x-10 translate-y-3 flex flex-col justify-between"
          >
            <div className="flex justify-center">
              <span className="w-10 h-1 rounded-full bg-[#FFF3DF]/25" />
            </div>
            <div className="space-y-2">
              <div className="font-mono text-[8px] uppercase tracking-widest text-[#FFC19D]">
                Push Alert
              </div>
              <div className="font-primary text-xs font-semibold leading-snug">
                Order confirmed &amp; ready for pickup.
              </div>
            </div>
            <div className="h-7 rounded-lg bg-[#D90832] flex items-center justify-center font-mono text-[8px] uppercase">
              Track Live
            </div>
          </motion.div>

          {/* Front primary screen */}
          <motion.div
            {...baseMotion(0.1, 14)}
            className="absolute w-[170px] h-[272px] rounded-[26px] border-2 border-[#480B20] bg-[#FFFDF9] p-4 shadow-[0_22px_45px_rgba(72,11,32,0.16)] -translate-x-10 -translate-y-2 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] font-bold text-[#480B20]">
                9:41
              </span>
              <span className="w-8 h-2 rounded-full bg-[#480B20]/15" />
              <span className="w-2 h-2 rounded-full bg-[#D90832]" />
            </div>
            <div className="space-y-2.5">
              <span className="inline-block px-2 py-0.5 rounded bg-[#FFC19D]/45 font-mono text-[8px] uppercase text-[#480B20]">
                iOS · Android
              </span>
              <div className="font-display text-xl leading-[0.95] text-[#480B20] uppercase">
                Tap. Flow. Done.
              </div>
              <div className="h-2 w-4/5 rounded-full bg-[#480B20]/10" />
            </div>
            <div className="space-y-2">
              <div className="h-9 rounded-xl bg-[#FFF3DF] border border-[#480B20]/12 px-3 flex items-center justify-between">
                <span className="font-mono text-[8px] text-[#480B20]/70">
                  Native Gesture
                </span>
                <span className="text-xs text-[#D90832]">→</span>
              </div>
              <div className="h-8 rounded-xl bg-[#D90832] text-[#FFF3DF] flex items-center justify-center font-mono text-[9px] uppercase tracking-wider">
                Continue
              </div>
            </div>
          </motion.div>
        </div>
      );

    case "the-odd-jobs":
    default:
      // Experimental composition of geometric forms & playful studio details
      return (
        <div className="relative mx-auto w-full max-w-[440px] h-[300px] sm:h-[340px]">
          {/* Architectural Blueprint Frame */}
          <motion.div
            {...baseMotion(0.08, 12)}
            className="absolute right-4 top-2 w-[62%] h-[220px] rounded-xl border border-dashed border-[#480B20]/25 bg-[#FFFDF9]/75 p-4 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.18em] text-[#480B20]/45">
              <span>Lab Grid</span>
              <span>+</span>
            </div>
            <div className="font-mono text-[9px] text-[#480B20]/45 text-right">
              Prototype Ready
            </div>
          </motion.div>

          {/* Bold Experimental Card */}
          <motion.div
            {...baseMotion(0.14, 18)}
            className="absolute left-2 top-8 w-[72%] rounded-2xl border-2 border-[#480B20] bg-[#FFC19D] p-5 sm:p-6 shadow-[6px_6px_0px_#480B20] -rotate-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#480B20]">
                Uncharted Briefs
              </span>
              <span className="font-display text-2xl text-[#D90832] leading-none">
                ✳
              </span>
            </div>
            <div className="mt-4 font-display text-3xl sm:text-4xl leading-[0.92] text-[#480B20] uppercase">
              No category?
              <span className="block font-serif italic lowercase text-[#D90832] text-2xl mt-1">
                even better.
              </span>
            </div>
          </motion.div>

          {/* Overlapping Crimson Sticker */}
          <motion.div
            {...baseMotion(0.26, 22)}
            className="absolute right-3 bottom-4 rounded-xl border-2 border-[#480B20] bg-[#D90832] text-[#FFF3DF] px-5 py-4 shadow-[4px_4px_0px_#480B20] rotate-3"
          >
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#FFC19D]">
              Custom Experiments
            </div>
            <div className="font-primary text-sm font-bold mt-1">
              Prototypes · Tools · Wild Ideas
            </div>
          </motion.div>
        </div>
      );
  }
}

export function ServiceEditorialHero({ service }: ServiceEditorialHeroProps) {
  const prefersReducedMotion = !!useReducedMotion();
  const ctaLabel = service.primaryCtaLabel.replace("↗", "").trim();
  const displayTitle = STANDARD_SERVICE_TITLES[service.slug] ?? service.name;

  return (
    <section className="relative pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pb-20 border-b border-[#480B20]/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-Column Editorial Split Composition */}
        <div className="mt-2 sm:mt-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Heading, Subtitle, Description & Compact CTA */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden">
              <motion.h1
                initial={
                  prefersReducedMotion ? false : { y: "100%", opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[0.95] tracking-[-0.02em] text-[#480B20] [text-wrap:balance]"
              >
                {displayTitle}
              </motion.h1>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 font-serif italic text-xl sm:text-2xl lg:text-[26px] leading-snug text-[#D90832]"
            >
              {service.tagline}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-xl text-base sm:text-[17px] leading-[1.65] text-[#480B20]/82 font-primary"
            >
              {service.introDescription}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                delay: prefersReducedMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7"
            >
              <Link
                href={`/contact?service=${service.slug}`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#D90832] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#FFF3DF] transition-colors duration-200 hover:bg-[#480B20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90832] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF3DF]"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </div>

          {/* RIGHT: Service-Specific Editorial Visual */}
          <div className="lg:col-span-5">
            <ServiceVisualComposition
              slug={service.slug}
              reducedMotion={prefersReducedMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
