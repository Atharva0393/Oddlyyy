"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

/**
 * Coordinates Lenis smooth scrolling with GSAP ScrollTrigger on desktop
 * while preserving native mobile touch scrolling, modal scroll-locks,
 * anchor links, and prefers-reduced-motion.
 */
export const SmoothScroll: React.FC = () => {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    // Progress bar animation via GSAP ScrollTrigger (works on all devices unless reduced motion)
    let progressTween: gsap.core.Tween | null = null;
    if (!prefersReduced && progressRef.current) {
      progressTween = gsap.to(progressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
        },
      });
    }

    // Only enable Lenis on desktop fine-pointer devices when reduced motion is off
    if (prefersReduced || !isFinePointer) {
      return () => {
        progressTween?.scrollTrigger?.kill();
        progressTween?.kill();
      };
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      anchors: true,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Pause Lenis when modals or MobileMenu lock document.body.style.overflow
    const observer = new MutationObserver(() => {
      const locked = document.body.style.overflow === "hidden";
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      progressTween?.scrollTrigger?.kill();
      progressTween?.kill();
    };
  }, []);

  // Refresh ScrollTrigger measurements on route changes
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 pointer-events-none"
      aria-hidden="true"
    >
      <div
        ref={progressRef}
        className="h-full w-full bg-terracotta origin-left scale-x-0"
      />
    </div>
  );
};

