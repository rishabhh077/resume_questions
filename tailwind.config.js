import colors from 'tailwindcss/colors';

/*
 * Third Umpire Review: a floodlit night match.
 * The app was first written for a light theme. Instead of rewriting every class,
 * the scales below are re-pointed so the same semantic names land on the dark
 * world: `*-50` is now the deepest tint and `*-900` the brightest text.
 */
const flip = (s) => ({
  50: s[950],
  100: s[900],
  200: s[800],
  300: s[700],
  400: s[400],
  500: s[500],
  600: s[400],
  700: s[300],
  800: s[200],
  900: s[100],
  950: s[50],
});

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Archivo Variable"', 'Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Archivo Variable"', 'Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Stadium night: ground, panels, crease-white type.
        navy: {
          50: '#0c1736',
          100: '#1c2a55',
          200: '#2b3b6c',
          300: '#5d6c98',
          400: '#8592b8',
          500: '#a2acce',
          600: '#bfc7e1',
          700: '#d5dbed',
          800: '#e7ebf5',
          900: '#f5f7fb',
          950: '#040815',
        },
        // Umpire gold: the primary action and the active state.
        brand: {
          50: '#231d0c',
          100: '#3a2f0f',
          200: '#5b4812',
          300: '#8a6c10',
          400: '#f5b700',
          500: '#f5b700',
          600: '#ffc933',
          700: '#ffd766',
          800: '#ffe399',
          900: '#fff1cc',
        },
        stadium: '#0a1430',
        panel: '#101c40',
        lift: '#16244f',
        ink: '#0a1430',
        crease: '#f5f7fb',
        pitch: { DEFAULT: '#3fa34d', deep: '#2e7d3a', light: '#7fd08a' },
        ball: { DEFAULT: '#e23b3b', light: '#ff7a7a' },
        gold: '#f5b700',
        emerald: flip(colors.emerald),
        amber: flip(colors.amber),
        rose: flip(colors.rose),
        sky: flip(colors.sky),
        indigo: flip(colors.indigo),
        cyan: flip(colors.cyan),
        violet: flip(colors.violet),
        teal: flip(colors.teal),
        orange: flip(colors.orange),
      },
      boxShadow: {
        card: '0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 24px -12px rgba(0,0,0,0.6)',
        lift: '0 1px 0 rgba(255,255,255,0.06) inset, 0 18px 40px -16px rgba(0,0,0,0.75)',
        glow: '0 10px 28px -10px rgba(245,183,0,0.55)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(180deg, #ffc61a 0%, #f5b700 100%)',
        'brand-soft': 'linear-gradient(180deg, #16244f 0%, #122046 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        'cut-in': {
          '0%': { opacity: 0, clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
          '100%': { opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' },
        },
        stamp: {
          '0%': { opacity: 0, transform: 'translateX(-14px) skewX(-8deg)' },
          '60%': { opacity: 1, transform: 'translateX(2px) skewX(0)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) both',
        shimmer: 'shimmer 1.4s linear infinite',
        'cut-in': 'cut-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        stamp: 'stamp 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
};
