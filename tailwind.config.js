/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0f0f0f',
          800: '#1a1a1a',
          700: '#2a2a2a',
          600: '#444444',
          500: '#666666',
          400: '#888888',
          300: '#aaaaaa',
          200: '#dddddd',
          100: '#f0f0f0',
          50: '#f8f8f6',
        },
        orange: {
          DEFAULT: '#FF6A00',
          bright: '#FF8533',
          dark: '#E55A00',
          deep: '#CC4F00',
          50: '#FFF4ED',
          100: '#FFE4D1',
          200: '#FFC7A3',
        },
        wa: '#25D366',
        wadark: '#1ea957',
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.2,0.9,0.3,1) forwards',
        'fade-in': 'fadeIn 0.8s ease forwards',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(0.4,0,0.6,1) infinite',
        marquee: 'marquee 40s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(34,197,94,0.5)' },
          '50%': { boxShadow: '0 0 0 8px rgba(34,197,94,0)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.6)', opacity: '0.8' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(0,0,0,0.08)',
        card: '0 10px 30px -8px rgba(0,0,0,0.12)',
        big: '0 20px 50px -12px rgba(0,0,0,0.15)',
        orange: '0 12px 30px -8px rgba(255,106,0,0.4)',
      },
      borderRadius: {
        '4xl': '32px',
        '5xl': '40px',
      },
    },
  },
  plugins: [],
};
