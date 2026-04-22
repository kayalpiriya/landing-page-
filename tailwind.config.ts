import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",        
    "./components/**/*.{js,ts,jsx,tsx,mdx}", 
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: "#4078BF",
        },
        grayText: "#545C66", 
      },
      fontFamily: {
        urbanist: ["var(--font-urbanist)", "sans-serif"],
      },
      boxShadow: {
        'hero-shadow': '8px 8px 20px 0 rgba(59, 130, 246, 0.80)',
        'btn-shadow': '0 4px 20px 0 rgba(60, 60, 67, 0.10)',
      }
    },
  },
  plugins: [],
};
export default config;