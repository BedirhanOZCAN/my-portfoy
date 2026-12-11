// src/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/10 py-12 px-6 mt-20">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-lg font-bold text-white mb-2">Bedirhan ÖZCAN</h3>
          <p className="text-gray-400 text-sm">© 2026 Tüm hakları saklıdır.</p>
        </div>

        {/* Sosyal Medya Link Alanı (İkonlar eklenebilir) */}
        <div className="flex gap-6">
          {/* Buraya kendi linklerini koy */}
          <a
            href="https://github.com/BedirhanOZCAN"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-blue-400 transition"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/bedirhan-özcan-87ab98332/"
            target="_blank"
            className="text-gray-400 hover:text-blue-400 transition"
          >
            LinkedIn
          </a>
          <a
            href="bedirhanozcn0@gmail.com"
            className="text-gray-400 hover:text-blue-400 transition"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
