/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enables class-based dark mode
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#10b981', // Emerald 500 (representing natural field turf)
          light: '#34d399', // Emerald 400
          dark: '#047857', // Emerald 700
        },
        accent: {
          DEFAULT: '#a3e635', // Lime 400 (neon athletic styling)
          light: '#bef264', // Lime 300
          dark: '#84cc16', // Lime 500
        },
        secondary: {
          DEFAULT: '#f97316', // Orange 500 (active elements/warning/action CTAs)
          light: '#fb923c', // Orange 400
          dark: '#ea580c', // Orange 600
        },
        darkBg: {
          DEFAULT: '#090d16', // Sleek deep sports night slate
          card: '#111827', // Card elements background
          border: '#1f2937', // Border elements in dark mode
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'turf-gradient': 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)', // Deep emerald/forest gradient
        'admin-gradient': 'linear-gradient(135deg, #090d16 0%, #1e1b4b 100%)',
      }
    },
  },
  plugins: [],
}
