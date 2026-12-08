"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export interface CoverflowSlide {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  href?: string;
  meta?: { label: string; value: string }[];
}

export interface CoverflowCarouselProps {
  slides: CoverflowSlide[];
  /** Degrees the first neighbour tilts. */
  rotate?: number;
  /** How far the first neighbour recedes, as a fraction of card width. */
  depth?: number;
  /** Viewer distance as a multiple of card width — smaller is a wider lens. */
  perspective?: number;
  /** Exponent on distance. Below 1 the rake eases off as cards travel out. */
  falloff?: number;
  /** Opacity lost per step from the centre. */
  fade?: number;
  /** Any CSS length. Everything else is derived from it, so the rake scales. */
  cardWidth?: string;
  /** Space between cards, as a fraction of card width. */
  gap?: number;
  loop?: boolean;
  showCaption?: boolean;
  showPagination?: boolean;
  showNavigation?: boolean;
  /** Names the carousel for assistive tech. */
  label?: string;
  className?: string;
  cardClassName?: string;
}

export function CoverflowCarousel({
  slides,
  rotate = 44,
  depth = 0.6,
  perspective = 3,
  falloff = 0.56,
  fade = 0.1,
  cardWidth = "clamp(148px, 22vw, 260px)",
  gap = 0.05,
  loop = true,
  showCaption = false,
  showPagination = false,
  showNavigation = false,
  label = "Cover carousel",
  className,
  cardClassName,
}: CoverflowCarouselProps) {
  const count = slides.length;

  const frameRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);
  const didDragRef = React.useRef(false);
  /** Fractional card index at the centre. The single source of truth. */
  const posRef = React.useRef(0);
  /** Where the current settle is headed. Stepping off `pos` instead would
      swallow a keypress that lands mid-flight, before the round-off moves. */
  const targetRef = React.useRef(0);
  const widthRef = React.useRef(0);
  const rafRef = React.useRef<number | null>(null);
  const dragRef = React.useRef<{
    id: number;
    x: number;
    pos: number;
    v: number;
    t: number;
    moved: boolean;
  } | null>(null);

  const [selected, setSelected] = React.useState(0);

  /** Nearest whole card, folded back into 0..count-1. */
  const indexAt = React.useCallback(
    (pos: number) => ((Math.round(pos) % count) + count) % count,
    [count],
  );

  // Paint straight to the DOM. Sixty state updates a second would re-render
  // every card for numbers React never needs to see.
  const paint = React.useCallback(() => {
    const width = widthRef.current;
    if (!width) return;
    const pitch = width * (1 + gap);
    const pos = posRef.current;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      // Fold the distance into the shorter way round the ring. This is the
      // whole looping mechanism — no cloned nodes, no shuffling the DOM.
      let offset = index - pos;
      if (loop) {
        offset = ((offset % count) + count) % count;
        if (offset > count / 2) offset -= count;
      }

      const distance = Math.abs(offset);
      const ramp = Math.pow(distance, falloff);
      const tilt = Math.min(rotate * ramp, 82) * Math.sign(offset);

      card.style.transform =
        `translateX(calc(-50% + ${offset * pitch}px)) ` +
        `translateZ(${-depth * width * ramp}px) rotateY(${-tilt}deg)`;

      const edge = loop ? Math.min(1, Math.max(0, count / 2 - distance)) : 1;
      const computedOpacity = Math.max(0, 1 - fade * distance) * edge;
      card.style.opacity = String(computedOpacity);
      card.style.pointerEvents = computedOpacity === 0 ? "none" : "auto";
      card.style.zIndex = String(100 - Math.round(distance));
    });
  }, [count, depth, fade, falloff, gap, loop, rotate]);

  const settle = React.useCallback(
    (target: number) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      targetRef.current = target;
      setSelected(indexAt(target));

      const step = () => {
        const remaining = target - posRef.current;
        if (Math.abs(remaining) < 0.0004) {
          posRef.current = target;
          paint();
          rafRef.current = null;
          return;
        }
        posRef.current += remaining * 0.16;
        paint();
        rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [indexAt, paint],
  );

  const clamp = React.useCallback(
    (pos: number) => (loop ? pos : Math.max(0, Math.min(count - 1, pos))),
    [count, loop],
  );

  const goTo = React.useCallback(
    (index: number) => {
      const target = loop
        ? index + Math.round((targetRef.current - index) / count) * count
        : index;
      settle(clamp(target));
    },
    [clamp, count, loop, settle],
  );

  const nudge = React.useCallback(
    (by: number) => settle(clamp(Math.round(targetRef.current) + by)),
    [clamp, settle],
  );

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    didDragRef.current = false;
    targetRef.current = posRef.current;
    dragRef.current = {
      id: event.pointerId,
      x: event.clientX,
      pos: posRef.current,
      v: 0,
      t: performance.now(),
      moved: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;

    const pitch = widthRef.current * (1 + gap);
    if (!pitch) return;

    if (!drag.moved && Math.abs(event.clientX - drag.x) > 5) {
      drag.moved = true;
      didDragRef.current = true;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    }
    if (!drag.moved) return;

    const now = performance.now();
    const previous = posRef.current;
    posRef.current = clamp(drag.pos - (event.clientX - drag.x) / pitch);
    drag.v = ((posRef.current - previous) / Math.max(now - drag.t, 1)) * 1000;
    drag.t = now;

    const index = indexAt(posRef.current);
    if (index !== selected) setSelected(index);
    paint();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved && event.currentTarget.hasPointerCapture(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if already released
      }
    }
    dragRef.current = null;
    if (!drag.moved) return;
    const carried = Math.max(-2, Math.min(2, drag.v * 0.18));
    settle(clamp(Math.round(posRef.current + carried)));
  };

  useIsoLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const measure = () => {
      const card = cardRefs.current[0];
      if (!card) return;
      widthRef.current = card.offsetWidth;
      paint();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [paint]);

  React.useEffect(
    () => () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  const active = slides[selected];

  return (
    <div
      className={cn("w-full", className)}
      style={{ ["--cf-card" as string]: cardWidth }}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="relative">
        <div
          ref={frameRef}
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              nudge(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              nudge(1);
            }
          }}
          className="pointer-events-none cursor-grab overflow-hidden py-3 lg:py-4 outline-none ring-[#D90832] focus-visible:ring-2 active:cursor-grabbing"
          style={{
            perspective: `calc(var(--cf-card) * ${perspective})`,
            touchAction: "pan-y",
          }}
        >
          <div
            className="relative select-none"
            style={{
              height: "calc(var(--cf-card) * 0.625)",
              transformStyle: "preserve-3d",
            }}
          >
            {slides.map((slide, index) => {
              const cardContent = (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={slide.src}
                  alt={slide.alt}
                  draggable={false}
                  className="h-full w-full select-none object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                />
              );

              const sharedCardClass = cn(
                "group absolute left-1/2 top-0 aspect-[16/10] overflow-hidden rounded-2xl border border-[#480B20]/15 bg-[#FFF3DF] shadow-[0_24px_60px_-15px_rgba(72,11,32,0.22)] will-change-transform",
                slide.href &&
                  "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90832] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF3DF]",
                cardClassName,
              );

              if (slide.href) {
                return (
                  <Link
                    key={index}
                    href={slide.href}
                    ref={(node) => {
                      cardRefs.current[index] = node;
                    }}
                    aria-label={`Open ${slide.title ?? slide.alt} case study`}
                    onClick={(event) => {
                      if (didDragRef.current) {
                        event.preventDefault();
                        didDragRef.current = false;
                      }
                    }}
                    className={sharedCardClass}
                    style={{ width: "var(--cf-card)" }}
                  >
                    {cardContent}
                  </Link>
                );
              }

              return (
                <div
                  key={index}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}`}
                  className={sharedCardClass}
                  style={{ width: "var(--cf-card)" }}
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>

        {showNavigation && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => nudge(-1)}
              className="absolute left-3 top-1/2 z-[200] -translate-y-1/2 rounded-full border border-[#480B20]/18 bg-[#FFF3DF]/85 p-2.5 text-[#480B20] backdrop-blur transition hover:border-[#D90832] hover:bg-[#D90832] hover:text-[#FFF3DF]"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => nudge(1)}
              className="absolute right-3 top-1/2 z-[200] -translate-y-1/2 rounded-full border border-[#480B20]/18 bg-[#FFF3DF]/85 p-2.5 text-[#480B20] backdrop-blur transition hover:border-[#D90832] hover:bg-[#D90832] hover:text-[#FFF3DF]"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      {showCaption && active?.title && (
        active.href ? (
          <Link
            key={selected}
            href={active.href}
            aria-label={`Open ${active.title} case study`}
            className="group mx-auto mt-0.5 flex w-fit cursor-pointer flex-col items-center rounded-2xl px-6 py-1.5 text-center duration-300 animate-in fade-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D90832] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF3DF]"
          >
            <p className="font-display text-xl uppercase leading-tight tracking-tight text-[#480B20] transition-colors duration-300 group-hover:text-[#D90832] sm:text-[1.65rem]">
              {active.title}
            </p>
            {active.subtitle && (
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D90832]">
                {active.subtitle}
              </p>
            )}
            {active.meta && active.meta.length > 0 && (
              <dl className="mt-2 w-full max-w-[260px] divide-y divide-[#480B20]/12 border-y border-[#480B20]/12 text-[12px]">
                {active.meta.map((row) => (
                  <div key={row.label} className="flex justify-between py-1">
                    <dt className="text-[#480B20]/80">{row.label}</dt>
                    <dd className="font-medium text-[#480B20]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <span className="relative mt-2.5 inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-[#480B20]/20 bg-[#FFF3DF]/75 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#480B20] shadow-[0_0_6px_rgba(72,11,32,0.04),0_4px_12px_rgba(72,11,32,0.10),inset_3px_3px_0.5px_-3px_rgba(255,243,223,0.9),inset_-3px_-3px_0.5px_-3px_rgba(255,243,223,0.85),inset_0_0_6px_4px_rgba(255,243,223,0.14)] backdrop-blur-md transition-[transform,background-color,border-color,color] duration-300 group-hover:scale-[1.04] group-hover:border-[#D90832] group-hover:bg-[#D90832]/90 group-hover:text-[#FFF3DF]">
              <span>Open Case Study</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>
        ) : (
          <div
            key={selected}
            className="mt-0.5 flex flex-col items-center px-6 text-center duration-300 animate-in fade-in"
          >
            <p className="font-display text-xl uppercase leading-tight tracking-tight text-[#480B20] sm:text-[1.65rem]">
              {active.title}
            </p>
            {active.subtitle && (
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D90832]">
                {active.subtitle}
              </p>
            )}
            {active.meta && active.meta.length > 0 && (
              <dl className="mt-2 w-full max-w-[260px] divide-y divide-[#480B20]/12 border-y border-[#480B20]/12 text-[12px]">
                {active.meta.map((row) => (
                  <div key={row.label} className="flex justify-between py-1">
                    <dt className="text-[#480B20]/80">{row.label}</dt>
                    <dd className="font-medium text-[#480B20]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )
      )}

      {showPagination && (
        <div className="mt-2.5 flex items-center justify-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === selected}
              onClick={() => goTo(index)}
              className={cn(
                "size-2 rounded-full transition-all",
                index === selected
                  ? "w-5 bg-[#D90832] opacity-100"
                  : "bg-[#480B20] opacity-25 hover:opacity-55",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

