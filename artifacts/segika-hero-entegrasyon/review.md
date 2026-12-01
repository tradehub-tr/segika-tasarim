# Segika hero entegrasyon şeridi

1 Aralık 2026 · Baz commit `1923a7d` · Son kaynak özeti [source.sha256](source.sha256)

## İlk uygulamanın doğrulaması

- Ana sayfanın sabit entegrasyon listesi hero altına taşındı. Referanstaki sekiz marka ve Web API tek şeritte sağdan sola akıyor. Rozetler eklenmedi. Varlıklar yerel entegrasyon dosyalarından kullanılıyor.
- Boşluk oluşmaması için iki eşit genişlikte liste birleştirildi. Döngü birleşimi 320, 1440 ve 2560 pikselde 1 piksel tolerans içinde doğrulandı. Yinelenen liste erişilebilirlik ağacından gizleniyor.
- Klavyeyle duraklatma ve sürdürme geçti. Azaltılmış hareket açıkken ve JavaScript kapalıyken dokuz öğe sabit görünür. JavaScript kapalı 320 piksel görünümde sekiz logo yüklendi ve yatay taşma oluşmadı.
- Görsel kontrolde SAP yazısı ilk filtre altında silikleşti. Gri ton filtresiyle düzeltildi ve Orca’da yeniden doğrulandı.
- Son manifestin ilk tam taramasında tek kontrast bildirimi ve mevcut kampanya sayfasında çerez bekleme zaman aşımı oluştu. Aynı dosyalarla yeniden koşuda 78/78 tarayıcı senaryosu ve 11/11 etkileşim geçti. Hero döngüsü iki koşuda da geçti.
- Graphify son kaynakla 166 düğüm ve 206 kenara güncellendi. Grafik `graphify-out/graph.json`, rapor `graphify-out/GRAPH_REPORT.md`. CSS animasyonu kaynak ve tarayıcıda incelendi.

## Codex

1 Aralık 2026 · İlk manifest özeti `489d0ad4` · **ONAY**. HTML, CSS, hareket tercihleri, görsel görünüm ve tarayıcı kontrolü incelendi.

## Ortadaki metin ve teşvik özeti

