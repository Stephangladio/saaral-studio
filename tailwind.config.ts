import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ivory: "#F3EDE0", paper: "#EAE3D3", ink: "#26231F", stone: "#7D776B", rain: "#5E7470" },
      fontFamily: { serif: ["var(--font-serif)", "Georgia", "serif"], sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      keyframes: {
        heroFill: { from: { transform: "scaleX(0)" }, to: { transform: "scaleX(1)" } },
      },
      animation: {
        // 6s per slide. The bar's end also triggers the next slide, so the two stay in sync.
        "hero-fill": "heroFill 6s linear forwards",
      },
    },
  },
  plugins: [],
} satisfies Config;