import { useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";

const kartTemelSiniflari = [
  "flex h-full min-w-0 flex-col",
  "rounded-2xl border p-6",
  "border-kenarlik bg-yuzey",
].join(" ");

const baslikCubuguSiniflari = [
  "mb-3 h-7 w-3/4",
  "rounded-md bg-yuzey-vurgulu",
].join(" ");

const aciklamaKapsayiciSiniflari = [
  "mb-6 flex-grow space-y-2.5",
].join(" ");

const aciklamaSatiriSiniflari = [
  "h-4 w-full rounded",
  "bg-yuzey-vurgulu/80",
].join(" ");

const aciklamaSonSatirSiniflari = [
  "h-4 w-2/3 rounded",
  "bg-yuzey-vurgulu/80",
].join(" ");

const etiketKapsayiciSiniflari = [
  "mb-6 flex flex-wrap gap-2",
].join(" ");

const etiketSiniflari = [
  "h-6 rounded-full",
  "bg-yuzey-vurgulu",
].join(" ");

const butonSiniflari = [
  "mt-auto h-10 w-full",
  "rounded-lg bg-yuzey-vurgulu",
].join(" ");

export default function SkeletonCard() {
  const hareketAzalt = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(kartTemelSiniflari, !hareketAzalt && "animate-pulse")}
    >
      <div className={baslikCubuguSiniflari} />

      <div className={aciklamaKapsayiciSiniflari}>
        <div className={aciklamaSatiriSiniflari} />
        <div className={aciklamaSatiriSiniflari} />
        <div className={aciklamaSonSatirSiniflari} />
      </div>

      <div className={etiketKapsayiciSiniflari}>
        <div className={cn(etiketSiniflari, "w-14")} />
        <div className={cn(etiketSiniflari, "w-20")} />
        <div className={cn(etiketSiniflari, "w-12")} />
      </div>

      <div className={butonSiniflari} />
    </div>
  );
}
