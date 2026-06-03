/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        brand: {
          // Primary: deep navy from the logo arch
          navy: "#1a2540",
          // Accent: steel blue from the logo arch sweep
          blue: "#1565C0",
          // Lighter accent for hover/highlight
          skyblue: "#1e88e5",
          // Dark background
          dark: "#0d1526",
          // Charcoal text
          charcoal: "#1e293b",
          // Soft light background
          light: "#f0f4f8",
          // Muted white
          offwhite: "#f8fafc",
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    }
  },
  plugins: []
};

