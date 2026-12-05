"use client";

import React, { useRef } from "react";
import { gsap, useGSAP, GSAP_EASE, GSAP_MEDIA } from "./gsap";
import { cn } from "@/lib/utils";

export interface SplitTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * Editorial word-by-word masked reveal adapted from React Bits SplitText.
 * Respects prefers-reduced-motion automatically via gsap.matchMedia().
 */
export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.045,
  duration = 0.65,
  immediate = false,
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(GSAP_MEDIA.motionAllowed, () => {
        const wordNodes = gsap.utils.toArray<HTMLElement>("[data-split-word]", containerRef.current);
        if (!wordNodes.length) return;

        const animProps: gsap.TweenVars = {
          yPercent: 115,
          rotate: 2,
          opacity: 0,
          duration,
          delay,
          stagger,
          ease: GSAP_EASE.editorial,
          clearProps: "transform,opacity",
        };

        if (!immediate) {
          animProps.scrollTrigger = {
            trigger: containerRef.current,
            start: "top 86%",
            once: true,
          };
        }

        gsap.from(wordNodes, animProps);
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <span ref={containerRef} className={cn("inline-block", className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pl-[0.06em] -ml-[0.06em] pr-[0.14em] pb-[0.06em] -mb-[0.06em] mr-[0.12em] last:-mr-[0.14em]"
        >
          <span
            data-split-word
            className={cn("inline-block will-change-transform", wordClassName)}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
};

