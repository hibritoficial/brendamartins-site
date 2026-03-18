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
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: {
          50: "#fdf8ef",
          100: "#f9edcf",
          200: "#f3d89e",
          300: "#ecc06d",
          400: "#e5a73e",
          500: "#c8912a",
          600: "#b07a22",
          700: "#8f5f1c",
          800: "#764d1e",
          900: "#63411e",
        },
        dark: {
          50: "#f5f5f5",
          100: "#e0e0e0",
          200: "#bdbdbd",
          300: "#9e9e9e",
          400: "#757575",
          500: "#424242",
          600: "#2a2018",
          700: "#1a1410",
          800: "#12100c",
          900: "#0c0a08",
          950: "#080604",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
