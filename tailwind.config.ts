import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0B0D',
        'bg-elevated': '#111318',
        surface: '#15171C',
        ink: '#EDEEEB',
        'ink-dim': '#9BA1A9',
        'ink-faint': '#5B6069',
        signal: '#7CFFC4',
        'signal-dim': '#4CC79A',
        line: 'rgba(237,238,235,0.08)',
        'line-strong': 'rgba(237,238,235,0.16)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        'clamp-hero': 'clamp(3.2rem, 10vw, 9.5rem)',
        'clamp-h1': 'clamp(2.4rem, 6vw, 5.5rem)',
        'clamp-h2': 'clamp(1.8rem, 4vw, 3.2rem)',
      },
      letterSpacing: {
        tightest: '-0.045em',
        widest2: '0.28em',
      },
      transitionTimingFunction: {
        signature: 'cubic-bezier(0.16, 1, 0.3, 1)',
        smooth: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
