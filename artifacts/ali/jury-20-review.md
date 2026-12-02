# Ali'nin kalan 20 sayfası — jury incelemesi ve düzeltmeler

> Güncel 21 sayfalık geliştirme ve test raporu: [motion-21-review.md](motion-21-review.md). Bu belge önceki aşamanın tarihsel kaydıdır.

1 Aralık 2026. **20/20 sayfa ayrı bağımsız kör eleştirmenle incelendi, düzeltmeler uygulandı ve teknik doğrulama tamamlandı.** İlk SGK Teşvik Programı sayfasının önceki incelemesi bu 20'ye dahil değildir. Regresyon testleri yine tüm 21 sayfayı kapsar. Commit, staging, push veya merge yapılmadı.

## İnceleme nasıl yapıldı?

Her sayfa için jury'nin üretim çıktısı üzerinde çalışan shoot.mjs ve audit.mjs araçları çalıştırıldı. Masaüstü 1440, 390px telefon/4×CPU/yavaş4G, azaltılmış hareket, klavye, hover, gezinme ve geri dönüş kayıtları alındı. Çerez izninden sonraki masaüstü, 320px telefon ve içerik atlama görüntüleri de eklendi. Toplam **560 düzeltme öncesi ekran görüntüsü** kaydedildi. Her eleştirmen yalnızca kendi sayfasının görüntülerini, ölçüm raporunu ve skill rubriğini gördü; kodu, DESIGN.md'yi ve diğer eleştirmenlerin puanlarını görmedi.

Puanlar 6,50–6,95 aralığında **düzeltme öncesi** değerlendirmelerdir; Awwwards ile bağlantısı olmayan tahminlerdir. Yapılan düzeltmelerden sonra yeni bir puan verilmedi. İlk çekimler ikişer paralel süreçte yürütüldü; performans değerleri gerçek cihaz benchmark'ı sayılmaz. Son sürüm için sıralı soğuk mobil ölçümleri ayrıca alındı.

## Yapılan ortak düzeltmeler

- Uzun örnek ekranların yanındaki başlık ve teklif eylemi üstten hizalandı; boş üst alan azaltıldı.
- Dört ilgili kart bulunan bölümler iki satır/iki sütuna alındı. Tek kalan üçüncü veya beşinci sekme tam satıra yayıldı. Kart ve sekmelere dolgu/kenar geri bildirimi eklendi.
- H1'den H3'e atlayan örnek ekran başlıkları H2 yapıldı; görsel boyutları korundu.
- Kaynak bağlantıları 44px yüksekliğe çıkarıldı. Yedi rehberin mevcut güncellik bilgisi ve SGK bağlantısı metnin başında gösterildi; mevzuat iddiaları yeniden yazılmadı.
- 20 sayfaya ayrı 1200×630 PNG paylaşım görseli, Open Graph ve Twitter kart metaları eklendi. Görseller yeni yeşil dil ve cihaz içindeki skeleton çizimlerle üretildi. Yeni ürün/sayısal iddia eklenmedi.
- Aynı font aileleri yerel, lisansları dahil WOFF2 Latin/Türkçe alt kümeleriyle sunuluyor. Google Fonts stillerine dış istek kaldırıldı. Audit'in font hesabı yaklaşık 502KB'den 123KB'ye, örnek özellik sayfasının toplamı yaklaşık 605KB'den 227KB'ye indi. Bu aktarım hesabı tek başına LCP iyileşmesi anlamına gelmez.
- Çerezlerin ilk katmanındaki metin kısaltıldı; ayrıntılı tercihler korundu. Mobilde tercih ve politika bağlantıları aynı son satırda; beş hedef en az 44px, birbirine binmiyor. 320px testinde panel yaklaşık 192 px yüksekliğinde; klavye sırası ve tercih penceresi doğrulandı.
- Mobilde örnek ekran, arama veya okuma alanı görünürken kapalı yüzen iletişim kontrolü gizleniyor; alan dışında geri geliyor. Açık veya odaklanmış iletişim paneli korunuyor.
- Chrome'da sabit fare imlecinin klavyeyle seçilen dropdown satırını değiştirebilmesi düzeltildi. Klavye seçimi beş kez yinelenerek üç motorda doğrulandı.
- URL/canonical, kaynaklı sayısal veriler, 14px alt sınırı, 320px desteği ve dış odak halkası olmayan arama alanı korundu.

## İnceleme bağlantıları

