/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        card: '#121212',
        'card-hover': '#1a1a1a',
        accent: '#00ff66',
        'accent-yellow': '#ffe600',
        muted: '#a1a1aa',
        border: '#27272a',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
