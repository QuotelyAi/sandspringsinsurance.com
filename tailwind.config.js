/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf9e7',
          100: '#fbf0c4',
          200: '#f7e08a',
          300: '#f0ca4a',
          400: '#e5b82a',
          500: '#CFB53B',
          600: '#b89a1e',
          700: '#96791a',
          800: '#7a621c',
          900: '#654f1d',
        },
        silver: {
          DEFAULT: '#C0C0C0',
          light: '#E8E8E8',
          dark: '#808080',
        },
      },
    },
  },
  plugins: [],
};
