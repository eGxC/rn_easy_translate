/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E90FF',
          dark: '#1976D2',
          light: '#42A5F5',
        },
        secondary: {
          DEFAULT: '#9C27B0',
          dark: '#7B1FA2',
          light: '#BA68C8',
        },
        success: {
          DEFAULT: '#4CAF50',
          dark: '#388E3C',
          light: '#81C784',
        },
        danger: {
          DEFAULT: '#FF5722',
          dark: '#E64A19',
          light: '#FF8A65',
        },
        dark: {
          DEFAULT: '#1A1A2E',
          light: '#252541',
          lighter: '#2D2D44',
        },
        'gradient-blue': {
          start: '#1E90FF',
          end: '#0066CC',
        },
        'gradient-purple': {
          start: '#9C27B0',
          end: '#6A1B9A',
        },
        'gradient-green': {
          start: '#4CAF50',
          end: '#2E7D32',
        },
        'gradient-orange': {
          start: '#FF5722',
          end: '#D84315',
        },
      },
      fontFamily: {
        regular: ['System'],
        medium: ['System'],
        semibold: ['System'],
        bold: ['System'],
      },
    },
  },
  plugins: [],
};
