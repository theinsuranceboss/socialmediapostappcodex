/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        noir: "#0a0a0a",
        coal: "#111111",
        ember: "#d6a84f",
        amberline: "rgba(214, 168, 79, 0.38)",
      },
      boxShadow: {
        noir: "0 24px 80px rgba(0, 0, 0, 0.45)",
        ember: "0 0 34px rgba(214, 168, 79, 0.18)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