- Ahmet’in görselindeki çalışan sayısı, firma sayısı ve sektör bağlantısı eklendi. Metin masaüstünde şeridin ortasında sabit, mobilde şeridin üstünde. Aynı hareketli liste masaüstünde metnin iki yanında görünür.
- Bora’nın referansındaki açılış başlığı ve açıklaması kullanıldı. Mevcut Segika paletiyle temsilî hesaplama tablosu ve üç işlem durumu oluşturuldu. Tabloda çalışan sayısı ve tutar toplamları örnek satırlarla eşleşti. [Bora’nın önizlemesi](https://boraydeger32.github.io/segika-web/)
- Hero senaryosu 320, 1440 ve 2560 pikselde döngü birleşimini, merkez metnin sabitliğini, mobil yerleşimi, klavyeyle duraklatmayı ve sektör bağlantısını doğruladı. Son ekrandaki başlık ve temsilî tablo Orca’da incelendi.
- Son dosyalarla tam koşuda 78 ekranın 76’sı ve 11 etkileşimin tamamı geçti. Ücretsiz deneme ve gizlilik sayfalarının açık tema 320 piksel koşullarında çerez bekleme zaman aşımı oldu. Aynı dosyalarla hedefli tekrar, bu iki koşul ve ana sayfa dahil 18/18 ekran ile 11/11 etkileşimde geçti.
- Son kaynakla Graphify 171 düğüm ve 210 kenara güncellendi. Grafik `graphify-out/graph.json`, rapor `graphify-out/GRAPH_REPORT.md`. Görsel düzen, CSS ve HTML üzerinden incelendi.

1 Aralık 2026 · [Son manifest](source.sha256) · **Codex ONAY**. Son değişiklikler yerel `ahmet` dalında.

## Claude

Ahmet’in bu çalışma alanındaki son görevlendirme talimatı doğrultusunda sürüm Codex tarafından uygulandı ve doğrulandı.

## Hero döküm kâğıdı ve Dub tarzı mega menü

1 Aralık 2026 · Uygulayan Claude · Kaynak özeti [source-hero-mega.sha256](source-hero-mega.sha256) · Görev farkı [hero-mega.diff](hero-mega.diff)

- Ahmet hero sağ tarafını beğenmedi. Tablo ve üç durum kartı kaldırıldı, yerine yeşil bantlı, kenarı delikli temsilî “SGK işlem dökümü” geldi. Satırlar sırayla basılır, teşvik toplamı birikir (son değer 191 çalışan, 605.943,32 TL, eski tabloyla aynı). Duraklat düğmesi var, ekran dışında ve gizli sekmede bekler. Azaltılmış harekette ve JS kapalıyken tüm satırlar ve son toplam sabittir.
- Ahmet’in isteğiyle üst menü canlı segika.com menüsüne göre yeniden kuruldu: Program Özellikleri, Danışmanlık Hizmetleri, Fiyatlandırma, SGK İşveren Rehberi, İletişim, Üye Girişi, Ücretsiz Deneyin. Bağlantılar 1 Aralık’ta canlı sitenin menüsünden alındı. Yerelde olmayan sayfalar canlı adreslere bağlı. Mega menü dub.co yapısında: kart grubu, yan liste, alt şerit; tek zemin açık panelin boyutuna kayar.
- Karar notu: “Ücretsiz Deneyin” canlı sitede `app.segika.com/register` adresine gidiyor. 13 Kasım’daki “app.segika değil form olsun” talimatı nedeniyle burada yerel `ucretsiz-deneme.html` formuna bağlandı. Ahmet’in onayı bekleniyor.
- Doğrulama: tam `npm run audit` 78 ekran ve 11 etkileşimde geçti. Hero testi yeni döküme göre güncellendi. Menü 1061, 1100, 1180, 1280, 1321, 1440 ve 1920 px’de taşmasız sığıyor. Klavyeyle açma, panele Tab, Escape ile tetikleyiciye dönüş ve panelden çıkınca kapanma iki temada geçti. Açık panelde axe ihlali yok. Mobil menü grupları açılıyor.
- Graphify kod grafiği güncellendi: `graphify-out/graph.json`, `graphify-out/GRAPH_REPORT.md`.

### Header ayrıntı turu

- Tüm header kontrolleri 40 px tek yükseklikte; menü öğeleri 36 px hap. Menü öğeleri arasında tek vurgu hapı kayar, açık panelin tetikleyicisinde kalır. Bulunulan sayfa vurgu rengi ve 4 px noktayla gösterilir.
- Header sayfanın üstünde çizgisizdir; 40 px kaydırınca yarı saydam, bulanık zemin, alt çizgi ve gölge gelir.
- Panel header’ın 6 px altına oturur, tetikleyiciyle arasında görünmez köprü vardır. Liste bağlantılarında hover ve odakta ok kayarak gelir.
- Rehber panelindeki boş kart, canlı sitedeki yedi teşvik sayfasına giden mono kanun kodu çiplerine dönüştü (05510, 06111, 14857, 06322, 05746, 02828, 03294).
- Klavye: sağ/sol ok üst öğeler arasında gezer, panel açıkken komşu paneli açar; aşağı ok paneli açıp ilk bağlantıya gider; Escape tetikleyiciye döner.
- Doğrulama: menü 1061–1920 px arasında taşmasız. Header’da axe ihlali yok (iki tema). Tam `npm run audit` 78 ekran ve 11 etkileşimde geçti.

### Menü canlıyla birebir

- Ahmet: “Canlıdaki gibi olsun, fazlası olmasına gerek yok.” Menü canlı segika.com menüsünün isim, sıra ve adresleriyle yeniden kuruldu. Önceki turdaki açıklamalar, ikonlar, kanun çipleri, alt şeritler ve mobil menüdeki “Teklif alın” kaldırıldı.
- Canlı yazım korundu: “Tanıtım Videoları ve Brüşür”. Canlıda “#” olan “İnsan Kaynakları Araçları”, “İşveren Yükümlülükleri”, “İş Yeri Denetimi” bağlantı değil, alt listeyi açan düğmedir.
- Canlı menü kaydı `tests/fixtures/live-nav.json` (1 Aralık 2026). Yeni “header menu matches live segika.com menu” testi masaüstü menüyü bu kayıtla birebir karşılaştırır ve geçti. Kapsayıcı hatası (panel konumu ve köprünün komşu öğeleri örtmesi) düzeltildi.
- Mobil menüdeki teklif kontrolü, test içinde alt bilgideki “Teklif alın” bağlantısına taşındı. Tam `npm run audit` 78 ekran ve 12 etkileşimde geçti. Panel açıkken header’da axe ihlali yok (iki tema).

**Claude** · Uygulama ve kendi kontrolü tamam. Bağımsız ONAY değildir.

İncelenecek sürüm: manifest `source-hero-mega.sha256` (dosya özeti `1e66e396b828`). Ahmet’in 1 Aralık 16.05 isteğiyle Codex ve Argon görevlendirildi.

### Dub “Resources” panel düzeni

- Ahmet’in Dub örneğiyle paneller başlıklı sütun, ikon kutulu satır ve alt şerit düzenine geçti. İsim, sıra ve adresler değişmedi; eşleşme testi yeni yapıyla geçti.
- Düzeltilen hata: bir panelden düz bağlantı üzerinden diğer panele geçerken eski kapatma zamanlayıcısı yeni paneli kapatıyordu (`clearTimeout` eksikti).
- Geniş panel sayfa içerik hizasına oturur; 1100 px’de taşma yok. Tam `npm run audit` 78 ekran ve 12 etkileşimde geçti; panel açıkken header’da kontrast ihlali yok (iki tema).
- Önceki Codex/Argon görevlendirmesi Ahmet tarafından iptal edildi; aşağıdaki bölümler o kaydı korur. Bu sürüm için bağımsız onay yok.

### Örnek senaryolar bölümü

- Ahmet’in isteğiyle önizleme deposundaki (ahmeetseker/segika-onizleme, fd91388) “Segika ile neler başarılıyor” bölümü ana sayfaya, modüllerden sonra eklendi. HTML ve metinler birebir. Bileşenin CSS ve JS kodu ile beş sektör görseli sitede zaten aynıydı (karşılaştırma: JS aynı, görseller bayt bayt aynı, CSS yalnız yol ve yeşil karartma tonunda farklı).
- Düzeltilen sorun: yeşil palet açık temada `--cream` değişkenini koyu yazıya bağladığı için kart yazıları fotoğraf üstünde okunmuyordu. Kart yazısı iki temada da açık renge sabitlendi, karta odak halkası eklendi.
- Doğrulama: 1440 koyu/açık ve 390 mobilde taşma yok, bölümde axe ihlali yok, tam `npm run audit` geçti.

### Footer ve mürekkep tema geçişi

- Footer canlı segika.com footer’ının başlık, bağlantı ve sırasıyla yeniden kuruldu (yasal pencere bağlantıları `data-modal` ile korundu). En alta v2 önizlemedeki tam genişlik “Segika.” yazısı eklendi; genişlik container query ile ölçülerek 390 ve 1440 px’de kapsayıcıya oturtuldu, taşma yok.
- Tema geçişi: Codemure Ink Bleed (MIT) deposu okundu. Orijinal html2canvas + WebGL kullanıyor; burada View Transitions + SVG maske ile uyarlandı, kod kopyalanmadı, süre/eğri/yayılma oranı alındı. Klavye, azaltılmış hareket (anında geçiş) ve geçiş sonu sınıf temizliği doğrulandı. Desteklemeyen tarayıcılarda tema anında değişir.
- Tam `npm run audit` geçti (78 ekran, 12 etkileşim).

### Entegrasyon bandı ve v2 footer

- Önizlemedeki “Sorunsuz entegrasyon” bölümü ana sayfanın sonuna, footer’ın üstüne eklendi. Stil ve logolar sitede zaten aynıydı; silinmiş duraklat düğmesi satırı JS’e geri eklendi. Kutu yazıları iki temada sabit renge bağlandı (açık temada “Web API”, koyu temada “Özel entegrasyon” okunmuyordu).
- Footer v2’nin kodundan uyarlandı: ipek WebGL yüzey, sütun düzeni, Aspekta (OFL lisansı `site/assets/fonts/Aspekta-LICENSE.txt`) ve Roboto Mono. Bağlantılar canlı footer’dan; yasal pencere bağlantıları korundu. Eski footer kuralının iki kolonu zorlaması daha güçlü seçiciyle düzeltildi. 390, 1440 ve 2000 px’de taşma yok.
- Tam `npm run audit` geçti.

### Ink Bleed orijinal kodu ve duyuru şeridi

- Ahmet’in itirazı doğru: önceki sürüm orijinali taşımayan bir taklitti. Codemure deposunun kendi kodu (shader, yakalama, yayılma) esbuild ile tek dosyaya paketlendi. html2canvas 1.4.1 sitedeki `color-mix()` renklerini okuyamadığı için yerine html2canvas-pro 2.6.4 (MIT) kullanıldı.
- Bulunan ve düzeltilen görüntü hataları: site geçişleri yüzünden yanlış renkler (kopyada geçişler kapatıldı); döküm kâğıdı ve logo bantlarının eski konumda kalması (`data-ink-live`); açılış ışımasının sert kenarı ve yanlış tema rengi (html2canvas sahte öğeyi canlı sayfadan okuyor, `transparent` geçişini koyulaştırıyor: gerçek öğe ve saydam renk belirteci). Işıma için eklenen `isolation` canlı bölgeleri mürekkebin altına itmişti, kaldırıldı.
- Duyuru şeridi önizlemeden eklendi (veri, işaretleme, döndürme kodu; stiller sitede vardı).
- Tam `npm run audit` geçti. Kalan sınır: geçiş sırasında canlı tutulan logo bandı yeni temaya hemen geçer, koyu mürekkep altında kalan koyu logolar kısa süre soluk görünür.

### Footer geçişi, bilgi formu ve kapanış

- Footer açık temada da sabit koyu kaldığı için sayfadan sert geçiyordu. Renkler tema değişkenlerine bağlandı (açık temada açık ipek), üst kenara sayfa zemininden açılan degrade eklendi.
- Footer üstündeki “Teklif alın” şeridi yerine önizlemedeki “Bilgi alın, sizi arayalım” e-posta formu (önizlemenin doğrulama ve e-posta taslağı kodu) geldi.
- Önizlemedeki “Şimdi SGK süreçlerinde kontrol sizde” kapanışı önce ayrı bölüm olarak denendi; arka planı eski pembe tema görseli olduğu için footer içine, ipek yüzeye taşındı. Kendi kapanış bölümü olan sayfalarda tekrar etmez.
- Testlerde yasal pencere seçicileri, formdaki gizlilik bağlantısıyla çakışmasın diye daraltıldı. Tam `npm run audit` geçti; footer’da axe ihlali yok (iki tema, 390 ve 1440 px).

### Rapor panosu ve paket hesaplayıcı

- “İK ekipleri ve mali müşavirler için” bölümü Ahmet’in isteğiyle kaldırıldı.
- `Downloads/SEGİKA-Tasarım.html` içindeki rapor panosu (HTML, veri, ECharts kodu) ve senaryo hesaplayıcısı alındı, `home-tools.css/js` olarak eklendi. Palet `--sg-*` değişkenlerine çevrildi; ECharts 5.5.1 yerel ve tembel yükleniyor; workplace seçimi sitenin özel açılır listesinden hariç tutuldu (koyu temada kontrast hatası veriyordu); kaydırılabilir tablolara klavye odağı eklendi.
- Hesaplayıcı geliştirildi: gerçek paket fiyatları, 500+ özel teklif, üç paket karşılaştırması, teklif formuna paket/çalışan aktarımı. Uydurma tutar çarpımı kaldırıldı.
- Doğrulama: 6 ay filtresi, paket değişimi (₺10.400 → ₺6.250, 180 çalışan), 500+ durumu, form aktarımı; 1440 koyu/açık ve 390’da axe ihlali ve taşma yok. Tam `npm run audit` geçti.

### Ortak açılır liste ve işlem hacmi bölümü

- Ahmet: “Drop downların hepsi her yerde aynı olsun, design md yazalım.” Sitenin `.dd` bileşeni artık her `<select>` için çalışır (teklif formu ve rapor filtresi dahil; önceden tarayıcı listesi görünüyordu). Görünüm `theme.css` “Açılır listeler”de `--sg-*` ile iki temada tek kural; yeşil iç sayfalarda kâğıt form yüzeyinin renkleri. Koddan değer verilince düğme yazısı güncellenir. Kural DESIGN.md “Açılır listeler”de.
- Bulunan sorunlar: rapor panosunun kırpması listeyi kesiyordu (kaldırıldı); iç sayfalarda koyu temada yer tutucu kontrastı 2,19 idi (kâğıt renkleri).
- İşlem hacmi bölümü eklendi (rakamlar Ahmet’in görüntüsünden; kaynak dosyalarda yok). Not: açılıştaki “1,7 Mn+ / 20.000+” ile aynı rakamlar.
- Tam `npm run audit` geçti, axe ihlali yok.

### Teklif formunun kaldırılması

- Ahmet’in isteğiyle ana sayfadaki teklif formu bölümü kaldırıldı. `#teklif` çapası footer bilgi formuna taşındı; sitedeki tüm “Teklif alın” bağlantıları oraya gider. `home.js` form yoksa çıkar. Hesaplayıcının seçimi bilgi formunun e-posta taslağına not olarak eklenir. Testlerdeki iki form beklemesi footer formuna çevrildi.
- Sınır: footer formu yalnız e-posta alır; ad, telefon, paket ve çalışan aralığı alanları artık yok.
- Tam `npm run audit` geçti.

### Tema geçişi kalıcı düzeltme

- Belirti (Ahmet): koyu/açık geçişte bazı bölümler bozuluyor, öğeler kayboluyor, JS bozuluyor gibi.
- Kök neden (ölçüldü): Ink Bleed paketi geçiş için html2canvas ile tüm sayfanın (8.457 px) iki tema kopyasını alıyordu; sayfa açılışında ana iş parçacığı 4.177 ve 3.317 ms kilitlendi. Ayrıca html2canvas number-flow gölge DOM’undaki tüm rakam şeritlerini, kapalı `<details>` içeriğini açık çizdi, ECharts SVG grafiklerini çizemedi ve kopyalar içerik değişince yenilenmiyordu. Görünüm kopyası yalnız ekranla sınırlansa bile kopya başına ≥300 ms sürdü.
- Düzeltme: kopya mekanizması kaldırıldı (`assets/vendor/ink-bleed` silindi). Görüntüleri tarayıcı alıyor (View Transitions); orijinal shader’ın yayılma matematiği her karede SVG maske olarak çiziliyor, pigment kenarı canlı bir SVG katmanında. `data-ink-live` işaretleri gereksiz kaldı, silindi.
- Doğrulama: aşağı kaydırma ve iki geçiş boyunca 130 ms üstü uzun görev yok (önce 4.177 ms); geçiş ortası karelerde rakamlar, grafikler ve kapalı panel doğru; geçiş sonunda geride sınıf/katman kalmıyor. Tam `npm run audit` geçti.

### GitHub Pages yayını

- 1 Aralık 2026, Ahmet’in açık onayıyla: kaynak depo özel kaldı; yalnız `site/` içeriği (commit 96f21ce) yeni public depoya kopyalandı: tradehub-tr/segika-site, Pages https://tradehub-tr.github.io/segika-site/ (main, kök). Yayın kopyası README’si kaynağa işaret eder.
- Canlı kontrol: ana sayfa, hizmetler, fiyatlandırma 200; rastgele adres 404 sayfası; konsol hatası ve yatay taşma yok.
- Bu sürüm bağımsız inceleme (Codex) olmadan yayına alındı.

<!-- CODEX BÖLÜMÜ BAŞLANGIÇ: yalnız Codex düzenler -->
### Codex kararı

İnceleme yapılmadı. Ahmet 1 Aralık 2026’da görevlendirmeyi iptal etti; ajan karar yazmadan kapandı. Onay yok.
<!-- CODEX BÖLÜMÜ BİTİŞ -->

<!-- ARGON BÖLÜMÜ BAŞLANGIÇ: yalnız Argon düzenler -->
### Argon kararı

İnceleme yapılmadı. Ahmet 1 Aralık 2026’da görevlendirmeyi iptal etti; ajan karar yazmadan kapandı. Onay yok.
<!-- ARGON BÖLÜMÜ BİTİŞ -->
