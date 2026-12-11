import { motion } from "framer-motion";
import { githubProfilUrl } from "../../data/baglantilar";
import { useProjects } from "../../hooks/useProjects";
import Bolum from "../ui/Bolum";
import Buton from "../ui/Buton";
import SkeletonCard from "../ui/SkeletonCard";
import ProjectCard from "./ProjectCard";

const iskeletIndeksleri = [1, 2, 3, 4, 5, 6];

const izgaraSiniflari = [
  "grid grid-cols-1 gap-6",
  "md:grid-cols-2 lg:grid-cols-3",
].join(" ");

const durumKutusuSiniflari = [
  "flex flex-col items-center justify-center gap-5",
  "rounded-2xl border px-6 py-12 text-center",
  "border-kenarlik bg-yuzey",
].join(" ");

const durumMetniSiniflari = [
  "max-w-md text-base leading-relaxed",
  "text-metin-ikincil",
].join(" ");

const izgaraVaryantlari = {
  gizli: { opacity: 0 },
  gorunur: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const kartVaryantlari = {
  gizli: { opacity: 0, y: 16 },
  gorunur: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function Projects() {
  const { projects, loading, error } = useProjects();

  return (
    <Bolum id="projeler" baslik="Projelerim">
      {loading ? (
        <div
          className={izgaraSiniflari}
          aria-busy="true"
          aria-label="Projeler yükleniyor"
        >
          {iskeletIndeksleri.map((indeks) => (
            <SkeletonCard key={indeks} />
          ))}
        </div>
      ) : error ? (
        <div role="status" className={durumKutusuSiniflari}>
          <p className={durumMetniSiniflari}>
            Projeler şu anda yüklenemedi. Lütfen daha sonra tekrar deneyin.
          </p>
          <Buton href={githubProfilUrl} varyant="ikincil">
            GitHub Profilim
          </Buton>
        </div>
      ) : projects.length === 0 ? (
        <div role="status" className={durumKutusuSiniflari}>
          <p className={durumMetniSiniflari}>Henüz proje eklenmemiş.</p>
        </div>
      ) : (
        <motion.div
          variants={izgaraVaryantlari}
          initial="gizli"
          whileInView="gorunur"
          viewport={{ once: true }}
          className={izgaraSiniflari}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={kartVaryantlari}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </Bolum>
  );
}
