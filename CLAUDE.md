# my-portfoy

## Amaç

Kişisel portföy web sitesi (blog bölümü dahil).

## Yapı

- Uygulama `my-portfolio/` alt klasöründe yer alır.
- Yığın: React 19, TypeScript 5.9, Vite 7, Tailwind 3.4, `framer-motion`, `three`, Supabase.
- Paket yöneticisi: npm (`my-portfolio/package-lock.json`).
- Bileşenler `src/components/sections` ve `src/components/ui` altında tutulur.
- Blog yazıları `src/content/blog/*.md`, tarayıcı testleri `e2e/` içindedir.

## Komutlar (`my-portfolio/` içinde)

- `npm ci` — bağımlılıkları kilit dosyasından kurar.
- `npm run dev` — geliştirme sunucusunu başlatır.
- `npm run lint` — ESLint denetimini çalıştırır.
- `npm run build` — projeyi derler (`tsc -b && vite build`).
- `npm run test:e2e` — Playwright testlerini çalıştırır; derleyip önizleme sunucusunu kendisi
  başlatır ve kapatır (yerelde kurulu Chrome, CI'da Playwright Chromium).

## Doğrulama kapısı (web)

- Her değişiklikte `npm run lint`, `npm run build` ve `npm run test:e2e` geçmelidir.
- GitHub Actions'ta aynı adımlar `ci` işinde çalışır (`.github/workflows/ci.yml`).

## Kod üslubu

- Değişken, işlev ve bileşen içi adlar Türkçe olur.
- Tailwind sınıf listeleri bileşen dışında dizi sabitlerinde tutulur.
- Satır uzunluğu en fazla 100 karakterdir; tek satıra sıkıştırılmış kod yazılmaz.

## Kurallar

- `.env` okunmaz, içeriği hiçbir yere yazılmaz (testler sahte değer kullanır:
  `https://ornek.invalid`).
- Yayın/deploy yapılmaz.
- `main`'e doğrudan push yapılmaz; değişiklik iş dalından PR ile, CI yeşilken birleşir.
- Otomatik birleştirme: main kural setiyle korunur; ci zorunlu kontroldür.
