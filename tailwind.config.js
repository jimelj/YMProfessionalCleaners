/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2B7A8E',
          dark: '#1A5563',
          light: '#4FB3D4',
        },
        accent: '#4FB3D4',
      },
    },
  },
  plugins: [],
}
