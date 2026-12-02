# Segika SGK Teşvik Programı — jury incelemesi

1 sayfa, 23 ekran görüntüsü; 1 Aralık 2026. Kod ve tasarım notlarını görmeyen bağımsız eleştirmen. Awwwards ile bağlantısı olmayan tahmini değerlendirmedir; 21 sayfanın tamamına verilmiş bir puan değildir.

**Algılanan fikir:** Bordro verilerini teşvik hesabına ve anlaşılır raporlara dönüştüren ortak çalışma alanı.

**Eleştirmen puanı: 6,5/10.** Ağırlıklar: tasarım %40, kullanılabilirlik %30, yaratıcılık %20, içerik %10.

**Jüri tahmini: yaklaşık 7,6.** Skill'in yalnızca iki ödüllü siteye dayanan +1,1 kalibrasyonu; Site of the Day aralığında bir tahmin. Resmî değerlendirme değildir. Geliştirici alanlarına kalibrasyon uygulanmadı.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Tasarım | 7 | shots/d-01-hero.png: yeşil hiyerarşi ve çalışma alanı; d-02/d-04 bölüm ritmi. Çerez penceresi kompozisyonu örtüyor. |
| Kullanılabilirlik | 6 | shots/m-01-hero.png: net başlık ve CTA; çerez paneli telefon ekranının yaklaşık %29'unu kaplıyor. report.json: taşma yok. |
| Yaratıcılık | 6 | shots/d-01–d-05: konuya uygun bordro akışı, alışıldık cihaz ve SaaS düzeni. |
| İçerik | 7 | shots/d-02/d-03: hedef kitle, entegrasyonlar, kapsamlı istatistik açıklamaları ve örnek veri etiketleri. |
| Semantik / SEO | 7 | audit.txt: 0 FAIL; report.json: tek açıklayıcı H1. Robots ve sitemap bu incelemede bulunmadı; 404 incelenmedi. |
| Animasyon / geçişler | 6 | shots/h-01 ve h-02 çiftlerinde tepki var; h-03 tema düğmesinde görünür değişim yok. Sayfalar arası geçiş çekilmedi. |
| Erişilebilirlik | 6 | report.json: ciddi axe hatası yok, azaltılmış harekette ekran sabit; klavye kaydı çerez kontrolünde kalıyor. |
| Performans | 7 | report.json: mobil LCP 2500 ms, CLS 0; masaüstü CLS 0,075. audit.txt: yaklaşık 624 KB toplam, 502 KB font. |
| Responsive | 7 | shots/m-01/m-04: okunur dikey yerleşim, taşma yok; çerez paneli içeriği daraltıyor. |
| İşaretleme / meta | 6 | audit.txt: og:image ve twitter:card eksik. |

## Eleştirmenin öncelik sırası

1. Çerez penceresinin ilk katmanını kısaltmak; ayrıntıları tercihlere taşımak.
2. Onay sonrasında klavye ve azaltılmış hareket görünürlüğünü ayrıca doğrulamak.
3. Tema düğmesinin hover geri bildirimini geliştirmek.
4. Temsili ekranlardaki hesaplama ve grafik açıklamalarını daha somutlaştırmak.
5. Font yükünü ve masaüstü yerleşim kaymasını azaltmak.
6. Küçük bağlantı hedeflerini ve paylaşım metalarını tamamlamak; yayın kapsamındaki robots/sitemap durumunu incelemek.

## Uygulama sonrası notlar

Eleştirmenin puanları aynen korunmuştur. Ek kontroller `tests/ali-interactions-audit.cjs` içinde onay sonrası ilk Tab'ın içerik atlama bağlantısına ulaştığını, Enter ile main'e odaklandığını ve azaltılmış harekette main metinlerinin kullanılabilir kaldığını kontrol eder. Bu sonuçlar artifacts/ali/main-alignment-qa.json içindedir. `reduced.hiddenText` tüm DOM'daki kapalı menüleri de saydığından tek başına kayıp içerik kanıtı değildir.

Yavaş bağlantıdaki ilk ziyaret kayması CSS'nin önceden yüklenmesiyle giderildi. Daha sonra WebKit'te kalan odak kayması CookieConsent'in focus({preventScroll:true}) yamasıyla düzeltildi; üç motorun ilk ziyaret kontrolleri ayrı raporlanır. Bu son odak yamasından sonra yeni bir görsel puanlama yapılmadı.

Skeleton cihaz görünümü kullanıcı talebidir ve korunur. Ortak çerez metni, tema düğmesi ve font sistemi bu görsel uyarlamada yeniden tasarlanmadı. Audit'in robots/sitemap ve font uyarıları ortak yayın altyapısına aittir. Bu inceleme yayın onayı veya tüm işletim sistemlerinde fiziksel cihaz testi değildir.

## Ölçümler ve kapsam

- Mobil: 390 px, 4× CPU, yavaş 4G; LCP 2500 ms, CLS 0, 60 fps.
- Masaüstü: 1440 px; LCP 304 ms, CLS 0,075, 60 fps.
- Ciddi axe hatası: 0; otomatik kontrast değerlendirmesi tamamlanamayan 48 öğe.
- Yatay taşma: yok. Görünür odak bulunamayan durak: 0. Hover değişimi olmayan hedef: 1 (tema düğmesi).
- Azaltılmış harekette hareket: yok. Sayfa içinde kapalı menü içeriği dahil 52 gizli metin sayıldı; görünür main içeriği ek testle denetlenir.
- Audit: 0 FAIL, 14 WARN. Klavye çekimi ilk ziyaret çerez penceresiyle sınırlı; tam davranış testleri ayrı dosyadadır.
- Headless yazılımsal GPU fps değeri gerçek cihaz ölçümü değildir. Ses ve hareketin hissi puanlanmadı.
