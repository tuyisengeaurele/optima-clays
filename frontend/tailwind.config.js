/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:       '#1E7AC2',
          'blue-dark':'#0F5A94',
          'blue-light':'#4FA0D8',
          orange:     '#E05A1B',
          'orange-dark':'#B84814',
          'orange-light':'#F07540',
          cream:      '#FBF7F2',
          sand:       '#F0E8DC',
          earth:      '#8B6B4A',
          dark:       '#1A1A2E',
          'dark-2':   '#2D2D44',
        },
      },
      fontFamily: {
        head: ['Montserrat', 'sans-serif'],
        body: ['Open Sans', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease forwards',
        'pulse-slow': 'pulse 3s infinite',
        'float':      'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};
