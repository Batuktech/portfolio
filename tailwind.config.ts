import type { Config } from "tailwindcss";

/**
 * Brand system for "Batuukka" — dark/black base with a layered green spectrum.
 * Tokens map the raw palette into semantic groups so components stay readable.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Black base
        void: "#030303",
        ink: "#050505",
        carbon: "#0A0A0A",
        // Greens, low -> high energy
        forest: {
          DEFAULT: "#006400",
          500: "#008000",
          600: "#138808",
          700: "#228B22",
        },
        core: {
          DEFAULT: "#009900",
          bright: "#00FF40",
          lime: "#32CD32",
        },
        neon: {
          DEFAULT: "#00FF00",
          acid: "#3FFF00",
          soft: "#66FF66",
        },
        sage: {
          DEFAULT: "#74C365",
          400: "#71BC78",
          200: "#90EE90",
          100: "#98FB98",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(0,255,64,0.18), 0 0 24px -4px rgba(0,255,64,0.35)",
        "glow-lg": "0 0 0 1px rgba(0,255,64,0.22), 0 0 60px -10px rgba(0,255,64,0.45)",
        "inner-glow": "inset 0 0 24px -10px rgba(0,255,64,0.45)",
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(60% 60% at 50% 40%, rgba(0,255,64,0.10) 0%, rgba(3,3,3,0) 70%)",
        "grid-fade":
          "linear-gradient(to bottom, rgba(3,3,3,0) 0%, rgba(3,3,3,0.85) 90%)",
        noise:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        "pulse-line": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "45%": { opacity: "0.85" },
          "50%": { opacity: "0.5" },
          "55%": { opacity: "0.9" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "blink-caret": {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "scan": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        flicker: "flicker 6s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "blink-caret": "blink-caret 1.1s step-end infinite",
        scan: "scan 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
