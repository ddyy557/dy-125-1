/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        bento: {
          cream: '#FDF8F0',
          creamLight: '#FEFDF9',
          wood: '#D4A574',
          woodDark: '#B8895A',
          woodLight: '#E8C9A0',
          matcha: '#7BA05B',
          matchaDark: '#5D7E42',
          matchaLight: '#A5C486',
          salmon: '#E8958A',
          salmonLight: '#F2B8B0',
          sky: '#A8C5DA',
          skyLight: '#D4E4F0',
          ink: '#4A3F35',
          inkLight: '#7A6E63',
        },
      },
      fontFamily: {
        display: ['"Noto Serif SC"', 'serif'],
        body: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        bento: '0 4px 24px -8px rgba(74, 63, 53, 0.12)',
        bentoHover: '0 12px 40px -12px rgba(74, 63, 53, 0.2)',
        bentoLid: '0 8px 32px -4px rgba(74, 63, 53, 0.18)',
      },
      animation: {
        'bounce-soft': 'bounce-soft 0.6s cubic-bezier(0.28, 0.84, 0.42, 1)',
        'slide-down': 'slide-down 0.4s cubic-bezier(0.28, 0.84, 0.42, 1)',
        'fade-in-up': 'fade-in-up 0.6s cubic-bezier(0.28, 0.84, 0.42, 1) forwards',
        'pulse-soft': 'pulse-soft 2.5s ease-in-out infinite',
        'lid-open-1': 'lid-open-1 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'lid-open-2': 'lid-open-2 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.15s forwards',
        'lid-open-3': 'lid-open-3 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s forwards',
        'scale-in': 'scale-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'fly-to-cart': 'fly-to-cart 0.6s cubic-bezier(0.5, -0.5, 0.75, 0.2) forwards',
      },
      keyframes: {
        'bounce-soft': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.15)' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.75' },
        },
        'lid-open-1': {
          '0%': { transform: 'translateY(0) rotateX(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-60px) rotateX(-25deg)', opacity: '0' },
        },
        'lid-open-2': {
          '0%': { transform: 'translateY(0) rotateX(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-50px) rotateX(-20deg)', opacity: '0' },
        },
        'lid-open-3': {
          '0%': { transform: 'translateY(0) rotateX(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-40px) rotateX(-15deg)', opacity: '0' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'fly-to-cart': {
          '0%': { transform: 'scale(1) translate(0, 0)', opacity: '1' },
          '100%': { transform: 'scale(0.3) translate(var(--fly-x), var(--fly-y))', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