Aşağıdaki bütün bağlantılar açık yerel önizlemeye gider. Son sütun, yapılan değişikliklerden önceki bağımsız inceleme kartını açar. Bütün sayfalara ortak font, paylaşım metası ve mobil örtüşme iyileştirmeleri de uygulandı.

| No | Sayfa | Sayfaya özgü değişiklik | Önceki puan / kanıt |
|---|---|---|---|
| 1 | [SGK Teşvik Hesaplama](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-hesaplama/) | Örnek ekranın başlık sırası ve üst hizalaması; sekme geri bildirimi. | [6.95](../../.jury/127.0.0.1-8765/remaining-20/before/01-sgk-tesvik-hesaplama/scorecard.md) |
| 2 | [SGK Teşvik Raporları](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-raporlari/) | Grafikte filtreyle değişen ay/tutar etiketleri; mobil tablo kaydırma açıklaması. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/02-sgk-tesvik-raporlari/scorecard.md) |
| 3 | [SGK Teşvik Simülasyonu](http://127.0.0.1:8765/program-ozellikleri/sgk-tesvik-simulasyonu/) | Başlık ve örnek ekran hizası; girdi boyutları; dört ilgili kart 2×2. | [6.60](../../.jury/127.0.0.1-8765/remaining-20/before/03-sgk-tesvik-simulasyonu/scorecard.md) |
| 4 | [SGK Potansiyel Teşvik Sorgulama](http://127.0.0.1:8765/program-ozellikleri/sgk-potansiyel-tesvik-sorgulama/) | Başlık sırası ve örnek ekran hizası; mobilde örtüşmeyen iletişim. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/04-sgk-potansiyel-tesvik-sorgulama/scorecard.md) |
| 5 | [SGK Entegrasyonu](http://127.0.0.1:8765/program-ozellikleri/sgk-entegrasyonu/) | Tek kalan Web API sekmesi tam satır; dört ilgili kart 2×2. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/05-sgk-entegrasyonu/scorecard.md) |
| 6 | [Sektörel Faydalar](http://127.0.0.1:8765/program-ozellikleri/sektorler/) | Sektör örneği üst hizası; 2×2 kartlar; ortak dropdown klavye çakışması düzeltildi. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/06-sektorler/scorecard.md) |
| 7 | [SGK Teşvikleri](http://127.0.0.1:8765/kategori/sgk-tesvikleri/) | Teşvik konularına uygun arama ipucu; kart hover ve klavye odağı. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/07-sgk-tesvikleri/scorecard.md) |
| 8 | [14857 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/14857-sgk-tesvik/) | Güncellik/resmî kaynak bağlantısı üstte; 44px kaynak bağlantıları; 2×2 ilgili kartlar. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/08-14857-sgk-tesvik/scorecard.md) |
| 9 | [2828 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/2828-sgk-tesvik/) | Güncellik/resmî kaynak bağlantısı üstte; 44px kaynak bağlantıları; 2×2 ilgili kartlar. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/09-2828-sgk-tesvik/scorecard.md) |
| 10 | [3294 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/3294-sgk-tesvik/) | Güncellik/resmî kaynak bağlantısı üstte; 44px kaynak bağlantıları; 2×2 ilgili kartlar. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/10-3294-sgk-tesvik/scorecard.md) |
| 11 | [5510 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/5510-sgk-tesvik/) | Güncellik/resmî kaynak bağlantısı üstte; 44px kaynak bağlantıları; 2×2 ilgili kartlar. | [6.50](../../.jury/127.0.0.1-8765/remaining-20/before/11-5510-sgk-tesvik/scorecard.md) |
| 12 | [5746 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/5746-sgk-tesvik/) | Güncellik/resmî kaynak bağlantısı üstte; 44px kaynak bağlantıları; 2×2 ilgili kartlar. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/12-5746-sgk-tesvik/scorecard.md) |
| 13 | [6111 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/6111-sgk-tesvik/) | Güncellik/resmî kaynak bağlantısı üstte; 44px kaynak bağlantıları; 2×2 ilgili kartlar. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/13-6111-sgk-tesvik/scorecard.md) |
| 14 | [6322 SGK Teşvik](http://127.0.0.1:8765/sgk-tesvikleri/6322-sgk-tesvik/) | Güncellik/resmî kaynak bağlantısı üstte; 44px kaynak bağlantıları; 2×2 ilgili kartlar. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/14-6322-sgk-tesvik/scorecard.md) |
| 15 | [SGK Teşvik Hesaplama İçerikleri](http://127.0.0.1:8765/konu/sgk-tesvik-hesaplama/) | Hesaplama konularına uygun arama ipucu; ilgili kartların kullanılabilir genişliğe yayılması. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/15-sgk-tesvik-hesaplama/scorecard.md) |
| 16 | [SGK Vizite Programı](http://127.0.0.1:8765/sgk-vizite-programi/) | Üçüncü sekme tam satır; başlık sırası ve örnek ekran hizası. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/16-sgk-vizite-programi/scorecard.md) |
| 17 | [SGK Sağlık Raporu Takibi](http://127.0.0.1:8765/program-ozellikleri/sgk-saglik-raporu-takibi/) | Örnek kayıtlarda dönem ve gün bilgileri; başlık sırası; filtreler korundu. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/17-sgk-saglik-raporu-takibi/scorecard.md) |
| 18 | [SGK Sağlık Raporu Otomatik Onaylama](http://127.0.0.1:8765/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/) | Başlık sırası, örnek ekran hizası ve sekme geri bildirimi. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/18-sgk-saglik-raporu-otomatik-onaylama/scorecard.md) |
| 19 | [SGK İş Kazası Takibi](http://127.0.0.1:8765/program-ozellikleri/sgk-is-kazasi-takibi/) | Üçüncü sekme tam satır; başlık sırası; bildirim ve resmî işlem ayrımı korundu. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/19-sgk-is-kazasi-takibi/scorecard.md) |
| 20 | [SGK Vizite Sistemi İçerikleri](http://127.0.0.1:8765/konu/sgk-vizite-sistemi/) | Viziteye uygun arama ipucu; kart ve arama erişilebilirliği. | [6.80](../../.jury/127.0.0.1-8765/remaining-20/before/20-sgk-vizite-sistemi/scorecard.md) |

## Doğrulama ve sınırlar

Chromium, Firefox ve WebKit'te **2.142 düzen kontrolü**, **114 etkileşim kontrolü**, **3 ilk ziyaret kontrolü** ve **3 yeni çerez kontrolü grubu** başarılı. 20 paylaşım görselinin yerelde 200 döndüğü ve 1200×630 olduğu; her sayfanın başlık sırası, yerel font kullanımı ve URL eşlemeleri de test edildi. Sosyal görsel üreticisi tekrar çalıştırıldığında aynı dosyaları üretti.

Her sayfanın audit'inde 0 FAIL var. Ortak robots.txt/sitemap uyarıları yayın altyapısına ait. Dönemlerde doğru kullanılan uzun tireler de aracın biçim uyarısı üretmesine neden oluyor; tarih aralığı gösterimi korunmuştur. Yayın yapılmadığından yeni paylaşım görselleri üretim alan adına henüz gönderilmiş değildir; yerel karşılıkları doğrulandı.

Soğuk mobil ölçümlerde CLS 0; LCP yaklaşık 2,9–3,0s aralığında, bazı ölçümlerde daha yüksek olabilir. Bu yerel sıkıştırmasız HTTP sunucusunda 4×CPU/yavaş4G testidir; **2,5s LCP hedefi tamamlandı denmez**. Üretim barındırmasında sıkıştırma/önbellek ve fiziksel telefon ölçümü yayın öncesinde değerlendirilmelidir. Tüm işletim sistemlerinde fiziksel cihaz testi yapıldığı iddia edilmez. Makale örneklerini mevzuat sonucu veya kesin uygunluk hesabına dönüştürmedik; istenen skeleton yaklaşımı korundu.

Son teknik rapor: [jury-20-qa.json](jury-20-qa.json). Ayrı sayfa kartları, görüntüler ve audit sonuçları [.jury klasöründe](../../.jury/127.0.0.1-8765/remaining-20/). Son görüntüler after/, ilk incelemeler before/ altında. Görsel kanıtlar büyük olduğundan commit planında PNG ekran görüntüleri isteğe bağlı yerel kanıt olarak ayrıldı; sayfaların kullandığı20 sosyal PNG'si uygulama dosyaları içinde yer alır.

## Sıradaki adım

Sayfaları açık/koyu tema ve mobil görünümde inceleyip sayfa numarası/bölüm/değişiklik şeklinde not iletebilirsin. Commit mesajları ve tam dosya grupları [güncel commit planında](main-alignment-commit-plan.json). Yerel önizleme sunucusu açık bırakıldı; inceleme ve test tarayıcıları kapatıldı.
