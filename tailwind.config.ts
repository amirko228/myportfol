import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Дизайн-токены — монохром + один акцент
        bone: '#F2F0EB',
        ink: '#0A0A0A',
        graphite: '#161616',
        ash: '#9A9A98',
        smoke: '#3A3A38',
        // Акцент: vermillion (агрессивный, тёплый)
        acid: '#E63A1F',
        'acid-hover': '#FF4A28',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // Дисплейные размеры через clamp — масштабируются от мобилки до 4K
        'mega': 'clamp(4rem, 20vw, 22rem)',
        'huge': 'clamp(3rem, 12vw, 14rem)',
        'big':  'clamp(2.25rem, 8vw, 9rem)',
        'lead': 'clamp(1.25rem, 2.4vw, 2rem)',
      },
      letterSpacing: {
        tightest: '-0.06em',
        tighter:  '-0.03em',
      },
      transitionTimingFunction: {
        // Кастомные кривые
        'expo':  'cubic-bezier(0.16, 1, 0.3, 1)',
        'power': 'cubic-bezier(0.77, 0, 0.175, 1)',
        'silk':  'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      transitionDuration: {
        '600': '600ms',
        '900': '900ms',
        '1200': '1200ms',
      },
      animation: {
        'marquee':       'marquee 40s linear infinite',
        'marquee-slow':  'marquee 80s linear infinite',
        'marquee-rev':   'marquee-rev 50s linear infinite',
        'noise':         'noise 0.6s steps(2) infinite',
        'blink':         'blink 1.4s steps(2) infinite',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-rev': {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        noise: {
          '0%':   { transform: 'translate(0, 0)' },
          '50%':  { transform: 'translate(-1px, 1px)' },
          '100%': { transform: 'translate(1px, -1px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
