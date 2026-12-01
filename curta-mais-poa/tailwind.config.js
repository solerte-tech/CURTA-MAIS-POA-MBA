export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        laranja: { DEFAULT: '#D95F1E', 100: '#FCE6D6', 600: '#C2531A', 700: '#B64A12' },
        tinta: '#0E2A47', marinho: '#0E2A47',
        agua: '#1B8DB0', mar: { DEFAULT: '#1B8DB0', 100: '#DDF0F6' },
        sol: { DEFAULT: '#F9B343', 100: '#FFF1DC' },
        areia: { DEFAULT: '#F6EBDA', 200: '#EFDFC8', 300: '#DDBD93' },
      },
      fontFamily: { sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      keyframes: { enter: { '0%': { opacity: 0, transform: 'translateY(14px)' }, '100%': { opacity: 1, transform: 'none' } } },
      animation: { enter: 'enter .45s ease-out both' },
    },
  },
}
