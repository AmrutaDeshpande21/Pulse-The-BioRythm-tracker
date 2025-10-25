module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neonCyan: '#00FFFF',
        black: '#000000',
      },
      gradientColorStops: theme => ({
        ...theme('colors'),
        'primary': '#00FFFF',
        'secondary': '#000000',
      }),
    },
  },
  plugins: [],
}