/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-kai)", "system-ui", "sans-serif"],
        mono: ['ui-monospace', '"SF Mono"', 'Menlo', 'Consolas', 'monospace'],
      },
      // Mirrored as CSS variables in styles/globals.css.
      colors: {
        paper: "#EAEAE8",
        ink: "#1A1A19",
        inksoft: "#55554F",
        rule: "#C9C9C3",
        accent: "#4C4C47",
        danger: "#B42318",
      },
    },
  },
  plugins: [],
};
