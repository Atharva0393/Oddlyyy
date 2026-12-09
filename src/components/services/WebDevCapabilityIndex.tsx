"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ServiceDeliverableItem } from "@/content/service-details";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { cn } from "@/lib/utils";

interface WebDevCapabilityIndexProps {
  subtitle?: string;
  deliverables: ServiceDeliverableItem[];
}

function CapabilityShowcase({ index }: { index: number }) {
  switch (index) {
    case 0:
      // 1. Bespoke Business Websites — Full-page editorial website preview
      return (
        <div className="w-full h-full flex flex-col bg-[#FFFDF9] text-[#480B20]">
          {/* Subtle browser bar */}
          <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-b border-[#480B20]/12 bg-[#FAF1E4]">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#480B20]/60">
              merakidesigns.studio
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/45">
              1 / 6 · Business Website
            </span>
          </div>

          {/* Website Top Navigation */}
          <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 border-b border-[#480B20]/10">
            <span className="font-serif italic text-base sm:text-lg text-[#480B20]">
              Meraki Studio
            </span>
            <div className="hidden sm:flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/65">
              <span>Projects</span>
              <span>Practice</span>
              <span>Journal</span>
              <span className="text-[#D90832]">Inquire</span>
            </div>
          </div>

          {/* Website Hero Composition */}
          <div className="p-5 sm:p-7 grid grid-cols-12 gap-4 sm:gap-5 items-end flex-1">
            <div className="col-span-12 sm:col-span-7 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D90832]">
                Architectural Practice
              </p>
              <h3 className="font-display text-2xl sm:text-4xl leading-[0.94] uppercase text-[#480B20]">
                Spaces shaped by quiet restraint.
              </h3>
              <p className="font-primary text-xs sm:text-sm text-[#480B20]/75 leading-relaxed max-w-sm">
                Residential and hospitality environments designed with warm
                materials, natural light, and lasting proportion.
              </p>
              <div className="pt-1">
                <span className="inline-block border-b border-[#480B20] pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]">
                  View Selected Works →
                </span>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-5 relative h-44 sm:h-56 overflow-hidden border border-[#480B20]/12">
              <Image
                src="/images/projects/meraki-designs-interior.webp"
                alt="Meraki Designs bespoke architectural website preview"
                fill
                sizes="(max-width: 1024px) 90vw, 320px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Lower editorial strip */}
          <div className="relative h-28 sm:h-36 border-t border-[#480B20]/12 overflow-hidden">
            <Image
              src="/images/projects/meraki-designs-cover.webp"
              alt="Meraki Designs full-bleed architectural showcase"
              fill
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover object-center"
            />
          </div>
        </div>
      );

    case 1:
      // 2. E-Commerce Experiences — Storefront preview with product grid
      return (
        <div className="w-full h-full flex flex-col bg-[#FFFDF9] text-[#480B20]">
          <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-b border-[#480B20]/12 bg-[#FAF1E4]">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#480B20]/60">
              store.oddlyyy.co
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/45">
              2 / 6 · Storefront
            </span>
          </div>

          {/* Storefront Header */}
          <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 border-b border-[#480B20]/10">
            <div className="flex items-center gap-4 sm:gap-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/65">
              <span className="text-[#480B20] font-semibold border-b border-[#D90832] pb-0.5">
                All Objects
              </span>
              <span>Ceramics</span>
              <span>Lighting</span>
              <span className="hidden sm:inline">Print</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D90832] font-semibold">
              Bag (2)
            </span>
          </div>

          {/* Product Grid */}
          <div className="p-5 sm:p-7 grid grid-cols-2 gap-4 sm:gap-5 flex-1">
            <div className="flex flex-col justify-between space-y-3">
              <div className="relative aspect-[4/4] w-full overflow-hidden border border-[#480B20]/12 bg-[#FAF1E4]">
                <Image
                  src="/images/projects/tunnel-editorial-01.jpg"
                  alt="Editorial storefront featured product"
                  fill
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div className="font-primary text-xs sm:text-sm font-semibold text-[#480B20]">
                    Form 04 Vessel
                  </div>
                  <div className="font-mono text-[10px] text-[#480B20]/55">
                    Stoneware · Matte Cream
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#480B20]">
                  $180
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-3">
              <div className="relative aspect-[4/4] w-full overflow-hidden border border-[#480B20]/12 bg-[#FAF1E4]">
                <Image
                  src="/images/projects/tunnel-editorial-02.jpg"
                  alt="Editorial storefront secondary product"
                  fill
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div className="font-primary text-xs sm:text-sm font-semibold text-[#480B20]">
                    Monograph Edition
                  </div>
                  <div className="font-mono text-[10px] text-[#480B20]/55">
                    Hardcover · Linen Bound
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#480B20]">
                  $65
                </span>
              </div>
            </div>
          </div>

          {/* Considered Checkout Bar */}
          <div className="px-5 sm:px-7 py-3.5 border-t border-[#480B20]/12 bg-[#FFF3DF] flex items-center justify-between">
            <span className="font-primary text-xs sm:text-sm text-[#480B20]/80">
              2 items selected · Free express shipping
            </span>
            <span className="px-4 py-1.5 bg-[#480B20] text-[#FFF3DF] font-mono text-[10px] uppercase tracking-[0.16em]">
              Checkout →
            </span>
          </div>
        </div>
      );

    case 2:
      // 3. Custom Web Applications — Realistic learning / member portal
      return (
        <div className="w-full h-full flex flex-col bg-[#FFFDF9] text-[#480B20]">
          <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-b border-[#480B20]/12 bg-[#FAF1E4]">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#480B20]/60">
              portal.thechessproject.com
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/45">
              3 / 6 · Web Application
            </span>
          </div>

          <div className="grid grid-cols-12 flex-1">
            {/* Application Sidebar */}
            <div className="col-span-4 border-r border-[#480B20]/12 bg-[#FAF1E4]/55 p-4 sm:p-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="font-serif italic text-sm text-[#480B20]">
                  Curriculum
                </div>
                <div className="space-y-1.5">
                  {[
                    { title: "Positional Play", active: true },
                    { title: "Endgame Studies", active: false },
                    { title: "Annotated Games", active: false },
                    { title: "Coach Review", active: false },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className={cn(
                        "px-2.5 py-2 font-primary text-xs border-l-2 transition-colors",
                        item.active
                          ? "border-l-[#D90832] bg-[#FFFDF9] font-semibold text-[#480B20]"
                          : "border-l-transparent text-[#480B20]/65",
                      )}
                    >
                      {item.title}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#480B20]/10 font-mono text-[9px] uppercase tracking-[0.14em] text-[#480B20]/55">
                Module 3 of 8
              </div>
            </div>

            {/* Application Main Workspace */}
            <div className="col-span-8 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#D90832]">
                  Active Lesson
                </span>
                <h4 className="font-primary text-base sm:text-lg font-bold text-[#480B20]">
                  Central Control &amp; Pawn Structure
                </h4>
              </div>

              <div className="relative h-40 sm:h-48 w-full overflow-hidden border border-[#480B20]/12">
                <Image
                  src="/images/projects/the-chess-project-cover.png"
                  alt="Custom web application curriculum interface"
                  fill
                  sizes="(max-width: 1024px) 60vw, 340px"
                  className="object-cover"
                />
              </div>

              <div className="divide-y divide-[#480B20]/10 border-t border-[#480B20]/10">
                <div className="py-2.5 flex items-center justify-between text-xs">
                  <span className="font-primary text-[#480B20]/85">
                    1. Video Walkthrough &amp; Board Notes
                  </span>
                  <span className="font-mono text-[10px] text-[#480B20]/55">
                    18 min
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between text-xs">
                  <span className="font-primary text-[#480B20]/85">
                    2. Interactive Variation Explorer
                  </span>
                  <span className="font-mono text-[10px] text-[#D90832]">
                    Open →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 3:
      // 4. Landing Pages & Microsites — Bold editorial campaign landing page
      return (
        <div className="w-full h-full flex flex-col bg-[#FFFDF9] text-[#480B20]">
          <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-b border-[#480B20]/12 bg-[#FAF1E4]">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#480B20]/60">
              summer.chicagoyachts.com
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/45">
              4 / 6 · Campaign Microsite
            </span>
          </div>

          {/* Campaign Hero Image */}
          <div className="relative h-52 sm:h-64 w-full overflow-hidden border-b border-[#480B20]/12">
            <Image
              src="/images/projects/chicago-yachts-lake.png"
              alt="Chicago Yachts campaign landing page hero"
              fill
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover"
            />
          </div>

          {/* Editorial Campaign Lower Band */}
          <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-[#FFF3DF]">
            <div className="space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D90832]">
                Summer Season · Lake Michigan
              </span>
              <h3 className="font-display text-3xl sm:text-4xl leading-[0.94] uppercase text-[#480B20]">
                Private charters, tailored to the hour.
              </h3>
              <p className="font-primary text-xs sm:text-sm text-[#480B20]/75 max-w-md leading-relaxed">
                Dedicated captain, curated routes along the skyline, and
                effortless group booking from one focused page.
              </p>
            </div>

            <div className="pt-5 flex items-center justify-between border-t border-[#480B20]/12 mt-5">
              <span className="px-5 py-2.5 bg-[#D90832] text-[#FFF3DF] font-mono text-[10px] uppercase tracking-[0.16em]">
                Request Availability →
              </span>
              <span className="font-serif italic text-sm text-[#480B20]/70">
                Playpen &amp; River Routes
              </span>
            </div>
          </div>
        </div>
      );

    case 4:
      // 5. Booking & Reservation Systems — Clean scheduling & reservation flow
      return (
        <div className="w-full h-full flex flex-col bg-[#FFFDF9] text-[#480B20]">
          <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-b border-[#480B20]/12 bg-[#FAF1E4]">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#480B20]/60">
              book.chicagoyachts.com
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/45">
              5 / 6 · Reservation Flow
            </span>
          </div>

          <div className="grid grid-cols-12 flex-1">
            {/* Selected Experience Summary */}
            <div className="col-span-12 sm:col-span-5 border-b sm:border-b-0 sm:border-r border-[#480B20]/12 bg-[#FFF3DF]/60 p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="relative h-28 w-full overflow-hidden border border-[#480B20]/12">
                  <Image
                    src="/images/projects/chicago-yachts-river.png"
                    alt="Reservation experience preview"
                    fill
                    sizes="(max-width: 1024px) 80vw, 240px"
                    className="object-cover"
                  />
                </div>
                <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#D90832]">
                  Selected Charter
                </div>
                <div className="font-primary text-sm font-bold text-[#480B20]">
                  Twilight Architectural Cruise
                </div>
                <div className="font-primary text-xs text-[#480B20]/70">
                  3 hours · Up to 12 guests · Navy Pier departure
                </div>
              </div>

              <div className="pt-3 border-t border-[#480B20]/12 flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase text-[#480B20]/55">
                  Deposit
                </span>
                <span className="font-primary text-sm font-bold text-[#480B20]">
                  $450
                </span>
              </div>
            </div>

            {/* Calendar & Time Slots */}
            <div className="col-span-12 sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-primary text-sm font-semibold text-[#480B20]">
                    June 2026
                  </span>
                  <span className="font-mono text-[10px] text-[#480B20]/55">
                    Central Time
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {[
                    { day: "Thu", num: "18", active: false },
                    { day: "Fri", num: "19", active: true },
                    { day: "Sat", num: "20", active: false },
                    { day: "Sun", num: "21", active: false },
                    { day: "Mon", num: "22", active: false },
                  ].map((d) => (
                    <div
                      key={d.num}
                      className={cn(
                        "py-2.5 text-center border",
                        d.active
                          ? "bg-[#480B20] border-[#480B20] text-[#FFF3DF]"
                          : "border-[#480B20]/15 bg-[#FAF1E4]/50 text-[#480B20]",
                      )}
                    >
                      <div className="font-mono text-[9px] uppercase opacity-70">
                        {d.day}
                      </div>
                      <div className="font-primary text-sm font-semibold">
                        {d.num}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#480B20]/55">
                  Available Departures
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {["11:00 AM", "2:30 PM", "6:00 PM"].map((slot, i) => (
                    <div
                      key={slot}
                      className={cn(
                        "py-2 text-center font-mono text-[10px] border",
                        i === 2
                          ? "border-[#D90832] bg-[#D90832]/10 text-[#D90832] font-semibold"
                          : "border-[#480B20]/15 text-[#480B20]/75",
                      )}
                    >
                      {slot}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#480B20]/10 flex items-center justify-between">
                <span className="font-primary text-xs text-[#480B20]/75">
                  Fri 19 June · 6:00 PM
                </span>
                <span className="px-4 py-2 bg-[#D90832] text-[#FFF3DF] font-mono text-[10px] uppercase tracking-[0.14em]">
                  Confirm →
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case 5:
    default:
      // 6. Website Care & Evolution — Before / After evolution comparison
      return (
        <div className="w-full h-full flex flex-col bg-[#FFFDF9] text-[#480B20]">
          <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-b border-[#480B20]/12 bg-[#FAF1E4]">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#480B20]/60">
              Continuous Evolution
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/45">
              6 / 6 · Care &amp; Iteration
            </span>
          </div>

          <div className="grid grid-cols-2 flex-1 divide-x divide-[#480B20]/15">
            {/* Initial Launch */}
            <div className="p-4 sm:p-6 flex flex-col justify-between bg-[#FAF1E4]/45 space-y-4">
              <div className="space-y-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#480B20]/50">
                  Launch Release
                </span>
                <div className="font-primary text-sm font-semibold text-[#480B20]/75">
                  Foundation Layout
                </div>
              </div>

              <div className="relative h-44 sm:h-52 w-full overflow-hidden border border-[#480B20]/12 grayscale opacity-75">
                <Image
                  src="/images/projects/tunnel-editorial-03.jpg"
                  alt="Initial launch layout state"
                  fill
                  sizes="(max-width: 1024px) 45vw, 250px"
                  className="object-cover"
                />
              </div>

              <p className="font-primary text-xs text-[#480B20]/60 leading-relaxed">
                Core pages, initial brand system, and baseline publishing
                workflow.
              </p>
            </div>

            {/* Evolved Edition */}
            <div className="p-4 sm:p-6 flex flex-col justify-between bg-[#FFFDF9] space-y-4">
              <div className="space-y-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#D90832] font-semibold">
                  Current Edition
                </span>
                <div className="font-primary text-sm font-bold text-[#480B20]">
                  Refined &amp; Expanded
                </div>
              </div>

              <div className="relative h-44 sm:h-52 w-full overflow-hidden border border-[#480B20]/18">
                <Image
                  src="/images/projects/tunnel-editorial-04.jpg"
                  alt="Evolved design system and editorial hierarchy"
                  fill
                  sizes="(max-width: 1024px) 45vw, 250px"
                  className="object-cover"
                />
              </div>

              <p className="font-primary text-xs text-[#480B20]/80 leading-relaxed">
                Expanded case studies, seasonal campaign pages, and ongoing
                interface refinements.
              </p>
            </div>
          </div>

          <div className="px-5 sm:px-6 py-3 border-t border-[#480B20]/12 bg-[#FFF3DF] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#480B20]/65">
            <span>Ongoing Maintenance</span>
            <span className="text-[#D90832]">Design &amp; Feature Sprints</span>
          </div>
        </div>
      );
  }
}

export function WebDevCapabilityIndex({
  subtitle,
  deliverables,
}: WebDevCapabilityIndexProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const previewIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;

  return (
    <section
      id="what-we-build"
      className="py-16 sm:py-24 border-b border-ink/10 scroll-mt-24 bg-[#FFF3DF]"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Editorial Header + Interactive Capability Index */}
          <div className="lg:col-span-5">
            <div className="space-y-3 mb-8 sm:mb-10">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-terracotta" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink/65 font-semibold">
                  Web Development / Capabilities
                </span>
              </div>
              <h2 className="font-display uppercase text-4xl sm:text-5xl lg:text-[52px] text-ink tracking-tight leading-[0.95]">
                What we can build.
              </h2>
              <p className="text-base sm:text-lg text-ink/75 leading-relaxed font-primary max-w-xl">
                {subtitle ||
                  "From your first online presence to the platform behind your next big idea, we build digital solutions that make business simpler, experiences better, and possibilities bigger."}
              </p>
            </div>

            {/* Six Vertically Stacked Interactive Capability Rows */}
            <div
              className="border-t border-ink/15"
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {deliverables.map((item, idx) => {
                const isActive = activeIndex === idx;
                const panelId = `webdev-capability-panel-${idx}`;
                const triggerId = `webdev-capability-trigger-${idx}`;

                return (
                  <div
                    key={item.title}
                    className={cn(
                      "border-b border-ink/15 transition-colors duration-200",
                      isActive && "border-l-2 border-l-terracotta pl-4 sm:pl-5",
                    )}
                    onMouseEnter={() => setHoveredIndex(idx)}
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF3DF] transition-transform duration-200",
                        !isActive &&
                          !prefersReducedMotion &&
                          "hover:translate-x-1",
                      )}
                    >
                      <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                        <span
                          className={cn(
                            "font-mono text-xs sm:text-sm tabular-nums font-semibold shrink-0 transition-colors",
                            isActive
                              ? "text-terracotta"
                              : "text-ink/40 group-hover:text-terracotta",
                          )}
                        >
                          {idx + 1}
                        </span>
                        <span
                          className={cn(
                            "font-primary font-semibold text-lg sm:text-xl tracking-tight transition-colors",
                            isActive
                              ? "text-terracotta"
                              : "text-ink group-hover:text-terracotta",
                          )}
                        >
                          {item.title}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "font-mono text-lg leading-none shrink-0 w-6 h-6 flex items-center justify-center transition-colors",
                          isActive
                            ? "text-terracotta"
                            : "text-ink/45 group-hover:text-terracotta",
                        )}
                      >
                        {isActive ? "−" : "+"}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: "auto", opacity: 1 }
                          }
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 pl-8 sm:pl-9 pr-4 text-sm sm:text-base text-ink/78 leading-relaxed font-primary">
                            {item.description}
                          </p>

                          {/* Mobile inline visual beneath active accordion content */}
                          <div className="lg:hidden mb-5 border border-[#480B20]/15 overflow-hidden">
                            <CapabilityShowcase index={idx} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN (Desktop): Large Editorial Design Canvas */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24">
            <div className="border border-[#480B20]/18 bg-[#FFFDF9] overflow-hidden min-h-[520px] flex">
              <AnimatePresence mode="wait">
                <motion.div
                  key={previewIndex}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, clipPath: "inset(0% 0% 6% 0%)" }
                  }
                  animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, clipPath: "inset(6% 0% 0% 0%)" }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.26,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="w-full flex-1 flex"
                >
                  <CapabilityShowcase index={previewIndex} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
