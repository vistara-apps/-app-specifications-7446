/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(240, 10%, 4%)',
        'surface': 'hsl(240, 10%, 8%)',
        'primary': 'hsl(142, 76%, 36%)',
        'accent': 'hsl(142, 76%, 50%)',
        'success': 'hsl(120, 70%, 40%)',
        'error': 'hsl(0, 70%, 50%)',
        'text-primary': 'hsl(220, 10%, 90%)',
        'text-secondary': 'hsl(220, 5%, 60%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(142, 76%, 36%, 0.12)',
        'button': '0 4px 12px hsla(142, 76%, 36%, 0.2)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        'xxl': '48px',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
        'pulse-glow': 'pulseGlow 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px hsla(142, 76%, 50%, 0.3)' },
          '50%': { boxShadow: '0 0 40px hsla(142, 76%, 50%, 0.6)' }
        }
      }
    },
  },
  plugins: [],
}