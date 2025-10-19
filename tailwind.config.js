/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#2563eb',
        'brand-orange': '#f97316',
        'dark-gray': '#111827'
      }
    },
  },
  plugins: [],
}