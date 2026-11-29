"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ParallaxProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Restrained scroll-linked vertical parallax for desktop imagery and accents.
 * Disabled on mobile viewports and when prefers-reduced-motion is enabled.
 */
export const Parallax: React.FC<ParallaxProps> = ({
  children,
  offset = 24,
  className,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (prefersReduced || !isDesktop) {
    return (
      <div ref={ref} className={cn(className)}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn(className)}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};

