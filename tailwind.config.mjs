// tailwind.config.mjs
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        grotesk: ["var(--font-space-grotesk)", "sans-serif"],
        oswald: ["var(--font-oswald)", "sans-serif"],
      },
      colors: {
        cream: "var(--cream-bg)",
        "card-border": "var(--card-border)",
        "orange-soul": "var(--orange-soul)",
        "blue-border": "var(--blue-border)",
        "blue-bg": "var(--blue-bg)",
        "green-border": "var(--green-border)",
        "green-bg": "var(--green-bg)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "crimson-red": "var(--crimson-red)",
        "muted-sage": "var(--muted-sage)",
        "warm-stone": "var(--warm-stone)",
        "soft-indigo": "var(--soft-indigo)",
        "dusty-rose": "var(--dusty-rose)",
      },
      boxShadow: {
        soul: "0 20px 60px rgba(171,181,160,0.25)", // SoulWare OS soft shadow
        glow: "0 0 25px rgba(255,107,53,0.45)", // Orange soul pulse
      },
      borderRadius: {
        soul: "30px", // matches SoulWare card blocks
      },
    },
  },
  plugins: [],
};
