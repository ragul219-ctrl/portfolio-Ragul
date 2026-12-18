/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0C0C0C",
        surface: "#141418",
        "surface-elevated": "#1A1A22",
        "text-primary": "#FFFFFF",
        "text-secondary": "#D7E2EA",
        "accent-purple": "#8B5CF6",
        "accent-violet": "#A855F7",
        "accent-blue": "#3B82F6",
        "accent-cyan": "#38BDF8",
      },
      fontFamily: {
        display: ['"Kanit"', "sans-serif"],
        sans: ['"Plus Jakarta Sans"', '"Inter"', "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
