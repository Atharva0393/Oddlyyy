import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        gallery: {
          DEFAULT: "#EFEFEF",
          soft: "#E3E3E3",
        },
        "lavender-rose": {
          DEFAULT: "#EAA2E5",
          soft: "#F3C7F0",
        },
        tidal: {
          DEFAULT: "#E8F9A2",
          soft: "#F1FBC5",
        },
        "mulberry-wood": {
          DEFAULT: "#5F0032",
          deep: "#3D0020",
          ink: "#240012",
          muted: "#8A2C5D",
        },
        paper: {
          DEFAULT: "#EFEFEF",
          warm: "#E3E3E3",
        },
        cream: {
          DEFAULT: "#EFEFEF",
          50: "#F8F8F8",
          100: "#EFEFEF",
          200: "#E3E3E3",
          300: "#D5D5D5",
        },
        ink: {
          DEFAULT: "#240012",
          50: "#EFEFEF",
          100: "#F3C7F0",
          200: "#EAA2E5",
          300: "#8A2C5D",
          800: "#3D0020",
          900: "#240012",
          pure: "#17000B",
        },
        terracotta: {
          DEFAULT: "#5F0032",
          hover: "#3D0020",
          active: "#240012",
          light: "#EAA2E5",
          muted: "rgba(95, 0, 50, 0.14)",
        },
        lavender: {
          DEFAULT: "#D6D0F9", // Secondary accent
          hover: "#C3BCF5",
          tint: "rgba(214, 208, 249, 0.4)",
          dark: "#5E5594",
        },
        mint: {
          DEFAULT: "#A9DCC4", // Secondary background
          hover: "#95D0B4",
          tint: "rgba(169, 220, 196, 0.4)",
          dark: "#3B6E55",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        "chart-1": "var(--chart-1)",
        "chart-2": "var(--chart-2)",
        "chart-3": "var(--chart-3)",
        "chart-4": "var(--chart-4)",
        "chart-5": "var(--chart-5)",
      },
      fontFamily: {
        display: ["var(--font-display)", "'Arial Narrow'", "sans-serif"],
        primary: ["var(--font-primary)", "system-ui", "sans-serif"],
        secondary: ["var(--font-secondary)", "cursive", "Brush Script MT", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        recoleta: ["var(--font-serif)", "Georgia", "serif"],
        berthold: ["var(--font-primary)", "system-ui", "sans-serif"],
        script: ["var(--font-secondary)", "cursive", "Brush Script MT", "sans-serif"],
        accent: ["var(--font-accent)", "Caveat", "cursive"],
        retro: ["var(--font-retro)", "'Yellowtail'", "var(--font-accent)", "cursive"],
        sans: ["var(--font-primary)", "system-ui", "sans-serif"],
        heading: ["var(--font-display)", "'Arial Narrow'", "sans-serif"],
        handwriting: ["var(--font-accent)", "cursive"],
        welcome: ["var(--font-welcome)", "sans-serif"],
      },
      fontSize: {
        "display-2xl": [
          "clamp(3.5rem, 8vw, 7.5rem)",
          { lineHeight: "0.92", letterSpacing: "-0.04em" },
        ],
        "display-xl": [
          "clamp(2.75rem, 6vw, 5.5rem)",
          { lineHeight: "0.96", letterSpacing: "-0.035em" },
        ],
        "display-lg": [
          "clamp(2.25rem, 4.5vw, 4rem)",
          { lineHeight: "1.02", letterSpacing: "-0.03em" },
        ],
        "heading-1": [
          "clamp(1.85rem, 3.5vw, 3rem)",
          { lineHeight: "1.1", letterSpacing: "-0.025em" },
        ],
        "heading-2": [
          "clamp(1.5rem, 2.5vw, 2.25rem)",
          { lineHeight: "1.2", letterSpacing: "-0.02em" },
        ],
        "heading-3": [
          "clamp(1.25rem, 2vw, 1.75rem)",
          { lineHeight: "1.25", letterSpacing: "-0.015em" },
        ],
        "heading-4": [
          "1.25rem",
          { lineHeight: "1.3", letterSpacing: "-0.01em" },
        ],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        "body-md": ["1rem", { lineHeight: "1.55" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5" }],
        caption: [
          "0.75rem",
          { lineHeight: "1.4", letterSpacing: "0.04em" },
        ],
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "20px",
        "2xl": "28px",
        "3xl": "36px",
        full: "9999px",
      },
      boxShadow: {
        sm: "0 2px 8px -2px rgba(32, 32, 40, 0.06)",
        md: "0 6px 20px -4px rgba(32, 32, 40, 0.08)",
        lg: "0 16px 36px -8px rgba(32, 32, 40, 0.12)",
        "offset-sm": "2px 2px 0px #202028",
        "offset-md": "4px 4px 0px #202028",
        "offset-lg": "6px 6px 0px #202028",
        "offset-terracotta": "4px 4px 0px #A04C34",
      },
      maxWidth: {
        agency: "1360px",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
    },
  },
  plugins: [],
};

export default config;

