import { lazy, Suspense } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion, useReducedMotion } from "framer-motion";
import { githubProfilUrl } from "../../data/baglantilar";
import Buton from "../ui/Buton";
import Kapsayici from "../ui/Kapsayici";

const VeriBulutu = lazy(() => import("./VeriBulutu"));
const cumleler = [
  "Bilgisayar Programcılığı Öğrencisiyim.",
  "Full Stack Geliştiriciyim.",
  "Veri Analizi Projeleri Geliştirmekteyim.",
  "C# & Python Dillerinde Kendimi Geliştiriyorum.",
];
const kokSiniflari = [
  "relative flex min-h-[100svh] items-center overflow-hidden",
  "pb-24 pt-28 sm:pt-32",
].join(" ");
const icerikSiniflari = [
  "relative z-10 grid items-center gap-8",
  "lg:grid-cols-2 lg:gap-10",
].join(" ");
const bulutSiniflari = [
  "pointer-events-none absolute inset-0 z-0 opacity-30",
  "lg:relative lg:inset-auto lg:h-[30rem] lg:opacity-100",
].join(" ");
const metinSiniflari = [
  "relative z-10",
  "text-left",
].join(" ");
const rozetSiniflari = [
  "mb-6 inline-block rounded-full border border-vurgu/30 bg-vurgu/10",
  "px-4 py-1 text-sm font-medium uppercase tracking-widest text-vurgu",
].join(" ");
const baslikSiniflari = [
  "mb-6",
  "text-4xl font-semibold leading-[1.05] tracking-tight",
  "sm:text-6xl lg:text-7xl",
].join(" ");
const benSiniflari = [
  "text-metin-ikincil",
].join(" ");
const isimSiniflari = [
  "text-metin",
].join(" ");
const yazilarSiniflari = [
  "mb-9 flex min-h-[5rem] items-start",
  "font-mono text-lg leading-snug text-metin",
  "sm:text-xl md:text-2xl",
].join(" ");
const isaretSiniflari = [
  "mr-2 text-vurgu",
].join(" ");
const imlecSiniflari = [
  "inline-block h-[1.1em] w-[0.6ch] align-middle",
  "ml-1 bg-vurgu animate-imlec",
].join(" ");
const dugmelerSiniflari = [
  "flex w-full flex-col gap-3",
  "sm:w-auto sm:flex-row sm:gap-4",
].join(" ");
const dugmeSiniflari = [
  "w-full sm:w-auto",
].join(" ");
const kaydirSiniflari = [
  "absolute bottom-7 left-1/2 flex min-h-11 -translate-x-1/2 flex-col",
  "items-center justify-center gap-2 font-mono text-xs tracking-wide",
  "text-metin-soluk transition-colors hover:text-metin",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vurgu",
  "focus-visible:ring-offset-4 focus-visible:ring-offset-zemin",
].join(" ");
const okSiniflari = [
  "size-5",
].join(" ");

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const bolumGecisi = (sira: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.55,
      delay: reduceMotion ? 0 : sira * 0.14,
    },
  });

  return (
    <section
      id="hero"
      className={kokSiniflari}
    >
      <Kapsayici className={icerikSiniflari}>
        <div className={metinSiniflari}>
          <motion.div {...bolumGecisi(0)}>
            <p className={rozetSiniflari}>
              Portföyüme Hoş Geldiniz
            </p>
          </motion.div>
          <motion.h1
            {...bolumGecisi(1)}
            className={baslikSiniflari}
          >
            <span className={benSiniflari}>Ben </span>
            <span className={isimSiniflari}>Bedirhan Özcan</span>
          </motion.h1>
          <motion.div
            {...bolumGecisi(2)}
            className={yazilarSiniflari}
          >
            <span
              aria-hidden="true"
              className={isaretSiniflari}
            >
              &gt;
            </span>
            {reduceMotion ? (
              <span>{cumleler[0]}</span>
            ) : (
              <>
                <TypeAnimation
                  sequence={cumleler.flatMap((cumle) => [cumle, 2000])}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  cursor={false}
                />
                <span
                  aria-hidden="true"
                  className={imlecSiniflari}
                />
              </>
            )}
          </motion.div>
          <motion.div
            {...bolumGecisi(3)}
            className={dugmelerSiniflari}
          >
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
        <Suspense fallback={null}>
          <VeriBulutu className={bulutSiniflari} />
        </Suspense>
      </Kapsayici>
      <a
        href="#yetenekler"
        className={kaydirSiniflari}
      >
        <span>Aşağı kaydır</span>
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className={okSiniflari}
          animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
          }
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
