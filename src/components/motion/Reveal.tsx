"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { MOTION_DURATIONS, MOTION_EASINGS, VIEWPORT_ONCE } from "./tokens";

export interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Editorial fade and translate reveal.
 * Respects prefers-reduced-motion by rendering immediately without spatial offset.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  duration = MOTION_DURATIONS.reveal,
  y = 20,
  x = 0,
  className,
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y, x }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{
          duration,
          delay,
          ease: MOTION_EASINGS.editorial,
        }}
        className={cn(className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration,
        delay,
        ease: MOTION_EASINGS.editorial,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

export interface ClipRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Editorial masked line reveal for headlines and display typography.
 */
export const ClipReveal: React.FC<ClipRevealProps> = ({
  children,
  delay = 0,
  duration = MOTION_DURATIONS.editorial,
  className,
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ y: "105%", opacity: 0 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : { whileInView: { y: "0%", opacity: 1 }, viewport: VIEWPORT_ONCE })}
        transition={{
          duration,
          delay,
          ease: MOTION_EASINGS.editorial,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  immediate?: boolean;
}

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  className,
  staggerDelay = 0.08,
  delayChildren = 0.05,
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: VIEWPORT_ONCE })}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

export interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className,
  y = 20,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: MOTION_DURATIONS.reveal,
        ease: MOTION_EASINGS.editorial,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={cn(className)}>
      {children}
    </motion.div>
  );
};

export interface ImageRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Smooth editorial scale and opacity reveal for portfolio and studio imagery.
 */
export const ImageReveal: React.FC<ImageRevealProps> = ({
  children,
  delay = 0.08,
  className,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.05 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: MOTION_DURATIONS.editorial,
        delay,
        ease: MOTION_EASINGS.editorial,
      }}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
};

