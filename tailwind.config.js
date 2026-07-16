/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        saffron: {
          50:  "#fff8f0",
          100: "#ffecd5",
          200: "#ffd4a0",
          300: "#ffb85a",
          400: "#ff9b2e",
          500: "#f97316",
          600: "#e05e08",
          700: "#b84a09",
          800: "#923b10",
          900: "#783210",
        },
        narmada: {
          50:  "#f0fafb",
          100: "#d9f2f5",
          200: "#b0e4eb",
          300: "#77ceda",
          400: "#3db2c3",
          500: "#2196a8",
          600: "#1d798e",
          700: "#1d6274",
          800: "#1e5160",
          900: "#1d4452",
        },
        cream: "#fdf6ec",
        gold: "#c9922a",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Hind'", "sans-serif"],
        devanagari: ["'Tiro Devanagari Sanskrit'", "serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        marquee: "marquee 20s linear infinite",
      },
    },
  },
  plugins: [],
};