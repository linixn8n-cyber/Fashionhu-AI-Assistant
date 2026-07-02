/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2B0E22",
        "ink-soft": "#5C4152",
        berry: {
          DEFAULT: "#7A1F4B",
          light: "#9C3868",
          dark: "#5A1738",
        },
        blush: "#F4E3E0",
        cream: "#FBF7F2",
        gold: {
          DEFAULT: "#C9A15A",
          light: "#E1C48C",
        },
        success: "#3F7A5D",
        warning: "#C97A2B",
        error: "#B23A48",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        soft: "0 4px 24px rgba(43, 14, 34, 0.06)",
        card: "0 2px 12px rgba(43, 14, 34, 0.08)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
