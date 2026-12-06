/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'display': ['"Bricolage Grotesque"', 'Inter', 'sans-serif'],
      },
      colors: {
        // Single accent: ink cobalt
        primary: {
          50: '#EEF1FE',
          100: '#DDE3FC',
          200: '#BCC7F8',
          300: '#93A3F1',
          400: '#6878E6',
          500: '#4A55D6',
          600: '#3A41BD',
          700: '#30349A',
          800: '#292C7A',
          900: '#232560',
        }
      }
    },
  },
  plugins: [],
}