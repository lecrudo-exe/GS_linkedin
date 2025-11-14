/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        base: {
          claro: "#f5f5f7",
          escuro: "#0f172a",
        },
        destaque: "#6366f1",
      },
    },
  },
  plugins: [],
}
