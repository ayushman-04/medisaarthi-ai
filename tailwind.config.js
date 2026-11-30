/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#153B72',
          dark: '#0E2952',
          light: '#1E4E94'
        },
        medical: {
          DEFAULT: '#3478C8',
          light: '#EAF2FB',
          hover: '#2963A6',
          muted: '#8EAEDB'
        },
        teal: {
          DEFAULT: '#159C9A',
          light: '#E6F7F7',
          hover: '#117E7C',
          dark: '#0C5A59'
        },
        healthBg: '#F5F8FC',
        risk: {
          low: '#10B981',
          moderate: '#F59E0B',
          high: '#EF4444',
          emergency: '#991B1B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(21, 59, 114, 0.08)',
        'card': '0 8px 30px rgba(21, 59, 114, 0.07)',
        'glow': '0 0 25px rgba(21, 156, 154, 0.35)',
      }
    },
  },
  plugins: [],
}
