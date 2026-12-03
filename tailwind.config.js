/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '976px',
      xl: '1440px',
    },
    extend: {
      spacing: {
        128: '32rem',
        144: '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        sans: ['var(--font-body)', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      fontWeight: {
        light: '300',
        medium: '500',
        bold: '700',
      },
      // Colors are CSS variables (RGB triplets) so the light/dark theme can
      // switch at runtime. The `js-*` names are kept so existing classes work.
      colors: {
        js: {
          yellow: 'rgb(var(--c-accent) / <alpha-value>)',
          'yellow-dim': 'rgb(var(--c-accent) / <alpha-value>)',
          black: 'rgb(var(--c-on-accent) / <alpha-value>)',
          void: 'rgb(var(--c-bg) / <alpha-value>)',
          surface: 'rgb(var(--c-surface) / <alpha-value>)',
          ink: 'rgb(var(--c-ink) / <alpha-value>)',
          muted: 'rgb(var(--c-muted) / <alpha-value>)',
          rule: 'rgb(var(--c-rule) / <alpha-value>)',
        },
        yellow: '#FFD800',
        'gray-dark': '#121212',
        gray: '#6e6e6e',
        'gray-light': '#c7c7c7',
      },
    },
  },
  plugins: [],
}
