export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        areia: { DEFAULT: '#F6EBDA', 200: '#EFDFC8', 300: '#DDBD93' },
        salvia: { DEFAULT: '#9DB39C', 100: '#E3EBE2', 700: '#2F5D50' },
        terracota: { DEFAULT: '#C2643B', 100: '#F3D9CB' },
        tinta: '#1F3A3D',
      },
      fontFamily: { sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      keyframes: {
        enter: { '0%': { opacity: 0, transform: 'translateY(14px)' }, '100%': { opacity: 1, transform: 'none' } },
      },
      animation: { enter: 'enter .45s ease-out both' },
    },
  },
}
