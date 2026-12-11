import { useEffect, useRef, type MouseEvent } from "react";
import Markdown from "markdown-to-jsx/react";
import { tarihiBicimle, type BlogYazisi } from "../../data/blog";
import Buton from "../ui/Buton";
import Etiket from "../ui/Etiket";

type BlogYazisiPenceresiProps = {
  yazi: BlogYazisi;
  onKapat: () => void;
};

const pencereSiniflari = [
  "m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto p-0",
  "border-kenarlik bg-zemin text-metin",
  "backdrop:bg-zemin/80",
  "sm:m-auto sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:rounded-kose sm:border",
].join(" ");

const icerikSiniflari = [
  "min-h-full p-6",
  "sm:p-10",
].join(" ");

const ustCubukSiniflari = [
  "mb-6 flex justify-end",
].join(" ");

const ustBilgiSiniflari = [
  "mb-3",
  "font-mono text-xs text-metin-soluk",
].join(" ");

const baslikSiniflari = [
  "text-3xl font-semibold tracking-tight text-metin",
  "sm:text-4xl",
].join(" ");

const etiketListesiSiniflari = [
  "mt-4 flex flex-wrap gap-2",
].join(" ");

const ayiriciSiniflari = [
  "my-8 h-px bg-kenarlik",
].join(" ");

const markdownBaslikSiniflari = [
  "mt-10 mb-4",
  "text-2xl font-semibold text-metin",
].join(" ");

const markdownAltBaslikSiniflari = [
  "mt-8 mb-3",
  "text-xl font-semibold text-metin",
].join(" ");

const markdownParagrafSiniflari = [
  "mb-5",
  "leading-relaxed text-metin-ikincil",
].join(" ");

const markdownBaglantiSiniflari = [
  "text-vurgu underline underline-offset-4",
  "hover:text-vurgu-koyu",
].join(" ");

const markdownSirasizListeSiniflari = [
  "mb-5 list-disc space-y-2 pl-6",
  "text-metin-ikincil",
].join(" ");

const markdownSiraliListeSiniflari = [
  "mb-5 list-decimal space-y-2 pl-6",
  "text-metin-ikincil",
].join(" ");

const markdownAlintiSiniflari = [
  "mb-5 border-l-2 border-vurgu pl-4",
  "italic text-metin",
].join(" ");

const markdownKodSiniflari = [
  "rounded-kose bg-yuzey-vurgulu px-1.5 py-0.5",
  "font-mono text-sm text-metin",
].join(" ");

const markdownKodBlokSiniflari = [
  "mb-5 overflow-x-auto rounded-kose",
  "border border-kenarlik bg-yuzey p-4",
  "font-mono text-sm",
  "[&_code]:bg-transparent [&_code]:p-0",
].join(" ");

const markdownCizgiSiniflari = [
  "my-8 border-kenarlik",
].join(" ");

const markdownGorselSiniflari = [
  "my-6 h-auto max-w-full rounded-kose",
].join(" ");

const overrides = {
  h1: { props: { className: markdownBaslikSiniflari } },
  h2: { props: { className: markdownBaslikSiniflari } },
  h3: { props: { className: markdownAltBaslikSiniflari } },
  p: { props: { className: markdownParagrafSiniflari } },
  a: { props: { className: markdownBaglantiSiniflari } },
  ul: { props: { className: markdownSirasizListeSiniflari } },
  ol: { props: { className: markdownSiraliListeSiniflari } },
  blockquote: { props: { className: markdownAlintiSiniflari } },
  code: { props: { className: markdownKodSiniflari } },
  pre: { props: { className: markdownKodBlokSiniflari } },
  hr: { props: { className: markdownCizgiSiniflari } },
  img: { props: { className: markdownGorselSiniflari } },
};

export default function BlogYazisiPenceresi({
  yazi,
  onKapat,
}: BlogYazisiPenceresiProps) {
  const pencereRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const pencere = pencereRef.current;
    if (pencere && !pencere.open) {
      pencere.showModal();
    }
  }, []);

  const arkaPlanaTiklandi = (olay: MouseEvent<HTMLDialogElement>) => {
    if (olay.target === olay.currentTarget) {
      pencereRef.current?.close();
    }
  };

  return (
    <dialog
      ref={pencereRef}
      aria-labelledby="blog-yazisi-baslik"
      className={pencereSiniflari}
      onClose={onKapat}
      onClick={arkaPlanaTiklandi}
    >
      <div className={icerikSiniflari}>
        <div className={ustCubukSiniflari}>
          <Buton
            varyant="hayalet"
            aria-label="Yazıyı kapat"
            onClick={() => pencereRef.current?.close()}
            autoFocus
          >
            Kapat
          </Buton>
        </div>

        <article>
          <header>
            <div className={ustBilgiSiniflari}>
              <time dateTime={yazi.tarih}>{tarihiBicimle(yazi.tarih)}</time>
              {" · "}
              {yazi.okumaSuresi} dk okuma
            </div>

            <h2
              id="blog-yazisi-baslik"
              className={baslikSiniflari}
            >
              {yazi.baslik}
            </h2>

            {yazi.etiketler.length > 0 ? (
              <div className={etiketListesiSiniflari}>
                {yazi.etiketler.map((etiket, indeks) => (
                  <Etiket key={`${etiket}-${indeks}`}>{etiket}</Etiket>
                ))}
              </div>
            ) : null}
          </header>

          <div
            aria-hidden="true"
            className={ayiriciSiniflari}
          />

          <div>
            <Markdown options={{ overrides }}>{yazi.icerik}</Markdown>
          </div>
        </article>
      </div>
    </dialog>
  );
}
