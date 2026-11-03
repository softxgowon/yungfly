/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{vue,js}',
    './pages/**/*.vue',
    './layouts/**/*.vue',
    './app.vue'
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#2B2A2E',
          soft: '#242327'
        },
        // поверхности карточек 
        surface: {
          DEFAULT: '#38373C',
          2: '#434247',
          border: '#000000' 
        },
        accent: {
          DEFAULT: '#9A67E0',
          light: '#D8BFD8',
          dark: '#000000',
          soft: 'rgba(154,103,224,0.16)'
        },
        rose: {
          DEFAULT: '#C79AA0',
          light: '#E0BFC5',
          dark: '#000000'
        },
        mauve: {
          DEFAULT: '#6C5D79',
          light: '#D8BFD8',
          dark: '#000000'
        },
        // текст — светлый на тёмном фоне
        ink: {
          DEFAULT: '#F3F1F5',
          muted: '#B7B2BE',
          faint: '#8A8590',
          inverse: '#000000'
        }
      },
      fontFamily: {
        display: ['"Mozilla Text Variable"', '"Inter"', 'sans-serif'],
        body: ['"Mozilla Text Variable"', '"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      backgroundImage: {
        'aurora': 'radial-gradient(120% 120% at 15% 0%, rgba(154,103,224,0.22) 0%, rgba(154,103,224,0) 45%), radial-gradient(90% 90% at 90% 10%, rgba(199,154,160,0.16) 0%, rgba(199,154,160,0) 50%), linear-gradient(180deg, #242327 0%, #2B2A2E 60%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")"
      },
      boxShadow: {
        glow: '0 0 0 2px rgba(0,0,0,0.85)'
      },
      borderRadius: {
        xl2: '1.25rem'
      }
    }
  },
  plugins: []
}
