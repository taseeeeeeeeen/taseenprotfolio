/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        space: { DEFAULT: '#121117', deep: '#0E0D12' },
        glass: '#23212C',
        cream: { soft: '#EDEDF2' },
        muted: '#9A97A6',
        vanilla: '#F1FEC8',
      },
      fontFamily: {
        display: ['Winked', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
