/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        salon: {
          cream: '#FAF7F2',
          sand: '#E8DFD4',
          rose: '#C9A9A6',
          blush: '#D4A5A5',
          gold: '#B8956C',
          charcoal: '#2C2825',
          muted: '#6B6560',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
