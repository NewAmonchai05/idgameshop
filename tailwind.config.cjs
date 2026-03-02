module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx,html}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#121212',
        darkPanel: '#1e1e1e',
        darkBorder: '#2a2a2a',
        primaryBlue: '#00a8e8',
        accentOrange: '#ff6b35',
        textPrimary: '#ffffff',
        textSecondary: '#b3b3b3',
        textTertiary: '#808080',
      },
      fontFamily: {
        sans: ['Kanit', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        neon: '0 0 8px rgba(0, 168, 232, 0.2), 0 0 16px rgba(255, 107, 53, 0.1)'
      }
    },
  },
  plugins: [],
};
