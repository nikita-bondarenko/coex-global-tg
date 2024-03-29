/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    fontFamily: {
      'sf': ['SF-Pro-Display', 'sans-serif']
    },
    extend: {
      colors: {
        'gray': '#8E8E93',
        'black': '#1C1C1C',
        'dark': '#2C2C2D',
        'blue': '#0A84FF',
        'border': '#3D3D3E'
      }
    },
  },
  plugins: [],
}

