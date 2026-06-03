/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d9efff',
          500: '#2f80ed',
          600: '#1557c0',
        },
      },
      boxShadow: {
        glow: '0 20px 60px rgba(47, 128, 237, 0.22)',
      },
    },
  },
  plugins: [],
};
