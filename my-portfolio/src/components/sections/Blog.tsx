import { Suspense, lazy, useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { blogYazilari, blogYazisiBul } from "../../data/blog";
import Bolum from "../ui/Bolum";
import BlogEtiketFiltresi from "./BlogEtiketFiltresi";
import BlogKarti from "./BlogKarti";

const BlogYazisiPenceresi = lazy(() => import("./BlogYazisiPenceresi"));

const blogHashOneki = "#blog/";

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

function hashAboneOl(dinleyici: () => void): () => void {
  window.addEventListener("hashchange", dinleyici);
  return () => window.removeEventListener("hashchange", dinleyici);
}

function anlikHashAl(): string {
  return window.location.hash;
}

function sunucuHashAl(): string {
  return "";
}

function hashdenSlugCikar(hash: string): string | null {
  if (!hash.startsWith(blogHashOneki)) {
    return null;
  }

  const hamSlug = hash.slice(blogHashOneki.length);
  if (!hamSlug) {
    return null;
  }

  try {
    return decodeURIComponent(hamSlug);
  } catch {
    return hamSlug;
  }
}

const tumEtiketler: string[] = Array.from(
  new Set(blogYazilari.flatMap((blogYazisi) => blogYazisi.etiketler)),
).sort((birinci, ikinci) => birinci.localeCompare(ikinci, "tr-TR"));

export default function Blog() {
  const [seciliEtiket, seciliEtiketAyarla] = useState<string | null>(null);
  const [filtreDegisti, filtreDegistiAyarla] = useState(false);
  const hash = useSyncExternalStore(hashAboneOl, anlikHashAl, sunucuHashAl);
  const slug = hashdenSlugCikar(hash);
  const yazi = slug ? blogYazisiBul(slug) : undefined;
  const gorunenYazilar =
    seciliEtiket === null
      ? blogYazilari
      : blogYazilari.filter((blogYazisi) =>
          blogYazisi.etiketler.includes(seciliEtiket),
        );

  // Tarayıcı #blog hedefini React bölümü eklemeden arar; üstteki #projeler
  // yüklenince boyu değiştiği için doğrudan açılışta onu izleyip #blog'a kaydırırız.
  useEffect(() => {
    if (window.location.hash !== "#blog") {
      return;
    }

    const gezinme = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (gezinme?.type !== "navigate") {
      return;
    }

    const blog = document.getElementById("blog");
    const projeler = document.getElementById("projeler");
    if (!blog || !projeler) {
      return;
    }

    const denetleyici = new AbortController();
    const gozlemci = new ResizeObserver(() => {
      blog.scrollIntoView();
      if (!projeler.querySelector("[aria-busy='true']")) {
        birak();
      }
    });

    function birak() {
      gozlemci.disconnect();
      denetleyici.abort();
    }

    const olaylar = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    for (const olay of olaylar) {
      window.addEventListener(olay, birak, {
        passive: true,
        signal: denetleyici.signal,
      });
    }

    gozlemci.observe(projeler);
    return birak;
  }, []);

  const etiketSec = (etiket: string | null) => {
    seciliEtiketAyarla(etiket);
    filtreDegistiAyarla(true);
  };

  const kapat = () => {
    const kapananSlug = yazi?.slug;
    window.location.hash = "blog";
    if (!kapananSlug) {
      return;
    }

    requestAnimationFrame(() => {
      document
        .querySelector<HTMLAnchorElement>(`a[href="#blog/${kapananSlug}"]`)
        ?.focus();
    });
  };

  return (
    <Bolum
      id="blog"
      baslik="Blog"
      numara="03"
    >
      {blogYazilari.length === 0 ? (
        <div
          role="status"
          className={durumKutusuSiniflari}
        >
          <p className={durumMetniSiniflari}>Henüz yazı eklenmemiş.</p>
        </div>
      ) : (
        <>
          <BlogEtiketFiltresi
            etiketler={tumEtiketler}
            seciliEtiket={seciliEtiket}
            onSec={etiketSec}
          />
          <motion.div
            key={seciliEtiket === null ? "tumu" : `etiket:${seciliEtiket}`}
            variants={izgaraVaryantlari}
            initial="gizli"
            animate={filtreDegisti ? "gorunur" : undefined}
            whileInView={filtreDegisti ? undefined : "gorunur"}
            viewport={{ once: true }}
            className={izgaraSiniflari}
          >
            {gorunenYazilar.map((blogYazisi) => (
              <motion.div
                key={blogYazisi.slug}
                variants={kartVaryantlari}
                className={kartSarmalayiciSiniflari}
              >
                <BlogKarti yazi={blogYazisi} />
              </motion.div>
            ))}
          </motion.div>
        </>
      )}

      {yazi ? (
        <Suspense fallback={null}>
          <BlogYazisiPenceresi
            yazi={yazi}
            onKapat={kapat}
          />
        </Suspense>
      ) : null}
    </Bolum>
  );
}
