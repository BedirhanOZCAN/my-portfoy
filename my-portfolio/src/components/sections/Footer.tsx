import { baglantilar } from "../../data/baglantilar";
import Kapsayici from "../ui/Kapsayici";

const footerSiniflari = [
  "mt-bolum py-12",
  "border-t border-kenarlik bg-zemin",
].join(" ");

const kapsayiciSiniflari = [
  "flex flex-col items-center justify-between",
  "gap-6",
  "text-center",
  "md:flex-row md:text-left",
].join(" ");

const baslikSiniflari = [
  "mb-1",
  "text-metin",
  "text-lg font-semibold",
].join(" ");

const telifSiniflari = [
  "text-metin-soluk",
  "text-sm",
].join(" ");

const baglantiListesiSiniflari = [
  "flex flex-wrap items-center justify-center",
  "gap-6",
  "md:justify-end",
].join(" ");

const baglantiSiniflari = [
  "inline-flex min-h-11 items-center rounded-kose",
  "px-1 py-2",
  "text-metin-soluk",
  "font-mono text-xs",
  "transition-colors hover:text-metin",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vurgu",
  "focus-visible:ring-offset-2 focus-visible:ring-offset-zemin",
].join(" ");

export default function Footer() {
  const guncelYil = new Date().getFullYear();

  return (
    <footer className={footerSiniflari}>
      <Kapsayici className={kapsayiciSiniflari}>
        <div>
          <p className={baslikSiniflari}>Bedirhan ÖZCAN</p>
          <p className={telifSiniflari}>© {guncelYil} Tüm hakları saklıdır.</p>
        </div>

        <nav aria-label="Sosyal ve iletişim bağlantıları">
          <ul className={baglantiListesiSiniflari}>
            {baglantilar.map((baglanti) => (
              <li key={baglanti.id}>
                <a
                  href={baglanti.href}
                  target={baglanti.disBaglanti ? "_blank" : undefined}
                  rel={baglanti.disBaglanti ? "noreferrer noopener" : undefined}
                  className={baglantiSiniflari}
                >
                  {baglanti.etiket}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Kapsayici>
    </footer>
  );
}
