/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: { DEFAULT: '#4F2233', dark: '#3A1A25', light: '#6B3446' },
        beige: '#F5EFE3',
        ivory: '#FFFDF8',
        gold: { DEFAULT: '#B69A65', light: '#D9C49A', dark: '#8E7646' },
        brown: '#35251F',
      },
      fontFamily: {
        script: 'var(--font-script)',
        heading: 'var(--font-heading)',
        body: 'var(--font-body)',
        display: 'var(--font-display)',
      },
      animation: { 'spin-slow': 'spin 90s linear infinite' },
      boxShadow: {
        card: '0 1px 2px rgba(53,37,31,.06), 0 12px 32px -12px rgba(79,34,51,.18)',
      },
    },
  },
  plugins: [],
};
