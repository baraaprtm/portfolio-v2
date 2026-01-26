/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      colors: {
        primary: {
          400: "#E879F9",
          500: "#D946EF",
          600: "#C026D3",
        },
        secondary: {
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
        },
      },
      letterSpacing: {
        tech: "-0.025em",
      },
    },
  },
  plugins: [],
};
