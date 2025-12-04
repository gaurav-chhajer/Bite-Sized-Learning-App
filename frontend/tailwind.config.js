
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#020202',
        surface: '#0B0B0B',
        neonGreen: '#24FF8E',
        neonPurple: '#B982FF'
      }
    },
    fontFamily: {
      sans: ['Inter', 'system-ui']
    }
  },
  plugins: []
};
