export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#e8f5ff',
          100: '#cce9ff',
          200: '#99d2ff',
          300: '#66baff',
          400: '#3aa2ff',
          500: '#1d9bf0',
          600: '#1177c7',
          700: '#0b5a99',
          800: '#093f6b',
          900: '#06253d',
        },
      },
      boxShadow: {
        soft: '0 20px 45px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        'brand-radial': 'radial-gradient(circle at top left, rgba(29,155,240,0.24), transparent 36%)',
      },
    },
  },
  plugins: [],
};