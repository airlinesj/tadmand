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
        "blush-pink": "#FFD1DC",
        "cream-white": "#FFFDD0",
        "rose-gold": "#B76E79",
        "soft-pink": "#FFE4E9",
        "muted-rose": "#D4A5a5",
      },
      backgroundImage: {
        "mesh-gradient":
          "radial-gradient(at 20% 50%, rgba(255, 209, 220, 0.3) 0px, transparent 50%), radial-gradient(at 60% 70%, rgba(183, 110, 121, 0.2) 0px, transparent 50%), radial-gradient(at 80% 20%, rgba(255, 228, 233, 0.25) 0px, transparent 50%)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans), -apple-system, BlinkMacSystemFont"],
        serif: ["var(--font-geist-mono), monospace"],
      },
      keyframes: {
        "fade-in-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(20px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "float": {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-20px)",
          },
        },
        "ribbon-wave": {
          "0%, 100%": {
            transform: "translateX(0)",
          },
          "50%": {
            transform: "translateX(10px)",
          },
        },
        "bow-tie": {
          "0%": {
            transform: "rotateZ(0deg) scale(1)",
          },
          "50%": {
            transform: "rotateZ(5deg) scale(1.05)",
          },
          "100%": {
            transform: "rotateZ(0deg) scale(1)",
          },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.6s ease-out",
        "float": "float 6s ease-in-out infinite",
        "ribbon-wave": "ribbon-wave 3s ease-in-out infinite",
        "bow-tie": "bow-tie 2s ease-in-out infinite",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
export default config;
