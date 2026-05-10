/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-noto)", "system-ui", "sans-serif"],
        title: ["var(--font-zen-maru)", "var(--font-noto)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
