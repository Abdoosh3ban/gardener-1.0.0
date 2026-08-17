/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2f6b3f',
        secondary: '#88a447',
        background: '#f6f8f2',
        surface: '#ffffff',
        text: '#1f2a24',
        muted: '#68746b',
        border: '#dce5d7',
        success: '#2f855a',
        warning: '#c27803',
        error: '#c2410c'
      },
      boxShadow: {
        soft: '0 16px 40px rgba(31, 42, 36, 0.08)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
