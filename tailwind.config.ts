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
        cream:       "#F7F1E8",
        terracotta:  "#B96A4A",
        cocoa:       "#4A332D",
        tea:         "#7B5A46",
        "warm-green":"#738C63",
        "loka-pink": "#E37BB2",
      },
      fontFamily: {
        heading: ['"Baloo 2"', "cursive"],
        body:    ["Nunito", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
export default config;
