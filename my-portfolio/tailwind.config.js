/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        zemin: "#0a0a0a",
        yuzey: "#171717",
        "yuzey-vurgulu": "#262626",
        kenarlik: "#404040",
        vurgu: "#3b82f6",
        "vurgu-koyu": "#2563eb",
        "vurgu-ikincil": "#8b5cf6",
        metin: "#f5f5f5",
        "metin-ikincil": "#d4d4d4",
        "metin-soluk": "#a3a3a3",
      },
      boxShadow: {
        parlama: "0 0 24px rgb(59 130 246 / 0.3)",
        kart: "0 12px 32px rgb(0 0 0 / 0.3)",
      },
      spacing: { bolum: "5rem", navbar: "5rem", kenar: "1.5rem" },
      maxWidth: { icerik: "64rem" },
      fontFamily: { sans: ["Inter", "sans-serif"] },
    },
  },
  plugins: [],
};
