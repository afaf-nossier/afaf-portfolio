/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0b1120",
          800: "#131b2e",
        },
        card: "#162036",
        accent: "#4db5ff",
      },
      boxShadow: {
        glow: "0 0 80px 10px rgba(77, 181, 255, 0.18)",
      },
    },
  },
  plugins: [],
};
