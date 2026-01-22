/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc5fb',
          400: '#36a8f9',
          500: '#4A90E2', // Main Campus Blue
          600: '#0070d6',
          700: '#0059b3',
          800: '#004c95',
          900: '#00407a',
        },
        accent: {
          50: '#fff4ed',
          100: '#ffe6d4',
          200: '#ffc6a8',
          300: '#ff9d70',
          400: '#FF6B35', // Vitality Orange
          500: '#f84d12',
          600: '#ea3206',
          700: '#c22105',
          800: '#9a1a09',
          900: '#7c180b',
        }
      }
    },
  },
  plugins: [],
};
