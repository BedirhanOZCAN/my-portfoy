---
baslik: Yapay Zekâ İşçileriyle Çalışmak
tarih: 2026-12-11
ozet: Bu sitenin son tasarım turunda yönetici ve işçi yapay zekâ düzeniyle çalışırken edindiğim dersleri paylaşıyorum.
etiketler: Yapay Zekâ, Git, Süreç
---

Bu sitenin son tasarım turunda tüm işi tek bir akışta yürütmek yerine farklı bir düzen kullandım. Bir yönetici yapay zekâ işi en baştan planlayıp parçalara böldü; kodu ise görev verilen ayrı yapay zekâ "işçileri" yazdı. Sürecin düzenli ilerlemesi için iş paylaşımı kadar kontrol adımlarını da en baştan ayırdım.

## Çalışma Düzeni ve Git Ayrımı

Paralel çalışan işçilerin birbirinin değiştirdiği dosyalara dokunmaması için çalışma alanlarını birbirinden ayırdım. Her işçi kendi git worktree'sinde ve kendi dalında çalıştı. Aynı anda çalışan paralel işçilere çakışmayan dosya listeleri verildi; böylece her işçi yalnızca kendi sorumluluk alanındaki dosyalara odaklandı.

Kod yazımı ile doğrulama sorumluluğu da birbirinden ayrıldı. İşçiler kendi dallarında kodu hazırlarken, build, lint ve tarayıcı testlerini yönetici çalıştırdı. Her parça ayrı ayrı üretilse de son doğrulama tek bir noktada toplanarak tutarlı biçimde kontrol edildi.

> Build ve lint adımlarının geçmesi tek başına yeterli değil; son kontrolden sonra ana dala birleştirme mutlaka insan onayıyla yapılmalı.

## Süreçten Çıkan Dersler

Bu çalışma düzenini uygularken dikkat etmem gereken birkaç net ders ortaya çıktı:

1. **Korunacak metinleri birebir yazmak:** Görev metnine değişmemesi gereken metinleri birebir eklemek gerekiyor. Aksi hâlde işçiler isim yazımı gibi küçük ayrıntıları kendiliğinden değiştirebiliyor.
2. **İşleri küçük parçalara bölmek:** İş büyüdükçe üretilen kod sıkışabiliyor ve okunurluğu azalabiliyor. Bu yüzden büyük görevler yerine küçük ve sınırları belli parçalar vermek gerekiyor.
3. **Gerçek tarayıcıda tıklayarak test etmek:** Build ve lint kontrolleri geçse de mobil menü gibi etkileşimleri gerçek tarayıcıda tıklayarak test etmek gerekiyor.
4. **Ana dala birleştirmede insan onayı:** Tüm teknik kontroller bittikten sonra ana dala birleştirme adımı son kontrolden geçip insan onayıyla yapılıyor.

Kısacası yapay zekâ işçileriyle düzenli çalışmanın yolu, açık sınırlar çizmek ve doğrulama adımlarını atlamamaktan geçiyor. Planlama, kendi dalında çalışan işçiler, çakışmayan dosya listeleri ve son aşamadaki insan onayı bir araya geldiğinde süreç kontrol altında ilerliyor.
