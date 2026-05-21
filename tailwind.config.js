/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        dm: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        red: {
          brand:   '#C8102E',
          dark:    '#9B0B22',
          light:   '#FF2D4A',
        },
        gold: {
          DEFAULT: '#F5A623',
          light:   '#FFD700',
        },
        cream:    '#FFF8F0',
        chezdark: '#1A0A0A',
        charcoal: '#2D1B1B',
        chezgray: '#6B4F4F',
        lightbg:  '#F9F0E8',
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        slideUp: 'slideUp 0.3s ease',
        fadeIn: 'fadeIn 0.2s ease',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%':      { transform: 'translateY(-16px) rotate(3deg)' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
