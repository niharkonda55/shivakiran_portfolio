/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4A017',
          light: '#E5B748', // lightly lighter for hover states
          dark: '#B0830F',  // slightly darker for active states
        },
        navy: {
          DEFAULT: '#1F3A5F',
          dark: '#162A45',
        },
        charcoal: {
          DEFAULT: '#1E293B',
          light: '#334155',
        },
        ivory: '#F8F6F1',
        white: '#FFFFFF',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(31, 58, 95, 0.1)', // softer shadow using navy tint
        'card-hover': '0 20px 40px -12px rgba(31, 58, 95, 0.15)',
      },
    },
  },
  plugins: [],
}

