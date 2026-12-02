# Ali sayfaları — tekrar eden ana bileşenlerin düzeltilmesi

21 sayfa tek tek ve yan yana incelendi. Dört vizite sayfasındaki aynı pano kaldırıldı; metin değiştirmekle yetinilmedi. Diğer sayfalardaki döküm, bağlantı, rehber ve dizin tekrarları da ele alındı.

## Dört vizite sayfasında ne değişti?

| Sayfa | Yeni ana yapı |
|---|---|
| [SGK Vizite Programı](http://127.0.0.1:8765/sgk-vizite-programi/) | Sicil kenar çubuğu, rapor dosyası ve dosyanın inceleme kayıtları. |
| [Sağlık Raporu Takibi](http://127.0.0.1:8765/program-ozellikleri/sgk-saglik-raporu-takibi/) | Telefon çerçevesi; örnek rapor dönemlerini gösteren takvim ve kayıt seçimi. |
| [Otomatik Onaylama](http://127.0.0.1:8765/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/) | Kural sayfası; otomatik akış ve manuel incelemeyi ayrı dallar olarak gösteren karar şeması. Mobilde iki sonucun alternatif olduğu açıkça belirtilir. |
| [İş Kazası Takibi](http://127.0.0.1:8765/program-ozellikleri/sgk-is-kazasi-takibi/) | Tarayıcı çerçevesi; kayıt, ekip bilgisi ve izlemeyi gösteren olay günlüğü, ayrı bilgilendirme görünümü. |

[Dört ana bileşenin yan yana görüntüsü](../../.jury/127.0.0.1-8765/component-diversity/overview/vizite-comparison.png)

## Diğer sayfalardaki değişiklikler

- Hesaplama sayfasında kâğıt dökümü yerine dosya/alan eşleştirme masası; potansiyel sorgulamada aday profili ve işyeri bağlamı kullanıldı.
- Sektörlerde düz bağlantı zinciri yerine işletme etrafında modül haritası kuruldu. Böylece entegrasyon sayfasıyla aynı şema kalmadı.
- Rapor sayfasının açılışı geniş pano düzenine geçti. Daha önce yalnızca o sayfada kullanılan karşılaştırma ve simülasyon dağılımı korundu.
- Yedi rehberde kontrol dosyası, yönlendirme rotası, iki bağlam, dönem şeritleri, proje matrisi, istihdam profili ve yatırım kapsamı olmak üzere konuya özel özet görseller kullanıldı. Yasal metin ve kaynaklar değiştirilmedi.
- Üç dizinde dosya katalogu, öne çıkan ürün dizini ve konu rotası kullanıldı; içerik listeleri de bu üç yapıya göre değişti.
- 320 px incelemesinde uzun kontrol etiketleri ve istihdam profilindeki dar sütunlar düzeltildi. Mobil entegrasyon logoları yatay kaydırma yerine satırlara sarılır.

Üst bilgi, alt bilgi, buton dili, tema, dropdown ve okuma navigasyonu ortak kalır. Bu rapor her bölümün tüm sayfalarda farklı olduğunu iddia etmez; ana anlatımların tekrarını ve en belirgin açılış benzerliklerini giderir. Görseller temsili HTML/CSS bileşenleridir; gerçek kişi verisi veya yeni ürün/mevzuat iddiası eklenmedi.

## 21 sayfanın tamamı

| Sayfa | Ana anlatım / düzen |
|---|---|
| [SGK Teşvik Programı](http://127.0.0.1:8765/sgk-tesvik-programi/) | Dönem dökümü / sürekli kâğıt |
| [SGK Teşvik Hesaplama](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-hesaplama/) | Dosya ve alan eşleştirme masası |
| [SGK Teşvik Raporları](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-raporlari/) | Geniş rapor panosu + iki dökümün karşılaştırması |
| [SGK Teşvik Simülasyonu](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-simulasyonu/) | Senaryo bileşenleri ve dağılım |
| [SGK Potansiyel Teşvik Sorgulama](http://127.0.0.1:8765/program-ozellikleri/sgk-potansiyel-tesvik-sorgulama/) | Aday profili ve değerlendirme bağlamı |
| [SGK Entegrasyonu](http://127.0.0.1:8765/program-ozellikleri/sgk-entegrasyonu/) | Bordro kaynağı–Segika–rapor bağlantısı |
| [Sektörel Faydalar](http://127.0.0.1:8765/program-ozellikleri/sektorler/) | İşletme etrafında modül haritası |
| [SGK Teşvikleri](http://127.0.0.1:8765/kategori/sgk-tesvikleri/) | Dosya katalogu + numaralı rehber dizini |
| [14857 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/14857-sgk-tesvik/) | Engelli istihdamı kontrol dosyası |
| [2828 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/2828-sgk-tesvik/) | Hak sahipliği–işe giriş–bildirim rotası |
| [3294 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/3294-sgk-tesvik/) | Hane/çalışan ve işveren bağlamı |
| [5510 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/5510-sgk-tesvik/) | Dönem ve sektör şeritleri |
| [5746 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/5746-sgk-tesvik/) | Ar-Ge faaliyet/personel/proje matrisi |
| [6111 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/6111-sgk-tesvik/) | İstihdam profili: masaüstü basamak, mobil sıra |
| [6322 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/6322-sgk-tesvik/) | Yatırım belgesi ve kapsam katmanları |
| [SGK Teşvik Hesaplama](http://127.0.0.1:8765/konu/sgk-tesvik-hesaplama/) | Öne çıkan araç + ürün dizini |
| [SGK Vizite Programı](http://127.0.0.1:8765/sgk-vizite-programi/) | Sicil kenar çubuğu ve rapor dosyası |
| [SGK Sağlık Raporu Takibi](http://127.0.0.1:8765/program-ozellikleri/sgk-saglik-raporu-takibi/) | Telefon görünümü + rapor takvimi |
| [SGK Sağlık Raporu Otomatik Onaylama](http://127.0.0.1:8765/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/) | Kural sayfası + dallanan karar şeması |
| [SGK İş Kazası Takibi](http://127.0.0.1:8765/program-ozellikleri/sgk-is-kazasi-takibi/) | Tarayıcı görünümü + olay günlüğü ve bilgilendirme |
| [SGK Vizite Sistemi](http://127.0.0.1:8765/konu/sgk-vizite-sistemi/) | Bağlantılı konu rotası + takip dizini |

## Test ve görsel inceleme

- Chromium, Firefox ve WebKit: **2142 düzen, 117 etkileşim ve 354 hareket/erişilebilirlik kontrolü** geçti. Son hero değişikliklerinden sonra tam testler yeniden çalıştırıldı.
- İki temada 42 ek erişilebilirlik taraması; iki mobil düzeltmede üç motorda 204 düzen ve 12 ciddi hata taraması başarılı.
- 84 tam sayfa görünümü: masaüstü 1440 px açık/koyu; telefon 320 px koyu ve 390 px açık. Ayrıca 42 ana bileşen görüntüsü ve aşama/geçiş/hareket azaltma kayıtları var.
- 21 sayfanın çerez kapandıktan sonraki skip-link/ana içerik odağı ve azaltılmış harekette içerik görünürlüğü doğrulandı.
- URL/canonical, 14 px alt sınırı, dropdown, arama, CSV ve örnek hesaplama davranışları korundu.

Teknik kanıt: [component-diversity-qa.json](component-diversity-qa.json). Görüntüler: [component-diversity](../../.jury/127.0.0.1-8765/component-diversity/) ve [tam sayfa inceleme klasörü](../../output/playwright/component-diversity/).

## Bağımsız jury incelemesi

Aynı eleştirmene sayfaları yan yana içeren kanıt seti verildi. Kod, DESIGN.md, önceki puanlar veya tasarım niyeti verilmedi. Ana bileşenlerin çeşitliliği, ortak açılış siluetleri, mobil kelime bölünmesi ve mobil karar şemasının anlamı birlikte değerlendirildi. Görsel bulgular üzerine düzeltmeler yapıldı ve son görüntüler yeniden verildi.

Yavaş 4G ölçümlerinde mobil LCP 2,95–3,50 saniye aralığında; 2,5 saniye hedefi karşılanmıyor. Bu ölçümler yerel HTTP ve headless çekim ortamına aittir. Fiziksel cihazlarda bütün işletim sistemi kombinasyonları test edilmedi.

Bağımsız karşılaştırmalı eleştirmen puanı **7.49/10**: tasarım 7,6; kullanılabilirlik 7,5; yaratıcılık 7,4; içerik 7,2. Ana diyagram ve açılış çeşitliliği doğrulandı. Kalan en önemli bulgular yavaş bağlantı performansı, mobilde uzun ortak kapanışlar ve daha somut doğrulanmış ürün örnekleri. Masaüstünde ilk ürün sayfasının ölçülen CLS değeri 0,08; hedef 0,05 altında.

Son kart ve ölçümler: [scorecard.md](../../.jury/127.0.0.1-8765/component-diversity/scorecard.md). Puanlar Awwwards ile bağlantısı olmayan tahminlerdir. Önceki 7,03/10 puanı bu sürümün puanı değildir.

## İnceleme ve commit

Sunucu açık. Sekmeleri yenileyerek güncel sürümü inceleyebilirsin. Stage, commit, push veya merge yapılmadı. Dosya grupları ve mesajlar [commit planında](main-alignment-commit-plan.json) güncel; Git işlemlerini kullanıcı yapacak.
