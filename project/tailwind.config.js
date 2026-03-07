/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'quantum': '#0a0a0f',
        'neon-blue': '#00d4ff',
        'neon-purple': '#b967ff'
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'float-delayed': 'float 3s ease-in-out 1s infinite',
        'float-slow': 'float 4s ease-in-out infinite',
        'gradient': 'gradient 3s ease infinite',
        'grid-move': 'grid-move 20s linear infinite',
        'fadeIn': 'fadeIn 0.5s ease-in-out'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        'grid-move': {
          '0%': { transform: 'translateX(0) translateY(0)' },
          '100%': { transform: 'translateX(50px) translateY(50px)' }
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
  safelist: [
    'text-neon-blue',
    'text-neon-purple',
    'border-neon-blue',
    'border-neon-purple',
    'bg-neon-blue',
    'bg-neon-purple',
    'from-neon-blue',
    'to-neon-purple',
    'border-neon-blue/20',
    'border-neon-purple/20',
    'border-neon-blue/40',
    'border-neon-purple/40',
    'bg-neon-blue/20',
    'bg-neon-purple/20',
    'bg-neon-blue/10',
    'bg-neon-purple/10'
  ]
};