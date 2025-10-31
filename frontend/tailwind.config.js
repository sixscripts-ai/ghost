/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#222222',
          dark: '#1a1a1a',
          light: '#2d2d2d',
        },
        secondary: {
          DEFAULT: '#383838',
          dark: '#2d2d2d',
          light: '#4a4a4a',
        },
        accent: {
          DEFAULT: '#F8F8F8',
          dark: '#e8e8e8',
          light: '#ffffff',
        },
        dark: {
          DEFAULT: '#222222',
          100: '#2d2d2d',
          200: '#383838',
          300: '#4a4a4a',
          400: '#5c5c5c',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      transitionDuration: {
        DEFAULT: '300ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease',
      },
    },
  },
  plugins: [],
}
