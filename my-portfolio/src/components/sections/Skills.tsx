import { motion } from "framer-motion";
import { cn } from "../../utils/cn";
import Bolum from "../ui/Bolum";

type YetenekSeviyesi = "İleri" | "Orta";
type CubukDurumu = "dolu" | "bos";

type Yetenek = {
  ad: string;
  seviye: YetenekSeviyesi;
};

const yetenekler: Yetenek[] = [
  { ad: "C#", seviye: "İleri" },
  { ad: ".NET Framework", seviye: "Orta" },
  { ad: "Python", seviye: "İleri" },
  { ad: "React & Next.js", seviye: "Orta" },
  { ad: "MSSQL & Supabase", seviye: "İleri" },
  { ad: "JavaScript", seviye: "İleri" },
  { ad: "Tailwind CSS", seviye: "İleri" },
  { ad: "Veri Analizi", seviye: "Orta" },
];

const seviyeCubukSayisi: Record<YetenekSeviyesi, number> = {
  İleri: 2,
  Orta: 1,
};

const cubukIndeksleri = [1, 2] as const;

const cubukDurumSiniflari: Record<CubukDurumu, string> = {
  dolu: "bg-vurgu",
  bos: "bg-kenarlik",
};

const listeSiniflari = [
  "grid grid-cols-1",
  "md:grid-cols-2 md:gap-x-12",
].join(" ");

const satirSiniflari = [
  "flex items-center justify-between gap-4",
  "border-b border-kenarlik py-4",
].join(" ");

const yetenekAdiSiniflari = [
  "min-w-0",
  "text-metin",
  "font-medium break-words",
].join(" ");

const seviyeAlaniSiniflari = [
  "flex shrink-0 items-center",
  "gap-3",
].join(" ");

const seviyeMetniSiniflari = [
  "text-metin-soluk",
  "font-mono text-xs",
].join(" ");

const gostergeSiniflari = [
  "flex items-center",
  "gap-1",
].join(" ");

const cubukTemelSiniflari = [
  "h-1.5 w-6 rounded-kose",
].join(" ");

const izgaraVaryantlari = {
  gizli: { opacity: 0 },
  gorunur: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const satirVaryantlari = {
  gizli: { opacity: 0, y: 16 },
  gorunur: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function Skills() {
  return (
    <Bolum
      id="yetenekler"
      baslik="Teknoloji Yığınım"
      numara="01"
    >
      <motion.div
        variants={izgaraVaryantlari}
        initial="gizli"
        whileInView="gorunur"
        viewport={{ once: true }}
        className={listeSiniflari}
      >
        {yetenekler.map((yetenek) => {
          const doluSayisi = seviyeCubukSayisi[yetenek.seviye];

          return (
            <motion.div
              key={yetenek.ad}
              variants={satirVaryantlari}
              className={satirSiniflari}
            >
              <span className={yetenekAdiSiniflari}>{yetenek.ad}</span>

              <div className={seviyeAlaniSiniflari}>
                <span className={seviyeMetniSiniflari}>{yetenek.seviye}</span>

                <div
                  aria-hidden="true"
                  className={gostergeSiniflari}
                >
                  {cubukIndeksleri.map((indeks) => {
                    const durum: CubukDurumu =
                      indeks <= doluSayisi ? "dolu" : "bos";

                    return (
                      <span
                        key={indeks}
                        className={cn(
                          cubukTemelSiniflari,
                          cubukDurumSiniflari[durum],
                        )}
                      />
                    );
                  })}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Bolum>
  );
}
