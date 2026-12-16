/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
      },
      colors: {
        ember: {
          400: "#ffc381",
          500: "#e9a765",
          600: "#a64619",
        },
        char: {
          950: "#101610",
          900: "#192119",
          800: "#222c22",
          700: "#394438",
        },
      },
      boxShadow: {
        glow: "0 12px 30px -15px #0008",
      },
    },
  },
  plugins: [],
};
