import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mirror: {
          black: "#070A0D",
          panel: "#111820",
          border: "#26313A",
          green: "#38F29B",
          amber: "#FFB454",
          cyan: "#61D9FF",
          white: "#F4F7FA",
          steel: "#8A98A8",
          coral: "#FF5C6C"
        }
      },
      fontFamily: {
        heading: ["var(--font-space)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(56, 242, 155, 0.16)",
        amber: "0 0 32px rgba(255, 180, 84, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
