# Ali'nin 21 sayfası — görsel anlatım ve hareket

> Güncel bileşen çeşitliliği düzeltmeleri ve bağımsız inceleme: [component-diversity-review.md](component-diversity-review.md). Bu belge önceki aşamanın kaydıdır.

> Sonraki bölüm ayrımı düzeltmeleri ve güncel testler: [section-hierarchy-review.md](section-hierarchy-review.md). Buradaki jury puanları bu düzeltmeden önceki sürüme aittir.

**21 sayfanın tamamı geliştirildi, test edildi ve ayrı bağımsız jury eleştirmenleriyle incelendi.** Önizleme açık. Commit, staging, push veya main'e birleştirme yapılmadı.

## Ne değişti?

- **11 ürün/özellik sayfası:** Ana sayfanın döküm kâğıdı dilinden üç aşamalı kâğıt dökümleri, kaynak–çalışma alanı–rapor bağlantıları, karşılaştırma sayfaları, dağılım şeması ve taşınan rapor kartları üretildi. Her sayfanın metni ve aşamaları konusuna göre farklı. Açıklama bölümleri yatay bölüm bağlantıları ve numaralı, iki sütunlu içeriklerle çeşitlendirildi.
- **7 teşvik rehberi:** Açılışa teşvik kodu ve mevcut dayanağı gösteren dosya kapağı eklendi. Bölüm kısayolları, okuma ilerlemesi ve o anda okunan bölüm işareti birlikte çalışıyor. Sürekli döngü yok.
- **3 içerik listesi:** Konu dizini, gerçek arama alanını çalıştıran konu kısayolları, filtreyle değişen içerik sayısı ve kartların yeni yerlerine kısa geçişleri eklendi. Mobilde dizin kompakt tutuldu.
- Rapor karşılaştırmasının hesaplanan/bildirilen/fark değerleri mevcut örnek veri setinden geliyor; filtre değişince iki görünüm birlikte güncelleniyor. Simülasyondaki işyeri payları oranlı çubuklarla gösteriliyor. Sayısal sonuçlar bekletilmeden yazılıyor; hareket yalnızca görsel geri bildirimdir.
- İlk ürün sayfası da aynı yerel font düzenine ve paylaşım görseline geçirildi. Ana sayfanın kendisi, ortak menü ve footer yeniden tasarlanmadı.

## Hareketin sınırları

Temel geçişler 400–550 ms; küçük geri bildirimler 220–300 ms. Ürün akışları 2,7 saniyede bir aşama değiştirir. “Akışı duraklat” düğmesi ve doğrudan aşama seçimi vardır; aşama seçmek otomatik akışı durdurur. Ekran dışında ve sekme görünürlüğü kapandığında ilerleme durur. Tekrar oynatma kullanıcı kontrolündedir.

Azaltılmış hareket tercihinde otomatik akışlar, bağlantı parçacıkları ve geçişler durur; oynatma düğmesi gizlenir, manuel kontroller ve bütün açıklamalar kullanılabilir kalır. İçerik animasyon çalışmadan da sunucudan gelir; sayfalar boş veya yükleniyor halinde bırakılmaz. Görseller HTML/CSS skeleton/temsili çizimlerdir. Yeni uygunluk hesabı, gerçek kişi verisi veya doğrulanmamış ürün iddiası eklenmedi.

Mobilde iletişim butonunun yeni akışların kontrollerini örtmesi engellendi. Uzun aşama etiketleri kısaltıldı. Ekran okuyucu adları görünür buton metniyle eşleştirildi. Konu dizinindeki bir uzun etiket, filtre değeri korunarak kısaltıldı.

## Tüm inceleme bağlantıları

Son sütun her sayfanın ayrıntılı jury kartına gider. Puanlar ekran görüntüsü anındaki bağımsız değerlendirmelerdir; son erişilebilirlik ve kısa metin düzeltmeleri ayrıca doğrulandı. Awwwards ile bağlantısı olmayan tahminlerdir.

