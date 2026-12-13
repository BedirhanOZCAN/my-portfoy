import { cn } from "../../utils/cn";

type BlogEtiketFiltresiProps = {
  etiketler: string[];
  seciliEtiket: string | null;
  onSec: (etiket: string | null) => void;
};

const filtreSatiriSiniflari = [
  "flex flex-wrap gap-2",
  "mb-6",
].join(" ");

const dugmeTemelSiniflari = [
  "inline-flex items-center rounded-kose border px-2.5 py-1",
  "font-mono text-xs transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vurgu",
].join(" ");

const seciliDugmeSiniflari = [
  "border-vurgu/60 bg-vurgu/10 text-vurgu",
].join(" ");

const varsayilanDugmeSiniflari = [
  "border-kenarlik bg-transparent text-metin-ikincil",
  "hover:border-vurgu/60 hover:text-metin",
].join(" ");

export default function BlogEtiketFiltresi({
  etiketler,
  seciliEtiket,
  onSec,
}: BlogEtiketFiltresiProps) {
  const tumuSecili = seciliEtiket === null;

  return (
    <div
      role="group"
      aria-label="Etikete göre filtrele"
      className={filtreSatiriSiniflari}
    >
      <button
        type="button"
        aria-pressed={tumuSecili}
        onClick={() => onSec(null)}
        className={cn(
          dugmeTemelSiniflari,
          tumuSecili ? seciliDugmeSiniflari : varsayilanDugmeSiniflari,
        )}
      >
        Tümü
      </button>

      {etiketler.map((etiket) => {
        const secili = seciliEtiket === etiket;

        return (
          <button
            key={etiket}
            type="button"
            aria-pressed={secili}
            onClick={() => onSec(etiket)}
            className={cn(
              dugmeTemelSiniflari,
              secili ? seciliDugmeSiniflari : varsayilanDugmeSiniflari,
            )}
          >
            {etiket}
          </button>
        );
      })}
    </div>
  );
}
