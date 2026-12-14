/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        sage: {
          DEFAULT: '#C1DCDC',
          dark: '#A8CCCC',
        },
        charcoal: '#1E1E1E',
      },
    },
  },
  plugins: [],
}