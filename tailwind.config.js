/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm organic palette
        cream: {
          50: '#FEFDFB',
          100: '#FDF9F3',
          200: '#FAF3E8',
          300: '#F5EBDA',
          400: '#EDE0C8',
          500: '#E3D3B3',
        },
        sage: {
          50: '#F4F7F4',
          100: '#E8EFE8',
          200: '#D1DFD1',
          300: '#A8C4A8',
          400: '#7BA87B',
          500: '#3aa921',
          600: '#2E8A1A',
          700: '#256E15',
          800: '#1C5310',
          900: '#13380B',
        },
        terracotta: {
          50: '#FDF6F3',
          100: '#FAEBE4',
          200: '#F5D5C7',
          300: '#EBAF95',
          400: '#D98B6A',
          500: '#C4694A',
          600: '#A65239',
          700: '#85402D',
          800: '#653022',
          900: '#462118',
        },
        bark: {
          50: '#F7F5F3',
          100: '#EDE8E3',
          200: '#DDD4CA',
          300: '#C4B5A5',
          400: '#A8927D',
          500: '#8D7562',
          600: '#725C4D',
          700: '#5A483D',
          800: '#43362E',
          900: '#2E2520',
        },
        moss: {
          50: '#F5F6F4',
          100: '#E9ECE6',
          200: '#D4DACE',
          300: '#B5C0A9',
          400: '#93A382',
          500: '#738561',
          600: '#5B6A4C',
          700: '#47533C',
          800: '#353E2D',
          900: '#242A1F',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3.5rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-md': ['2.5rem', { lineHeight: '1.2' }],
        'display-sm': ['1.875rem', { lineHeight: '1.3' }],
      },
      borderRadius: {
        'organic': '62% 38% 46% 54% / 60% 45% 55% 40%',
        'organic-2': '45% 55% 62% 38% / 53% 60% 40% 47%',
        'organic-3': '38% 62% 54% 46% / 40% 55% 45% 60%',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(46, 35, 25, 0.08)',
        'soft-lg': '0 8px 40px -4px rgba(46, 35, 25, 0.12)',
        'inner-soft': 'inset 0 2px 8px 0 rgba(46, 35, 25, 0.06)',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
