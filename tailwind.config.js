/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#F7F2E9',
          200: '#EFE5D5',
          300: '#E2D2BA',
        },
        forest: {
          700: '#2E473B',
          800: '#22362D',
          900: '#17251E',
        },
        terracotta: {
          500: '#C4623E',
          600: '#A84E2D',
          700: '#853B20',
        },
        ochre: {
          500: '#E0A458',
          600: '#C78A3E',
        },
      },
    },
  },
};
