import { useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";

const kartTemelSiniflari = [
  "flex h-full min-w-0 flex-col rounded-kose",
  "p-6",
  "border border-kenarlik bg-yuzey",
].join(" ");

const siraCubuguSiniflari = [
  "h-3 w-6 rounded-kose",
  "mb-3",
  "bg-yuzey-vurgulu",
].join(" ");

const baslikCubuguSiniflari = [
  "h-7 w-3/4 rounded-kose",
  "mb-3",
  "bg-yuzey-vurgulu",
].join(" ");

const aciklamaKapsayiciSiniflari = [
  "flex-grow",
  "mb-6 space-y-2.5",
].join(" ");

const aciklamaSatiriSiniflari = [
  "h-4 w-full rounded-kose",
  "bg-yuzey-vurgulu/80",
].join(" ");

const aciklamaSonSatirSiniflari = [
  "h-4 w-2/3 rounded-kose",
  "bg-yuzey-vurgulu/80",
].join(" ");

const etiketKapsayiciSiniflari = [
  "flex flex-wrap",
  "mb-6 gap-2",
].join(" ");

const etiketTemelSiniflari = [
  "h-6 rounded-kose",
  "bg-yuzey-vurgulu",
].join(" ");

const etiketGenislikSiniflari = ["w-14", "w-20", "w-12"] as const;

const butonSiniflari = [
  "h-11 w-full rounded-kose",
  "mt-auto",
  "bg-yuzey-vurgulu",
].join(" ");

export default function SkeletonCard() {
  const hareketAzalt = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(kartTemelSiniflari, !hareketAzalt && "animate-pulse")}
    >
      <div className={siraCubuguSiniflari} />

      <div className={baslikCubuguSiniflari} />

      <div className={aciklamaKapsayiciSiniflari}>
        <div className={aciklamaSatiriSiniflari} />
        <div className={aciklamaSatiriSiniflari} />
        <div className={aciklamaSonSatirSiniflari} />
      </div>

      <div className={etiketKapsayiciSiniflari}>
        {etiketGenislikSiniflari.map((genislik, indeks) => (
          <div
            key={indeks}
            className={cn(etiketTemelSiniflari, genislik)}
          />
        ))}
      </div>

      <div className={butonSiniflari} />
    </div>
  );
}
