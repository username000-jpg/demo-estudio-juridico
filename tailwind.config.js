/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        dark: '#020617',      // slate-950
        gold: '#f59e0b',      // amber-500
        goldHover: '#d97706', // amber-600
      }
    },
  },
  plugins: [],
}