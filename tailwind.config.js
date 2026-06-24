/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: { ivory: '#f4f0e8', ink: '#1e1b19', wine: '#3c142d', dust: '#b9aa9c' },
      fontFamily: {
        display: ['Italiana', 'serif'],
        script: ['WindSong', 'cursive'],
        sans: ['Manrope', 'Arial', 'sans-serif'],
      },
      boxShadow: { card: '0 0 50px rgb(0 0 0 / 0.12)' },
    },
  },
  plugins: [],
}
