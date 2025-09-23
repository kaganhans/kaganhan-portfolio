/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#5B5BEF',
        ink: { DEFAULT: '#1F2937', soft: '#4B5563' },
      },
      boxShadow: { hero: '0 20px 60px rgba(33,53,125,0.35)' },
    },
  },
  darkMode: 'class',
  plugins: [],
}
