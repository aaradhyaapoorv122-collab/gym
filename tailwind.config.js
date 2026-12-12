/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090B10',
        'obsidian-elevated': '#11151D',
        graphite: '#252A32',
        silver: '#BFC5CC',
        'electric-orange': '#FF6A22',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'vault-radial':
          'radial-gradient(circle at 50% 45%, rgba(255, 106, 34, 0.16) 0%, rgba(37, 42, 50, 0.25) 35%, rgba(9, 11, 16, 0.96) 75%)',
      },
    },
  },
  plugins: [],
};
