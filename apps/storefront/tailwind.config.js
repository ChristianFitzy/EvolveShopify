/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        carbon: '#0a0a0a',
        'neon-red': '#ef4444',
        border: 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        header: ['Rajdhani', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        'glass': '16px',
      },
      backgroundImage: {
        'glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02))',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glow-red': '0 0 20px rgba(239, 68, 68, 0.5)',
      },
      animation: {
        'border-glow': 'border-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'border-glow': {
          '0%, 100%': { borderColor: 'rgba(255, 255, 255, 0.1)' },
          '50%': { borderColor: 'rgba(239, 68, 68, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}