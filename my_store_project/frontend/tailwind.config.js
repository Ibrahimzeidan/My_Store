/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        sand: '#0B0B0C',
        ink: '#FFFFFF',
        bronze: '#D4AF37',
        clay: '#D4AF37',
        mist: '#1A1B1F',
        stone: '#B0B0B0',
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        display: ['var(--font-cormorant)'],
      },
      boxShadow: {
        glow: '0 22px 55px rgba(212, 175, 55, 0.18)',
        card: '0 12px 35px rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at top left, rgba(212,175,55,0.16), transparent 32%), radial-gradient(circle at bottom right, rgba(239,191,4,0.1), transparent 28%)',
      },
    },
  },
  plugins: [],
};
