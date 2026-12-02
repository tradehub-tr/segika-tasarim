# Ali sayfaları — bölüm ayrımı ve görsel hiyerarşi düzeltmesi

> Güncel bileşen çeşitliliği düzeltmeleri ve bağımsız inceleme: [component-diversity-review.md](component-diversity-review.md). Bu belge önceki aşamanın kaydıdır.

21 sayfanın tamamı incelendi ve güncellendi. Önizleme sunucusu açık; stage, commit, push veya merge yapılmadı.

## Düzeltilen sorunlar

- **11 ürün/özellik sayfasında** hero ile animasyonlu bölümün koyu yeşil zeminde birleşmesi giderildi. Akış beyaz çalışma yüzeyine alındı; içindeki çizim daha açık yeşil bir sahnede tutuldu. Böylece bölüm ve içindeki bileşen ayrı seviyelerde okunuyor.
- **Açıklama alanları** açık yeşil okuma yüzeyine ayrıldı. Bölüm kısayolları, numaralı başlıklar ve ince dikey işaretler açıklama hiyerarşisini destekliyor.
- **7 rehberde** yasal dayanak ile bölüm dizini beyaz yüzeyde; ana metin açık yeşil okuma zemininde. Metin bölümleri numara, üst sınır ve boşlukla ayrıldı. Her paragrafa kart eklenmedi.
- **SSS alanları** beyaz zemine taşındı; uzun açıklamalarla aynı arka planda devam etmesi engellendi.
- **21 sayfada ilgili bağlantılar** tekrarlayan kutu kartlarından çıkarıldı. Masaüstünde başlık ve bağlantı listeleri ayrı kolonlarda, mobilde tek sütunda. Mevcut bağlantı metinleri ve URL’ler korundu.
- **3 kategori/konu sayfasında** arama sonuçları ile ilgili bağlantıların açık temadaki yüzeyleri de ayrıldı.
- Telefon sahnelerinde tekrar eden radyal parlama kaldırıldı; temaya bağlı sade bir sahne kullanıldı. Ürün istatistikleri ve entegrasyon bandı kendi bölüm kimliğini koruyor.
- Açık çalışma yüzeylerinde yazı, sınır, girdi, hata ve vurgu renkleri birlikte yerel kâğıt paletine bağlandı. Koyu temadan yanlışlıkla koyu kontrol rengi miras alınması önlendi.

## Doğrulama

- Her sayfanın önceki koyu masaüstü görünümü kaydedildi: **21 görüntü**.
- Son sürüm masaüstü 1440 px açık/koyu; telefon 320 px koyu ve 390 px açık olarak görüntülendi: **84 tam sayfa görüntüsü**. Sayfa bütünü ve bölüm sırası karşılaştırıldı.
- Chromium, Firefox ve WebKit: **2142 düzen kontrolü, 117 etkileşim kontrolü ve 354 hareket/erişilebilirlik kontrolü geçti**. 320–1920 px, açık/koyu tema, URL/canonical, 14 px alt sınırı, dropdown ve mevcut işlevler denetlendi.
- Ek olarak 21 sayfanın iki temasında **42 erişilebilirlik taraması** yapıldı; ihlal bulunmadı.
- Son üç kategori sayfasının açık tema yüzey düzeltmesi, üç motorda ayrıca **306 düzen kontrolü ve 9 erişilebilirlik taramasıyla** doğrulandı.
- Kaydedilen 84 görünümde yatay taşma yok. Ana içerikte arka arkaya gelen üst seviye bölümlerde aynı hesaplanmış arka plan/yüzey birleşimi kalmadı. Bu ölçüm görsel incelemeyi destekler; tek başına tasarım kalitesi puanı değildir.
- Animasyon kontrolleri ve azaltılmış hareket davranışı çalışıyor. Fiziksel cihazlarda tüm işletim sistemi kombinasyonları test edilmedi.

Bu düzeltme için yeni jury puanı üretilmedi. Önceki rapordaki 7,03/10 bu sürümün puanı olarak kullanılmamalı.

