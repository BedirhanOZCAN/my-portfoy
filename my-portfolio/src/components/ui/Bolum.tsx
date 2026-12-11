import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import Kapsayici from "./Kapsayici";

type BolumProps = {
  id: string;
  baslik?: string;
  numara?: string;
  children: ReactNode;
  className?: string;
};

const bolumSiniflari = [
  "w-full scroll-mt-navbar py-bolum",
].join(" ");

const baslikSiniflari = [
  "flex items-baseline gap-4 mb-10",
].join(" ");

const numaraSiniflari = ["font-mono text-sm text-vurgu"].join(" ");

const h2Siniflari = [
  "min-w-0",
  "text-3xl font-semibold tracking-tight text-metin",
  "sm:text-4xl",
].join(" ");

const cizgiSiniflari = ["h-px flex-1 self-center bg-kenarlik"].join(" ");

export default function Bolum({ id, baslik, numara, children, className }: BolumProps) {
  return (
    <section id={id} className={cn(bolumSiniflari, className)}>
      <Kapsayici>
        {baslik ? (
          <div className={baslikSiniflari}>
            {numara ? (
              <span aria-hidden="true" className={numaraSiniflari}>
                {numara}
              </span>
            ) : null}
            <h2 className={h2Siniflari}>{baslik}</h2>
            <span aria-hidden="true" className={cizgiSiniflari} />
          </div>
        ) : null}
        {children}
      </Kapsayici>
    </section>
  );
}
