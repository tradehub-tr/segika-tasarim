# Ali / güncel main birleştirme çözümü

**Kaynak dosyalar çözüldü ve testler geçti.** Git, kullanıcı çözülmüş dosyaları stage edene kadar 31 unmerged yol göstermeye devam eder. Asistan stage/commit/push yapmadı; HEAD Ali üzerinde a5a333c, MERGE_HEAD 330810e.

## Neden 31 çakışma çıktı?

İlk kontrol main 6842f1a üzerindeydi. Son fetch ile gelen 330810e, Ahmet branch’indeki daha eski Ali sayfa kopyalarını ve ortak güncellemeleri de içeriyor. Aynı sayfa dosyaları iki farklı geçmişte eklendiğinden Git 28 dosyayı add/add olarak işaretledi. Kalan üç dosya routes.json, layout.js ve minify edilmiş CookieConsent dosyasıdır.

## Nasıl birleştirildi?

- Ali’nin onaylanan 21 sayfası, özel bileşenleri, animasyonları, sayfa bazlı sosyal görselleri, filtre/CSV/simülasyon davranışları korundu.
- Main’in yerel menü/alt bilgi bağlantıları, ortak breadcrumb düzeni, yerel font kaynağı ve çerez alt şeridi korundu. Ali sayfaları aynı fonts/fonts.css kaynağını ve aynı preload dosyalarını kullanır; eski Roboto Mono dosyası ayrıca istenmez.
- Dropdown’da klavyeyle seçimi sabit fare konumunun bozmamasını sağlayan Ali düzeltmesi güncel layout.js üzerine taşındı.
- CookieConsent’te main’in şeridi odak tuzağından çıkaran ve otomatik odağı kaldıran yamaları ile Ali’nin preventScroll düzeltmesi birleştirildi. Tercih penceresinin modal davranışı korundu; cache anahtarı güncellendi.
- Main’in 10 ürün sayfasına eklediği gerçek ekran/video bölümleri korundu. Yeni ali-product-media.json bunları üreticiye bağlar; yeniden üretimde kaybolmazlar.
- routes.json main’in 85 kanonik sayfa kaydını temel alır ve Ali dosya eşlemelerini korur. Eski /author/ahmet-seker/ adresi main’in tanımladığı /author/admin/ yönlendirmesi olarak kalır; tekrar kanonik listeye eklenmez. Ali’nin 21 URL/canonical eşlemesi değişmedi.
- Sayfa üreticisi yeni JSON biçimiyle uyumlu hale getirildi; tekrar çalıştırılınca HTML veya rota dosyası değişmiyor.
- Yeni medya etiketleri Ali sayfalarındaki 14px alt sınıra uyarlandı. Çerez şeridinin üç seçeneği 320px’de taşmadan, en az 44px hedeflerle çalışır.
- Safari/WebKit’te büyütme penceresinden çıkınca odağın kaynak görsele dönmemesi giderildi. Ortak product-media-zoom.js düzeltildi ve 25 HTML referansının cache sürümü güncellendi; klavye/Escape ve kapat düğmesi regresyon kontrolleri eklendi.
- Ortak testte ortaya çıkan fiyatlandırma mobil paket adı/erişilebilir isim uyumsuzluğu düzeltildi. İstatistiklerin canlı kaynak bağlantıları açık kaynak atfı olarak işaretlendi; gezinme bağlantılarının yerel hedef kontrolü korundu.

## Test sonucu

- Chromium / Firefox / WebKit: **2142 düzen, 117 etkileşim ve 414 hareket/erişilebilirlik kontrolü geçti.**
- Ortak kabuk: ana sayfa, fiyatlandırma, hakkımızda ve iki Ali ürün sayfasında 30 görünüm; taşma, sayfa hatası veya axe ihlali yok.
- **13 ortak akış başarılı:** 85 rota/SEO/meta/OG/statik bağlantı envanteri; header/footer; GitHub Pages alt yolu; mobil çerez/skip link/menü; canlı menü eşliği; ana sayfa entegrasyon döngüsü; fiyatlar; 404; teklif; yasal pencereler; üç eski bilgi formu.
- Üç motorda 10’ar medya rotası: görsel büyütme, yükleme ve Escape sonrası odak dönüşü başarılı. Her motorda ilk uygun örnek video oynatıldı; diğer örneklerin kaynak türleri ve preload=none durumu kontrol edildi.
- Üretici idempotent; yeniden çalıştırılınca 21 sayfa ve rota dosyası değişmiyor. Çakışma işareti ve diff whitespace hatası yok.

Kanıt: [merge-main-qa.json](merge-main-qa.json). Görsel örnekler yerel önizlemede; önceki statik örnek çekimler /tmp/segika-ali-shared-merge2 altında. Son ham testler /tmp/segika-ali-shared-verified altında. Önceki jury puanları bu birleşmiş sürümün yeni puanı değildir. Fiziksel cihazlarda tüm işletim sistemi kombinasyonları test edilmedi.

## Kullanıcının tamamlayacağı Git adımı

Çözüm listesi **55 dosya**: [merge-resolution-files.json](merge-resolution-files.json). /tmp/segika-ali-merge-resolution.paths hazırlandı. Gelen main dosyalarının temiz birleşenleri Git tarafından zaten stage edildi; bu liste çözümleri ve ek uyarlamaları stage eder. git add . kullanılmaz.

Önce git add --pathspec-from-file=/tmp/segika-ali-merge-resolution.paths --pathspec-file-nul; ardından git diff --name-only --diff-filter=U çıktısı boş olmalı. Kullanıcı incelemesinden sonra merge commit’i ve git push origin Ali kullanıcı tarafından yapılır. Bu adım main branch’ine yazmaz.
