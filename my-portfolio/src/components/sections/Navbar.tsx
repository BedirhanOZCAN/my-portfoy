import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";
import Kapsayici from "../ui/Kapsayici";
import KaydirmaIlerleme from "./KaydirmaIlerleme";

const menuBaglantilari: { id: string; metin: string }[] = [
  { id: "hero", metin: "Ana Sayfa" },
  { id: "yetenekler", metin: "Yetenekler" },
  { id: "projeler", metin: "Projeler" },
  { id: "iletisim", metin: "İletişim" },
];

const kokSiniflari = [
  "fixed inset-x-0 top-0 z-50 border-b border-kenarlik/60",
  "py-3 text-metin backdrop-blur-xl transition-colors",
  "focus-within:bg-zemin/95",
].join(" ");
const kaydirilmisHeaderSiniflari = "bg-zemin/95 shadow-kart";
const icerikSiniflari = [
  "flex items-center justify-between",
  "gap-4",
].join(" ");
const logoSiniflari = [
  "rounded-md bg-gradient-to-r from-vurgu to-vurgu-ikincil bg-clip-text",
  "text-lg font-bold tracking-tight text-transparent sm:text-xl",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vurgu",
].join(" ");
const masaustuSiniflari = ["hidden items-center gap-1", "md:flex"].join(" ");
const linkOrtakSiniflari = [
  "rounded-lg px-3 py-2",
  "text-sm font-medium transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vurgu",
].join(" ");
const linkDurumSiniflari: Record<"aktif" | "pasif", string> = {
  aktif: "bg-yuzey-vurgulu text-metin",
  pasif: "text-metin-ikincil hover:bg-yuzey hover:text-metin",
};
const mobilPanelSiniflari = [
  "absolute inset-x-0 top-full border-b border-kenarlik",
  "bg-zemin/95 py-3 shadow-kart",
  "md:hidden",
].join(" ");
const mobilNavSiniflari = [
  "flex flex-col",
  "gap-1",
].join(" ");
const mobilLinkSiniflari = [
  "flex min-h-11 items-center rounded-lg px-4 py-3",
  "text-base font-medium text-metin-ikincil transition-colors",
  "hover:bg-yuzey hover:text-metin",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vurgu",
].join(" ");
const mobilLinkAktifSiniflari = "bg-yuzey text-metin";
const toggleSiniflari = [
  "inline-flex size-11 items-center justify-center rounded-lg",
  "text-metin transition-colors hover:bg-yuzey",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vurgu",
  "md:hidden",
].join(" ");
const hamburgerCizgiOrtakSiniflari = [
  "h-0.5 w-5 rounded bg-current transition-transform",
].join(" ");
const hamburgerOrtaSiniflari = [
  "h-0.5 w-5 rounded bg-current transition-opacity",
].join(" ");
const hamburgerDurumSiniflari: Record<
  "ust" | "orta" | "alt",
  { temel: string; acik: string }
> = {
  ust: { temel: hamburgerCizgiOrtakSiniflari, acik: "translate-y-2 rotate-45" },
  orta: { temel: hamburgerOrtaSiniflari, acik: "opacity-0" },
  alt: { temel: hamburgerCizgiOrtakSiniflari, acik: "-translate-y-2 -rotate-45" },
};
const hamburgerGrupSiniflari = ["flex flex-col", "gap-1.5"].join(" ");

export default function Navbar() {
  const reduceMotion = useReducedMotion();
  const [acik, setAcik] = useState(false);
  const [aktifId, setAktifId] = useState("hero");
  const [kaydirildi, setKaydirildi] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const guncelle = () => setKaydirildi(window.scrollY > 8);
    guncelle();
    window.addEventListener("scroll", guncelle, { passive: true });
    return () => window.removeEventListener("scroll", guncelle);
  }, []);

  useEffect(() => {
    const gozlemci = new IntersectionObserver(
      (entries) => {
        const gorunen = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (gorunen) setAktifId(gorunen.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    menuBaglantilari.forEach(({ id }) => {
      const bolum = document.getElementById(id);
      if (bolum) gozlemci.observe(bolum);
    });
    return () => gozlemci.disconnect();
  }, []);

  useEffect(() => {
    if (acik) menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
  }, [acik]);

  useEffect(() => {
    const kapatBuyukEkranda = () => {
      if (window.matchMedia("(min-width: 768px)").matches) setAcik(false);
    };
    window.addEventListener("resize", kapatBuyukEkranda);
    return () => window.removeEventListener("resize", kapatBuyukEkranda);
  }, []);

  useEffect(() => {
    if (!acik) return;
    const escIleKapat = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAcik(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", escIleKapat);
    return () => window.removeEventListener("keydown", escIleKapat);
  }, [acik]);

  // Menü tıklama anında kapanınca tarayıcının hash kaydırması iptal oluyor;
  // bu yüzden menü kapandıktan sonraki karede bölüme biz kaydırıyoruz.
  const mobilBaglantiyaGit = (olay: MouseEvent<HTMLAnchorElement>, id: string) => {
    olay.preventDefault();
    setAcik(false);
    requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      history.pushState(null, "", `#${id}`);
    });
  };

  return (
    <>
      <KaydirmaIlerleme />
      <header
        className={cn(kokSiniflari, kaydirildi && kaydirilmisHeaderSiniflari)}
      >
        <Kapsayici className={icerikSiniflari}>
          <a
            href="#hero"
            className={logoSiniflari}
            aria-label="Bedirhan ÖZCAN, ana sayfa"
          >
            Bedirhan ÖZCAN
          </a>
          <nav aria-label="Ana menü" className={masaustuSiniflari}>
            {menuBaglantilari.map(({ id, metin }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={aktifId === id ? "true" : undefined}
                className={cn(
                  linkOrtakSiniflari,
                  linkDurumSiniflari[aktifId === id ? "aktif" : "pasif"],
                )}
              >
                {metin}
              </a>
            ))}
          </nav>
          <button
            ref={toggleRef}
            type="button"
            className={toggleSiniflari}
            aria-label={acik ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={acik}
            aria-controls="mobil-ana-menu"
            onClick={() => setAcik((onceki) => !onceki)}
          >
            <span aria-hidden="true" className={hamburgerGrupSiniflari}>
              {(["ust", "orta", "alt"] as const).map((cizgi) => (
                <span
                  key={cizgi}
                  className={cn(
                    hamburgerDurumSiniflari[cizgi].temel,
                    acik && hamburgerDurumSiniflari[cizgi].acik,
                  )}
                />
              ))}
            </span>
          </button>
        </Kapsayici>
        <AnimatePresence initial={false}>
          {acik && (
            <motion.div
              id="mobil-ana-menu"
              ref={menuRef}
              className={mobilPanelSiniflari}
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
            >
              <Kapsayici>
                <nav aria-label="Mobil menü" className={mobilNavSiniflari}>
                  {menuBaglantilari.map(({ id, metin }) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      aria-current={aktifId === id ? "true" : undefined}
                      className={cn(
                        mobilLinkSiniflari,
                        aktifId === id && mobilLinkAktifSiniflari,
                      )}
                      onClick={(olay) => mobilBaglantiyaGit(olay, id)}
                    >
                      {metin}
                    </a>
                  ))}
                </nav>
              </Kapsayici>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
