/**
 * Oddlyyy Official Design Tokens
 * Brand Tagline: "Be the exception."
 */

export const colors = {
  // Primary Background & 7-Shade Beige-to-Red System
  palette: {
    beige: "#F7D7B0",
    peachSoft: "#F4B99D",
    peachWarm: "#F19A7F",
    coral: "#E76A5C",
    red: "#D53F2D",
    brick: "#A82D1E",
    burgundy: "#771D14",
  },
  cream: {
    DEFAULT: "#F7D7B0",
    50: "#FFF6EC",
    100: "#F7D7B0",
    200: "#F4B99D",
    300: "#F19A7F",
  },
  // Primary Dark (Deep Warm Espresso Typography)
  ink: {
    DEFAULT: "#2B1810",
    pure: "#2B1810",
    800: "#3B2218",
    300: "#633C2E",
    200: "#8C5D4C",
    100: "#F4B99D",
    50: "#FFF6EC",
  },
  // Primary Accent (Signature Red, Deep Brick, Burgundy)
  terracotta: {
    DEFAULT: "#D53F2D",
    hover: "#A82D1E",
    active: "#771D14",
    light: "#E76A5C",
    muted: "rgba(213, 63, 45, 0.14)",
  },
  // Secondary Accent (Soft & Warm Peach)
  lavender: {
    DEFAULT: "#F4B99D",
    hover: "#F19A7F",
    tint: "rgba(244, 185, 157, 0.45)",
    dark: "#A82D1E",
  },
  // Supporting Background (Warm Beige)
  mint: {
    DEFAULT: "#F7D7B0",
    hover: "#F4B99D",
    tint: "rgba(247, 215, 176, 0.5)",
    dark: "#2B1810",
  },
} as const;

export const typography = {
  fonts: {
    heading: "var(--font-space-grotesk)",
    body: "var(--font-dm-sans)",
    handwriting: "var(--font-caveat)",
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    black: 900,
  },
} as const;

export const radii = {
  sm: "6px",
  md: "10px",
  lg: "16px",
  xl: "20px",
  "2xl": "28px",
  "3xl": "36px",
  full: "9999px",
} as const;

export const shadows = {
  sm: "0 2px 8px -2px rgba(32, 32, 40, 0.06)",
  md: "0 6px 20px -4px rgba(32, 32, 40, 0.08)",
  lg: "0 16px 36px -8px rgba(32, 32, 40, 0.12)",
  offsetSm: "2px 2px 0px #202028",
  offsetMd: "4px 4px 0px #202028",
  offsetLg: "6px 6px 0px #202028",
  offsetTerracotta: "4px 4px 0px #A04C34",
} as const;

export const containers = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  agency: "1360px",
  "2xl": "1440px",
} as const;

export const breakpoints = {
  xs: "420px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

