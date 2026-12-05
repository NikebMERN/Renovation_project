import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#14161A",
        surface: "#1E2127",
        gold: {
          DEFAULT: "#F5C400",
          dark: "#B8860B",
        },
        silver: "#B8BCC4",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #F5C400 0%, #B8860B 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
