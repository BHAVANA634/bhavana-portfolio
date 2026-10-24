/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#080B18',
        violet: '#8B5CF6',
        cyan: '#22D3EE',
        ink: '#E8EAF6',
        muted: '#9AA0BE',
      },
      fontFamily: {
        head: ['var(--font-sora)', 'sans-serif'],
        body: ['var(--font-dm)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
