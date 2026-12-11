import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type EtiketProps = HTMLAttributes<HTMLSpanElement> & {
  secili?: boolean;
};

const temelSiniflar = [
  "inline-flex items-center rounded-kose border px-2.5 py-1",
  "font-mono text-xs",
].join(" ");

const durumSiniflari: Record<"secili" | "varsayilan", string> = {
  secili: "border-vurgu/60 bg-vurgu/10 text-vurgu",
  varsayilan: "border-kenarlik bg-transparent text-metin-ikincil",
};

export default function Etiket({ secili = false, className, ...props }: EtiketProps) {
  return (
    <span
      {...props}
      className={cn(temelSiniflar, durumSiniflari[secili ? "secili" : "varsayilan"], className)}
    />
  );
}
