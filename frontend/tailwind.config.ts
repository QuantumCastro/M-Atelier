import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./styles/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        surface: "var(--surface)",
        border: "var(--border)",
        card: "var(--card)",
        brand: {
          DEFAULT: "var(--brand)",
          foreground: "#ffffff",
        },
      },
    },
  },
  plugins: [],
};

export default config;
