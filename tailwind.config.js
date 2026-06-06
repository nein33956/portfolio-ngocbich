/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Rosé Bold: sans hình học hiện đại
        sans: ['"Inter"', '"Segoe UI"', "system-ui", "sans-serif"],
        display: ['"Outfit"', '"Inter"', "sans-serif"],
      },
      colors: {
        // brand = HỒNG dusty (trầm, dịu — không chói)
        brand: {
          50: "#fbf4f7",
          100: "#f7e6ee",
          200: "#efc9da",
          300: "#e3a3bf",
          400: "#d27a9d",
          500: "#be587f",
          600: "#a4456a",
          700: "#883a59",
          800: "#6f3149",
          900: "#5d2b3f",
          950: "#371522",
        },
        // ink = nâu mận mềm (không đen kịt)
        ink: {
          DEFAULT: "#2c2027",
          soft: "#574550",
          muted: "#9b8790",
        },
        blush: "#fdf6f9",
      },
      boxShadow: {
        glow: "0 14px 40px -12px rgba(219,39,119,0.5)",
        card: "0 18px 44px -22px rgba(28,17,23,0.22)",
        soft: "0 8px 26px -14px rgba(28,17,23,0.16)",
        hard: "6px 6px 0 0 #1c1117",
      },
      backgroundImage: {
        rose: "linear-gradient(120deg, #d27a9d 0%, #be587f 60%, #a4456a 110%)",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
