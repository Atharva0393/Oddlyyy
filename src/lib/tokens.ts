/**
 * Oddlyyy Official Design Tokens
 * Brand Tagline: "Be the exception."
 */

export const colors = {
  // Primary Cherry Riot 5-Colour System
  palette: {
    beige: "#FFF3DF",
    peachSoft: "#FFC19D",
    peachWarm: "#FFC19D",
    coral: "#FF414D",
    red: "#D90832",
    brick: "#FF414D",
    burgundy: "#480B20",
  },
  cream: {
    DEFAULT: "#FFF3DF",
    50: "#FFF3DF",
    100: "#FFF3DF",
    200: "#FFC19D",
    300: "#FFC19D",
  },
  // Primary Dark (Black Cherry Typography)
  ink: {
    DEFAULT: "#480B20",
    pure: "#480B20",
    800: "#480B20",
    300: "rgba(72, 11, 32, 0.78)",
    200: "rgba(72, 11, 32, 0.6)",
    100: "#FFC19D",
    50: "#FFF3DF",
  },
  // Primary Accent (Cherry Red & Poppy)
  terracotta: {
    DEFAULT: "#D90832",
    hover: "#FF414D",
    active: "#480B20",
    light: "#FF414D",
    muted: "rgba(217, 8, 50, 0.14)",
  },
  // Secondary Accent (Peach)
  lavender: {
    DEFAULT: "#FFC19D",
    hover: "#FF414D",
    tint: "rgba(255, 193, 157, 0.45)",
    dark: "#480B20",
  },
  // Supporting Background (Vanilla)
  mint: {
    DEFAULT: "#FFF3DF",
    hover: "#FFC19D",
    tint: "rgba(255, 243, 223, 0.5)",
    dark: "#480B20",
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
  sm: "0 2px 8px -2px rgba(72, 11, 32, 0.06)",
  md: "0 6px 20px -4px rgba(72, 11, 32, 0.08)",
  lg: "0 16px 36px -8px rgba(72, 11, 32, 0.12)",
  offsetSm: "2px 2px 0px #480B20",
  offsetMd: "4px 4px 0px #480B20",
  offsetLg: "6px 6px 0px #480B20",
  offsetTerracotta: "4px 4px 0px #D90832",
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

