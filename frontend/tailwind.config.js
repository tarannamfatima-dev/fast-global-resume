/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      'corporate',   // clean, professional (default)
      'dark',        // dark mode
      'luxury',      // premium feel
      'light',       // minimal
    ],
    base: true,      // applies background color and text color
    styled: true,    // includes DaisyUI styles
    utils: true,     // adds responsive utility classes
  },
};
