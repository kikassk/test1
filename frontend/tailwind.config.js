/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F0E7DB",
        surface: "#FBF7F1",
        ink: {
          DEFAULT: "#34271F",
          700: "#4E3D32",
          500: "#6A594D",
        },
        muted: "#8A7B6D",
        line: "#DDD1C3",
        "line-strong": "#C1AD99",
        accent: {
          DEFAULT: "#9A6B4E",
          hover: "#785039",
          soft: "#E5CEB7",
        },
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["'DM Serif Display'", "Georgia", "serif"],
      },
      maxWidth: {
        wrap: "1200px",
      },
      borderRadius: {
        "4xl": "1.5rem",
        "5xl": "2rem",
      },
      transitionTimingFunction: {
        ease: "cubic-bezier(.22,.72,.2,1)",
      },
      boxShadow: {
        card: "0 2px 6px rgba(52,39,31,.05), 0 20px 44px -24px rgba(52,39,31,.18)",
        lift: "0 4px 12px rgba(52,39,31,.06), 0 30px 60px -28px rgba(52,39,31,.20)",
        pop: "0 12px 28px -12px rgba(52,39,31,.16), 0 48px 80px -36px rgba(52,39,31,.24)",
        soft: "0 4px 12px rgba(52,39,31,.045), 0 24px 56px -28px rgba(52,39,31,.17)",
        inset: "inset 0 1px 0 rgba(255,255,255,.65)",
      },
      animation: {
        "fade-up": "fadeUp .7s cubic-bezier(.22,.72,.2,1) both",
        "fade-in": "fadeIn .5s cubic-bezier(.22,.72,.2,1) both",
        "rule-in": "ruleIn .8s cubic-bezier(.22,.72,.2,1) both",
        shimmer: "shimmer 1.6s linear infinite",
        "spin-slow": "spin 14s linear infinite",
        "arrow-nudge": "arrowNudge .4s cubic-bezier(.22,.72,.2,1)",
        "float-soft": "floatSoft 7s ease-in-out infinite",
        "warm-pulse": "warmPulse 5s ease-in-out infinite",
        marquee: "marquee 38s linear infinite",
        "marquee-reverse": "marqueeReverse 38s linear infinite",
        "gradient-pan": "gradientPan 6s ease infinite",
        "pulse-ring": "pulseRing 2.6s cubic-bezier(.22,.72,.2,1) infinite",
        bob: "bob 5.5s ease-in-out infinite",
        "spin-slower": "spin 28s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "none" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        ruleIn: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        arrowNudge: {
          "0%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(3px,-3px)" },
          "100%": { transform: "translate(0,0)" },
        },
        floatSoft: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        warmPulse: {
          "0%, 100%": { opacity: "0.5", transform: "scale(0.96)" },
          "50%": { opacity: "0.9", transform: "scale(1.04)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        gradientPan: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.85)", opacity: "0.8" },
          "100%": { transform: "scale(2)", opacity: "0" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0) rotate(-3deg)" },
          "50%": { transform: "translateY(-8px) rotate(3deg)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
}