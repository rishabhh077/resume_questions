import colors from 'tailwindcss/colors';

/*
 * Studio stage: a dim graphite room cut by diagonal light, lavender light as the
 * only hue on stage, and a mint / sand / rose score scale.
 *
 * The app's hue scales are flipped for the dark ground so the same semantic
 * names still work: `*-50` is the deepest tint and `*-900` the brightest text.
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
      borderRadius: {
        sm: '2px',
        DEFAULT: '3px',
        md: '3px',
        lg: '4px',
        xl: '6px',
        '2xl': '8px',
      },
      colors: {
        // Graphite neutrals. Low steps are wells and rules, high steps are text.
        navy: {
          50: '#121519',
          100: '#262b33',
          200: '#353b45',
          300: '#4d5562',
          400: '#8a919d',
          500: '#a7adb8',
          600: '#bfc4cc',
          700: '#d4d8de',
          800: '#e6e8ec',
          900: '#f4f5f7',
          950: '#0b0d10',
        },
        // Lavender light: focus, selection, the active marker and filled gaps.
        brand: {
          50: '#1b1726',
          100: '#262036',
          200: '#3a3054',
          300: '#5b4b8a',
          400: '#a68cf5',
          500: '#b49df8',
          600: '#c9b3ff',
          700: '#d8c8ff',
          800: '#e6dcff',
          900: '#f3eeff',
        },
        ground: '#15181d',
        panel: '#1b1f25',
        lift: '#232830',
        ink: '#0b0d10',
        chalk: '#f4f5f7',
        lumen: '#c9b3ff',
        mint: { DEFAULT: '#6fd3a0', deep: '#2b8a5c', light: '#a3e8c4' },
        sand: '#e2c48c',
        ember: '#ec9a62',
        flare: { DEFAULT: '#f0717a', light: '#ff9ca3' },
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
        card: '0 1px 0 rgba(255,255,255,0.035) inset, 0 12px 32px -18px rgba(0,0,0,0.7)',
        lift: '0 1px 0 rgba(255,255,255,0.05) inset, 0 24px 48px -20px rgba(0,0,0,0.8)',
        glow: '0 10px 30px -12px rgba(201,179,255,0.55)',
      },
      backgroundImage: {
        'brand-soft': 'linear-gradient(160deg, rgba(201,179,255,0.10) 0%, rgba(201,179,255,0.03) 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(10px)', filter: 'blur(6px)' },
          '100%': { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        focus: {
          '0%': { opacity: 0, filter: 'blur(10px)', transform: 'scale(1.015)' },
          '100%': { opacity: 1, filter: 'blur(0)', transform: 'none' },
        },
        'bar-in': {
          '0%': { opacity: 0, transform: 'scaleY(0.2)' },
          '100%': { opacity: 1, transform: 'scaleY(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        shimmer: 'shimmer 1.4s linear infinite',
        focus: 'focus 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'bar-in': 'bar-in 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
};
