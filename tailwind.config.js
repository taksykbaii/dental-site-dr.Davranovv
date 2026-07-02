/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'revflow-blue': '#1D4ED8',
        'revflow-light': '#DBEAFE',
        premium: {
          gold: '#1D4ED8',
          dark: '#1A1A1A',
          light: '#F8F8F8',
          accent: '#1D4ED8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
