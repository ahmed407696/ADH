import type { Config } from 'tailwindcss';

/**
 * ADI HASH design tokens — centralized design system.
 * Colors: deep charcoal / metallic silver / white / electric blue.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}', './shared/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Charcoal / near-black surfaces
        ink: {
          DEFAULT: '#0B0F14',
          soft: '#141A22',
          card: '#1A2230',
          muted: '#4A5568',
          border: '#2A3442',
        },
        // Metallic silver / light surfaces
        silver: {
          DEFAULT: '#F4F6F9',
          soft: '#EAEEF4',
        },
        // Brand electric blue
        brand: {
          DEFAULT: '#2E7BFF',
          bright: '#22D3EE',
          deep: '#1B4FD8',
        },
      },
      fontFamily: {
        display: ['var(--font-sora)', 'Sora', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #2E7BFF 0%, #22D3EE 100%)',
        'brand-radial': 'radial-gradient(60% 60% at 50% 0%, rgba(46,123,255,0.25) 0%, rgba(11,15,20,0) 70%)',
        'grid-fade':
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-40': '40px 40px',
      },
      boxShadow: {
        glow: '0 0 60px -20px rgba(46,123,255,0.55)',
        card: '0 10px 40px -12px rgba(0,0,0,0.5)',
        soft: '0 2px 12px -2px rgba(11,15,20,0.12)',
      },
      borderRadius: {
        xl: '14px',
        '2xl': '20px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%,100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.8s ease both',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
