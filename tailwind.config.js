/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#A2D2FF',
          pink: '#FFC8DD',
          green: '#7FB069',
        },
        header: {
          bg: '#F8F9FA',
          cta: '#80ED99',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
        display: ['Quicksand', 'sans-serif'],
      },
      borderRadius: {
        'extra': '1.5rem',
        'super': '2rem',
      },
    },
  },
  plugins: [],
}

