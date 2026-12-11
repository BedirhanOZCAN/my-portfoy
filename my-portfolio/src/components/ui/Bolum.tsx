import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

type BolumProps = {
  id: string;
  baslik?: string;
  children: ReactNode;
  className?: string;
};

const bolumSiniflari = [
  "mx-auto w-full max-w-icerik scroll-mt-navbar",
  "px-6 py-bolum",
].join(" ");

const baslikSiniflari = [
  "mb-10 text-3xl font-bold tracking-tight text-metin",
  "sm:text-4xl",
].join(" ");

export default function Bolum({ id, baslik, children, className }: BolumProps) {
  return (
    <section id={id} className={cn(bolumSiniflari, className)}>
      {baslik ? <h2 className={baslikSiniflari}>{baslik}</h2> : null}
      {children}
    </section>
  );
}
