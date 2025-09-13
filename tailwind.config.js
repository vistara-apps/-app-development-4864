/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(39, 100%, 50%)',
        secondary: 'hsl(210, 100%, 50%)',
        accent: 'hsl(142, 90%, 40%)',
        success: 'hsl(120, 70%, 40%)',
        warning: 'hsl(45, 100%, 50%)',
        error: 'hsl(0, 80%, 50%)',
        background: 'hsl(0, 0%, 10%)',
        surface: 'hsl(0, 0%, 20%)',
        cyber: {
          pink: '#ff0080',
          blue: '#00d4ff',
          purple: '#8000ff',
          green: '#00ff80'
        }
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '20px',
        xl: '32px'
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px'
      },
      boxShadow: {
        card: '0 8px 24px rgba(0, 0, 0, 0.12)',
        popover: '0 16px 48px rgba(0, 0, 0, 0.16)',
        neon: '0 0 20px rgba(255, 0, 128, 0.5)',
        'neon-blue': '0 0 20px rgba(0, 212, 255, 0.5)'
      },
      animation: {
        'pulse-neon': 'pulse-neon 2s ease-in-out infinite alternate',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite'
      },
      keyframes: {
        'pulse-neon': {
          '0%': { boxShadow: '0 0 20px rgba(255, 0, 128, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(255, 0, 128, 0.8)' }
        },
        'glow': {
          '0%': { textShadow: '0 0 20px rgba(0, 212, 255, 0.5)' },
          '100%': { textShadow: '0 0 30px rgba(0, 212, 255, 0.8)' }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [],
}