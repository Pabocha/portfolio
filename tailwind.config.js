/** Les couleurs sont définies dans src/index.css (thèmes clair et sombre). */
const token = (name) => `var(--${name})`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        page: token('page'),
        surface: token('surface'),
        ink: token('ink'),
        muted: token('muted'),
        line: token('line'),
        brand: token('brand'),
        'on-brand': token('on-brand'),
        panel: token('panel'),
        'panel-soft': token('panel-soft'),
        sun: token('sun'),
        night: token('night'),
        danger: token('danger'),
      },
      fontFamily: { sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'] },
      maxWidth: { wrap: '72rem' },
    },
  },
  plugins: [],
}
