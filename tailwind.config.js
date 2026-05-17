/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        veraca: {
          black: '#0a0a0f',
          purple: '#1a0a2e',
          cyan: '#00f5ff',
          pink: '#ff00aa',
          magenta: '#b026ff',
          glass: 'rgba(10, 10, 20, 0.65)',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 10px #00f5ff, 0 0 20px #00f5ff40, inset 0 0 10px #00f5ff20',
        'neon-pink': '0 0 10px #ff00aa, 0 0 25px #ff00aa40',
        'neon-purple': '0 0 15px #b026ff, 0 0 30px #b026ff30',
      },
      animation: {
        'neon-pulse': 'neon-pulse 2s ease-in-out infinite',
        'border-glow': 'border-glow 3s ease-in-out infinite',
      },
      keyframes: {
        'neon-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'border-glow': {
          '0%, 100%': { boxShadow: '0 0 10px #00f5ff, 0 0 20px #00f5ff40' },
          '50%': { boxShadow: '0 0 20px #ff00aa, 0 0 40px #ff00aa40' },
        },
      },
    },
  },
  plugins: [],
};
