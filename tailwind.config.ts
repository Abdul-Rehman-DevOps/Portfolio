import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#050505',
          elevated: '#0D0909',
          muted: '#120909',
        },
        brand: {
          DEFAULT: '#DC2626',
          cyan: '#EF4444',
          violet: '#991B1B',
        },
        surface: {
          950: '#050505',
          900: '#0D0909',
          800: '#160B0B',
          700: '#241010',
          600: '#3A1515',
        },
        accent: {
          DEFAULT: '#EF1D1D',
          muted: '#B91C1C',
          dim: '#7F1D1D',
        },
        border: {
          DEFAULT: '#3F1515',
          muted: '#251010',
        },
        domain: {
          cloud: '#EF4444',
          ai: '#F87171',
          blockchain: '#DC2626',
          security: '#B91C1C',
        },
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      boxShadow: {
        'glow-cyan': '0 0 42px -12px rgba(220, 38, 38, 0.36)',
        'glow-purple': '0 0 42px -12px rgba(185, 28, 28, 0.32)',
        'glow-green': '0 0 42px -12px rgba(239, 68, 68, 0.26)',
        'glow-orange': '0 0 42px -12px rgba(127, 29, 29, 0.3)',
        'glow-cyan-sm': '0 0 24px -10px rgba(220, 38, 38, 0.28)',
        'glow-purple-sm': '0 0 24px -10px rgba(185, 28, 28, 0.24)',
        'glow-green-sm': '0 0 24px -10px rgba(239, 68, 68, 0.2)',
        'glow-orange-sm': '0 0 24px -10px rgba(127, 29, 29, 0.24)',
        card: '0 1px 0 0 rgba(255,255,255,0.06) inset',
        float: '0 18px 60px -24px rgba(220,38,38,0.28)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display: ['2.25rem', { lineHeight: '1.15', fontWeight: '800' }],
        'display-sm': ['1.75rem', { lineHeight: '1.2', fontWeight: '800' }],
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
        'fade-in-right': 'fade-in-right 0.5s ease-out forwards',
        'glow-pulse': 'glow-pulse 5s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 24s ease-in-out infinite',
        float: 'float 5.5s ease-in-out infinite',
        shimmer: 'shimmer 2.5s ease-in-out infinite',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-right': {
          '0%': { opacity: '0', transform: 'translateX(12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.18' },
          '50%': { opacity: '0.32' },
        },
        'gradient-shift': {
          '0%, 100%': { opacity: '0.012' },
          '50%': { opacity: '0.028' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
