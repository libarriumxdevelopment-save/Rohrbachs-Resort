import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ocean: '#164E63',
        teal: '#0F766E',
        sand: '#F5EBDD',
        cream: '#FFFCF7',
        palm: '#315C45',
        gold: '#D6B477',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(15, 118, 110, 0.18)',
      },
      backgroundImage: {
        'hero-pattern': 'linear-gradient(135deg, rgba(10, 41, 53, 0.74), rgba(15, 118, 110, 0.2))',
      },
    },
  },
  plugins: [],
};

export default config;
