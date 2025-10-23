// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  // ... (other configurations)
  theme: {
    extend: {
      colors: {
        // Keep this single color
        'cordovan-red': '#A94442', 
        // DELETE 'cordovan-light' and its entry if you had it.
      },
    },
  },
  plugins: [],
}