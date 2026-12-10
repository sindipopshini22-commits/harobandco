/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0f17",        // deepest charcoal
        slate: { 900: "#0f1622", 800: "#151d2b", 700: "#1d2738", 500: "#5b6578", 300: "#a3acbb" },
        navy: "#0d1a31",       // twilight, matches the video's last frames
        amber: { DEFAULT: "#e2a65b", soft: "#f1c88f", deep: "#b97d34" },
        rose: { glow: "#d98a78" },
        bone: "#ece6da",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
      letterSpacing: { widest2: "0.32em" },
    },
  },
  plugins: [],
};
