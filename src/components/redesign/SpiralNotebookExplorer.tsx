"use client";

import React from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ShinyButton } from "@/components/ui/shiny-button";

export interface NotebookServiceItem {
  slug: string;
  num: string;
  title: string;
  tagline: string;
  deliverables: string[];
  stamp: string;
  note: string;
}

interface SpiralNotebookExplorerProps {
  services: NotebookServiceItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

const SPIRAL_LOOP_COUNT = 22;

function ServiceVisualSketch({ slug }: { slug: string }) {
  switch (slug) {
    case "digital-platforms":
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full flex-col justify-between rounded-xl border border-[#480B20]/18 bg-[#FFF3DF] p-3 shadow-[0_6px_18px_rgba(72,11,32,0.06)]"
        >
          {/* Browser chrome */}
          <div className="flex items-center justify-between border-b border-[#480B20]/12 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#D90832]" />
              <span className="h-2 w-2 rounded-full bg-[#FFC19D]" />
              <span className="h-2 w-2 rounded-full bg-[#480B20]/25" />
            </div>
            <div className="h-2.5 w-24 rounded-full border border-[#480B20]/15 bg-[#FFC19D]/30" />
            <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-[#D90832]">
              UI / WEB
            </span>
          </div>

          {/* Wireframe hero + grid */}
          <div className="mt-2.5 grid grid-cols-12 gap-2">
            <div className="col-span-7 flex flex-col justify-between rounded-lg border border-dashed border-[#D90832]/45 bg-[#FFC19D]/22 p-2.5">
              <div className="h-2 w-12 rounded-full bg-[#D90832]" />
              <div className="mt-2 space-y-1">
                <div className="h-2 w-full rounded-full bg-[#480B20]/75" />
                <div className="h-2 w-4/5 rounded-full bg-[#480B20]/45" />
              </div>
              <div className="mt-2.5 inline-flex w-14 items-center justify-center rounded-full bg-[#D90832] py-1">
                <span className="h-1 w-6 rounded-full bg-[#FFF3DF]" />
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-1.5">
              <div className="flex-1 rounded-lg border border-[#480B20]/18 bg-[#FFF3DF] p-2">
                <div className="h-1.5 w-8 rounded-full bg-[#FF414D]" />
                <div className="mt-1.5 h-6 rounded border border-dashed border-[#480B20]/20 bg-[#FFC19D]/20" />
              </div>
              <div className="flex items-center justify-between rounded-lg border border-[#480B20]/18 bg-[#480B20]/[0.04] px-2 py-1.5">
                <span className="font-mono text-[8px] font-bold text-[#480B20]">LCP</span>
                <span className="font-mono text-[9px] font-bold text-[#D90832]">0.8s</span>
              </div>
            </div>
          </div>

          {/* Bottom 3-col cards */}
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((cell) => (
              <div
                key={cell}
                className="rounded-md border border-[#480B20]/14 bg-[#FFF3DF] p-1.5"
              >
                <div className="h-1.5 w-5 rounded-full bg-[#D90832]/70" />
                <div className="mt-1 h-1 w-full rounded-full bg-[#480B20]/25" />
              </div>
            ))}
          </div>
        </div>
      );

    case "ai-automation":
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full flex-col justify-between rounded-xl border border-[#480B20]/18 bg-[#FFF3DF] p-3 shadow-[0_6px_18px_rgba(72,11,32,0.06)]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-[#480B20]/70">
              AGENT PIPELINE
            </span>
            <span className="rounded-full bg-[#D90832]/12 px-2 py-0.5 font-mono text-[8px] font-bold text-[#D90832]">
              24/7 ACTIVE
            </span>
          </div>

          {/* Connected workflow nodes */}
          <div className="my-2 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 rounded-lg border border-[#480B20]/22 bg-[#FFC19D]/25 px-2.5 py-2">
                <span className="block font-mono text-[7px] uppercase text-[#480B20]/65">01 Trigger</span>
                <span className="font-sans text-[10px] font-bold text-[#480B20]">Inbound Lead</span>
              </div>
              <svg width="22" height="14" viewBox="0 0 22 14" fill="none" className="shrink-0">
                <path
                  d="M1 7H19M19 7L14 2M19 7L14 12"
                  stroke="#D90832"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="2.5 2"
                />
              </svg>
              <div className="flex-1 rounded-lg border-2 border-[#D90832] bg-[#D90832] px-2.5 py-2 text-[#FFF3DF]">
                <span className="block font-mono text-[7px] uppercase text-[#FFC19D]">02 AI Core</span>
                <span className="font-sans text-[10px] font-bold">Route &amp; Enrich</span>
              </div>
            </div>

            <div className="flex items-center justify-end pr-6">
              <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
                <path
                  d="M7 1V14M7 14L2 9M7 14L12 9"
                  stroke="#D90832"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-dashed border-[#480B20]/30 bg-[#FFF3DF] px-2.5 py-1.5">
                <span className="block font-mono text-[7px] uppercase text-[#D90832]">CRM Sync</span>
                <span className="font-sans text-[9px] font-semibold text-[#480B20]">Instant Brief</span>
              </div>
              <div className="rounded-lg border border-dashed border-[#480B20]/30 bg-[#FFF3DF] px-2.5 py-1.5">
                <span className="block font-mono text-[7px] uppercase text-[#D90832]">Auto Reply</span>
                <span className="font-sans text-[9px] font-semibold text-[#480B20]">&lt; 12s SLA</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "brand-identity":
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full flex-col justify-between rounded-xl border border-[#480B20]/18 bg-[#FFF3DF] p-3 shadow-[0_6px_18px_rgba(72,11,32,0.06)]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-[#480B20]/70">
              BRAND BOARD
            </span>
            <span className="font-serif text-xs italic text-[#D90832]">Type &amp; Mark</span>
          </div>

          <div className="my-2 grid grid-cols-12 gap-2">
            {/* Typography specimen */}
            <div className="col-span-7 rounded-lg border border-[#480B20]/16 bg-[#FFC19D]/20 p-2.5">
              <div className="font-display text-2xl leading-none tracking-tight text-[#480B20]">
                Aa Bb
              </div>
              <div className="mt-1 font-serif text-sm italic text-[#D90832]">
                Editorial Serif
              </div>
              <div className="mt-1.5 h-px w-full bg-[#480B20]/15" />
              <span className="mt-1 block font-mono text-[7px] uppercase tracking-wider text-[#480B20]/70">
                GRID / VOICE / SYSTEM
              </span>
            </div>

            {/* Logo construction mark */}
            <div className="col-span-5 flex items-center justify-center rounded-lg border border-dashed border-[#D90832]/45 bg-[#FFF3DF] p-2">
              <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none">
                <rect x="6" y="6" width="52" height="52" rx="12" stroke="#480B20" strokeOpacity="0.2" strokeDasharray="3 3" />
                <circle cx="32" cy="32" r="18" stroke="#D90832" strokeWidth="2.5" />
                <circle cx="32" cy="32" r="7" fill="#FF414D" />
                <path d="M32 6V58M6 32H58" stroke="#480B20" strokeOpacity="0.2" strokeWidth="1" />
              </svg>
            </div>
          </div>

          {/* Swatch strip */}
          <div className="grid grid-cols-5 gap-1.5">
            {[
              { color: "#D90832", label: "RED" },
              { color: "#FF414D", label: "POP" },
              { color: "#FFC19D", label: "PCH" },
              { color: "#FFF3DF", label: "VAN" },
              { color: "#480B20", label: "BLK" },
            ].map((swatch) => (
              <div key={swatch.label} className="flex flex-col items-center gap-0.5">
                <div
                  className="h-5 w-full rounded border border-[#480B20]/20"
                  style={{ backgroundColor: swatch.color }}
                />
                <span className="font-mono text-[7px] font-bold text-[#480B20]/75">
                  {swatch.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "content-campaigns":
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full flex-col justify-between rounded-xl border border-[#480B20]/18 bg-[#FFF3DF] p-3 shadow-[0_6px_18px_rgba(72,11,32,0.06)]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-[#480B20]/70">
              CAMPAIGN MOODBOARD
            </span>
            <span className="font-mono text-[8px] font-bold text-[#D90832]">LAUNCH KIT</span>
          </div>

          <div className="my-2 grid grid-cols-12 gap-2">
            {/* Reel frame */}
            <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#480B20]/22 bg-[#480B20] p-2 text-[#FFF3DF]">
              <div className="flex items-center justify-between">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF414D]" />
                <span className="font-mono text-[7px]">00:15</span>
              </div>
              <div className="my-2 flex items-center justify-center">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D90832] text-[#FFF3DF]">
                  <span className="ml-0.5 text-[9px]">▶</span>
                </div>
              </div>
              <div className="h-1.5 w-4/5 rounded-full bg-[#FFC19D]" />
            </div>

            {/* Editorial spread */}
            <div className="col-span-7 flex flex-col gap-1.5">
              <div className="rounded-lg border border-[#D90832]/30 bg-[#FFC19D]/28 p-2">
                <span className="block font-display text-xs uppercase leading-none text-[#D90832]">
                  BIG HOOK.
                </span>
                <div className="mt-1.5 space-y-1">
                  <div className="h-1.5 w-full rounded-full bg-[#480B20]/60" />
                  <div className="h-1.5 w-3/4 rounded-full bg-[#480B20]/35" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="rounded-md border border-[#480B20]/15 bg-[#FFF3DF] p-1.5 text-center">
                  <span className="font-mono text-[8px] font-bold text-[#480B20]">SOCIAL</span>
                </div>
                <div className="rounded-md border border-[#480B20]/15 bg-[#FFF3DF] p-1.5 text-center">
                  <span className="font-mono text-[8px] font-bold text-[#D90832]">EMAIL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "the-odd-jobs":
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[#480B20]/18 bg-[#FFF3DF] p-3 shadow-[0_6px_18px_rgba(72,11,32,0.06)]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-[#D90832]">
              SKETCHBOOK // LAB
            </span>
            <span className="rounded border border-[#D90832] px-1.5 py-0.5 font-mono text-[7px] font-bold uppercase text-[#D90832]">
              BESPOKE
            </span>
          </div>

          <div className="relative my-2 flex flex-1 items-center justify-center">
            {/* Playful sticky note */}
            <div className="relative -rotate-2 rounded-lg border border-[#480B20]/20 bg-[#FFC19D]/45 px-3.5 py-2.5 shadow-sm">
              <span className="block font-accent text-base leading-tight text-[#480B20]">
                “Wait… can we build this?”
              </span>
              <span className="mt-1 block font-mono text-[8px] font-bold uppercase tracking-wider text-[#D90832]">
                → YES. LET&apos;S PROTOTYPE IT.
              </span>
            </div>

            {/* Doodle star & squiggle */}
            <svg
              viewBox="0 0 120 40"
              className="pointer-events-none absolute -bottom-1 right-1 h-8 w-24 opacity-80"
              fill="none"
            >
              <path
                d="M4 28C22 10 38 34 56 16C74 -2 92 28 114 10"
                stroke="#D90832"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="3 3"
              />
              <path
                d="M104 6L106 11L111 11L107 14L108 19L104 16L100 19L101 14L97 11L102 11Z"
                fill="#FF414D"
              />
            </svg>
          </div>
        </div>
      );

    case "business-systems":
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full flex-col justify-between rounded-xl border border-[#480B20]/18 bg-[#FFF3DF] p-3 shadow-[0_6px_18px_rgba(72,11,32,0.06)]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-[#480B20]/70">
              OPS ARCHITECTURE
            </span>
            <span className="font-mono text-[8px] font-bold text-[#D90832]">SYNCED</span>
          </div>

          <div className="my-2 grid grid-cols-3 gap-1.5">
            {[
              { title: "CRM", val: "99.9%" },
              { title: "BILLING", val: "AUTO" },
              { title: "PORTAL", val: "LIVE" },
            ].map((block) => (
              <div
                key={block.title}
                className="rounded-lg border border-[#480B20]/16 bg-[#FFC19D]/22 p-2 text-center"
              >
                <span className="block font-mono text-[7px] text-[#480B20]/65">{block.title}</span>
                <span className="font-mono text-[10px] font-bold text-[#D90832]">{block.val}</span>
              </div>
            ))}
          </div>

          {/* Sparkline chart */}
          <div className="rounded-lg border border-[#480B20]/15 bg-[#FFF3DF] px-2.5 py-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[7px] uppercase text-[#480B20]/65">Efficiency</span>
              <span className="font-mono text-[8px] font-bold text-[#D90832]">+3.4x</span>
            </div>
            <svg viewBox="0 0 160 28" className="mt-1 h-6 w-full" fill="none">
              <path
                d="M2 24 L28 20 L54 22 L82 13 L112 15 L136 6 L158 3"
                stroke="#D90832"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="158" cy="3" r="2.5" fill="#FF414D" />
            </svg>
          </div>
        </div>
      );

    case "mobile-app-development":
    default:
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full flex-col justify-between rounded-xl border border-[#480B20]/18 bg-[#FFF3DF] p-3 shadow-[0_6px_18px_rgba(72,11,32,0.06)]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-[#480B20]/70">
              iOS &amp; ANDROID
            </span>
            <span className="font-mono text-[8px] font-bold text-[#D90832]">60 FPS</span>
          </div>

          <div className="my-1.5 flex items-center justify-center gap-3">
            {/* Phone 1 */}
            <div className="flex h-24 w-14 flex-col justify-between rounded-xl border-2 border-[#480B20] bg-[#FFF3DF] p-1.5 shadow-sm">
              <div className="mx-auto h-1 w-5 rounded-full bg-[#480B20]/30" />
              <div className="space-y-1">
                <div className="h-5 rounded bg-[#D90832]" />
                <div className="h-1.5 w-full rounded bg-[#480B20]/30" />
                <div className="h-1.5 w-2/3 rounded bg-[#480B20]/20" />
              </div>
              <div className="flex justify-around border-t border-[#480B20]/15 pt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D90832]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#480B20]/30" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#480B20]/30" />
              </div>
            </div>

            {/* Phone 2 overlapping */}
            <div className="-ml-4 mt-3 flex h-24 w-14 flex-col justify-between rounded-xl border-2 border-[#D90832] bg-[#FFC19D]/30 p-1.5 shadow-md">
              <div className="mx-auto h-1 w-5 rounded-full bg-[#D90832]/40" />
              <div className="space-y-1">
                <div className="h-3 rounded bg-[#480B20]/80" />
                <div className="grid grid-cols-2 gap-1">
                  <div className="h-5 rounded bg-[#FFF3DF]" />
                  <div className="h-5 rounded bg-[#D90832]/80" />
                </div>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#D90832]" />
            </div>
          </div>
        </div>
      );
  }
}

export function SpiralNotebookExplorer({
  services,
  activeIndex,
  onSelectIndex,
}: SpiralNotebookExplorerProps) {
  const prefersReduced = useReducedMotion();
  const activeService = services[activeIndex] ?? services[0];
  const formattedNum = activeService.num.padStart(2, "0");
  const totalFormatted = String(services.length).padStart(2, "0");

  return (
    <div
      className="relative mx-auto w-full select-none pt-4"
      style={{ perspective: "1600px" }}
      data-pinned-service-panel={activeService.slug}
    >
      {/* Ambient studio desk shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 -bottom-4 h-10 rounded-full bg-[#480B20]/18 blur-2xl"
      />

      {/* Metal twin-wire spiral loops along top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-30 mx-auto -mb-5 flex w-[92%] items-end justify-between px-3 sm:px-5"
      >
        {Array.from({ length: SPIRAL_LOOP_COUNT }).map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            {/* Wire loop */}
            <div
              className="h-7 w-2.5 rounded-t-full border-x-[2.5px] border-t-[3px] border-[#26161B] shadow-[0_2px_4px_rgba(0,0,0,0.28)] sm:h-8 sm:w-3"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.22) 0%, rgba(38,22,27,0.05) 55%, rgba(0,0,0,0.25) 100%)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Physical Kraft-Paper Backing Cover */}
      <div
        className="relative rounded-[20px] border border-[#8E663B]/55 p-2.5 pb-4 pt-3 shadow-[0_28px_60px_rgba(72,11,32,0.18),0_8px_20px_rgba(72,11,32,0.12)] sm:p-3.5 sm:pb-5 sm:pt-4"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(255,243,223,0.14), transparent 55%), linear-gradient(145deg, #CFA472 0%, #BD8E58 55%, #A97A46 100%)",
        }}
      >
        {/* Layered paper edge stack (bottom & right physical thickness) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-1.5 h-3 rounded-b-[14px] border-b border-r border-[#480B20]/15 bg-[#FFC19D]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3.5 bottom-2.5 h-3 rounded-b-[14px] border-b border-r border-[#480B20]/15 bg-[#FFF3DF]"
        />

        {/* Active Notebook Page */}
        <div className="relative overflow-hidden rounded-[14px] border border-[#480B20]/15 bg-[#FFF3DF] shadow-[0_6px_18px_rgba(72,11,32,0.10)]">
          {/* Punched spiral holes along top of page */}
          <div
            aria-hidden="true"
            className="flex w-full items-center justify-between px-4 pt-2.5 sm:px-6"
          >
            {Array.from({ length: SPIRAL_LOOP_COUNT }).map((_, i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 rounded-full border border-[#480B20]/25 bg-[#BD8E58]/80 shadow-inner sm:h-3 sm:w-3"
              />
            ))}
          </div>

          {/* Subtle dot-grid paper texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 top-7 opacity-[0.22]"
            style={{
              backgroundImage:
                "radial-gradient(#480B20 0.75px, transparent 0.75px)",
              backgroundSize: "18px 18px",
            }}
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeService.slug}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, rotateX: -14, y: -10, scale: 0.985 }
              }
              animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, rotateX: 14, y: -12, scale: 0.985 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center" }}
              className="relative z-10 flex min-h-[375px] flex-col justify-between p-5 pt-3 sm:min-h-[410px] sm:p-7 sm:pt-4"
            >
              {/* Top Page Metadata + Cherry Riot Stamp */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#480B20]/12 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#D90832]">
                      PAGE {formattedNum} / {totalFormatted}
                    </span>
                    <span className="hidden h-3 w-px bg-[#480B20]/20 sm:inline-block" />
                    <span className="hidden font-accent text-base text-[#D90832] sm:inline-block">
                      {activeService.note}
                    </span>
                  </div>

                  {/* Bold Cherry Riot rubber stamp */}
                  <span className="inline-flex -rotate-2 items-center rounded-md border-2 border-[#D90832] bg-[#D90832]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#D90832]">
                    {activeService.stamp}
                  </span>
                </div>

                {/* Main Page Content: Two-column landscape notebook spread */}
                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-12 md:items-stretch">
                  {/* Left: Number, Title, Description, Tags */}
                  <div className="flex flex-col justify-between md:col-span-7">
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-4xl leading-none tracking-tight text-[#D90832] sm:text-5xl">
                          {formattedNum}
                        </span>
                        <h3 className="font-display text-2xl uppercase leading-[0.96] tracking-[-0.015em] text-[#480B20] sm:text-[1.75rem]">
                          {activeService.title}
                        </h3>
                      </div>

                      {/* Red underline accent */}
                      <div className="mt-2 h-[2px] w-16 rounded-full bg-[#D90832]" />

                      <p className="mt-3 text-[15px] leading-[1.55] text-[#480B20]/88 sm:text-[16px]">
                        {activeService.tagline}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {activeService.deliverables.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#480B20]/16 bg-[#FFC19D]/28 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#480B20]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Service-specific bespoke visual sketch */}
                  <div className="md:col-span-5">
                    <ServiceVisualSketch slug={activeService.slug} />
                  </div>
                </div>
              </div>

              {/* Bottom Footer: Page navigation + Open Service CTA */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#480B20]/12 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous notebook page"
                    disabled={activeIndex === 0}
                    onClick={() => onSelectIndex(Math.max(0, activeIndex - 1))}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#480B20]/20 text-[#480B20] transition-colors hover:border-[#D90832] hover:text-[#D90832] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-1.5 px-1">
                    {services.map((s, idx) => {
                      const isDotActive = idx === activeIndex;
                      return (
                        <button
                          key={s.slug}
                          type="button"
                          aria-label={`Go to page ${s.num.padStart(2, "0")}: ${s.title}`}
                          onClick={() => onSelectIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            isDotActive
                              ? "w-6 bg-[#D90832]"
                              : "w-2 bg-[#480B20]/25 hover:bg-[#D90832]/60"
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    aria-label="Next notebook page"
                    disabled={activeIndex === services.length - 1}
                    onClick={() =>
                      onSelectIndex(Math.min(services.length - 1, activeIndex + 1))
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#480B20]/20 text-[#480B20] transition-colors hover:border-[#D90832] hover:text-[#D90832] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <ShinyButton
                  href={`/services/${activeService.slug}`}
                  variant="cherry"
                  size="sm"
                >
                  <span>Open {activeService.title}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ShinyButton>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Subtle studio caption under notebook */}
      <div className="mt-3 flex items-center justify-between px-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#480B20]/65">
        <span>ODDLYYY STUDIO NOTEBOOK</span>
        <span className="text-[#D90832]">SCROLL OR CLICK TO FLIP PAGES</span>
      </div>
    </div>
  );
}
