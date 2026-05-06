/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        base: '#1a1118',
        surface: '#241c22',
        elevated: '#2e2530',
        accent: '#c9a87c',
        'accent-rose': '#d4838f',
        'accent-blush': '#e8b4b8',
        cream: '#fdf6f0',
        muted: '#b8a9b0',
        'warm-white': '#faf5f2',
        verizon: '#cd040b',
      },
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        script: ['Dancing Script', 'cursive'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'typing': 'typing 3.5s steps(40) 1s forwards, blink 0.75s step-end infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201, 168, 124, 0.1)' },
          '50%': { boxShadow: '0 0 40px rgba(201, 168, 124, 0.2)' },
        },
        typing: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        blink: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: '#c9a87c' },
        },
      },
    },
  },
  plugins: [],
};
