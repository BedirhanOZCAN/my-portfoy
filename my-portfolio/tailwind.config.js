/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        zemin: "#0E0E0C",
        yuzey: "#171714",
        "yuzey-vurgulu": "#201F1B",
        kenarlik: "#3A3934",
        vurgu: "#F2A33A",
        "vurgu-koyu": "#D98B1F",
        "vurgu-ustu": "#0E0E0C",
        metin: "#ECE8E1",
        "metin-ikincil": "#B5B0A6",
        "metin-soluk": "#8A857C",
      },
      boxShadow: {
        kart: "0 12px 32px rgb(0 0 0 / 0.3)",
      },
      spacing: { bolum: "5rem", navbar: "5rem", kenar: "1.5rem" },
      maxWidth: { icerik: "64rem" },
      borderRadius: { kose: "0.25rem" },
      fontFamily: {
        sans: ["IBM Plex Sans", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      keyframes: {
        imlec: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: { imlec: "imlec 1s steps(1) infinite" },
    },
  },
  plugins: [],
};
