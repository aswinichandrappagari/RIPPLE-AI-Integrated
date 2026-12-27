/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Manrope', 'Inter', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        midnight: '#0B1726',
        ocean: '#102B3A',
        slateBlue: '#152F43',
        teal: '#0F766E',
        aqua: '#5EEAD4',
        currentBlue: '#5B8DEF',
        lavender: '#A78BFA',
        amber: '#F4B860',
        coral: '#F28B82',
        cloud: '#F5F7FA',
      },
    },
  },
  plugins: [],
};
