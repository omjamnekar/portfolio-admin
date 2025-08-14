/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Map commonly used utilities to CSS variables
        white: 'var(--foreground)',
        black: 'var(--background)',
        dark: {
          300: 'var(--foreground-muted)',
          400: 'var(--foreground-subtle)',
          500: 'var(--border)',
          600: 'var(--border)',
          700: 'var(--border)',
          800: 'var(--border-subtle)',
          900: 'var(--background)',
        },
      },
    },
  },
  plugins: [],
}