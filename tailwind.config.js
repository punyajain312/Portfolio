/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        text: 'var(--text)',
        heading: 'var(--heading)',
        muted: 'var(--muted)',
        rule: 'var(--rule)',
        hover: 'var(--hover)',
        accent: 'var(--accent)',
        'tag-bg': 'var(--tag-bg)',
        'tag-text': 'var(--tag-text)',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
