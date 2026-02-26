/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'todo-blue': '#4EA8DE',
        'todo-blue-dark': '#1E6F9F',
        'todo-purple': '#5E60CE',
        'todo-gray-100': '#F2F2F2',
        'todo-gray-200': '#D9D9D9',
        'todo-gray-300': '#808080',
        'todo-gray-400': '#333333',
        'todo-gray-500': '#262626',
        'todo-gray-600': '#1A1A1A',
        'todo-gray-700': '#0D0D0D',
      },
    },
  },
  plugins: [],
}