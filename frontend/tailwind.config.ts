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
        "deep-navy": "#071426",
        "dark-blue": "#0B1F3A",
        "royal-blue": "#174EA6",
        "electric-blue": "#3478F6",
        "soft-white": "#F5F7FB",
        "metallic-gold": "#C9A45C",
        "slate-grey": "#65748B",
        brand: {
          navy: "#071426",
          dark: "#0B1F3A",
          royal: "#174EA6",
          electric: "#3478F6",
          white: "#FFFFFF",
          soft: "#F5F7FB",
          gold: "#C9A45C",
          slate: "#65748B",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(7, 20, 38, 0.12)",
        "card-hover": "0 20px 40px -16px rgba(23, 78, 166, 0.22)",
        glass: "0 8px 32px rgba(7, 20, 38, 0.16)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
    },
  },
  plugins: [],
};

export default config;
