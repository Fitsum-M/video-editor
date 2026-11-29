/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./cineflux_store_digital_editing_asset_marketplace.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Noto Sans Ethiopic', 'sans-serif'],
        ethiopic: ['Noto Sans Ethiopic', 'Inter', 'sans-serif'],
      },
      colors: {
        void: '#070908',
        surface: '#0D100F',
        elevated: '#141816',
        card: '#111513',
        lime: {
          DEFAULT: '#9EE814',
          bright: '#A6F016',
          glow: 'rgba(158, 232, 20, 0.22)',
        },
        amberSun: '#F59E0B',
        mutedText: '#A0A8A3',
      },
    },
  },
  plugins: [],
};
