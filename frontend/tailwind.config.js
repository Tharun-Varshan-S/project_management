/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Manrope', 'sans-serif']
      },
      boxShadow: {
        glass: '0 20px 80px rgba(15, 23, 42, 0.18)'
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top left, rgba(56,189,248,0.22), transparent 35%), radial-gradient(circle at top right, rgba(14,165,233,0.16), transparent 28%), linear-gradient(135deg, rgba(2,6,23,0.95), rgba(15,23,42,0.92))'
      }
    }
  },
  plugins: []
};
