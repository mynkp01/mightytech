/* eslint-disable @typescript-eslint/no-require-imports */
/** @type {import('tailwindcss').Config} */
module.exports = {
  // content: [
  //   "./app/**/*.{js,ts,jsx,tsx}",
  //   "./pages/**/*.{js,ts,jsx,tsx}",
  //   "./components/**/*.{js,ts,jsx,tsx}",
  // ],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xxs: "425px", // custom extra extra small
      xs: "480px", // custom extra small
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      fontFamily: {
        poppins: ["var(--font-Poppins-sans)"],
        reey: ["var(--font-Reey)"],
      },
      colors: {
        primary: {
          50: "#f4f2fa",
          100: "#e4dff6",
          200: "#c7bcf0",
          300: "#a595e9",
          400: "#8775df",
          500: "#54439c", // Base color
          600: "#4a3c8a",
          700: "#3d326f",
          800: "#312855",
          900: "#251e41",
          950: "#1c1631",
        },
        rosePink: {
          50: "#fff1f5",
          100: "#ffe0eb",
          200: "#ffbcd2",
          300: "#ff91b5",
          400: "#ff6897",
          500: "#ff5383", // Base color
          600: "#e0446f",
          700: "#bf375d",
          800: "#9e2c4d",
          900: "#832440",
          950: "#4f0f24",
        },
        black: "#161616",
        white: "#ffffff",
        grey: "#F2F1F3",
      },
      animation: {
        "meteor-effect": "meteor 5s linear infinite",
      },
      keyframes: {
        meteor: {
          "0%": { transform: "rotate(215deg) translateX(0)", opacity: "1" },
          "70%": { opacity: "1" },
          "100%": {
            transform: "rotate(215deg) translateX(-500px)",
            opacity: "0",
          },
        },
      },
    },
  },
  plugins: [require("tailwind-scrollbar-hide")],
};
