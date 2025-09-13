/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: '#ff00ff',
          cyan: '#00ffff',
          purple: '#8b5cf6',
          blue: '#3b82f6',
          orange: '#f97316',
        }
      },
      boxShadow: {
        'neon-pink': '0 0 20px #ff00ff40',
        'neon-cyan': '0 0 20px #00ffff40',
        'neon-purple': '0 0 20px #8b5cf640',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      },
      backgroundImage: {
        'space': 'radial-gradient(ellipse at center, #1e1b4b 0%, #0f0f23 70%, #000000 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px #ff00ff40' },
          '100%': { boxShadow: '0 0 30px #ff00ff80' },
        }
      }
    },
  },
  plugins: [],
}