## İnceleme bağlantıları

Sayfayı yeniden yükleyip hero’dan aşağı kaydırarak bölüm geçişlerini inceleyebilirsin. Yeni CSS sürüm numarası güncellendi.

| Sayfa | Kontrol edilecek ayrım |
|---|---|
| [SGK Teşvik Programı](http://127.0.0.1:8765/sgk-tesvik-programi/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [SGK Teşvik Hesaplama](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-hesaplama/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [SGK Teşvik Raporları](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-raporlari/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [SGK Teşvik Simülasyonu](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-simulasyonu/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [SGK Potansiyel Teşvik Sorgulama](http://127.0.0.1:8765/program-ozellikleri/sgk-potansiyel-tesvik-sorgulama/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [SGK Entegrasyonu](http://127.0.0.1:8765/program-ozellikleri/sgk-entegrasyonu/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [Sektörel Faydalar](http://127.0.0.1:8765/program-ozellikleri/sektorler/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [SGK Teşvikleri](http://127.0.0.1:8765/kategori/sgk-tesvikleri/) | Hero → arama sonuçları → ilgili bağlantılar |
| [14857 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/14857-sgk-tesvik/) | Hero → okuma/bölüm dizini → beyaz SSS → ilgili bağlantılar |
| [2828 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/2828-sgk-tesvik/) | Hero → okuma/bölüm dizini → beyaz SSS → ilgili bağlantılar |
| [3294 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/3294-sgk-tesvik/) | Hero → okuma/bölüm dizini → beyaz SSS → ilgili bağlantılar |
| [5510 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/5510-sgk-tesvik/) | Hero → okuma/bölüm dizini → beyaz SSS → ilgili bağlantılar |
| [5746 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/5746-sgk-tesvik/) | Hero → okuma/bölüm dizini → beyaz SSS → ilgili bağlantılar |
| [6111 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/6111-sgk-tesvik/) | Hero → okuma/bölüm dizini → beyaz SSS → ilgili bağlantılar |
| [6322 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/6322-sgk-tesvik/) | Hero → okuma/bölüm dizini → beyaz SSS → ilgili bağlantılar |
| [SGK Teşvik Hesaplama](http://127.0.0.1:8765/konu/sgk-tesvik-hesaplama/) | Hero → arama sonuçları → ilgili bağlantılar |
| [SGK Vizite Programı](http://127.0.0.1:8765/sgk-vizite-programi/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [SGK Sağlık Raporu Takibi](http://127.0.0.1:8765/program-ozellikleri/sgk-saglik-raporu-takibi/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [SGK Sağlık Raporu Otomatik Onaylama](http://127.0.0.1:8765/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [SGK İş Kazası Takibi](http://127.0.0.1:8765/program-ozellikleri/sgk-is-kazasi-takibi/) | Hero → açık çalışma akışı → okuma alanı → SSS/ilgili bağlantılar |
| [SGK Vizite Sistemi](http://127.0.0.1:8765/konu/sgk-vizite-sistemi/) | Hero → arama sonuçları → ilgili bağlantılar |

Teknik sonuçlar: [section-hierarchy-qa.json](section-hierarchy-qa.json). Ekran görüntüleri yerel [inceleme klasöründe](../../output/playwright/section-rhythm/); uygulama dosyası değildir ve varsayılan commit listesine dahil edilmez.

## Dosyalar ve commit

Bu aşama `scripts/build-ali-pages.py`, `scripts/ali_experience.py`, `site/assets/css/ali-experience.css` ve 21 sayfanın HTML dosyalarını günceller. Yeni yüzey rolleri üreticiye işlendiği için yeniden üretimde korunur. URL, canonical veya içerik verisi değiştirilmedi.

Önceki çalışmalarla birlikte commit mesajları ve dosya grupları [main-alignment-commit-plan.json](main-alignment-commit-plan.json) içinde güncel. Git işlemlerini kullanıcı yapacak.
