import { motion } from "framer-motion";
import Bolum from "../ui/Bolum";
import { cn } from "../../utils/cn";

type YetenekSeviyesi = "İleri" | "Orta";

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

const seviyeStilleri: Record<YetenekSeviyesi, { kart: string; rozet: string }> = {
  İleri: {
    kart: "border-vurgu/50 hover:border-vurgu",
    rozet: "border-vurgu/40 bg-vurgu/15 text-metin",
  },
  Orta: {
    kart: "border-vurgu-ikincil/50 hover:border-vurgu-ikincil",
    rozet: "border-vurgu-ikincil/40 bg-vurgu-ikincil/15 text-metin-ikincil",
  },
};

const izgaraSiniflari = [
  "grid grid-cols-2 gap-4",
  "md:grid-cols-4",
].join(" ");

const kartTemelSiniflari = [
  "flex min-w-0 flex-col items-center justify-center gap-2",
  "rounded-xl border p-4 text-center",
  "bg-yuzey transition-[border-color,background-color,box-shadow] duration-300",
  "hover:bg-yuzey-vurgulu hover:shadow-kart",
].join(" ");

const yetenekAdiSiniflari = [
  "break-words text-sm font-semibold text-metin",
  "sm:text-base",
].join(" ");

const seviyeRozetiSiniflari = [
  "inline-flex items-center rounded-full border",
  "px-2.5 py-0.5 text-xs font-medium",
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

export default function Skills() {
  return (
    <Bolum id="yetenekler" baslik="Teknoloji Yığınım">
      <motion.div
        variants={izgaraVaryantlari}
        initial="gizli"
        whileInView="gorunur"
        viewport={{ once: true }}
        className={izgaraSiniflari}
      >
        {yetenekler.map((yetenek) => {
          const seviyeStili = seviyeStilleri[yetenek.seviye];

          return (
            <motion.div
              key={yetenek.ad}
              variants={kartVaryantlari}
              className={cn(kartTemelSiniflari, seviyeStili.kart)}
            >
              <h3 className={yetenekAdiSiniflari}>{yetenek.ad}</h3>
              <span className={cn(seviyeRozetiSiniflari, seviyeStili.rozet)}>
                {yetenek.seviye}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </Bolum>
  );
}
