import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00C2BD',
          dark: '#00A8A4',
          light: '#33CFC9',
        },
        dark: {
          DEFAULT: '#333333',
          lighter: '#444444',
        },
        gray: {
          light: '#F5F5F5',
          border: '#E5E5E5',
        }
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
      },
      maxWidth: {
        'container': '1200px',
      },
      spacing: {
        'nav': '70px',
      },
    },
  },
  plugins: [],
};

export default config;