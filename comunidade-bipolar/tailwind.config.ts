import type { Config } from "tailwindcss";

// Paleta: creme, vinho e verde-oliva escuro (referência "Conhecimento que acolhe").
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: { 50: "#FBF8F3", DEFAULT: "#F5F0E8", 100: "#F1EAE0", 200: "#EAE1D4", 300: "#DCD0BF" },
        wine: { DEFAULT: "#6E2531", dark: "#561A24", light: "#C9A3A3" },
        moss: { DEFAULT: "#6F7A5A", dark: "#3B4030" },
        ink: { DEFAULT: "#363A2B", soft: "#55574B", mute: "#8B897D" },
        line: "#DED4C5",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "Georgia", "serif"],
        serif: ["Lora", "Georgia", "serif"],
      },
      letterSpacing: { label: "0.22em", wide2: "0.32em" },
    },
  },
  plugins: [],
} satisfies Config;
