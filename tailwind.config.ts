import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        gold: {
          400: "#F3E5AB",
          500: "#D4AF37",
          600: "#CD7F32",
        },
        dark: {
          900: "#0A0A0A",
          800: "#121212",
          700: "#181818",
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #CD7F32 100%)",
        "dark-radial": "radial-gradient(circle at center, #181818 0%, #0A0A0A 100%)",
      },
      boxShadow: {
        "gold-glow": "0 0 25px -5px rgba(212, 175, 55, 0.4)",
      },
    },
  },
  plugins: [],
};

export default config;