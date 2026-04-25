import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        bg_base: '#0A0A0F',
        bg_surface: '#12121A',
        bg_elevated: '#1A1A24',
        text_primary: '#F2EFE9',
        text_secondary: '#8B8B94',
        text_muted: '#56565E',
        accent_molten: '#FF5E1A',
        accent_glow: '#FFB57A',
        accent_electric: '#6EE7FF',
        hairline: 'rgba(255, 255, 255, 0.08)',
        hairline_strong: 'rgba(255, 255, 255, 0.16)'
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace']
      },
      fontSize: {
        'display-xs': ['clamp(2.5rem, 6vw, 4rem)', { lineHeight: '0.95' }],
        'display-sm': ['clamp(3rem, 8vw, 6rem)', { lineHeight: '0.92' }],
        'display-md': ['clamp(4rem, 11vw, 9rem)', { lineHeight: '0.88' }],
        'display-lg': ['clamp(5rem, 14vw, 12rem)', { lineHeight: '0.86' }],
        'display-xl': ['clamp(6rem, 18vw, 16rem)', { lineHeight: '0.84' }]
      },
      letterSpacing: {
        tightest: '-0.04em',
        eyebrow: '0.18em'
      },
      animation: {
        'marquee': 'marquee 40s linear infinite',
        'pulse_dot': 'pulse_dot 2.4s ease-in-out infinite',
        'aurora': 'aurora 18s ease-in-out infinite',
        'peel_up': 'peel_up 1.1s cubic-bezier(0.85, 0, 0.15, 1) forwards'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' }
        },
        pulse_dot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(1.4)' }
        },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)', opacity: '0.6' },
          '50%': { transform: 'translate3d(2%, -3%, 0) rotate(8deg)', opacity: '0.85' }
        },
        peel_up: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(-100%)', opacity: '0' }
        }
      }
    }
  },
  plugins: []
};

export default config;
