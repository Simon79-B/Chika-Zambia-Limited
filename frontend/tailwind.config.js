/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#126149",
          gold: "#c89b3c",
          charcoal: "#202124"
        }
      }
    }
  },
  plugins: []
};

