# Ali sayfaları — main sonrası uyarlama

> Güncel 21 sayfalık geliştirme ve test raporu: [motion-21-review.md](motion-21-review.md). Bu belge önceki aşamanın tarihsel kaydıdır.

> Daha sonraki 20 sayfalık jury incelemesi ve güncel sonuçlar: [jury-20-review.md](jury-20-review.md). Bu dosya önceki uyarlamanın tarihsel raporudur.

1 Aralık 2026, başlangıç commit'i e14d4a5. 21 sayfanın teknik uyarlaması tamamlandı; kullanıcı görsel incelemesi bekleniyor. Commit, stage, push veya merge yapılmadı.

## Değişiklikler

- Bölüm boşlukları güncel DESIGN.md ile uyumlu 40–64 px aralığına alındı.
- Yeni sabit header altında breadcrumb ve içerik için yeterli başlangıç boşluğu bırakıldı. Header yüklenirken içerik kayması azaltıldı.
- Sayfalardaki ayrı dropdown kaldırıldı. Ortak layout.js bileşeni ve ortak stiller kullanılıyor; görünür kontrol native işletim sistemi seçim penceresini açmıyor. Örnek raporlar, simülasyonlar ve sektör seçimleri ortak bileşene bağlandı.
- Yeni footer'ın büyük marka yazısını küçülten eski yerel CSS kaldırıldı. Yinelenen kapanış CTA'ları çıkarıldı; ortak footer kullanılıyor.
- Header, ticker ve footer'daki küçük metinlerde kullanıcı tarafından onaylanan 14 px alt sınırı korundu.
- Arama ve sayısal girişlerde dış odak çerçevesi eklenmedi; odak ve hata gösterimi alanın kendi sınırında kalıyor.
- URL/canonical eşlemeleri, kaynaklı istatistikler, cihaz çerçeveli skeleton görseller ve örnek veri ayrımı korundu.
- Çerez CSS'si kendi sayfalarımızda önceden yükleniyor. Ortak CookieConsent odak yardımcısındaki focus çağrısı preventScroll seçeneğiyle düzeltildi; WebKit ilk ziyaretinde sayfanın altına kayma engellendi. Bu küçük ortak düzeltme ayrı commit grubunda. Vendor güncelleme notu PATCHES.md içinde.

## Doğrulama

Chromium, Firefox ve WebKit: 21 rota × 17 genişlik × 2 tema × 3 motor = **2.142 düzen kontrolü**, **102 etkileşim kontrolü** ve **3 ilk ziyaret kontrolü** başarılı. İlk ziyarette scrollY 0, header altı 101 px, breadcrumb başlangıcı 120 px. Chromium ilk ziyareti 4× CPU ve yavaş 4G ile kontrol edildi.

Aralıklar 320–1920 px; breakpoint kenarları ve yeni ortak menünün 1060/1061 geçişi dahil. URL, H1/main, minimum yazı, yatay taşma, dropdown geliştirmesi, filtreler, CSV, simülasyon hata durumları, klavye, SSS ve içerik araması denetlendi. WebKit/macOS bağlantı gezinmesinde Option+Tab kullanıldı; bu işletim sisteminin klavye tercihidir.

Dört ek görsel örnek incelendi: raporlar (1440 koyu), simülasyon (320 açık), 6111 içeriği (1440 açık), hesaplama arşivi (320 koyu). Bunlar tüm sayfaların tek tek kullanıcı tarafından görsel onayı yerine geçmez. JS sözdizimi ve git diff boşluk kontrolleri başarılı.

Ayrıntılı sonuç: main-alignment-qa.json. Önceki all-pages-qa.json ilk uygulamanın tarihsel raporudur.

## Jury incelemesi

juliobsz/skills deposundan jury becerisi kuruldu. Bağımlılıkları proje dışında ~/.cache/jury içinde. Beceri, uygulamayı ödül tasarımına dönüştürmek için kullanılmadı; mevcut tasarımın görsel değerlendirmesi için kullanıldı.

Kod veya DESIGN.md görmeyen bağımsız eleştirmen, SGK Teşvik Programı'nın 23 masaüstü/mobil/odak/hover/azaltılmış hareket görüntüsünü değerlendirdi: **6,5/10**. Skill kalibrasyonuyla jüri tahmini yaklaşık 7,6; yalnızca iki örneğe dayanır ve Awwwards ile bağlantılı değildir. Algılanan bordro → teşvik hesabı → rapor fikri istenen ürün anlatımıyla örtüşüyor.

En büyük görsel öneriler: ortak çerez penceresinin kapladığı alanı azaltmak ve örnek rapor anlatımını daha somutlaştırmak. Kullanıcının skeleton isteği korunur. Çerez metni ve ortak font/tema sistemi bu çalışmada yeniden tasarlanmadı. Teknik önerilerden onay sonrası klavye ve azaltılmış hareket kontrolleri eklendi; ilk ziyaret kayması düzeltildi. Eleştirmenin puanı sonradan yükseltilmedi.

Skor ve ölçümler: ../../.jury/127.0.0.1-8765/scorecard.md. Bu incelemede 0 ciddi axe hatası, 0 audit FAIL ve 14 WARN var. Paylaşım metaları, ortak font yükü, robots/sitemap uyarıları yayın hazırlığında ayrıca ele alınmalı. Tüm işletim sistemlerinde fiziksel cihaz testi yapılmış olduğu iddia edilmez.

## İnceleme ve commit

Önizleme http://127.0.0.1:8765/ üzerinde açık. Başlangıç rotaları: /sgk-tesvik-programi/, /program-ozellikleri/sgk-tesvik-raporlari/, /program-ozellikleri/sgk-tesvik-simulasyonu/, /sgk-vizite-programi/, /kategori/sgk-tesvikleri/. Tam 21 rota seo/ali-pages.json içinde.

İncelemeden sonra kullanıcı kendi Ali branch'inde üç commit oluşturabilir. Mesaj ve tam dosya listeleri main-alignment-commit-plan.json içinde. Test tarayıcıları kapatıldı; kullanıcının istediği yerel önizleme sunucusu açık bırakıldı.
