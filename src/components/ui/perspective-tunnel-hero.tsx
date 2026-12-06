"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useScroll,
  MotionValue,
} from "framer-motion";

export interface TunnelProjectItem {
  src: string;
  title: string;
  category?: string;
  href?: string;
}

const DEFAULT_ITEMS: TunnelProjectItem[] = [
  { src: "/images/projects/the-chess-project-cover.png", title: "The Chess Project", category: "EDTECH PLATFORM", href: "/work/the-chess-project" },
  { src: "/images/projects/tunnel-editorial-01.jpg", title: "Chroma Study I", category: "ART DIRECTION" },
  { src: "/images/projects/meraki-designs-cover.webp", title: "Meraki Designs", category: "ARCHITECTURE", href: "/work/meraki-designs" },
  { src: "/images/projects/tunnel-editorial-02.jpg", title: "Spatial Pavilion", category: "DIGITAL SPACE" },
  { src: "/images/projects/chicago-yachts-cover.png", title: "Chicago Yachts", category: "BOOKING ENGINE", href: "/work/chicago-yachts" },
  { src: "/images/projects/tunnel-editorial-03.jpg", title: "Kinetic Object", category: "PRODUCT CRAFT" },
  { src: "/images/projects/payzero-cover.png", title: "Payzero", category: "CLEAN ENERGY", href: "/work/payzero" },
  { src: "/images/projects/tunnel-editorial-04.jpg", title: "Liquid Form IV", category: "VISUAL IDENTITY" },
  { src: "/images/projects/chicago-yachts-lake.png", title: "Lakefront Charter", category: "HOSPITALITY", href: "/work/chicago-yachts" },
];

interface TunnelCardData {
  item: TunnelProjectItem;
  angleCos: number;
  angleSin: number;
  radiusFactorX: number;
  radiusFactorY: number;
  rotationZ: number;
  index: number;
}

const SPRING_CONFIG = { stiffness: 60, damping: 25, mass: 0.5 };

interface StageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

function useCameraParallax(enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);

  return { x, y };
}

interface TunnelCardProps {
  card: TunnelCardData;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  total: number;
  stage: StageDimensions;
}

