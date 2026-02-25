/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: '#0d1117',
          surface: '#161b22',
          border: '#30363d',
          text: '#e6edf3',
          muted: '#8b949e',
          green: '#3fb950',
          red: '#f85149',
          yellow: '#d29922',
          cyan: '#58a6ff',
          purple: '#bc8cff',
          orange: '#d18616',
        },
      },
      fontFamily: {
        mono: ['JetBrainsMono'],
      },
    },
  },
  plugins: [],
};
