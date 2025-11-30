/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gold': '#F5D76E',
        'cream': '#FAF8F3',
        'dark-gray': '#2C2C2C',
        'water-dark': '#0A4A5A',
        'water-medium': '#0F5A6A',
        'water-light': '#1A6B7A',
        'footer-bg': '#4A5247',
        'footer-text': '#E0E0E0',
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
        'sans': ['Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

