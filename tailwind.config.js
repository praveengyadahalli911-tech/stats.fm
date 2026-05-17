/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#fafafa',
        card: '#111111',
        'card-foreground': '#fafafa',
        primary: '#1DB954',
        'primary-foreground': '#000000',
        secondary: '#1a1a1a',
        'secondary-foreground': '#fafafa',
        muted: '#262626',
        'muted-foreground': '#a1a1aa',
        accent: '#1e3a2f',
        'accent-foreground': '#fafafa',
        border: '#262626',
        destructive: '#ef4444',
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.25rem',
      },
    },
  },
  plugins: [],
};
