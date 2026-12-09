"use client";

// A portfolio / services index built as a 3D wheel you turn.
//
// At rest the items sit in a ring around a title, each card tangent to the
// circle. The first notch of scroll blows the ring open into a vertical drum:
// the card at the front lies flat and full size, the ones above and below
// rotate away into hard perspective and run off the top and bottom of the
// frame. Keep turning and the drum carries the next piece round to the front.
//
// The whole thing is one number - `turn` - read by a single rAF pass that writes
// transforms straight to the DOM. 0 is the ring, 1 is the drum with item 0 at
// the front, and every whole number after that is one more item turned past.
import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

export interface WorksWheelItem {
  /** Item name. Shown beside the front card and in the index. */
  title: string;
  /** Optional cover art. Any src an <img> takes. */
  image?: string;
  /** Where the card links to. Omit for a wheel that only browses. */
  href?: string;
  /** Optional index number (e.g. "01"). */
  index?: string;
  /** Optional short italic tagline for service cards. */
  tagline?: string;
  /** Optional short summary for service cards. */
  description?: string;
  /** Optional highlight pills for service cards. */
  highlights?: string[];
  /** Optional card surface theme. */
  tone?: "blue" | "cream" | "lavender" | "dark";
  /** Optional accent glow hex color for dark gradient cards. */
  glowColor?: string;
  /** Left-side benefit-led headline shown beside the front card in drum mode. */
  introHeadline?: string;
  /** Left-side client problem/value paragraph shown beside the front card in drum mode. */
  introDescription?: string;
  /** Left section label above capabilities (e.g. "WHAT WE BUILD"). */
  sectionLabel?: string;
  /** Right label above capabilities (e.g. "CORE CAPABILITIES"). */
  capabilitiesLabel?: string;
  /** Per-card CTA label (e.g. "EXPLORE WEB & DIGITAL"). */
  ctaLabel?: string;
}

export interface WorksWheelProps
  extends Omit<React.ComponentPropsWithoutRef<"section">, "children"> {
  items: WorksWheelItem[];
  /** Sits in the middle of the ring. @default "Works '26" */
  label?: string;
  /** Label on the card's hover affordance. Omit to drop it. @default "View" */
  action?: string;
  /** Optional hint displayed at the bottom-left of the stage. */
  hint?: string;
  /** Optional external turn target (0..items.length) driven by ScrollTrigger. */
  externalTurnRef?: React.MutableRefObject<number | null>;
  /** Disable the internal wheel listener when page-level ScrollTrigger drives the wheel. */
  disableWheel?: boolean;
}

const CARD_H = 0.62;
const CARD_MAX_W = 0.39;
const CARD_ABS_MAX_W = 500;
const CARD_RATIO = 1.24;
const STEP = 40;
const DRUM = 2.22;
const LENS = 2.7;
const RING_R = 1.14;
const BOW = 1.82;
const TITLE = 0.105;
const INDEX = 0.042;
const CULL = 1.6;

const WHEEL_UNITS = 900;
const DRAG_UNITS = 420;
const SETTLE = 140;
const EASE = 0.12;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Stage = { w: number; h: number };

const rad = (deg: number) => (deg * Math.PI) / 180;

const bowAt = (drumDeg: number, bow: number) =>
  -bow * (1 - Math.cos(rad(drumDeg)));

