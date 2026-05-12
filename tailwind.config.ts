import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#FDF8ED",
          100: "#F5E6C4",
          200: "#EDD49B",
          300: "#E5C272",
          400: "#DDB049",
          500: "#C9A96E",
          600: "#B89A60",
          700: "#A68B5B",
          800: "#947C56",
          900: "#826D51",
        },
        black: {
          900: "#0A0A0A",
          800: "#0F0F0F",
          700: "#111111",
          600: "#141414",
          500: "#1A1A1A",
          400: "#1E1E1E",
          300: "#222222",
          200: "#2A2A2A",
          100: "#333333",
        },
        cream: {
          100: "#F5F5F0",
          200: "#E8E8E0",
          300: "#D4D4CC",
          400: "#B8B8B0",
          500: "#9A9A92",
          600: "#7A7A72",
          700: "#5A5A52",
          800: "#3A3A32",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "serif"],
        sans: ["'Montserrat'", "sans-serif"],
      },
      animation: {
        "shimmer": "shimmer 4s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201,169,110,0.2)" },
          "50%": { boxShadow: "0 0 0 15px rgba(201,169,110,0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
