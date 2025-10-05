module.exports = {
  // Explicitly list source files and directories to avoid accidentally
  // matching `node_modules` (which can cause severe performance issues).
  content: [
    './index.html',
    './App.tsx',
    './src/**/*.{html,js,ts,jsx,tsx}', // supported if a src/ folder is added
  './components/**/*.{js,jsx,ts,tsx}',
  './components/layout/**/*.{js,jsx,ts,tsx}',
  './components/ui/**/*.{js,jsx,ts,tsx}',
  './pages/**/*.{js,jsx,ts,tsx}',
  './pages/**/components/**/*.{js,jsx,ts,tsx}',
  './shared/**/*.{js,jsx,ts,tsx}',
  './shared/components/**/*.{js,jsx,ts,tsx}',
  './data/**/*.{js,ts,tsx}',
  './hooks/**/*.{js,ts,tsx}',
  './lib/**/*.{js,ts,tsx}',
  './utils/**/*.{js,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Map Tailwind color keys to CSS variables defined in global.css
        background: 'rgb(var(--background) / <alpha-value>)',
        foreground: 'rgb(var(--foreground) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        'card-foreground': 'rgb(var(--card-foreground) / <alpha-value>)',
        popover: 'rgb(var(--popover) / <alpha-value>)',
        'popover-foreground': 'rgb(var(--popover-foreground) / <alpha-value>)',
        primary: 'rgb(var(--primary) / <alpha-value>)',
        'primary-foreground': 'rgb(var(--primary-foreground) / <alpha-value>)',
        secondary: 'rgb(var(--secondary) / <alpha-value>)',
        'secondary-foreground': 'rgb(var(--secondary-foreground) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        'muted-foreground': 'rgb(var(--muted-foreground) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-foreground': 'rgb(var(--accent-foreground) / <alpha-value>)',
        destructive: 'rgb(var(--destructive) / <alpha-value>)',
        'destructive-foreground': 'rgb(var(--destructive-foreground) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
        input: 'rgb(var(--input) / <alpha-value>)',
        ring: 'rgb(var(--ring) / <alpha-value>)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
