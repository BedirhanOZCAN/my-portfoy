import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type Varyant = "birincil" | "ikincil" | "hayalet";
type Boyut = "normal" | "buyuk";

type OrtakProps = {
  varyant?: Varyant;
  boyut?: Boyut;
  className?: string;
};

type ButonProps = OrtakProps &
  (| ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>));

const temelSiniflar = [
  "inline-flex items-center justify-center rounded-kose",
  "font-mono text-sm font-medium tracking-wide transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vurgu",
  "focus-visible:ring-offset-2 focus-visible:ring-offset-zemin",
  "disabled:pointer-events-none disabled:opacity-50",
].join(" ");

const varyantSiniflari: Record<Varyant, string> = {
  birincil: ["bg-vurgu text-vurgu-ustu", "hover:bg-vurgu-koyu"].join(" "),
  ikincil: [
    "border border-kenarlik bg-transparent text-metin",
    "hover:border-vurgu hover:text-vurgu",
  ].join(" "),
  hayalet: ["text-metin-ikincil", "hover:bg-yuzey hover:text-metin"].join(" "),
};

const boyutSiniflari: Record<Boyut, string> = {
  normal: "gap-2 px-4 py-2",
  buyuk: "gap-2 px-6 py-3 text-sm",
};

export default function Buton({
  varyant = "birincil",
  boyut = "normal",
  className,
  ...props
}: ButonProps) {
  const siniflar = cn(
    temelSiniflar,
    varyantSiniflari[varyant],
    boyutSiniflari[boyut],
    className,
  );

  if (props.href !== undefined) {
    const disBaglanti = /^https?:\/\//i.test(props.href);
    return (
      <a
        {...props}
        className={siniflar}
        target={disBaglanti ? "_blank" : props.target}
        rel={disBaglanti ? "noreferrer noopener" : props.rel}
      />
    );
  }

  return <button {...props} type={props.type ?? "button"} className={siniflar} />;
}
