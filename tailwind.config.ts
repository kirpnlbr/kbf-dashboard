import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        olive: {
          50: '#f7f8f5',
          100: '#eef0ea',
          200: '#dde1d5',
          300: '#c4cbb8',
          400: '#a3ad93',
          500: '#7d8a6a',
          600: '#6b7a58',
          700: '#4a5a3a',
          800: '#3a4830',
        },
        stone: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
        },
        status: {
          upcoming: '#a3ad93',
          inProgress: '#7d8a6a',
          complete: '#6b7a58',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
