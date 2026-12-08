/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spotify: {
          green: '#1DB954',
          'green-dark': '#1AA34A',
          black: '#191414',
          'gray-dark': '#121212',
          'gray-medium': '#1f1f1f',
          'gray-light': '#282828',
          'gray-lighter': '#3e3e3e',
          white: '#FFFFFF',
          'white-secondary': '#b3b3b3',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
