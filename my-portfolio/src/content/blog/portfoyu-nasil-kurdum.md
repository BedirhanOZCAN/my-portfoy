---
baslik: Portföy Sitesini Nasıl Kurdum?
tarih: 2026-12-12
ozet: Bu portföy sitesinde kullandığım teknolojileri, veri defteri temasını ve blog yapısını anlatıyorum.
etiketler: React, TypeScript, Vite, Tailwind CSS
---

Kişisel portföy sitemi kurarken hem görsel olarak düzenli hem de içerik eklemesi kolay bir yapı kurmak istedim. Sayfanın farklı bölümlerini tek bir tutarlı dil etrafında toplarken, ilk yüklemeyi hafif tutmaya ve erişilebilirlik tercihlerine uyum sağlamaya dikkat ettim.

## Teknoloji Seçimleri ve Veri Defteri Teması

Siteyi React 19, TypeScript ve Vite ile yazdım. Stil katmanında Tailwind CSS 3 kullandım. Tasarımda "veri defteri" temasını seçtim; grafit zemin üzerinde amber vurgu kullanarak sade ve net bir kontrast oluşturdum. Metinlerde IBM Plex Sans, teknik ayrıntılarda ve etiketlerde JetBrains Mono yazı tiplerini kullandım.

Sitenin temel parçalarını özetlemek gerekirse:

- **Çekirdek yapı:** React 19, TypeScript ve Vite ile kuruldu.
- **Stil ve tipografi:** Tailwind CSS 3, grafit zemin, amber vurgu, IBM Plex Sans ve JetBrains Mono.
- **Projeler bölümü:** Proje verilerini Supabase'den çekiyor.
- **Animasyonlar:** framer-motion ile hazırlanıyor; kullanıcı işletim sisteminde hareketi azaltmayı seçtiyse animasyonlar kapanıyor.
- **Blog içerikleri:** Depo içindeki Markdown dosyalarından okunuyor ve markdown-to-jsx ile gösteriliyor.

## Üç Boyutlu Veri Bulutunu Tembel Yüklemek

Ana sayfada three.js ile çizilen üç boyutlu bir veri bulutu yer alıyor. Bu üç boyutlu bileşenin sayfanın ilk açılışını ağırlaştırmaması için onu ayrı bir parça olarak tembel yüklemeyi tercih ettim:

```ts
const VeriBulutu = lazy(() => import("./VeriBulutu"));
```

Bu yaklaşım sayesinde veri bulutu ana koddan ayrı bir parça olarak yükleniyor ve ilk yükleme hafif kalıyor. Hareket konusunda hassasiyeti olan kullanıcılar için de işletim sistemindeki hareketi azaltma tercihi dikkate alınıyor ve animasyonlar buna göre kapanıyor.

## Markdown Dosyalarıyla Blog Yönetimi

Blog bölümü için ayrı bir yönetim paneli kurmak yerine depo içindeki Markdown dosyalarını doğrudan kullanmayı seçtim. Her yazının başında başlık, tarih, özet ve etiket bilgileri yer alıyor; yazının gövdesi ise markdown-to-jsx ile ekranda gösteriliyor.

Bu düzenin en pratik tarafı yeni yazı ekleme aşaması oldu. Yeni bir yazı eklemek için `src/content/blog` klasörüne bir `.md` dosyası koymak yetiyor. Böylece projelerimi Supabase üzerinden güncel tutarken, yazılarımı doğrudan kod deposu içinde düzenli biçimde saklayabiliyorum.
