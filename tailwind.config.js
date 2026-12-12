/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { petrol: { DEFAULT: '#0E4D52', dark: '#0A373B', soft: '#CFE0DA' }, sand: { DEFAULT: '#EADFCF', light: '#F4EDE2' }, paper: '#FBFAF7', ink: '#12302F' },
    fontFamily: { display: ['Fraunces', 'Georgia', 'serif'], sans: ['Figtree', 'system-ui', 'sans-serif'] },
  } },
}
