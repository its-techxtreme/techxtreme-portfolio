/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Site palette (kept in step with the variables in index.css)
        cobalt: {
          50: "#f4f7fd",
          100: "#e8eefb",
          200: "#ccd9f6",
          300: "#a3bcef",
          400: "#6f94e4",
          500: "#456ed3",
          600: "#2450c4",
          700: "#0047ab",
          800: "#003a8c",
          900: "#002e70",
          950: "#001b47",
        },
        paper: {
          50: "#fafbfb",
          100: "#f2f4f5",
          200: "#e6e9eb",
          300: "#d4d9dd",
          400: "#a8b0b7",
          500: "#7b848d",
          600: "#59616a",
          700: "#414850",
          800: "#2c3138",
          900: "#1a1e23",
          950: "#0e1114",
        },
        warm: {
          50: "#f7f4ef",
          100: "#f1ece4",
          200: "#e5ddd1",
          300: "#d2c7b5",
          400: "#ab9e88",
          500: "#857a66",
        },

        // Theme-aware semantic tokens (swap via CSS variables on html.light)
        bg: "var(--theme-bg)",
        "bg-2": "var(--theme-bg-2)",
        "bg-3": "var(--theme-bg-3)",
        line: "var(--theme-line)",
        muted: "var(--theme-muted)",
        ink: "var(--theme-text)",
        "ink-soft": "var(--theme-text-soft)",
        accent: "var(--theme-accent)",
        "accent-2": "var(--theme-accent-2)",
        hot: "var(--theme-hot)",
        lime: "var(--theme-lime)",

        // Explicit light palette (for light: variants)
        "light-bg": "#F2F4F5",
        "light-bg-2": "#FAFBFB",
        "light-bg-3": "#F7F4EF",
        "light-peach": "#E5DDD1",
        "light-cream": "#F7F4EF",
        "light-line": "rgba(26, 30, 35, 0.12)",
        "light-muted": "#59616A",
        "light-accent": "#0047AB",
        "light-accent-2": "#2450C4",
        "light-primary": "#0E1114",
        "light-secondary": "#AB9E88",
        "light-blue": "#A3BCEF",
        "light-peach-container": "#E5DDD1",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],      // body text
        display: ["Sora", "system-ui", "sans-serif"],    // headings
        body: ["Inter", "system-ui", "sans-serif"],      // explicit body font
        ui: ["Manrope", "system-ui", "sans-serif"],      // UI elements font
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        card: "28px",
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        pulseDot: "pulseDot 2s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.45" },
        },
      },
      maxWidth: {
        site: "1280px",
      },
    },
  },
  plugins: [
    function ({ addVariant }) {
      addVariant("light", ".light &");
    },
  ],
};
