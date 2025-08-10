/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs pour le thème technologie/startup/innovation
        primary: {
          DEFAULT: '#007BFF',
          dark: '#0056b3',
          light: '#3395ff',
        },
        secondary: {
          DEFAULT: '#7B1FA2',
          dark: '#5c1779',
          light: '#9c27b0',
        },
        accent: {
          DEFAULT: '#40E0D0',
          dark: '#2fb8a8',
          light: '#5eecd9',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'inner-lg': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
        'highlight': '0 0 15px rgba(0, 123, 255, 0.5)',
      },
    },
  },
  plugins: [],
};
