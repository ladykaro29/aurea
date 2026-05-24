/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6e4f3a",
          container: "#cfbfae",
          on: "#ffffff",
          "on-container": "#331c0e",
          fixed: "#ecdcc9",
          dim: "#bfa895",
        },
        secondary: {
          DEFAULT: "#bd9e84",
          container: "#e8d8c8",
          on: "#ffffff",
          "on-container": "#4d321d",
          fixed: "#f3e8dc",
          dim: "#dbcaa8",
        },
        tertiary: {
          DEFAULT: "#91725d",
          container: "#dfccbe",
          on: "#ffffff",
          "on-container": "#3d2618",
          fixed: "#ebdcd2",
          dim: "#b09381",
        },
        surface: {
          DEFAULT: "#faf7f2",
          bright: "#ffffff",
          dim: "#dfd9ce",
          low: "#f4f0e6",
          lowest: "#ffffff",
          high: "#e9e4d7",
          highest: "#ded8ca",
        },
        "on-surface": {
          DEFAULT: "#2c1e17",
          variant: "#5c4e46",
        },
        outline: {
          DEFAULT: "#8e8076",
          variant: "#dcd6ca",
        }
      },
      fontFamily: {
        serif: ["'Noto Serif'", "serif"],
        sans: ["'Manrope'", "sans-serif"],
      },
      spacing: {
        '20': '7rem',
        '24': '9rem',
      },
      borderRadius: {
        'xl': '1.5rem',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
