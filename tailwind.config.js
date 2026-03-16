/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 20px 40px rgba(2, 6, 23, 0.45)',
      },
    },
  },
  plugins: [],
}

