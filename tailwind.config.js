/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        kraft: 'var(--kraft)',
        'bg-80': 'var(--bg-80)',
        'surface-60': 'var(--surface-60)',
        'kraft-30': 'var(--kraft-30)',
        'kraft-40': 'var(--kraft-40)',
        'kraft-50': 'var(--kraft-50)',
        'kraft-60': 'var(--kraft-60)',
        'kraft-70': 'var(--kraft-70)',
        primary: {
          DEFAULT: 'var(--primary)',
          600: 'var(--primary-600)'
        },
        'primary-20': 'var(--primary-20)',
        accent: 'var(--accent)',
        'accent-20': 'var(--accent-20)',
        accent2: 'var(--accent2)',
        'accent2-20': 'var(--accent2-20)',
        accent3: 'var(--accent3)',
        'accent3-20': 'var(--accent3-20)',
        text: 'var(--text)',
        'text-70': 'var(--text-70)',
        'text-80': 'var(--text-80)',
        'text-90': 'var(--text-90)',
        muted: 'var(--muted)'
      },
      boxShadow: {
        soft: '0 4px 24px rgba(0,0,0,0.06)'
      },
      borderRadius: {
        card: '18px',
        pill: '999px'
      }
    },
  },
  plugins: [],
}