function place(
  ringDeg: number,
  drumDeg: number,
  ringR: number,
  drumR: number,
  bow: number,
  m: number,
) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export function WorksWheel({
  items,
  label = "Works '26",
  action = "View",
  hint = "Scroll, drag, or select an index",
  externalTurnRef,
  disableWheel = false,
  className,
  ...props
}: WorksWheelProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);
  const labelRef = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLDivElement>(null);

  const turn = React.useRef(0);
  const target = React.useRef(0);
  const [active, setActive] = React.useState(0);
  const [stage, setStage] = React.useState<Stage>({ w: 0, h: 0 });

  const count = items.length;
  const last = Math.max(count - 1, 0);

  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const metrics = React.useMemo(() => {
    const { w, h } = stage;
    const cardW = Math.min(CARD_ABS_MAX_W, h * CARD_H * CARD_RATIO, w * CARD_MAX_W);
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    const ringR = cardH * RING_R;
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1)
      : 1;
    const rightOffset = w * 0.24;
    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      rightOffset,
      bow: cardH * BOW,
      depth: cardH * LENS,
      title: Math.max(18, cardH * TITLE),
      index: Math.max(11, cardH * INDEX),
    };
  }, [stage, count]);

  React.useEffect(() => {
    if (!stage.h) return;
    let frame = 0;
    const { ringR, ringScale, drumR, bow, rightOffset } = metrics;

    const draw = () => {
      frame = requestAnimationFrame(draw);
      if (externalTurnRef?.current !== null && externalTurnRef?.current !== undefined) {
        target.current = clamp(externalTurnRef.current, 0, last + 1);
      }
      const gap = target.current - turn.current;
      if (Math.abs(gap) < 0.0005) turn.current = target.current;
      else turn.current += gap * (reduced ? 1 : EASE);

      const t = turn.current;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateX(${m * rightOffset}px) translateZ(${-m * drumR}px)`;
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          card.style.transform = place(
            d * (360 / count),
            drumDeg,
            ringR,
            drumR,
            bow,
            m,
          );
          const isCulled = m > 0.5 && Math.abs(d) > CULL;
          card.style.opacity = isCulled ? "0" : "1";
          card.style.pointerEvents = isCulled ? "none" : "auto";
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        }
        const face = card?.firstElementChild as HTMLElement | null;
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
      }

      if (labelRef.current) labelRef.current.style.opacity = String(1 - m);
      if (titleRef.current) titleRef.current.style.opacity = String(m);
      const near = clamp(Math.round(pos), 0, last);
      setActive((prev) => (prev === near ? prev : near));
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [metrics, stage.h, count, last, reduced]);

  const to = React.useCallback(
    (next: number) => {
      target.current = clamp(next, 0, last + 1);
    },
    [last],
  );

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el || disableWheel) return;
    const onWheel = (event: WheelEvent) => {
      const next = target.current + event.deltaY / WHEEL_UNITS;
      if (next > 0 && next < last + 1) event.preventDefault();
      to(next);
      window.clearTimeout(settling.current);
      settling.current = window.setTimeout(
        () => to(Math.round(target.current)),
        SETTLE,
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(settling.current);
    };
  }, [to, last, disableWheel]);

  const drag = React.useRef<number | null>(null);
  const dragStart = React.useRef<number | null>(null);
  const didDrag = React.useRef(false);
  const settling = React.useRef(0);
  const activeItem = items[active];

  const renderServiceCard = (item: WorksWheelItem) => (
    <span
      style={{
        background: [
          "radial-gradient(ellipse 75% 65% at 22% 16%, rgba(240, 20, 61, 0.42) 0%, rgba(240, 20, 61, 0.14) 40%, transparent 72%)",
          "radial-gradient(ellipse 70% 70% at 88% 92%, rgba(128, 4, 30, 0.34) 0%, transparent 65%)",
          "linear-gradient(142deg, #DF0B37 0%, #D90832 38%, #BE072F 76%, #A7072B 100%)",
        ].join(", "),
      }}
      className="relative flex size-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#D90832]/40 p-6 sm:p-8 text-[#FFF3DF] shadow-[0_18px_48px_-12px_rgba(72,11,32,0.26)] transition-all duration-300 group-hover:border-[#FFF3DF]/45 group-hover:-translate-y-0.5 group-hover:brightness-[1.03] group-hover:shadow-[0_24px_56px_-12px_rgba(72,11,32,0.34)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
    >
      {/* TOP: Prominent Service Card Title + Subtle Explore Link */}
      <span className="flex items-start justify-between gap-4">
        <h3 className="font-display text-[22px] sm:text-[26px] lg:text-[28px] uppercase tracking-[-0.02em] leading-[0.98] text-[#FFF3DF] [text-wrap:balance]">
          {item.title}
        </h3>
        {action && item.href ? (
          <span className="shrink-0 inline-flex items-center gap-1 rounded-full border border-[#FFF3DF]/25 bg-[#FFF3DF] px-3 py-1 font-sans text-[13px] font-medium text-[#542B21] transition-all duration-300 group-hover:bg-[#FFF3DF] group-hover:text-[#D90832] group-hover:scale-[1.03]">
            <span>{action}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        ) : null}
      </span>

      {/* MIDDLE: Editorial Italic Statement + Readable Card Description */}
      <span className="my-auto py-4 space-y-3 text-left">
        {item.tagline ? (
          <p className="font-serif italic text-[18px] sm:text-[19px] lg:text-[20px] leading-[1.35] text-[#FFF3DF]">
            {item.tagline}
          </p>
        ) : null}
        {item.description ? (
          <p className="text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.55] text-[#FFF3DF]/90">
            {item.description}
          </p>
        ) : null}
      </span>

      {/* BOTTOM: Subtle Divider + Readable Deliverables */}
      {item.highlights && item.highlights.length > 0 ? (
        <span className="block border-t border-[#FFF3DF]/20 pt-4 text-left">
          <p className="text-[14px] sm:text-[15px] lg:text-[16px] font-medium leading-[1.45] text-[#FFF3DF]/90">
            {item.highlights.join(" · ")}
          </p>
        </span>
      ) : null}
    </span>
  );

  return (
    <section
      aria-label={label}
      className={cn(
        "relative w-full select-none bg-transparent text-[#480B20] md:h-full md:min-h-[34rem] md:overflow-hidden",
        className,
      )}
      {...props}
    >
      {/* MOBILE / SMALL TABLET: Single-column stack (heading + description first, card underneath) */}
      <div className="space-y-12 px-4 py-8 sm:px-6 md:hidden">
        {items.map((item) => (
          <div key={`mobile-${item.title}`} className="space-y-5">
            <div className="space-y-3">
              {item.introHeadline ? (
                <h2 className="font-display text-[clamp(2.1rem,8.5vw,3.15rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#D90832] whitespace-pre-line [text-wrap:balance]">
                  {item.introHeadline}
                </h2>
              ) : null}
              {(item.introDescription ?? item.description) ? (
                <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#542B21]">
                  {item.introDescription ?? item.description}
                </p>
              ) : null}
            </div>
            {item.href ? (
              <Link
                href={item.href}
                aria-label={`Explore ${item.title}`}
                className="group block w-full max-w-[500px] cursor-pointer rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#480B20] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF3DF]"
              >
                {renderServiceCard(item)}
              </Link>
            ) : (
              <div className="w-full max-w-[500px]">
                {renderServiceCard(item)}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* DESKTOP: Two-column 3D Wheel Stage */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`works-wheel-${active}`}
        className="hidden md:block absolute inset-0 cursor-grab touch-pan-x outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#FFF3DF] active:cursor-grabbing"
        style={{ perspective: `${metrics.depth}px` }}
        onPointerDown={(event) => {
          drag.current = event.clientY;
          dragStart.current = event.clientY;
          didDrag.current = false;
        }}
        onPointerMove={(event) => {
          if (drag.current === null || dragStart.current === null) return;
          if (!didDrag.current && Math.abs(event.clientY - dragStart.current) > 6) {
            didDrag.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
          }
          if (!didDrag.current) return;
          to(target.current + (drag.current - event.clientY) / DRAG_UNITS);
          drag.current = event.clientY;
        }}
        onPointerUp={(event) => {
          if (didDrag.current && event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
          drag.current = null;
          dragStart.current = null;
          if (didDrag.current && target.current > 1) {
            to(Math.round(target.current));
          }
        }}
        onPointerCancel={() => {
          drag.current = null;
          dragStart.current = null;
          didDrag.current = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") to(Math.round(target.current) + 1);
          else if (event.key === "ArrowUp") to(Math.round(target.current) - 1);
          else return;
          event.preventDefault();
        }}
      >
        <div
          ref={wheelRef}
          className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
        >
          {items.map((item, i) => {
            const cardInner = renderServiceCard(item);

            const sharedProps = {
              id: `works-wheel-${i}`,
              role: "option" as const,
              "aria-selected": i === active,
              "aria-label": item.href ? `Explore ${item.title}` : undefined,
              ref: (node: HTMLElement | null) => {
                cardRefs.current[i] = node;
              },
              className: cn(
                "group absolute [backface-visibility:hidden]",
                item.href &&
                  "cursor-pointer rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#480B20] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF3DF]"
              ),
              onClick: (event: React.MouseEvent<HTMLElement>) => {
                if (didDrag.current) {
                  event.preventDefault();
                  didDrag.current = false;
                }
              },
              style: {
                width: metrics.cardW,
                height: metrics.cardH,
                marginLeft: -metrics.cardW / 2,
                marginTop: -metrics.cardH / 2,
              },
            };

            if (item.href) {
              if (item.href.startsWith("/")) {
                return (
                  <Link key={item.title} href={item.href} {...sharedProps}>
                    {cardInner}
                  </Link>
                );
              }
              return (
                <a key={item.title} href={item.href} {...sharedProps}>
                  {cardInner}
                </a>
              );
            }

            return (
              <div key={item.title} {...sharedProps}>
                {cardInner}
              </div>
            );
          })}
        </div>
      </div>

      {/* Ring center title (Desktop only) */}
      <div
        ref={labelRef}
        className="pointer-events-none hidden md:grid absolute inset-0 place-items-center text-center font-display uppercase tracking-[-0.02em] text-[#480B20]"
        style={{ fontSize: metrics.title }}
      >
        {label}
      </div>

      {/* Active front-card headline & description on the left in drum mode (42-44% width, zero overlap) */}
      <div
        ref={titleRef}
        className="pointer-events-none hidden md:block absolute top-1/2 left-[4.5%] lg:left-[5%] w-[43%] lg:w-[44%] max-w-[580px] -translate-y-1/2 opacity-0"
      >
        {activeItem?.introHeadline ? (
          <p className="font-display text-[clamp(2.2rem,4.1vw,4.25rem)] uppercase tracking-[-0.02em] leading-[0.94] text-[#D90832] whitespace-pre-line [text-wrap:balance]">
            {activeItem.introHeadline}
          </p>
        ) : null}
        {(activeItem?.introDescription ?? activeItem?.description) ? (
          <p className="mt-5 max-w-[42ch] text-[18px] lg:text-[20px] xl:text-[21px] leading-[1.6] text-[#542B21]">
            {activeItem?.introDescription ?? activeItem?.description}
          </p>
        ) : null}
      </div>

      {/* Subtle bottom-left stage hint (Desktop only) */}
      {hint ? (
        <div className="pointer-events-none hidden md:flex absolute bottom-5 left-6 z-10 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#480B20]/85">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D90832]" />
          <span>{hint}</span>
        </div>
      ) : null}
    </section>
  );
}

export default WorksWheel;

