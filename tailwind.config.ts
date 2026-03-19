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
        brand: {
          DEFAULT: "#2563eb",
          dark: "#1d4ed8",
          light: "#eff6ff",
        },
        // Design: primary CTA (Generate button) = teal/cyan
        cta: {
          DEFAULT: "#14b8a6",
          hover: "#0d9488",
        },
        // Design: Privacy & Security card = dark teal
        "card-teal": "#0f766e",
      },
    },
  },
  plugins: [],
};

export default config;
