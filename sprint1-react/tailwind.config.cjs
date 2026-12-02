/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        risk: {
          100: "#fff0f0",
          200: "#e4e4e4",
          300: "#fbbf24",
        }
      }
    },
  },
  plugins: [],
}