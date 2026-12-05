"use client";

import React from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

interface CardProps {
  number: string;
  title: string;
  description: string;
  colorTheme?: "gallery" | "tidal" | "lavender";
  className?: string;
  rotate?: string;
  colors?: {
    bg: string;
    text: string;
    border: string;
  };
}

const Pin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z" />
  </svg>
);

const Card = ({
  number,
  title,
  description,
  colorTheme = "gallery",
  className = "",
  rotate = "",
  colors: customColors,
}: CardProps) => {
  const defaultBgColors = {
    gallery: "bg-[#EFEFEF]",
    tidal: "bg-[#E8F9A2]/60",
    lavender: "bg-[#EAA2E5]/30",
  };
  const defaultTextColors = {
    gallery: "text-[#5F0032]",
    tidal: "text-[#5F0032]",
    lavender: "text-[#5F0032]",
  };
  const defaultBorderColors = {
    gallery: "border-[#5F0032]/15",
    tidal: "border-[#5F0032]/20",
    lavender: "border-[#5F0032]/20",
  };

  const bgColor = customColors?.bg || defaultBgColors[colorTheme];
  const textColor = customColors?.text || defaultTextColors[colorTheme];
  const borderColor = customColors?.border || defaultBorderColors[colorTheme];

  return (
    <div
      className={`relative w-full md:w-[310px] lg:w-[330px] transition-transform duration-300 md:hover:z-30 md:hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 ${rotate} ${className}`}
    >
      <div className="rounded-[24px] border border-[#5F0032]/15 bg-white p-2.5 shadow-[0_16px_38px_-10px_rgba(95,0,50,0.14)]">
        <Pin className={`mx-auto mb-4 h-7 w-7 ${textColor}`} />
        <div
          className={`${bgColor} border ${borderColor} relative flex h-full flex-col overflow-hidden rounded-[16px] p-5`}
        >
          <span
            className={`${textColor} mb-3 font-serif text-4xl italic leading-none`}
          >
            {number}
          </span>
          <h3 className="mb-2.5 font-display text-[26px] uppercase leading-[1.02] tracking-[-0.015em] text-[#5F0032]">
            {title}
          </h3>
          <p className="font-primary text-[15px] leading-[1.58] text-[#240012]/90">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export interface Step {
  title: string;
  description: string;
  colorTheme?: "gallery" | "tidal" | "lavender";
  colors?: {
    bg: string;
    text: string;
    border: string;
  };
}

export interface StepPosition {
  className?: string;
  rotate?: string;
}

export interface HowItWorksProps {
  features?: Step[];
  className?: string;
  stepPositions?: StepPosition[];
}

const DEFAULT_CARD_POSITIONS: StepPosition[] = [
  {
    className: "md:absolute md:top-0 md:left-[4%] lg:left-[10%]",
    rotate: "md:rotate-[4deg]",
  },
  {
    className: "md:absolute md:top-[110px] md:right-[4%] lg:right-[10%]",
    rotate: "md:-rotate-[4deg]",
  },
  {
    className: "md:absolute md:top-[440px] md:left-[4%] lg:left-[10%]",
    rotate: "md:rotate-[3deg]",
  },
  {
    className: "md:absolute md:top-[550px] md:right-[4%] lg:right-[10%]",
    rotate: "md:-rotate-[4deg]",
  },
  {
    className: "md:absolute md:top-[880px] md:left-[4%] lg:left-[10%]",
    rotate: "md:rotate-[3deg]",
  },
];

const THEME_CYCLE: Array<"gallery" | "tidal" | "lavender"> = [
  "gallery",
  "tidal",
  "lavender",
  "gallery",
];

export default function HowItWorks({
  features,
  className = "",
  stepPositions,
}: HowItWorksProps) {
  const prefersReduced = !!useReducedMotion();
  const data = features && features.length > 0 ? features : [];
  const positions = stepPositions || DEFAULT_CARD_POSITIONS;

  if (data.length === 0) return null;

  let height = 980;
  if (data.length === 1) height = 400;
  else if (data.length === 2) height = 490;
  else if (data.length === 3) height = 840;
  else if (data.length === 4) height = 980;
  else height = 1280;

  return (
    <LazyMotion features={domAnimation}>
      <div
        className={`relative overflow-hidden rounded-[28px] border border-[#5F0032]/15 bg-[#EFEFEF]/70 px-5 py-10 sm:px-8 md:py-16 ${className}`}
      >
        {/* Subtle notebook rule texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "linear-gradient(#5F0032 1px, transparent 1px)",
            backgroundSize: "100% 32px",
            marginTop: "4px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl">
          <div
            className="relative mx-auto flex h-auto w-full max-w-[1000px] flex-col space-y-6 md:block md:h-[var(--md-height)] md:space-y-0"
            style={{ "--md-height": `${height}px` } as React.CSSProperties}
          >
            {data.length > 1 && (
              <svg
                className="pointer-events-none absolute top-0 left-0 z-0 hidden h-full w-full md:block"
                viewBox={`0 0 1000 ${height}`}
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {(() => {
                  const pathD = data.reduce((acc, _, index) => {
                    if (index >= data.length - 1) return acc;
                    if (index === 0)
                      return "M 280 150 C 480 150, 540 260, 710 260"; // 1 -> 2
                    if (index === 1)
                      return acc + " C 850 260, 520 390, 290 540"; // 2 -> 3
                    if (index === 2)
                      return acc + " C 290 650, 540 700, 730 700"; // 3 -> 4
                    if (index === 3)
                      return acc + " C 900 700, 520 820, 290 940"; // 4 -> 5
                    return acc;
                  }, "");
                  return (
                    <m.path
                      d={pathD}
                      stroke="#5F0032"
                      strokeOpacity="0.35"
                      strokeWidth="2"
                      strokeDasharray="8 6"
                      fill="none"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      initial={{ strokeDashoffset: 0 }}
                      animate={
                        prefersReduced ? undefined : { strokeDashoffset: -140 }
                      }
                      transition={
                        prefersReduced
                          ? undefined
                          : { duration: 3, repeat: Infinity, ease: "linear" }
                      }
                    />
                  );
                })()}
              </svg>
            )}

            {data.map((step, index) => {
              const position = positions[index % positions.length];

              return (
                <Card
                  key={step.title}
                  number={`0${index + 1}`}
                  title={step.title}
                  description={step.description}
                  colorTheme={
                    step.colorTheme || THEME_CYCLE[index % THEME_CYCLE.length]
                  }
                  colors={step.colors}
                  rotate={position.rotate}
                  className={position.className}
                />
              );
            })}
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}

