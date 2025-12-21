import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import { motion } from "framer-motion"; // Animasyon için ekledik

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Skills from "./components/Skills"; // Yeni yetenekler bileşeni

interface Project {
  id: number;
  title: string;
  description: string;
  tech_stack: string[];
  github_url: string;
}

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("projects")
          .select("*")
          .order("id", { ascending: false });

        if (error) throw error;
        setProjects(data || []);
      } catch (error) {
        console.log("Hata:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  // Animasyon Ayarları (Konteyner)
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Kartlar 0.2 saniye arayla gelsin
      },
    },
  };

  // Animasyon Ayarları (Tekil Kart)
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      <Navbar />

      <main>
        <Hero />

        {/* Yetenekler Kısmı Hero'nun hemen altına */}
        <Skills />

        <section
          id="projects"
          className="max-w-5xl mx-auto py-20 px-6 relative"
        >
          {/* Arka plan süsü */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px] -z-10"></div>

          <div className="flex items-center gap-4 mb-12">
            <div className="h-px bg-gray-700 flex-grow"></div>
            <h2 className="text-3xl font-bold text-white whitespace-nowrap">
              Projelerim
            </h2>
            <div className="h-px bg-gray-700 flex-grow"></div>
          </div>

          {loading && (
            <p className="text-center text-gray-500 animate-pulse">
              Veriler yükleniyor...
            </p>
          )}

          {/* Animasyonlu Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }} // Sadece bir kere animasyon olsun
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants} // Kart animasyonu
                className="group bg-gray-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:border-blue-500/50 transition duration-300 flex flex-col relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/0 opacity-0 group-hover:opacity-100 transition duration-500 -z-10"></div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.tech_stack?.map((tech, index) => (
                    <span
                      key={index}
                      className="text-[11px] font-medium bg-white/5 text-gray-300 px-3 py-1 rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center bg-white/5 hover:bg-blue-600 hover:text-white text-gray-300 py-3 rounded-xl border border-white/10 transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-2"
                >
                  GitHub Repo
                </a>
              </motion.div>
            ))}
          </motion.div>

          {!loading && projects.length === 0 && (
            <div className="text-center py-20 bg-gray-900/50 rounded-2xl border border-white/5">
              <p className="text-gray-400">Henüz proje eklenmemiş.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