| Sayfa | Yeni anlatım | Jury |
|---|---|---:|
| [SGK Teşvik Programı](http://127.0.0.1:8765/sgk-tesvik-programi/) | Döküm kâğıdı / üç aşamalı akış | [7.14](../../.jury/127.0.0.1-8765/motion-21/01-sgk-tesvik-programi/scorecard.md) |
| [SGK Teşvik Hesaplama](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-hesaplama/) | Döküm kâğıdı / üç aşamalı akış | [7.35](../../.jury/127.0.0.1-8765/motion-21/02-sgk-tesvik-hesaplama/scorecard.md) |
| [SGK Teşvik Raporları](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-raporlari/) | Bağlı rapor karşılaştırması | [7.00](../../.jury/127.0.0.1-8765/motion-21/03-sgk-tesvik-raporlari/scorecard.md) |
| [SGK Teşvik Simülasyonu](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-simulasyonu/) | Varsayım ve dağılım şeması | [7.10](../../.jury/127.0.0.1-8765/motion-21/04-sgk-tesvik-simulasyonu/scorecard.md) |
| [SGK Potansiyel Teşvik Sorgulama](http://127.0.0.1:8765/program-ozellikleri/sgk-potansiyel-tesvik-sorgulama/) | Döküm kâğıdı / üç aşamalı akış | [7.00](../../.jury/127.0.0.1-8765/motion-21/05-sgk-potansiyel-tesvik-sorgulama/scorecard.md) |
| [SGK Entegrasyonu](http://127.0.0.1:8765/program-ozellikleri/sgk-entegrasyonu/) | Veri bağlantısı / aktarma çizgileri | [7.00](../../.jury/127.0.0.1-8765/motion-21/06-sgk-entegrasyonu/scorecard.md) |
| [Sektörel Faydalar](http://127.0.0.1:8765/program-ozellikleri/sektorler/) | Veri bağlantısı / aktarma çizgileri | [7.00](../../.jury/127.0.0.1-8765/motion-21/07-sektorler/scorecard.md) |
| [SGK Teşvikleri](http://127.0.0.1:8765/kategori/sgk-tesvikleri/) | Konu dizini / filtre geçişleri | [7.00](../../.jury/127.0.0.1-8765/motion-21/08-sgk-tesvikleri/scorecard.md) |
| [14857 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/14857-sgk-tesvik/) | Rehber dosyası / okuma takibi | [7.00](../../.jury/127.0.0.1-8765/motion-21/09-14857-sgk-tesvik/scorecard.md) |
| [2828 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/2828-sgk-tesvik/) | Rehber dosyası / okuma takibi | [7.00](../../.jury/127.0.0.1-8765/motion-21/10-2828-sgk-tesvik/scorecard.md) |
| [3294 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/3294-sgk-tesvik/) | Rehber dosyası / okuma takibi | [7.00](../../.jury/127.0.0.1-8765/motion-21/11-3294-sgk-tesvik/scorecard.md) |
| [5510 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/5510-sgk-tesvik/) | Rehber dosyası / okuma takibi | [7.00](../../.jury/127.0.0.1-8765/motion-21/12-5510-sgk-tesvik/scorecard.md) |
| [5746 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/5746-sgk-tesvik/) | Rehber dosyası / okuma takibi | [7.00](../../.jury/127.0.0.1-8765/motion-21/13-5746-sgk-tesvik/scorecard.md) |
| [6111 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/6111-sgk-tesvik/) | Rehber dosyası / okuma takibi | [7.00](../../.jury/127.0.0.1-8765/motion-21/14-6111-sgk-tesvik/scorecard.md) |
| [6322 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/6322-sgk-tesvik/) | Rehber dosyası / okuma takibi | [7.00](../../.jury/127.0.0.1-8765/motion-21/15-6322-sgk-tesvik/scorecard.md) |
| [SGK Teşvik Hesaplama İçerikleri](http://127.0.0.1:8765/konu/sgk-tesvik-hesaplama/) | Konu dizini / filtre geçişleri | [7.00](../../.jury/127.0.0.1-8765/motion-21/16-sgk-tesvik-hesaplama/scorecard.md) |
| [SGK Vizite Programı](http://127.0.0.1:8765/sgk-vizite-programi/) | Hareketli rapor kartı panosu | [7.10](../../.jury/127.0.0.1-8765/motion-21/17-sgk-vizite-programi/scorecard.md) |
| [SGK Sağlık Raporu Takibi](http://127.0.0.1:8765/program-ozellikleri/sgk-saglik-raporu-takibi/) | Hareketli rapor kartı panosu | [7.00](../../.jury/127.0.0.1-8765/motion-21/18-sgk-saglik-raporu-takibi/scorecard.md) |
| [SGK Sağlık Raporu Otomatik Onaylama](http://127.0.0.1:8765/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/) | Hareketli rapor kartı panosu | [7.00](../../.jury/127.0.0.1-8765/motion-21/19-sgk-saglik-raporu-otomatik-onaylama/scorecard.md) |
| [SGK İş Kazası Takibi](http://127.0.0.1:8765/program-ozellikleri/sgk-is-kazasi-takibi/) | Hareketli rapor kartı panosu | [7.00](../../.jury/127.0.0.1-8765/motion-21/20-sgk-is-kazasi-takibi/scorecard.md) |
| [SGK Vizite Sistemi İçerikleri](http://127.0.0.1:8765/konu/sgk-vizite-sistemi/) | Konu dizini / filtre geçişleri | [7.00](../../.jury/127.0.0.1-8765/motion-21/21-sgk-vizite-sistemi/scorecard.md) |

## Test sonucu

Chromium, Firefox ve WebKit'te **2142 düzen kontrolü**, **117 mevcut etkileşim kontrolü** ve **354 hareket/erişilebilirlik kontrolü** geçti. Son grupta 21 sayfanın her motor için ciddi/ kritik axe denetimi de bulunuyor: **63 sayfa denetiminde ciddi hata yok**. İlk ziyaret ve kompakt çerez kontrolleri de başarılı.

Aşama seçimi/oynatma klavyeyle denendi. Gerçek zamanlı ilerleme her motorda örneklendi; bütün otomatik akışlarda manuel duraklatma ve ekran dışına çıkınca durma kontrol edildi. Sekme görünürlüğü davranışı olay sinyaliyle test edildi. Her rehberde bölüm atlama ve ilerleme; her dizinde filtre ve sıfırlama denetlendi. 21 sayfanın çerez kapandıktan sonraki ilk Tab/Enter davranışında skip link ve main odağı doğrulandı. Azaltılmış harekette görünür olması gereken main metinlerinde gizlenme saptanmadı.

URL/canonical eşlemeleri, 320–1920px aralığı, açık/koyu tema ve 14px yazı alt sınırı korundu. Rapor/CSV, senaryo hata durumları, dropdown ve eski etkileşimler çalışıyor. Fiziksel olarak tüm işletim sistemleri ve cihazlar test edilmiş değildir.

## Jury sonucu ve pratik sınırlar

21 ayrı kör değerlendirmenin ortalaması **7.03/10**. Eleştirmenlerin algıladığı bordro/rapor/rehber fikri amaçlanan anlatımla örtüşüyor. Ortalama ölçütler: tasarım 7.04, kullanılabilirlik 6.99, yaratıcılık 7.03, içerik 7.13. Bu, resmî Awwwards puanı değildir. İlk üç sayfanın düzeltme öncesi kartları scorecard-1.md olarak korundu; yeni eleştirmenlere gösterilmedi.

Son değerlendirme setlerinde **554 ekran görüntüsü** var; ilk denemeler initial/ altında ayrı tutuldu. Masaüstü1440, telefon390/320, hareket azaltma, klavye ve aşama/geçiş kareleri kaydedildi. Bileşen fotoğraflarında sabit header yalnızca çekim sırasında görünmez yapıldı; normal ziyaretçi viewport karelerine müdahale edilmedi. Çerezli ve çerez sonrası kareler ayrı alındı.

Bazı ilk ölçümlerde buton adları veya menülerden gelen hiddenText işaretleri görülür; shots/final-verification.json ile son test sonucu birlikte okunmalıdır. Son sürümde ciddi axe hatası0; main metni kaybı0. Eleştirmenlerin puanları bu düzeltmeler için elle yükseltilmedi.

Geliştirilebilecek ortak noktalar: yavaş4G altında LCP, ilk çerez katmanının kapladığı alan, daha somut doğrulanmış ürün örnekleri. Mevcut14px/44px sınırları ve tüm çerez seçenekleri korunuyor; küçük bir puan artışı için onay tercihleri kaldırılmadı. Gerçek vaka/uygunluk sonucu uydurulmadı. Yerel sıkıştırmasız sunucuda paralel headless çekimlerin LCP/FPS değerleri üretim veya fiziksel cihaz benchmark'ı sayılmaz; 2,5s LCP hedefinin bütün sayfalarda karşılandığı iddia edilmez. Robots/sitemap uyarıları ortak yayın altyapısının işidir.

Tam teknik kanıt: [motion-21-qa.json](motion-21-qa.json). Tüm kartlar/ölçümler: [motion-21](../../.jury/127.0.0.1-8765/motion-21/). Görsel PNG kanıtları yerelde, commit planından ayrı tutulur. Sayfaların kullandığı SVG/PNG ve fontlar ise uygulama dosyalarıdır.

## İnceleme ve commit

Bağlantılarda yeni bölüme kaydırıp akışı duraklat/oynat ve aşama düğmelerini deneyebilirsin. Rehberlerde bölüm kısayollarını, listelerde konu dizinini kullanabilirsin. Notlarını sayfa/bölüm/değişiklik olarak iletmen yeterli. Mesaj ve dosya grupları [güncel commit planında](main-alignment-commit-plan.json); işlemleri kullanıcı yapacak.
