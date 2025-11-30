/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0e7490", // teal
          light: "#38bdf8",
          dark: "#036672"
        },
        accent: "#e0f2fe"
      },
      boxShadow: {
        card: "0 1px 4px 0 rgb(20 20 20 / 0.06), 0 1.5px 6px 0 rgb(20 20 20 / 0.10)"
      }
    }
  },
  plugins: []
};
