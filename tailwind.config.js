/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        romantic: {
          pink: "#FFB6C1",
          gold: "#D4AF37",
          purple: "#9370DB",
          soft: "#FFF0F5",
        },
        blush: {
          50: "#fff5f8",
          100: "#ffe4ef",
          200: "#ffc9e0",
          300: "#ff9ec7",
          400: "#ff66a8",
          500: "#f43f8a",
          600: "#db2777",
        },
        berry: {
          700: "#831843",
          800: "#5e1738",
          900: "#421129",
        },
        "royal-gold": "#f43f8a",
        "rose-gold": "#e56b92",
        "midnight": "#fff0f6",
      },
      fontFamily: {
        sans: ["'Quicksand'", "sans-serif"],
        serif: ["'Playfair Display'", "serif"],
        handwritten: ["'Dancing Script'", "cursive"],
      },
      animation: {
        "float": "float 3.5s ease-in-out infinite",
        "fade-in": "fadeIn 1s ease-out forwards",
        "slide-up": "slideUp 1s ease-out forwards",
        "pulse-glow": "pulseGlow 2.4s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "heartbeat": "heartbeat 1.8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.85", filter: "brightness(100%)" },
          "50%": { opacity: "1", filter: "brightness(112%)" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "25%": { transform: "scale(1.12)" },
          "40%": { transform: "scale(0.98)" },
          "60%": { transform: "scale(1.08)" },
        }
      }
    },
  },
  plugins: [],
}
