/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--theme-primary)',
        secondary: 'var(--theme-secondary)',
        bgTheme: 'var(--theme-bg)',
        cardTheme: 'var(--theme-card)',
        accent: 'var(--theme-accent)',
        textTheme: 'var(--theme-text)',
        textMuted: 'var(--theme-text-muted)',
        borderTheme: 'var(--theme-border)',
      },
    },
  },
  plugins: [],
}
