module.exports = {
  content: ["./index.html"],
  theme: {
    container: {
      center: true,
      padding: '15px',
      screens: {
        sm: '540px',
        md: '720px',
        lg: '960px',
        xl: '1140px',
        '2xl': '1140px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
        muli: ['Muli', 'sans-serif'],
      },
      colors: {
        primary: '#615cfd',
        dark: '#1F1F1F',
        text: '#727272',
        bgGray: '#F4F5F8'
      }
    }
  },
  plugins: [],
}
