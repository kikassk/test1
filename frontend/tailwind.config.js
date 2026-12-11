/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F4EFE7",
        surface: "#FDFBF7",
        sand: {
          DEFAULT: "#D8BD95",
          light: "#EADBC6",
          pale: "#F3E9DA",
        },
        ink: {
          DEFAULT: "#2A2724",
          700: "#453F39",
          500: "#6A5F54",
        },
        muted: "#7A6E60",
        line: "#E3D9C9",
        "line-strong": "#CDBDA3",
        accent: {
          DEFAULT: "#9A6B4E",
          hover: "#785039",
          soft: "#E5CEB7",
          bronze: "#906541",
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
        card: "0 1px 3px rgba(52,39,31,.03), 0 16px 40px -24px rgba(52,39,31,.14)",
        lift: "0 3px 10px rgba(52,39,31,.04), 0 26px 56px -28px rgba(52,39,31,.16)",
        pop: "0 10px 26px -14px rgba(52,39,31,.12), 0 40px 76px -38px rgba(52,39,31,.18)",
        soft: "0 3px 10px rgba(52,39,31,.03), 0 20px 52px -30px rgba(52,39,31,.13)",
        inset: "inset 0 1px 0 rgba(255,255,255,.65)",
        glass: "0 1px 2px rgba(255,255,255,.6), 0 18px 44px -26px rgba(52,39,31,.16)",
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
        "glow-soft": "glowSoft 2.4s ease-in-out infinite",
        "number-pop": "numberPop .6s cubic-bezier(.22,.72,.2,1) both",
        "photo-reveal": "photoReveal 1.1s cubic-bezier(.22,.72,.2,1) both",
        "shine-slide": "shineSlide 2.8s ease-in-out infinite",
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
        glowSoft: {
          "0%, 100%": { textShadow: "0 0 0 rgba(216,189,149,0)" },
          "50%": { textShadow: "0 0 22px rgba(216,189,149,.75)" },
        },
        numberPop: {
          "0%": { opacity: "0", transform: "translateY(18px) scale(.92)" },
          "100%": { opacity: "1", transform: "none" },
        },
        photoReveal: {
          "0%": { clipPath: "inset(12% 12% 12% 12% round 40px)", opacity: "0", transform: "scale(1.06)" },
          "100%": { clipPath: "inset(0% 0% 0% 0% round 40px)", opacity: "1", transform: "scale(1)" },
        },
        shineSlide: {
          "0%": { backgroundPosition: "-200% 0" },
          "55%, 100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
}