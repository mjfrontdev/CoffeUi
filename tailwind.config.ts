import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#f9f6f1',
          100: '#f3ece3',
          200: '#e7d8c7',
          300: '#d7c0a1',
          400: '#c4a074',
          500: '#a67854',
          600: '#875a3c',
          700: '#6c432f',
          800: '#4c2d20',
          900: '#2f1a12'
        },
        cream: '#f7efe6',
        espresso: '#1a0f0a',
        latte: '#d9c1a3'
      },
      fontFamily: {
        sans: ['IRANSansX', 'Poppins', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif']
      },
      boxShadow: {
        card: '0 20px 50px rgba(0, 0, 0, 0.08)'
      }
    }
  },
  plugins: []
} satisfies Config;

