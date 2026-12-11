import { motion } from "framer-motion";
import { githubProfilUrl } from "../../data/baglantilar";
import { useProjects } from "../../hooks/useProjects";
import Bolum from "../ui/Bolum";
import Buton from "../ui/Buton";
import SkeletonCard from "../ui/SkeletonCard";
import ProjectCard from "./ProjectCard";

const iskeletIndeksleri = [1, 2, 3, 4, 5, 6];

const izgaraSiniflari = [
  "grid grid-cols-1",
  "gap-6",
  "md:grid-cols-2 lg:grid-cols-3",
].join(" ");

const durumKutusuSiniflari = [
  "flex flex-col items-center justify-center rounded-kose",
  "gap-5 px-6 py-12",
  "border border-kenarlik bg-yuzey",
  "text-center",
].join(" ");

const durumMetniSiniflari = [
  "max-w-md",
  "text-metin-ikincil",
  "text-base leading-relaxed",
].join(" ");

const hataOnekiSiniflari = [
  "mr-2",
  "text-vurgu",
  "font-mono text-xs",
].join(" ");

const durumButonSiniflari = [
  "min-h-11",
].join(" ");

const kartSarmalayiciSiniflari = [
  "h-full",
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
    <Bolum
      id="projeler"
      baslik="Projelerim"
      numara="02"
    >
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
        <div
          role="status"
          className={durumKutusuSiniflari}
        >
          <p className={durumMetniSiniflari}>
            <span
              aria-hidden="true"
              className={hataOnekiSiniflari}
            >
              //
            </span>
            Projeler şu anda yüklenemedi. Lütfen daha sonra tekrar deneyin.
          </p>
          <Buton
            href={githubProfilUrl}
            varyant="ikincil"
            className={durumButonSiniflari}
          >
            GitHub Profilim
          </Buton>
        </div>
      ) : projects.length === 0 ? (
        <div
          role="status"
          className={durumKutusuSiniflari}
        >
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
          {projects.map((project, indeks) => (
            <motion.div
              key={project.id}
              variants={kartVaryantlari}
              className={kartSarmalayiciSiniflari}
            >
              <ProjectCard
                project={project}
                sira={indeks + 1}
              />
            </motion.div>
          ))}
        </motion.div>
      )}
    </Bolum>
  );
}
