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
      fontSize: {
        xs:   ['0.8rem',  { lineHeight: '1.5' }],
        sm:   ['0.925rem',{ lineHeight: '1.6' }],
        base: ['1.05rem', { lineHeight: '1.75' }],
        lg:   ['1.15rem', { lineHeight: '1.75' }],
        xl:   ['1.3rem',  { lineHeight: '1.6' }],
        '2xl':['1.55rem', { lineHeight: '1.4' }],
        '3xl':['1.95rem', { lineHeight: '1.3' }],
        '4xl':['2.4rem',  { lineHeight: '1.2' }],
        '5xl':['3rem',    { lineHeight: '1.1' }],
        '6xl':['3.75rem', { lineHeight: '1' }],
      },
    },
  },
  plugins: [],
}