function TunnelCard({ card, progress, pointer, total, stage }: TunnelCardProps) {
  const staggerSpan = 0.55;
  const start = (card.index / total) * (1 - staggerSpan);
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const farZ = stage.isMobile ? -1150 : -1650;
  const nearZ = stage.isMobile ? 320 : 480;
  const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

  const opacity = useTransform(localProgress, [0, 0.16, 0.84, 0.98], [0, 1, 1, 0]);

  const cardWidth = stage.isMobile
    ? Math.max(145, Math.min(195, stage.width * 0.42))
    : Math.max(200, Math.min(290, stage.width * 0.19));

  const baseX = card.angleCos * (stage.width * card.radiusFactorX);
  const baseY = card.angleSin * (stage.height * card.radiusFactorY);
  const panStrength = stage.isMobile ? 16 : 42;

  const transform = useTransform(
    [z, pointer.x, pointer.y],
    ([currZ, px, py]: number[]) => {
      const offsetX = baseX - px * panStrength;
      const offsetY = baseY - py * panStrength;
      return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
    }
  );

  const cardContent = (
    <div className="group relative h-full w-full overflow-hidden rounded-2xl bg-[#FFF3DF] shadow-[0_24px_60px_rgba(72, 11, 32,0.24)] ring-1 ring-[#480B20]/20 transition-all duration-500 hover:ring-2 hover:ring-[#480B20] hover:shadow-[0_28px_75px_rgba(72, 11, 32,0.34)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={card.item.src}
        alt={card.item.title}
        draggable={false}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#480B20]/90 via-[#480B20]/15 to-transparent flex items-end justify-between gap-2 p-4 sm:p-5">
        <div>
          {card.item.category && (
            <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#FFF3DF] mb-1">
              {card.item.category}
            </span>
          )}
          <span className="font-display text-base sm:text-lg uppercase tracking-wide text-[#FFF3DF] drop-shadow-md">
            {card.item.title}
          </span>
        </div>
        {card.item.href && (
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF3DF] text-[#480B20] transition-transform duration-300 group-hover:scale-110">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </div>
  );

  return (
    <motion.div
      style={{
        width: cardWidth,
        transform,
        opacity,
        zIndex: card.index + 1,
      }}
      className="pointer-events-auto absolute left-1/2 top-1/2 aspect-[4/5] will-change-transform select-none"
    >
      {card.item.href ? (
        <Link href={card.item.href} className="block h-full w-full cursor-pointer">
          {cardContent}
        </Link>
      ) : (
        cardContent
      )}
    </motion.div>
  );
}

export interface PerspectiveTunnelHeroProps {
  items?: TunnelProjectItem[];
  eyebrow?: string;
  headlineTop?: string;
  headlineAccent?: string;
  subtitle?: string;
}

/**
 * Scroll-driven 3D Z-space perspective tunnel showcase for the Oddlyyy Work page.
 * Styled in Tidal (#FFF3DF), Gallery (#FFFFFF), Lavender Rose (#FFC19D), and Mulberry Wood (#480B20).
 */
export default function PerspectiveTunnelHero({
  items = DEFAULT_ITEMS,
  eyebrow = "",
  headlineTop = "IDEAS MADE",
  headlineAccent = "real.",
  subtitle = "Scroll to fly through our flagship platforms, brand systems, and spatial digital builds.",
}: PerspectiveTunnelHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const [stage, setStage] = useState<StageDimensions>({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const tunnelCards: TunnelCardData[] = React.useMemo(
    () =>
      items.map((item, i) => {
        const goldenAngle = i * 137.5 * (Math.PI / 180);
        const radiusFactorX = 0.27 + (i % 3) * 0.075;
        const radiusFactorY = 0.24 + (i % 2) * 0.085;
        return {
          item,
          angleCos: Math.cos(goldenAngle),
          angleSin: Math.sin(goldenAngle),
          radiusFactorX,
          radiusFactorY,
          rotationZ: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 1.8),
          index: i,
        };
      }),
    [items]
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.0001,
  });

  const tunnelProgress = useTransform(smoothProgress, [0, 1], [0.12, 1]);

  const pointer = useCameraParallax(!reduce);

  const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.88, 1, 1.24]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.1, 0.85, 1], [1, 1, 1, 0.15]);
  const promptOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0]);

  if (reduce) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#480B20]">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-6xl uppercase tracking-[-0.02em] text-[#480B20] sm:text-7xl">
            {headlineTop}{" "}
            <span className="inline-block rounded-full bg-[#D90832] px-5 py-0.5 font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#FFF3DF]">
              {headlineAccent}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#480B20]/80">
            {subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="aspect-[4/5] overflow-hidden rounded-2xl border border-[#480B20]/20 bg-[#FFF3DF]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.title} className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Oddlyyy 3D Work Showcase Tunnel"
      className="relative h-[320vh] w-full bg-transparent"
    >
      <div
        className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(255, 243, 223,0.75)_0%,rgba(255, 243, 223,0.92)_62%,rgba(255, 193, 157,0.35)_100%)] text-[#480B20] select-none"
        style={{
          perspective: stage.isMobile ? "900px" : "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Architectural Dot Grid & Soft Lavender Rose Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: "radial-gradient(rgba(72, 11, 32,0.22) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(ellipse 72% 72% at 50% 50%, #000 55%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255, 193, 157,0.28)_0%,transparent_65%)]"
        />

        {/* Depth Ring Guides */}
        <div className="pointer-events-none absolute h-[48vmin] w-[48vmin] rounded-full border border-[#480B20]/15" />
        <div className="pointer-events-none absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed border-[#480B20]/20" />

        {/* Central Anchor Typography */}
        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="pointer-events-none relative z-10 flex max-w-2xl flex-col items-center px-6 text-center"
        >
          {eyebrow ? (
            <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.34em] text-[#480B20]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-display text-6xl uppercase tracking-[-0.02em] leading-[0.9] text-[#480B20] sm:text-7xl md:text-8xl">
            {headlineTop}{" "}
            <span className="mt-2 inline-block rounded-full bg-[#D90832] px-6 py-0.5 font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#FFF3DF] shadow-[0_12px_32px_rgba(72, 11, 32,0.22)]">
              {headlineAccent}
            </span>
          </h1>
          <p className="mt-5 max-w-[40ch] text-sm font-medium leading-relaxed text-[#480B20]/80 sm:text-base">
            {subtitle}
          </p>
        </motion.div>

        {/* Scroll Prompt */}
        <motion.div
          style={{ opacity: promptOpacity }}
          className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[#480B20]"
        >
          <span>Scroll to Explore</span>
          <div className="h-6 w-px bg-gradient-to-b from-[#480B20] to-transparent" />
        </motion.div>

        {/* 3D Z-Space Plane */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {tunnelCards.map((card) => (
            <TunnelCard
              key={`${card.item.title}-${card.index}`}
              card={card}
              progress={tunnelProgress}
              pointer={pointer}
              total={tunnelCards.length}
              stage={stage}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

