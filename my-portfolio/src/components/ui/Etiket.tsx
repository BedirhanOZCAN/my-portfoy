import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type EtiketProps = HTMLAttributes<HTMLSpanElement> & {
  secili?: boolean;
};

const temelSiniflar = [
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
  "transition-colors",
].join(" ");

const durumSiniflari: Record<"secili" | "varsayilan", string> = {
  secili: "border-vurgu/60 bg-vurgu/15 text-metin",
  varsayilan: "border-kenarlik bg-yuzey text-metin-ikincil",
};

export default function Etiket({ secili = false, className, ...props }: EtiketProps) {
  return (
    <span
      {...props}
      className={cn(temelSiniflar, durumSiniflari[secili ? "secili" : "varsayilan"], className)}
    />
  );
}
