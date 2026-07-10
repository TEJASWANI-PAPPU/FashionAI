export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Space Grotesk", "Inter", "ui-sans-serif", "system-ui"],
        display: ["Playfair Display", "Georgia", "serif"]
      },
      colors: {
        ink: "#141414",
        silk: "#f8f5f1",
        accent: "#be123c",
        jade: "#0f766e",
        limepop: "#d9f99d",
        denim: "#1d4ed8"
      }
    }
  },
  plugins: []
};
