import { baglantilar, type BaglantiId } from "../../data/baglantilar";
import Bolum from "../ui/Bolum";
import Buton from "../ui/Buton";

const butonVaryantlari: Record<BaglantiId, "birincil" | "ikincil"> = {
  eposta: "birincil",
  github: "ikincil",
  linkedin: "ikincil",
};

const kartSiniflari = [
  "rounded-2xl border p-6",
  "border-kenarlik bg-yuzey",
  "sm:p-8",
].join(" ");

const davetSiniflari = [
  "mb-6 max-w-2xl",
  "text-base leading-relaxed text-metin-ikincil",
].join(" ");

const baglantiGrubuSiniflari = [
  "flex flex-col gap-3",
  "sm:flex-row sm:flex-wrap",
].join(" ");

const butonSiniflari = [
  "w-full",
  "sm:w-auto",
].join(" ");

export default function Iletisim() {
  return (
    <Bolum id="iletisim" baslik="İletişim">
      <div className={kartSiniflari}>
        <p className={davetSiniflari}>
          Projelerim hakkında konuşmak veya benimle iletişime geçmek için
          aşağıdaki kanallardan ulaşabilirsiniz.
        </p>

        <div className={baglantiGrubuSiniflari}>
          {baglantilar.map((baglanti) => (
            <Buton
              key={baglanti.id}
              href={baglanti.href}
              varyant={butonVaryantlari[baglanti.id]}
              boyut="buyuk"
              className={butonSiniflari}
            >
              {baglanti.etiket}
            </Buton>
          ))}
        </div>
      </div>
    </Bolum>
  );
}
