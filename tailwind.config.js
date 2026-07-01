/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ios: {
          blue: '#007AFF',
          purple: '#5856D6',
          gray: '#8E8E93',
          success: '#34C759',
          warning: '#FF9500',
          error: '#FF3B30'
        },
        gray: {
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E5E5E5',
          400: '#D4D4D4',
          500: '#737373',
          600: '#404040',
          700: '#262626',
          800: '#171717'
        }
      },
      fontFamily: {
        sans: ['"SF Pro Text"', '-apple-system', 'system-ui', 'sans-serif'],
        display: ['"SF Pro Display"', '-apple-system', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        ios: '0 2px 8px rgba(0, 0, 0, 0.04)',
        'ios-md': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'ios-lg': '0 8px 24px rgba(0, 0, 0, 0.12)',
      },
      spacing: {
        4.5: '1.125rem',
        11: '2.75rem',
      },
      borderRadius: {
        ios: '10px',
      },
      blur: {
        ios: '20px',
      },
      transitionTimingFunction: {
        ios: 'cubic-bezier(0.4, 0, 0.2, 1)',
      }
    },
  },
  plugins: [],
};