import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-20 pb-20 px-6 relative overflow-hidden"
    >
      {/* Arka Plan Efektleri */}
      <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>

      <div className="max-w-4xl mx-auto text-center z-10">
        {/* 1. Animasyon: İsim yukarı doğru belirir */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-blue-400 font-medium mb-4 tracking-widest uppercase text-sm border border-blue-500/30 inline-block px-4 py-1 rounded-full bg-blue-500/10">
            Portföyüme Hoş Geldiniz
          </h2>
        </motion.div>

        {/* 2. Animasyon: Ana Başlık */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight"
        >
          Ben{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            Bedirhan Özcan
          </span>
        </motion.h1>

        {/* 3. Animasyon: Değişen Yazı Efekti (Typewriter) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-2xl md:text-4xl font-bold text-gray-300 mb-8 h-[50px]"
        >
          <TypeAnimation
            sequence={[
              "Bilgisayar Programcılığı Öğrencisiyim.",
              2000,
              "Full Stack Geliştiriciyim.",
              2000,
              "Veri Analizi Projeleri Geliştirmekteyim.",
              2000,
              "C# & Python Dillerinde Kendimi Geliştiriyorum.",
              2000,
            ]}
            wrapper="span"
            speed={50}
            className="text-blue-500"
            repeat={Infinity}
          />
        </motion.div>

        {/* 4. Animasyon: Butonlar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col md:flex-row justify-center gap-4"
        >
          <a
            href="#projects"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-all shadow-lg shadow-blue-500/25 hover:scale-105"
          >
            Projelerimi Gör
          </a>
          <a
            href="https://github.com/KULLANICI_ADIN"
            target="_blank"
            className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-bold transition-all hover:scale-105"
          >
            GitHub Profilim
          </a>
        </motion.div>
      </div>
    </section>
  );
}
