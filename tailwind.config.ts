import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1F3A",
          50: "#EEF1F6",
          100: "#D6DEEA",
          200: "#AEBEDA",
          300: "#7F97BF",
          400: "#4F6C9C",
          500: "#2E4A78",
          600: "#1B3357",
          700: "#132745",
          800: "#0B1F3A",
          900: "#07142A",
        },
        accent: {
          DEFAULT: "#F97316",
          50: "#FFF3EA",
          100: "#FFE4CC",
          200: "#FFC694",
          300: "#FFA85C",
          400: "#FC8B33",
          500: "#F97316",
          600: "#DB5C0A",
          700: "#B34A08",
          800: "#8A3906",
          900: "#622904",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(11,31,58,0.25)",
      },
      borderRadius: {
        "3xl": "1.75rem",
      },
    },
  },
  plugins: [],
};
export default config;
