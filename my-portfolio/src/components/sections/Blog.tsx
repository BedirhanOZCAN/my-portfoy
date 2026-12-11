import { Suspense, lazy, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { blogYazilari, blogYazisiBul } from "../../data/blog";
import Bolum from "../ui/Bolum";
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

export default function Blog() {
  const hash = useSyncExternalStore(hashAboneOl, anlikHashAl, sunucuHashAl);
  const slug = hashdenSlugCikar(hash);
  const yazi = slug ? blogYazisiBul(slug) : undefined;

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
        <motion.div
          variants={izgaraVaryantlari}
          initial="gizli"
          whileInView="gorunur"
          viewport={{ once: true }}
          className={izgaraSiniflari}
        >
          {blogYazilari.map((blogYazisi) => (
            <motion.div
              key={blogYazisi.slug}
              variants={kartVaryantlari}
              className={kartSarmalayiciSiniflari}
            >
              <BlogKarti yazi={blogYazisi} />
            </motion.div>
          ))}
        </motion.div>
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
