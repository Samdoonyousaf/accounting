/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FDFBD4',
          50: '#FEFDF0',
          100: '#FDFBD4',
          200: '#F5F2BD',
        },
        beige: {
          DEFAULT: '#D9D7B6',
          100: '#EAE8CE',
          200: '#E2E0C2',
          300: '#D9D7B6',
          400: '#C5C39F',
        },
        olive: {
          DEFAULT: '#545333',
          muted: '#878672',
          light: '#6F6E48',
          dark: '#3F3E25',
          deep: '#2E2D1A',
        },
        finance: {
          positive: '#3B5E2B',
          posbg: '#EAF0DF',
          negative: '#8C3B2B',
          negbg: '#F7E7E2',
        }
      },
      fontFamily: {
        cinzel: ['"Cinzel"', 'serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
