/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#03070d',
          bg2: '#08111b',
          panel: '#101d2a',
          text: '#F8FAFC',
          muted: '#a3b5c7',
          accent: '#67e8f9',
          accentHover: '#22d3ee',
        },
        bg: '#03070d',
        panel: '#08111b',
        card: '#101d2a',
        fg: '#F8FAFC',
        muted: '#a3b5c7',
        accent: '#67e8f9',
        'accent-dark': '#22d3ee',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(0, 0, 0, 0.35)',
        teal: '0 0 0 1px rgba(20,184,166,0.18), 0 18px 55px rgba(20,184,166,0.08)',
      },
      backgroundImage: {
        'hero-grid': 'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.14) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}
