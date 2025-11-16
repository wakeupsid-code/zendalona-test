const { heroui } = require("@heroui/theme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "// Add your project source paths too",
    "./node_modules/@heroui/theme/dist/components/(button|card|ripple|spinner).js"
  ],
  theme: {
    extend: {
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(40px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeInRight: {
          "0%": { opacity: 0, transform: "translateX(60px)" },
          "100%": { opacity: 1, transform: "translateX(0)" },
        },
        fadeOutLeft: {
          "0%": { opacity: 1, transform: "translateX(0)" },
          "100%": { opacity: 0, transform: "translateX(-60px)" },
        },
        floatRightLeft: {
  "0%, 100%": { transform: "translateX(0)" },
  "50%": { transform: "translateX(8px)" },
},

      },
      animation: {
        "fade-in": "fadeIn 1s ease-out forwards",
        "fade-in-up": "fadeInUp 1s ease-out forwards",
         "fade-in-right": "fadeInRight 1s ease-out forwards",
        "fade-out-left": "fadeOutLeft 1s ease-in forwards",
        "float-right-left": "floatRightLeft 3s ease-in-out infinite",

      },
    },
  },
  darkMode: "class",
  plugins: [heroui()],
};
