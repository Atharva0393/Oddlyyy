"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import ShinyButton from "@/components/ui/shiny-button";

export type CtaVariant = "primary" | "inline" | "service";
export type CtaSurface = "gallery" | "tidal";

export type FinalCtaBannerProps = {
  variant?: CtaVariant;
  surface?: CtaSurface;
  eyebrow?: string;
  heading?: ReactNode;
  headingId?: string;
  body?: string | null;
  detail?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Retained for backwards compatibility; no longer renders dark stripes. */
  gradientColors?: string[];
  className?: string;
};

/**
 * Unified Oddlyyy CTA system with three refined variants:
 * - "primary": Spacious Gallery/Tidal closing banner with Mulberry Wood typography.
 * - "inline": Compact horizontal continuation block between content sections.
 * - "service": Editorial two-column service-contextual CTA.
 */
export default function FinalCtaBanner({
  variant = "primary",
  surface = "gallery",
  heading = "Have something interesting in mind?",
  headingId = "final-cta-heading",
  body = "Tell us what you're building, what needs fixing, or where you want to go next. We'll take it from there.",
  primaryLabel = "Start a project",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  className = "",
}: FinalCtaBannerProps) {
  const surfaceBg =
    surface === "tidal"
      ? "bg-[#E8F9A2] border-[#5F0032]/20"
      : "bg-[#EFEFEF] border-[#5F0032]/15";

  if (variant === "inline") {
    return (
      <section
        className={`mx-auto max-w-[1440px] ${className}`}
        aria-labelledby={headingId}
      >
        <div
          className={`flex flex-col justify-between gap-4 rounded-2xl border px-6 py-6 sm:flex-row sm:items-center sm:px-8 sm:py-7 ${surfaceBg} text-[#240012]`}
        >
          <div className="max-w-2xl">
            <h2
              id={headingId}
              className="font-display text-[clamp(1.75rem,3vw,2.35rem)] uppercase tracking-[-0.015em] leading-[0.98] text-[#5F0032]"
            >
              {heading}
            </h2>
            {body && (
              <p className="mt-2 font-primary text-[15px] leading-[1.6] text-[#240012]/85 sm:text-[16px]">
                {body}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <ShinyButton href={primaryHref} variant="blue" size="sm">
              <span>{primaryLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-[#E8F9A2]" aria-hidden="true" />
            </ShinyButton>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "service") {
    return (
      <section
        className={`mx-auto max-w-[1440px] ${className}`}
        aria-labelledby={headingId}
      >
        <div
          className={`rounded-[28px] border px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16 shadow-[0_18px_50px_rgba(95,0,50,0.08)] ${surfaceBg} text-[#240012]`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2
                id={headingId}
                className="font-display text-[clamp(2.25rem,4vw,3.5rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#5F0032]"
              >
                {heading}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#5F0032]/15 lg:pl-10">
              {body && (
                <p className="font-primary text-[17px] leading-[1.6] text-[#240012]/90 sm:text-[18px]">
                  {body}
                </p>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ShinyButton href={primaryHref} variant="blue" size="md">
                  <span>{primaryLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#E8F9A2]" aria-hidden="true" />
                </ShinyButton>
                {secondaryLabel && secondaryHref && (
                  <ShinyButton href={secondaryHref} variant="cream" size="md">
                    <span>{secondaryLabel}</span>
                  </ShinyButton>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Variant A: Primary Closing CTA
  return (
    <section
      className={`mx-auto max-w-[1440px] ${className}`}
      aria-labelledby={headingId}
    >
      <div
        className={`relative overflow-hidden rounded-[28px] md:rounded-[36px] border px-6 py-14 text-center sm:px-12 sm:py-18 lg:px-16 lg:py-22 shadow-[0_20px_60px_rgba(95,0,50,0.08)] ${surfaceBg} text-[#240012]`}
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <h2
            id={headingId}
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#5F0032]"
          >
            {heading}
          </h2>

          {body && (
            <p className="mt-5 max-w-xl font-primary text-[17px] leading-[1.6] text-[#240012]/90 sm:text-[19px]">
              {body}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ShinyButton href={primaryHref} variant="blue" size="lg">
              <span>{primaryLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-[#E8F9A2]" aria-hidden="true" />
            </ShinyButton>
            {secondaryLabel && secondaryHref && (
              <ShinyButton href={secondaryHref} variant="cream" size="lg">
                <span>{secondaryLabel}</span>
              </ShinyButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
