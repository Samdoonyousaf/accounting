/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        porcelain: {
          DEFAULT: '#F5F6F2',
          50: '#FAFBF8',
          100: '#F5F6F2',
          200: '#EAECE4',
          300: '#DDE0D4',
        },
        midnight: {
          DEFAULT: '#233449',
          light: '#2E445F',
          dark: '#172332',
          deep: '#0F1822',
        },
        petrol: {
          DEFAULT: '#397875',
          light: '#4C9B97',
          dark: '#2A5A58',
          subtle: '#E7F1F0',
        },
        sage: {
          DEFAULT: '#DCE7E1',
          light: '#EDF3F0',
          dark: '#BCCFC5',
          border: '#D8DFDA',
        },
        amber: {
          DEFAULT: '#C58B4A',
          light: '#D9A469',
          dark: '#A66F31',
          subtle: '#FBF5EE',
        },
        ink: {
          primary: '#26313B',
          secondary: '#68747C',
          muted: '#8D99A1',
        },
        border: {
          subtle: '#D8DFDA',
          strong: '#BCCFC5',
        }
      },
      fontFamily: {
        cinzel: ['"Cinzel"', 'serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 2px 10px rgba(35, 52, 73, 0.04)',
        'elevated': '0 12px 30px -8px rgba(35, 52, 73, 0.08), 0 4px 12px -2px rgba(35, 52, 73, 0.04)',
        'card-hover': '0 20px 40px -12px rgba(35, 52, 73, 0.16), 0 8px 16px -4px rgba(57, 120, 117, 0.08)',
        'midnight-glow': '0 20px 50px -15px rgba(15, 24, 34, 0.35)',
      }
    },
  },
  plugins: [],
}
