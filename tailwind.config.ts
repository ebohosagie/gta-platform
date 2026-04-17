import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        heading: ['Syne', 'sans-serif'],
      },
      colors: {
        blue: {
          DEFAULT: '#1A6BF0',
          dark: '#0D4BBF',
          light: '#E8F0FE',
        },
        green: {
          DEFAULT: '#00C48C',
          light: '#E6FAF4',
        },
        dark: '#0B1120',
      },
      borderRadius: {
        xl: '14px',
        '2xl': '20px',
      },
    },
  },
  plugins: [],
}

export default config
