/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['"Work Sans"', 'sans-serif']
      },
      colors: {
        cream: '#FFF6EC',
        ink: '#1A1420',
        accent: '#FF3D6E',
        accent2: '#FFB800',
        accentDark: '#C81F52',
        subtle: '#7A6F80',
        border: '#EEE2D3',
        darkBg: '#1A1420',
        darkCard: '#251E2C',
        darkSubtle: '#B9AFC0',
        darkBorder: '#3A3040'
      },
      keyframes: {
        pop: { '0%': { transform: 'scale(0.9)', opacity: 0 }, '100%': { transform: 'scale(1)', opacity: 1 } },
        flicker: { '0%,100%': { transform: 'scale(1) rotate(0deg)' }, '50%': { transform: 'scale(1.12) rotate(-4deg)' } },
        floatY: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } }
      },
      animation: {
        pop: 'pop 0.25s ease',
        flicker: 'flicker 1.8s ease-in-out infinite',
        floatY: 'floatY 5s ease-in-out infinite',
        marquee: 'marquee 18s linear infinite'
      }
    }
  },
  plugins: []
};
