/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(210 20% 98%)',
        'accent': 'hsl(300 100% 45%)',
        'primary': 'hsl(204 100% 45%)',
        'surface': 'hsl(210 20% 100%)',
        'text-primary': 'hsla(210 10% 15% / 1)',
        'text-secondary': 'hsla(210 10% 35% / 1)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210 10% 15% / 0.08)',
      },
      fontFamily: {
        'body': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}