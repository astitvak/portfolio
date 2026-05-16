/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0A192F',
        surface: '#112240',
        gold: '#C5A059',
        aquamarine: '#64FFDA',
        slate: '#8892b0',
        lightest: '#ccd6f6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
        tight: '-0.01em',
        widest: '0.1em',
      },
      boxShadow: {
        'ambient': '0px 10px 30px rgba(2, 12, 27, 0.7)',
        'ambient-hover': '0px 20px 40px rgba(2, 12, 27, 0.9)',
      },
      transitionTimingFunction: {
        'slick': 'cubic-bezier(0.645, 0.045, 0.355, 1)',
      }
    },
  },
  plugins: [],
}
