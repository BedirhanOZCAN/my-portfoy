import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import Kapsayici from "./Kapsayici";

type BolumProps = {
  id: string;
  baslik?: string;
  children: ReactNode;
  className?: string;
};

const bolumSiniflari = [
  "w-full scroll-mt-navbar py-bolum",
].join(" ");

const baslikSiniflari = [
  "mb-10 text-3xl font-bold tracking-tight text-metin",
  "sm:text-4xl",
].join(" ");

export default function Bolum({ id, baslik, children, className }: BolumProps) {
  return (
    <section id={id} className={cn(bolumSiniflari, className)}>
      <Kapsayici>
        {baslik ? <h2 className={baslikSiniflari}>{baslik}</h2> : null}
        {children}
      </Kapsayici>
    </section>
  );
}
