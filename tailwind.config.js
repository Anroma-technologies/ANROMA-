/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#1c1c1e',
        cream: '#faf9f6',
        parchment: '#f3f1ec',
        accent: '#3d5c4f',
        'accent-light': '#e8efea',
        border: '#e8e6e2',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        display: '-0.03em',
      },
    },
  },
  plugins: [],
}
