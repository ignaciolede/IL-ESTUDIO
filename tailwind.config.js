/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#DBDBDB',
        ink: '#0A0A0A',
        line: '#BABABA',
        muted: '#6B6B68',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Montreal"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
