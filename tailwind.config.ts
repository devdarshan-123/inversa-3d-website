import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // SOFTWARE-OS system — pure black canvas, pure white type,
        // soft white glow only (accent lives in bloom/light, never in hue)
        ink: '#000000',
        void: '#000000',
        deep: '#080808', // panel / recessed surfaces
        panel: '#0D0D0D',
        paper: '#FFFFFF',
        ice: '#FFFFFF', // display white
        'white-70': 'rgba(255,255,255,0.72)',
        'white-40': 'rgba(255,255,255,0.42)',
        'white-15': 'rgba(255,255,255,0.15)',
        'white-08': 'rgba(255,255,255,0.08)',
        'white-04': 'rgba(255,255,255,0.045)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        eyebrow: '0.28em',
      },
      fontSize: {
        // fluid display scale
        mega: ['clamp(3rem, 11vw, 12rem)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        hero: ['clamp(2.6rem, 8vw, 8rem)', { lineHeight: '0.96', letterSpacing: '-0.035em' }],
        h2: ['clamp(2rem, 5.5vw, 5rem)', { lineHeight: '1.0', letterSpacing: '-0.03em' }],
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
        power: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'grain-shift': {
          '0%,100%': { transform: 'translate(0,0)' },
          '25%': { transform: 'translate(-2%, 1%)' },
          '50%': { transform: 'translate(1%, -2%)' },
          '75%': { transform: 'translate(2%, 2%)' },
        },
      },
      animation: {
        grain: 'grain-shift 8s steps(4) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
