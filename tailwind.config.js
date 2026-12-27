/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{astro,js,jsx,ts,tsx}"
  ],
  theme: {
    // 値の定義元は src/styles/global.css。ここでは参照だけを行う。
    screens: {
      md: '768px',
      lg: '1024px',
    },
    extend: {
      colors: {
        body: 'var(--bg-body)',
        surface: 'var(--bg-surface)',
        main: 'var(--text-main)',
        muted: 'var(--text-muted)',
        line: 'var(--border-color)',
      },
      fontFamily: {
        sans: 'var(--font-base)',
      },
      spacing: {
        header: 'var(--header-height)',
      },
    },
  },
  plugins: [],
} 