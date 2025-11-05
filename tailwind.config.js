/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        avenir: ["Avenir", "Inter", "sans-serif"],
      },
      colors: {
        aether: {
          50: "#e6fbff",
          100: "#c2f3ff",
          300: "#3fe6ff",
          500: "#13c2d7",
          700: "#0ea5b6"
        }
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(90deg, rgba(19, 194, 215, 0.08), rgba(19,194,215,0.02))',
      }
    },
  },
  plugins: [],
}