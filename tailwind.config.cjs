/**** Tailwind config tuned for billion visualization project ****/
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0b7285',
        secondary: '#74c0fc',
        accent: '#f59f00',
        canvasBg: '#0f172a'
      },
      fontFamily: {
        display: ['"Inter var"', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        floating: '0 20px 45px rgba(15, 23, 42, 0.25)'
      }
    }
  },
  plugins: []
};
