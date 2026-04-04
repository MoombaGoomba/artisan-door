import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#B8965A",
        obsidian: "#0F0F0F",
        "warm-white": "#FAFAF6",
        "warm-off-white": "#F8F6F2",
        "light-gold": "#F5EDD8",
        charcoal: "#1A1A1A",
        border: "#E5E2DB",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        heading: ["var(--font-barlow)", "system-ui", "sans-serif"],
        body: ["Calibri", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
