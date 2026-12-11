export type BlogYazisi = {
  slug: string;
  baslik: string;
  tarih: string;
  ozet: string;
  etiketler: string[];
  okumaSuresi: number;
  icerik: string;
};

const DAKIKADA_KELIME = 200;
const tarihDeseni = /^\d{4}-\d{2}-\d{2}$/;
const frontmatterDeseni = /^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)([\s\S]*)$/;

const tarihBicimleyici = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const dosyalar = import.meta.glob<string>("../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function slugCikar(yol: string): string {
  const dosyaAdi = yol.split(/[\\/]/).pop() ?? yol;
  return dosyaAdi.replace(/\.md$/, "");
}

function gecerliTarihMi(tarih: string): boolean {
  if (!tarihDeseni.test(tarih)) {
    return false;
  }

  const [yil, ay, gun] = tarih.split("-").map(Number);
  const tarihNesnesi = new Date(Date.UTC(yil, ay - 1, gun));

  return (
    tarihNesnesi.getUTCFullYear() === yil &&
    tarihNesnesi.getUTCMonth() === ay - 1 &&
    tarihNesnesi.getUTCDate() === gun
  );
}

function okumaSuresiHesapla(govde: string): number {
  const kelimeSayisi = govde
    .split(/\s+/)
    .filter(Boolean)
    .length;

  return Math.max(1, Math.ceil(kelimeSayisi / DAKIKADA_KELIME));
}

function ustBilgiAyristir(metin: string): Record<string, string> {
  const alanlar: Record<string, string> = {};
  const satirlar = metin.split("\n");

  for (const satir of satirlar) {
    const ayiriciIndeksi = satir.indexOf(":");
    if (ayiriciIndeksi === -1) {
      continue;
    }

    const anahtar = satir.slice(0, ayiriciIndeksi).trim();
    const deger = satir.slice(ayiriciIndeksi + 1).trim();

    if (anahtar) {
      alanlar[anahtar] = deger;
    }
  }

  return alanlar;
}

function yaziAyristir(yol: string, hamIcerik: string): BlogYazisi | null {
  const duzenliIcerik = hamIcerik
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n");
  const eslesme = frontmatterDeseni.exec(duzenliIcerik);

  if (!eslesme) {
    return null;
  }

  const alanlar = ustBilgiAyristir(eslesme[1]);
  const baslik = alanlar.baslik ?? "";
  const tarih = alanlar.tarih ?? "";
  const ozet = alanlar.ozet ?? "";

  if (!baslik || !ozet || !gecerliTarihMi(tarih)) {
    return null;
  }

  const etiketler = (alanlar.etiketler ?? "")
    .split(",")
    .map((etiket) => etiket.trim())
    .filter(Boolean);
  const icerik = eslesme[2].replace(/^(?:[ \t]*\n)+/, "");

  return {
    slug: slugCikar(yol),
    baslik,
    tarih,
    ozet,
    etiketler,
    okumaSuresi: okumaSuresiHesapla(icerik),
    icerik,
  };
}

function yazilariYukle(): BlogYazisi[] {
  const yazilar: BlogYazisi[] = [];

  for (const [yol, hamIcerik] of Object.entries(dosyalar)) {
    const yazi = yaziAyristir(yol, hamIcerik);
    if (!yazi) {
      console.error(`Blog yazısı atlandı: ${yol}`);
      continue;
    }
    yazilar.push(yazi);
  }

  return yazilar.sort((a, b) => {
    const tarihFarki = b.tarih.localeCompare(a.tarih);
    if (tarihFarki !== 0) {
      return tarihFarki;
    }
    return a.slug.localeCompare(b.slug);
  });
}

export const blogYazilari: BlogYazisi[] = yazilariYukle();

export function blogYazisiBul(slug: string): BlogYazisi | undefined {
  return blogYazilari.find((yazi) => yazi.slug === slug);
}

export function tarihiBicimle(tarih: string): string {
  if (!gecerliTarihMi(tarih)) {
    return tarih;
  }

  return tarihBicimleyici.format(new Date(`${tarih}T00:00:00Z`));
}
