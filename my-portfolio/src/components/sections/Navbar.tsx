// src/components/Navbar.tsx
export default function Navbar() {
  return (
    // fixed: Sayfa kaydırılsa da üstte sabit kalır
    // backdrop-blur-md: Arkasındaki içeriği buzlu cam gibi bulanıklaştırır
    <nav className="fixed top-0 w-full z-50 bg-gray-900/60 backdrop-blur-md border-b border-white/10 px-6 py-4">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        {/* Sol taraf: Logo / İsim */}
        <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-tight">
          Bedirhan ÖZCAN
        </div>

        {/* Sağ taraf: Linkler (Şimdilik basit tutuyoruz) */}
        <div className="flex gap-6 text-sm font-medium text-gray-300">
          <a href="#hero" className="hover:text-white transition">
            Ana Sayfa
          </a>
          <a href="#projects" className="hover:text-white transition ">
            Projeler
          </a>
          {/* Buraya ileride İletişim vs eklenebilir */}
        </div>
      </div>
    </nav>
  );
}
