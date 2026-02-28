/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'righason-gold': '#D4AF37',
        'righason-dark-gold': '#B8941F',
        'righason-black': '#000000',
        'righason-white': '#FFFFFF',
        'righason-blue': '#3B82F6',
        'righason-sky-blue': '#0EA5E9',
        'righason-cyan': '#06B6D4',
        'righason-pink': '#EC4899',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'zoom': 'zoom 15s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(236, 72, 153, 0.5), 0 0 10px rgba(236, 72, 153, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(236, 72, 153, 0.8), 0 0 30px rgba(236, 72, 153, 0.8), 0 0 40px rgba(236, 72, 153, 0.6)' },
        },
        zoom: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
      },
    },
  },
  plugins: [],
}

