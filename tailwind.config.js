/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b1b2b', // deep navy / charcoal
        teal: '#1aa297', // teal / emerald accent
        sand: '#f4f5f2', // soft light neutral background
        slate: '#1f2d3d',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 60px -24px rgba(0, 0, 0, 0.18)',
      },
    },
  },
  plugins: [],
}

