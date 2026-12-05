"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const GSAP_EASE = {
  editorial: "power3.out",
  smooth: "power2.out",
  snappy: "power4.out",
  scrub: "none",
} as const;

export const GSAP_MEDIA = {
  desktopMotion: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  motionAllowed: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, useGSAP };

