import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

type KapsayiciProps = {
  children: ReactNode;
  className?: string;
};

const kapsayiciSiniflari = "mx-auto w-full max-w-icerik px-kenar";

export default function Kapsayici({ children, className }: KapsayiciProps) {
  return <div className={cn(kapsayiciSiniflari, className)}>{children}</div>;
}
