import { tarihiBicimle, type BlogYazisi } from "../../data/blog";
import Etiket from "../ui/Etiket";

type BlogKartiProps = {
  yazi: BlogYazisi;
};

const kartSiniflari = [
  "group relative flex h-full min-w-0 flex-col rounded-kose",
  "p-6",
  "border border-kenarlik bg-yuzey",
  "transition-colors duration-300",
  "hover:border-vurgu/60",
].join(" ");

const ustBilgiSiniflari = [
  "mb-2",
  "font-mono text-xs text-metin-soluk",
].join(" ");

const baslikSiniflari = [
  "min-w-0",
  "mb-3",
  "text-metin",
  "break-words text-xl font-semibold",
  "transition-colors group-hover:text-vurgu",
].join(" ");

const baglantiSiniflari = [
  "rounded-kose",
  "after:absolute after:inset-0 after:content-['']",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vurgu",
].join(" ");

const ozetSiniflari = [
  "flex-grow",
  "mb-6",
  "text-metin-ikincil",
  "line-clamp-3 text-sm leading-relaxed",
].join(" ");

const etiketListesiSiniflari = [
  "flex flex-wrap",
  "mb-6 gap-2",
].join(" ");

const okuIpucuSiniflari = [
  "mt-auto",
  "font-mono text-xs text-vurgu",
].join(" ");

export default function BlogKarti({ yazi }: BlogKartiProps) {
  return (
    <article className={kartSiniflari}>
      <div className={ustBilgiSiniflari}>
        <time dateTime={yazi.tarih}>{tarihiBicimle(yazi.tarih)}</time>
        {" · "}
        {yazi.okumaSuresi} dk okuma
      </div>

      <h3 className={baslikSiniflari}>
        <a
          href={`#blog/${yazi.slug}`}
          className={baglantiSiniflari}
        >
          {yazi.baslik}
        </a>
      </h3>

      <p className={ozetSiniflari}>{yazi.ozet}</p>

      {yazi.etiketler.length > 0 ? (
        <div className={etiketListesiSiniflari}>
          {yazi.etiketler.map((etiket, indeks) => (
            <Etiket key={`${etiket}-${indeks}`}>{etiket}</Etiket>
          ))}
        </div>
      ) : null}

      <span
        aria-hidden="true"
        className={okuIpucuSiniflari}
      >
        Yazıyı oku →
      </span>
    </article>
  );
}
