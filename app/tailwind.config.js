/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366F1', // indigo
        secondary: '#8B5CF6', // purple
        success: '#10B981', // emerald
        warning: '#F59E0B', // amber
        error: '#EF4444',   // red
        background: '#F9FAFB',
        text: '#111827',
      },
      boxShadow: {
        'card': '0 1px 2px 0 rgb(0 0 0 / 0.05), 0 1px 3px 0 rgb(0 0 0 / 0.1)',
      },
    },
  },
  plugins: [],
}

