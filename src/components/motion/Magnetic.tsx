"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  /** Optional proximity radius in px (e.g. 95) to activate magnetic pull before cursor enters the element. */
  radius?: number;
  /** Maximum displacement in px. */
  maxDisplacement?: number;
}

/**
 * Subtle magnetic pull on desktop pointer hover / proximity.
 * Automatically disabled on touch devices and when reduced motion is preferred.
 */
export const Magnetic: React.FC<MagneticProps> = ({
  children,
  className,
  strength = 0.22,
  radius,
  maxDisplacement = 18,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);

  const springConfig = { stiffness: 320, damping: 22, mass: 0.4 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    setIsFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!radius || prefersReduced || !isFinePointer) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.hypot(dx, dy);

      // Measure distance from outer edge/proximity zone
      const edgeDist = Math.max(
        0,
        dist - Math.max(rect.width, rect.height) * 0.35
      );
      if (edgeDist <= radius) {
        const pullX = Math.max(-maxDisplacement, Math.min(maxDisplacement, dx * strength));
        const pullY = Math.max(-maxDisplacement, Math.min(maxDisplacement, dy * strength));
        x.set(pullX);
        y.set(pullY);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [radius, strength, maxDisplacement, prefersReduced, isFinePointer, x, y]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (radius || prefersReduced || !isFinePointer || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(Math.max(-maxDisplacement, Math.min(maxDisplacement, (e.clientX - centerX) * strength)));
    y.set(Math.max(-maxDisplacement, Math.min(maxDisplacement, (e.clientY - centerY) * strength)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (prefersReduced || !isFinePointer) {
    return <div className={cn("inline-block", className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
};

