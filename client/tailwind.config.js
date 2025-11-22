/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f0c29', // Deep purple/black
        surface: '#302b63',    // Lighter purple
        primary: '#24243e',
        accent: '#00d2ff',     // Cyan neon
        secondary: '#3a7bd5',  // Blue
        success: '#00b09b',
        warning: '#f12711',
        glass: 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
