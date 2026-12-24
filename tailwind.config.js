/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#f4f2ec', muted: '#a7a49b', lime2: '#c8f04a',
        panel: '#151518', line: '#26262b', bg: '#0c0c0e',
      },
      fontFamily: {
        display: ['Archivo', '"Arial Black"', 'system-ui', 'sans-serif'],
        body: ['"Space Grotesk"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
