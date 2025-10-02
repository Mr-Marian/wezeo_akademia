/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/**/*.{html,js}",
    "./dist/**/*.{html,js}",
    "./src/**/*.{html,js}",
    "./js/**/*.{html,js}",
  ],
  
  theme: {
    extend: {
      colors: {
        'main': {
          DEFAULT: '#3597ff',
        },
        'secondary': '#f3f9ff',
        'txt': {
          100: '#fff',
          400: '#9b9ca2',
          500: '#566b8d',
          600: '#1a232f',
        },
        'status-blue': '#5b94d7',
        'status-green': '#5cc19a',
        'status-yellow': '#dbca68',
        'status-red': '#b95e73',
        'status-blue-background': 'rgba(221, 236, 251, 0.4)',
        'status-green-background': 'rgba(156, 238, 204, 0.4)',
        'status-yellow-background': 'rgba(238, 226, 156, 0.4)',
        'status-red-background': 'rgba(238, 156, 156, 0.4)',
        'my-bg': {
          100: '#f0f0f1',
          200: '#f3f9ff',
          300: '#d7eaff',
        },
        'arrow': '#b8c0cf',
        'shadow': '#f7f8fa',
        'button': '#e3e4e6',
        'header': '#d7eaff',
      },
      maxHeight: {
        'minus-header': 'calc(100% - 57px)',
        '95p': '95%',
      },
      minWidth: {
        '40': '160px',
      },
      width: {
        '543': '543px',
      },
      height: {
        '418': '418px',
      },
      fontSize: {
        'fluid': 'calc(1.375rem + 1.5vw)',
      },
      screens: {
        'my-xxl': '1400px',
        'my-xl': '1200px',
        'my-lg': '992px',
        'my-md': '768px',
        'my-sm': '576px'
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide'),
  ],
};