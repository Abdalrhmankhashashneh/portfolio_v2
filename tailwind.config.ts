import { type Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        brand: {
          DEFAULT: "#1f2937",
          accent: "#4f46e5",
          soft: "#eef2ff",
        },
      },
    },
  },
  darkMode: ["class"],
  plugins: [],
} satisfies Config;
