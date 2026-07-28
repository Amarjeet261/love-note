/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#f0ecfd',
        'bg-dot': '#ded7f9',
        'text-main': '#3d2f62',
        'text-sub': '#786b9b',
        'text-title': '#231145',
        'primary-brand': '#9b7bf6',
        'primary-dark': '#7b59e3',
        'primary-light': '#e8e3ff',
        'accent-pink': '#ff7597',
      },
      fontFamily: {
        sans: ['Outfit', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        handwritten: ['Caveat', 'cursive'],
      },
      animation: {
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'bounce-slow': 'bounce 3s infinite',
      },
    },
  },
  plugins: [],
}
