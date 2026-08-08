import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#08080A",
          950: "#050506",
          900: "#0A0A0C",
          800: "#111114",
          700: "#17171B",
          600: "#1D1D22",
          500: "#28282E",
          border: "rgba(255,255,255,0.08)",
          "border-strong": "rgba(255,255,255,0.14)",
        },
        paper: {
          DEFAULT: "#F4F4F2",
          muted: "#A6A6AC",
          dim: "#6D6D74",
        },
        phosphor: {
          DEFAULT: "#4FE2FF",
          50: "#EAFDFF",
          200: "#B4F3FF",
          400: "#6FE9FF",
          500: "#4FE2FF",
          600: "#25B9DB",
          700: "#158AA6",
          glow: "rgba(79,226,255,0.35)",
        },
        violet: {
          DEFAULT: "#8C7CFF",
          glow: "rgba(140,124,255,0.3)",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3.5rem, 9vw, 8.5rem)", { lineHeight: "0.92", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(2.75rem, 6vw, 5.5rem)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(2.25rem, 4.2vw, 3.75rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.75rem, 2.8vw, 2.5rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        eyebrow: ["0.8125rem", { lineHeight: "1", letterSpacing: "0.22em" }],
      },
      maxWidth: {
        content: "1440px",
      },
      boxShadow: {
        elevate:
          "0 1px 2px rgba(0,0,0,0.5), 0 12px 28px -10px rgba(0,0,0,0.6), 0 0 48px -24px rgba(79,226,255,0.35)",
        "elevate-violet":
          "0 1px 2px rgba(0,0,0,0.5), 0 12px 28px -10px rgba(0,0,0,0.6), 0 0 48px -24px rgba(140,124,255,0.35)",
        "elevate-lg":
          "0 4px 12px rgba(0,0,0,0.55), 0 32px 72px -24px rgba(0,0,0,0.65), 0 0 90px -30px rgba(79,226,255,0.25)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "grid-pan": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "48px 48px" },
        },
        "glitch-shift": {
          "0%, 100%": { transform: "translateX(0)", opacity: "0.9" },
          "20%": { transform: "translateX(-6px)", opacity: "0.6" },
          "40%": { transform: "translateX(4px)", opacity: "0.85" },
          "60%": { transform: "translateX(-3px)", opacity: "0.7" },
          "80%": { transform: "translateX(5px)", opacity: "0.9" },
        },
        "wave-bar": {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        "sweep-pass": {
          "0%": { transform: "translateX(-120%) skewX(-12deg)" },
          "100%": { transform: "translateX(220%) skewX(-12deg)" },
        },
        "drift": {
          "0%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(10px, -14px)" },
          "100%": { transform: "translate(0, 0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        scan: "scan 3.5s ease-in-out infinite",
        "grid-pan": "grid-pan 3s linear infinite",
        "glitch-shift": "glitch-shift 2.4s ease-in-out infinite",
        "wave-bar": "wave-bar 1.2s ease-in-out infinite",
        "sweep-pass": "sweep-pass 2.8s cubic-bezier(0.4,0,0.2,1) infinite",
        drift: "drift 5s ease-in-out infinite",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
