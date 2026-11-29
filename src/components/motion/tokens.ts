import type { Transition } from "framer-motion";

/**
 * Oddlyyy Motion Design System Tokens
 * Consistent timing, easing, and spring physics across the entire studio site.
 */

export const MOTION_DURATIONS = {
  micro: 0.16,
  interaction: 0.24,
  reveal: 0.55,
  editorial: 0.72,
  draw: 0.85,
} as const;

export const MOTION_EASINGS = {
  editorial: [0.22, 1, 0.36, 1] as const,
  smooth: [0.21, 0.47, 0.32, 0.98] as const,
  snappy: [0.2, 0, 0, 1] as const,
} as const;

export const MOTION_SPRINGS = {
  sticker: {
    type: "spring",
    stiffness: 360,
    damping: 22,
    mass: 0.85,
  } satisfies Transition,
  tactile: {
    type: "spring",
    stiffness: 420,
    damping: 26,
  } satisfies Transition,
  gentle: {
    type: "spring",
    stiffness: 220,
    damping: 24,
  } satisfies Transition,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const;

