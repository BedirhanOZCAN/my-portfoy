import { TypeAnimation } from "react-type-animation";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";
import { githubProfilUrl } from "../../data/baglantilar";
import Buton from "../ui/Buton";
import Kapsayici from "../ui/Kapsayici";

const cumleler = [
  "Bilgisayar Programcılığı Öğrencisiyim.",
  "Full Stack Geliştiriciyim.",
  "Veri Analizi Projeleri Geliştirmekteyim.",
  "C# & Python Dillerinde Kendimi Geliştiriyorum.",
];
const kokSiniflari = [
  "relative flex min-h-[100svh] items-center justify-center overflow-hidden",
  "pb-24 pt-28 text-center sm:pt-32",
].join(" ");
const icerikSiniflari = [
  "relative z-10 mx-auto w-full",
  "max-w-4xl",
].join(" ");
const izSiniflari = [
  "pointer-events-none absolute inset-0",
  "overflow-hidden",
].join(" ");
const izgaraSiniflari = ["absolute inset-0", "bg-grid-white opacity-70"].join(" ");
const isikOrtakSiniflari = [
  "absolute rounded-full",
  "blur-[100px] sm:blur-[130px]",
].join(" ");
const solIsikKonumSiniflari = [
  "-left-24 top-12 size-72 bg-vurgu/20",
  "sm:size-[30rem]",
].join(" ");
const sagIsikKonumSiniflari = [
  "-right-28 bottom-0 size-72 bg-vurgu-ikincil/20",
  "sm:size-[32rem]",
].join(" ");
const ortaIsikSiniflari = [
  "absolute left-1/2 top-1/2 size-56",
  "-translate-x-1/2 -translate-y-1/2 rounded-full",
  "bg-vurgu/10 blur-[100px] sm:size-96",
].join(" ");
const rozetSiniflari = [
  "mb-6 inline-block rounded-full border border-vurgu/30 bg-vurgu/10",
  "px-4 py-1 text-sm font-medium uppercase tracking-widest text-vurgu",
].join(" ");
const baslikSiniflari = [
  "mb-6",
  "text-4xl font-extrabold tracking-tight text-metin",
  "sm:text-6xl md:text-7xl",
].join(" ");
const isimSiniflari = [
  "bg-gradient-to-r from-vurgu to-vurgu-ikincil",
  "bg-clip-text text-transparent",
].join(" ");
const yazilarSiniflari = [
  "mx-auto mb-9 flex min-h-[5rem] max-w-3xl",
  "items-center justify-center",
  "text-xl font-bold leading-snug text-metin-ikincil",
  "sm:min-h-[4rem] sm:text-3xl md:text-4xl",
].join(" ");
const cumleRengiSiniflari = "text-vurgu";
const dugmelerSiniflari = [
  "mx-auto flex w-full max-w-sm flex-col justify-center",
  "gap-3 sm:max-w-none sm:flex-row sm:gap-4",
].join(" ");
const dugmeSiniflari = ["w-full", "sm:w-auto"].join(" ");
const kaydirSiniflari = [
  "absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center",
  "gap-2 text-xs font-medium tracking-wide text-metin-soluk",
  "transition-colors hover:text-metin",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vurgu",
  "focus-visible:ring-offset-4 focus-visible:ring-offset-zemin",
].join(" ");
const okSiniflari = "size-5";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const bolumGecisi = (sira: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : sira * 0.14 },
  });

  return (
    <section id="hero" className={kokSiniflari}>
      <div className={izSiniflari} aria-hidden="true">
        <div className={izgaraSiniflari} />
        <motion.div
          className={cn(isikOrtakSiniflari, solIsikKonumSiniflari)}
          animate={reduceMotion ? undefined : { x: [0, 35, -15, 0], y: [0, 25, 45, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={reduceMotion ? undefined : { duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className={cn(isikOrtakSiniflari, sagIsikKonumSiniflari)}
          animate={reduceMotion ? undefined : { x: [0, -30, 20, 0], y: [0, -25, -40, 0], scale: [1, 0.94, 1.07, 1] }}
          transition={reduceMotion ? undefined : { duration: 27, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className={ortaIsikSiniflari} />
      </div>

      <Kapsayici>
        <div className={icerikSiniflari}>
          <motion.div {...bolumGecisi(0)}>
            <p className={rozetSiniflari}>Portföyüme Hoş Geldiniz</p>
          </motion.div>
          <motion.h1 {...bolumGecisi(1)} className={baslikSiniflari}>
            Ben <span className={isimSiniflari}>Bedirhan Özcan</span>
          </motion.h1>
          <motion.div {...bolumGecisi(2)} className={yazilarSiniflari}>
            {reduceMotion ? (
              <span className={cumleRengiSiniflari}>{cumleler[0]}</span>
            ) : (
              <TypeAnimation
                sequence={cumleler.flatMap((cumle) => [cumle, 2000])}
                wrapper="span"
                speed={50}
                className={cumleRengiSiniflari}
                repeat={Infinity}
              />
            )}
          </motion.div>
          <motion.div {...bolumGecisi(3)} className={dugmelerSiniflari}>
            <Buton
              href="#projeler"
              varyant="birincil"
              boyut="buyuk"
              className={dugmeSiniflari}
            >
              Projelerimi Gör
            </Buton>
            <Buton
              href={githubProfilUrl}
              varyant="ikincil"
              boyut="buyuk"
              className={dugmeSiniflari}
            >
              GitHub Profilim
            </Buton>
          </motion.div>
        </div>
      </Kapsayici>

      <a href="#yetenekler" className={kaydirSiniflari}>
        <span>Aşağı kaydır</span>
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className={okSiniflari}
          animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={reduceMotion ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m6 9 6 6 6-6"
          />
        </motion.svg>
      </a>
    </section>
  );
}
