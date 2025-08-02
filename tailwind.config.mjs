/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-sagrada': 'linear-gradient(135deg, #FFB6C1 0%, #87CEEB 50%, #98FB98 100%)',
        'gradient-header': 'linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1)',
        'header-overlay': 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)'
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
      },
      keyframes: {
        rotate: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      },
      animation: {
        'rotate-slow': 'rotate 20s linear infinite',
      }
    },
  },
  plugins: [],
}
