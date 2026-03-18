/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          forest: {
            50: "#f0f7f0",
            100: "#d8ecd8",
            200: "#b0d9b0",
            300: "#7ebe80",
            400: "#4fa352",
            500: "#2d7a30",
            600: "#1f6122",
            700: "#1a5020",
            800: "#16401b",
            900: "#0f3015",
            950: "#072009",
          },
          earth: {
            50: "#faf6f2",
            100: "#f2e8dc",
            200: "#e4cfb8",
            300: "#d1ae8c",
            400: "#bc8d63",
            500: "#a87047",
            600: "#8a583b",
            700: "#6e4530",
            800: "#4a3728",
            900: "#3a2a1f",
            950: "#1e1410",
          },
          cream: "#F8F6F1",
          sage: "#A8B5A0",
          "brand-orange": "#FF6B35",
        },
        fontFamily: {
          heading: ["Oswald", "sans-serif"],
          body: ["Inter", "sans-serif"],
        },
      },
    },
    plugins: [],
  }