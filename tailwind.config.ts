import type { Config } from "tailwindcss";

/** Single source of truth for the 2D UI layer (HUD, panels, fallback site). */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Deep space
        void: "#05060b",
        space: "#0a0b12",
        panel: "#0e0f19",
        "panel-2": "#141626",
        line: "rgba(255,255,255,0.09)",
        "line-strong": "rgba(255,255,255,0.16)",

        // Star / accent system (used by HUD + planet theming)
        sun: "#ffb347",
        solar: "#f6c987",
        iris: "#8b7bff",
        cyan: "#3ee0e6",
        violet: "#b06cff",
        ember: "#ff7a59",

        ink: {
          DEFAULT: "#eef0f8",
          muted: "#9fa0bb",
          faint: "#6a6b86",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: { tightest: "-0.04em" },
      boxShadow: {
        glow: "0 0 60px -12px rgba(139,123,255,0.5)",
        "glow-sun": "0 0 80px -10px rgba(255,179,71,0.55)",
      },
      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "pulse-ring": {
          "0%,100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease forwards",
        "pulse-ring": "pulse-ring 2s ease-in-out infinite",
      },
      transitionTimingFunction: { smooth: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};

export default config;
