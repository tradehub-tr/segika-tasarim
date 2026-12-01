# Segika tasarım ve uygulama rehberi

## Ekran ve hareket doğrulaması

Segika’nın mevcut yeşil paletini, tipografisini ve sayfa işlevlerini temel al. [Hallmark’ın responsive denetimini](https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/references/responsive.md) bu projedeki 29 görünümle genişlet. Ölçüler CSS pikselidir.

| Görünüm | Ölçüler |
| --- | --- |
| Telefon dikey · 10 | 320×568, 360×640, 360×800, 375×667, 375×812, 390×844, 393×852, 412×915, 414×896, 430×932 |
| Telefon yatay · 9 | 568×320, 640×360, 667×375, 736×414, 812×375, 844×390, 852×393, 915×412, 932×430 |
| Tablet · 5 | 600×960, 768×1024, 820×1180, 1024×768, 1180×820 |
| Masaüstü · 5 | 1280×720, 1366×768, 1440×900, 1920×1080, 2560×1440 |

Tam matriste her sayfanın koyu ve açık temasını yatay taşma, içerik kesilmesi, dokunmatik erişim ve sabit öğelerin çakışması açısından denetle. 320 px dikeyde ve 320 px yüksekliğe inen yatay görünümde menü, çerez, form, filtre ve ana eylemi açıp kullan. Klavye odağı görünür, görseller duyarlı ve metin okunabilir olmalı. Yatay taşmayı gizlemek yerine taşıyan öğenin boyutunu veya satır kırılmasını düzelt. Sayfa ajanı kendi rota kontrollerini raporlar. Ortak entegrasyon 29 görünümün tamamını yeniden çalıştırır.

`/emil-design-eng` becerisini uygularken `/Users/ahmet/.claude/skills/emil-design-eng/SKILL.md` dosyasını oku. Hareket bir eylemi açıklamalı veya geri bildirim vermeli. Basma geri bildirimi 100–160 ms, açılan küçük yüzeyler 150–250 ms. Girişte mevcut güçlü ease-out, kesintisiz logo akışında linear kullan. Sık tekrarlanan ve klavyeyle başlatılan eylemler gecikmesiz yanıt verir. `prefers-reduced-motion` altında içerik ve kontroller görünür, amaçlı yer değiştirme devre dışıdır. CSS geçişlerini yalnız gerekli özelliklere bağla.

Ortak entegrasyonda hazır rotalara giden içerik, menü, alt bilgi ve sayfalama bağlantılarını yerel göreli yollara bağla. Bu düzenleme kapsam içindeki sayfa HTML dosyalarına da uygulanabilir. `canonical`, `og:url`, yapılandırılmış veri ve SEO amaçlı `rel="prev|next"` üretim alan adında kalır. HTML site haritası hazır rotaları kapsar. Yerelde karşılığı olmayan diğer bilinen sayfalar canlı adreslerine bağlanır.

**Durum** · Tek statik site, 85 eşlenmiş kanonik rota ve ortak yeşil palet. Yayın kökü `site/`. Bölüm 3 ortak tema değerlerini, Bölüm 4–9 yerleşim ve geliştirme sözleşmesini gösterir. Ortak bir karar değişirse bu dosya ile CSS, HTML ve test kanıtı aynı değişiklikte güncellenir.

## 1. Amaç ve kapsam

Segika, SGK süreçlerini yürüten İK, bordro ve mali müşavirlik ekiplerine SGK teşvik hesaplama, sağlık raporu onayı, kimlik bildirimi, İŞKUR çizelgesi ve SGK raporları için araçlar sunar. Ana sayfanın görevi bu işleri ziyaretçiye kendi kullandığı terimlerle anlatmak ve ihtiyacına uygun teklif istemesini sağlamaktır.

Kök proje statik HTML, CSS ve tarayıcı JavaScript’idir. Teklif formu ana sayfada yer alır. Genel satış eylemleri buraya bağlanır. Kampanya ve iletişim sayfalarındaki mevcut kayıt ve iletişim formları kendi akışlarıyla çalışır. Sayfalar `site/` altında, ortak varlıklar `site/assets/` altında bulunur.

Başarı ölçütleri:

- İlk ekranda ziyaretçi ürünün SGK işleri için olduğunu anlayabilir ve teklif eylemini görebilir.
- Ana sayfadaki satış CTA’ları aynı teklif formuna ulaşır. Form klavye ve dokunmayla kullanılabilir.
- 320 CSS pikselde menü, içerik, form ve alt bilgi yatay kaydırmaya ihtiyaç duymaz.
- Sayfa ekibinin ortak stilleri kopyalamadan yeni bir iç sayfa kurabilmesi için bileşen, bağlantı, token ve dosya sahipliği aşağıda tanımlanmıştır.

## 2. Görsel yön

| Konsept | Segika’ya bağı | Tasarıma etkisi | Özgünlük / uyum / yapılabilirlik / taşınabilirlik* |
| --- | --- | --- | --- |
| SGK iş akışı panosu | Bordro ekibi aynı ay içinde rapor onayı, kimlik bildirimi, İŞKUR ve teşvik işleri yürütür | Açılışta düzenli iş sıraları, içerikte görev isimleri, formda ilgilenilen işin seçimi | 4 / 5 / 5 / 2 |
| Ay kapanışı | Aylık SGK ve bordro takvimi | İçerik bir zaman çizelgesine yerleşir. Ay içinde farklı zamanlarda yürüyen bazı işlere yapay sıraya sokma riski doğurur | 4 / 4 / 4 / 2 |
| Segika bağlantı noktası | Önceki Segika tasarımındaki marka merkezli modül görseli | Merkezde marka ve çevrede modüller. Görsel güçlü, 320 px’de hızlı tarama daha zor | 3 / 4 / 4 / 3 |

\* İlk üç ölçütte 5 yüksek, sonuncuda 1 başka ürüne taşınması en zor fikirdir.

**Seçim** · SGK iş akışı panosu, 1 Aralık 2026’dan itibaren “yeşil çizgili döküm kâğıdı” olarak. Bordro ve SGK dökümlerinin basıldığı yeşil bantlı, kenarı delikli sürekli form, Segika yeşiliyle aynı dünyadan gelir. Masaüstünde başlığın yanında hafif eğik bir döküm kâğıdı durur; satırlar yazıcıdan çıkar gibi soldan sağa basılır, eski satırlar yukarı kayar, teşvik toplamı birikerek artar. Bu, “SGK işleri kendi kendine yürüsün” vaadinin tek imza hareketidir. Rakamlar ve saatler temsilidir, kâğıtta “Temsili” yazar. Döngü “Dökümü duraklat” ile durur, ekran dışında ve sekme gizliyken bekler. Azaltılmış harekette ve JavaScript kapalıyken yedi satırın tamamı ve son toplam sabit görünür. Döküm yazı tipi IBM Plex Mono.

Görsel hiyerarşi ilk ekranda üç seviyedir: ürün vaadi, teklif eylemi, açıklayıcı iş akışı. Diğer bölümler başlık, kısa giriş ve kendi içeriğiyle devam eder. Ortak marka işareti Segika yazısı ve yeşil noktadır. Öncelik anlamlı başlıklar, gerçek ürün terimleri, belirgin bölüm sınırları ve rahat satır aralığıdır.

## 3. Ortak yeşil tasarım sistemi

Ana eylem rengi Spotify yeşili `#1ED760`. Yeşil, ana eylemler ve ürün panosundaki vurgular için kullanılır. Yüzeyler, metinler, hata mesajları ve etkileşim durumları ayrı rollerle tanımlanır. [Renk yönü referansı](https://developer.spotify.com/documentation/design)

| Rol | Token | Koyu tema | Açık tema |
| --- | --- | --- | --- |
| Sayfa ve üst bilgi zemini | `--sg-page` | `#101713` | `#F5FAF6` |
| İkinci zemin | `--sg-subtle` | `#142019` | `#E9F4EC` |
| Pano, kart, form ve pencere yüzeyi | `--sg-surface` | `#192820` | `#FFFFFF` |
| Form girdisi ve ikincil buton zemini | `--sg-field` | `#111D16` | `#FBFEFB` |
| Ana metin | `--sg-ink` | `#EFF7F0` | `#11271B` |
| Yardımcı metin | `--sg-muted` | `#B0C5B7` | `#3D5749` |
| Birincil eylem, hover ve basılı | `--sg-action`, `--sg-action-hover`, `--sg-action-pressed` | `#1ED760`, `#40E87A`, `#19BD53` | Aynı |
| Birincil eylem yazısı | `--sg-action-ink` | `#07150C` | Aynı |
| Metin bağlantısı ve seçili durum | `--sg-accent` | `#65E991` | `#126533` |
| Odak | `--sg-focus` | `#65E991` | `#08743A` |
| Hata metni ve kenarı | `--sg-error` | `#FFB4AB` | `#A12432` |
| Ayırıcı ve girdi kenarı | `--sg-line`, `--sg-control-line` | `#344B3D`, `#6B8876` | `#CBDED0`, `#6A8272` |
| Hafif ikon zemini | `--sg-wash` | `#213D2B` | `#E0F4E6` |
| Açılış ışığı ve pano gölgesi | `--sg-hero-glow`, `--sg-shadow` | `#1C3D2A`, `#030C07` | `#C8EAD2`, `#748F7C` |

Ortak palet `assets/css/palette.css` içinde tanımlıdır ve ortak bileşen CSS’inden önce yüklenir. İki temayı kullanacak sayfada `<html lang="tr" data-brand="segika-green">` ve aynı stil dosyasını kullanın. Ortak kabuk dosyası mevcut bileşen değişkenlerini palete bağlar. İç sayfalardaki makale, karşılaştırma ve form alanları iki temada da açık yeşil kâğıt yüzeyini kullanır. Başlangıç, fiyatlandırma, danışmanlık, kapanış ve kabuk görünümü seçilen tema ile değişir. Kök iç sayfa, `data-green-pages` ve `assets/css/pages.css` ile bu düzeni etkinleştirir. `assets/css/base.css` ortak düzeni, `assets/css/light-mode.css` mevcut açık tema kurallarını taşır. Yükleme sırası ortak CSS, açık tema, yeşil tema, iç sayfa uyarlaması ve sayfaya özel CSS. Sayfa CSS’inde renk rolü için `--sg-*` değişkenini çağırın.

Tema tercihi `localStorage` içinde `segika-tema`, açık değer `acik`. Kök `html.theme-light` açık modu etkinleştirir. Erişim yoksa içerik varsayılan koyu temada çalışır. Kabuk, tarayıcı çubuğu rengini etkin temanın `--sg-page` değeriyle eşler.

Ortak tipografi `--fh` Red Hat Display başlık, `--fb` Figtree gövde, mevcut Poppins Segika yazısı. Ortak gövde 18 px / 1.55, 640 px ve altında 17 px. H1 `clamp(2.1rem, 4.4vw, 3.6rem)`, H2 `clamp(1.9rem, 3.2vw, 2.6rem)`, H3 1.3 rem. `--max` ortak kapsayıcı 1240 px. Yatay iç boşluk 640 px üzerinde 24 px, altında 16 px. `--r` ortak kart köşesi 24 px. Dış yazı tipi yüklenemezse sistem fontu okunabilir kalır.

## 4. Yeni bileşenler için yerleşim ve görsel kurallar

| Ekran | İçerik planı | Yatay boşluk | Bölüm aralığı |
| --- | --- | --- | --- |
| 320–640 px | Tek sütun. Hero metni, buton, örnek panel. Form alanları tek sütun | 16 px | 48–64 px |
| 641–959 px | Ana akış tek sütun. Kısa modül listeleri yer olduğunda iki sütun | 24 px | 64–80 px |
| 960 px ve üstü | Hero ve teklif bölümünde iki sütun. Hero yaklaşık 1:1, teklif formu daha geniş kolon | 24 px ve 1240 px azami kapsayıcı | 80–112 px |

Bu eşikler yeni ana sayfa içeriği içindir. Ortak menü `assets/css/base.css` içinde 1060 px ve altında mobil yerleşime geçer. İçerik eşikleri menü eşiğinden bağımsızdır. Ana sayfa yeni kolonlarda `minmax(0, 1fr)` kullanır, uzun metinlerde satırın kırılmasına izin verir ve 320 px’de teklif butonu yazısını kesmez. Gövde açıklamaları yaklaşık 45–70 karakter genişliğinde tutulur. Yeni bileşenlerin boşlukları için 4, 8, 12, 16, 24, 32, 48, 64, 80 ve 112 px referans alınır. Girdilerde yaklaşık 12 px yarıçap, kartta ortak `--r`, CTA’da mevcut hap biçimi kullanılır.

Bölüm aralığı `--home-section-space: clamp(2.5rem, 4.4vw, 4rem)` ve ekranda 40–64 px arası ölçeklenir; aynı zeminli iki bölüm arası en fazla ~128 px olur (1 Aralık 2026, önceki 112 px değer 224 px boşluk bırakıyordu). Açılıştaki H1 ortak ölçeğe özel istisnadır, `clamp(2.45rem, 5.8vw, 5.65rem)` kullanır. Yeşil ana buton koyu yazıyla kullanılır. Açık zeminde metin bağlantıları koyu yeşil `--sg-accent` ile görünür. İki temada da bir alan hata verdiğinde kenarı ve düzeltme metni `--sg-error` ile belirir. İş ortaklarının logoları açık, sabit zemin üzerinde kendi renkleriyle görünür.

Normal metinde en az 4.5:1, büyük metin ve anlam taşıyan sınır ve göstergelerde en az 3:1 kontrast doğrulanır. Odak çizgisi 2 px ve 3 px dışarı yerleşir. Klavye odağı araç çubuğu, kart, buton ve hata durumlarında görünür. Hedefler en az 44 × 44 CSS piksel tasarlanır.

### Yazım

Görünür metinde şapkalı harf kullanılmaz: “temsili”, “harici” (“temsilî”, “haricî” değil). Yeni metin ve bileşenlerde de bu yazım izlenir.

### Açılır listeler

Sitede tek bir açılır liste bileşeni vardır. Her `<select>` sayfa açılırken `layout.js` tarafından aynı bileşene çevrilir: görünür düğme (`.dd-btn`, `role="combobox"`) ve seçenek listesi (`.dd-list`, `role="listbox"`). Asıl `<select>` formda gizli kalır; değer, `required`, doğrulama ve form gönderimi onunla çalışır. Tarayıcının kendi listesi (macOS mavi seçim penceresi) hiçbir yerde görünmez.

| Parça | Kural |
| --- | --- |
| Düğme | 48 px yükseklik (araç çubuğunda 40 px), 12 px köşe, `--sg-field` zemin, `--sg-control-line` kenar, `--sg-ink` yazı. Fareyle kenar `--sg-ink`; açıkken ve klavye odağında kenar `--sg-action` ve 4 px yeşil halka. Ok simgesi açıkken 180° döner |
| Liste | Düğmenin 6 px altında, 14 px köşe, `--sg-surface` zemin, `--sg-line` kenar, yumuşak gölge, en fazla 300 px yükseklik ve kaydırma |
| Seçenek | En az 42 px yükseklik, 9 px köşe. Üzerindeki seçenek hafif koyulaşır; seçili olan kalın yazılır ve solunda `--sg-accent` onay işareti çıkar |
| Hata | `aria-invalid="true"` olduğunda düğme kenarı `--sg-error` |
| Klavye | Aşağı/yukarı ok, Home/End, Enter/Boşluk seçer, Escape kapatır, harf yazınca o harfle başlayan seçeneğe gider |
| Koddan değer verme | `select.value` atandıktan sonra `change` olayı gönderilir; düğme yazısı kendiliğinden güncellenir |

Yeni bir sayfada ya da bölümde ayrı açılır liste stili yazılmaz. Renkler iki temada da `--sg-*` değişkenlerinden gelir (`theme.css` “Açılır listeler”). Yeşil iç sayfalarda form alanları her iki temada açık kâğıt yüzeyinde olduğu için aynı bileşen o yüzeyin renklerini alır. Liste, kırpan (`overflow: hidden`) bir kutunun içinde kalıyorsa kutunun kırpması kaldırılır, liste kesilmez. Tarayıcının kendi listesinin gerçekten gerektiği istisna bir durumda `<select data-native>` yazılır ve gerekçe bu dosyaya eklenir.

## 5. Ana sayfa

| Bölüm | İçerik ve amaç | Eylem |
| --- | --- | --- |
| Üst bilgi | Canlı segika.com menüsünün isim, sıra ve adresleriyle birebir kopyası, ek öğe yok. Kayıt `tests/fixtures/live-nav.json`, test “header menu matches live segika.com menu”. Üst öğeler canlıdaki gibi bağlantıdır, yanlarındaki ok düğmesi paneli açar. Paneller Dub “Resources” düzenindedir: alt öğeli üst öğeler büyük harfli başlıkla sütun olur, satırlar ikon kutusu ve addan oluşur, alt öğesiz üst öğeler alttaki gri şeride iner. Program Özellikleri üç sütun (Teşvik / Vizite, Kimlik, İşkur / Araçlar, İK), şeritte MYK ve Tanıtım Videoları; Rehber iki sütun, şeritte üç tekil öğe. Okuma sırası canlı sırayla aynıdır. Canlıda “#” olan öğeler başlık metnidir, bağlantı değil. Panel sayfa içerik hizasına oturur. Görünüm Dub tarzı: kayan vurgu hapı, panel boyutuna kayan ortak zemin. Üye girişi 1320 px altında yalnız mobil menüde | “Üye Girişi” → `app.segika.com/login`, “Ücretsiz Deneyin” → `ucretsiz-deneme.html` |
| Açılış | “SGK işleri kendi kendine yürüsün.” başlığı, ürün açıklaması ve temsili SGK işlem dökümü (yedi satır, 191 çalışan, 605.943,32 TL teşvik) | “Teklif alın” → `#teklif`, “Modülleri inceleyin” → `#moduller` |
| Entegrasyonlar | Açılışın altındaki sabit kullanım bilgisi ve tek logo sırası. Logolar masaüstünde metnin iki yanında, mobilde altında akar. Azaltılmış harekette logolar sabittir | “Segika’yı kullanan sektörleri inceleyin”, “Akışı duraklat” |
| Modüller | Kart ızgarası (masaüstünde 6 sütun: SGK Teşvik geniş kart, diğer dördü eşit; tablette 2, telefonda 1 sütun). Her kartta ikon, mono yazıyla kısa etiket, başlık, açıklama ve altta açılıştaki döküm kâğıdı dilinde temsili bir çıktı satırı (tutar ya da damga). Kartın tamamı tıklanır; fareyle kart 6 px yükselir, ikon yeşile döner ve eğilir, ok belirir, damga düzelir. “Kartlardaki çıktılar temsilidir” notu | Kart bağlantıları `hizmetler.html#…` |
| İşlem hacmi | “Her ay, binlerce işletmenin yanında.” Rakamlar 1 Aralık tarihli ekran görüntüsünden (kaynak sitede yok): 1,7 milyon+ çalışan işlem hacmi, 61 bin+ sicil, 20 bin+ firma; açılır panelde yedi ayrıntı ve teşvik dipnotu. Büyük rakamlar ekrana girince number-flow ile basamak basamak döner (fiyat sayfasıyla aynı kütüphane); değerler HTML’de yazılı, azaltılmış harekette sabit. Açılan paneldeki satırlar 40 ms arayla yerine oturur | “Diğer işlem hacimlerini inceleyin” |
| Rapor panosu | `Downloads/SEGİKA-Tasarım.html` #raporlama bölümünden: dönem (yıllık/6/3 ay) ve iş yeri filtresi, özet rakamlar, aylık çubuk+çizgi grafik, iş yeri halka grafiği, iş yeri ve aylık tablolar. Tek temsili veri seti, tüm görünümler birlikte güncellenir. ECharts 5.5.1 (`assets/vendor/echarts`, Apache-2.0) bölüm yaklaşınca yüklenir; renkler `--sg-*` değişkenlerinden, tema değişince yeniden çizilir. Grafik yüklenmezse tablolar tüm veriyi verir | “Tüm iş yerlerini göster” |
| Teklif bağlantıları | 1 Aralık 2026’dan itibaren ana sayfada ayrı teklif formu yok. Sitedeki tüm “Teklif alın” bağlantıları (`#teklif`, iç sayfalardan `./#teklif`) footer’daki “Bilgi alın, sizi arayalım” e-posta formuna gider; hesaplayıcıdan gelindiğinde seçilen paket ve çalışan sayısı e-posta taslağına eklenir | — |
| Paket hesaplayıcı | Aynı dosyadaki senaryo aracından geliştirildi: “çalışan başına örnek tutar” çarpımı yerine fiyatlandırma sayfasının gerçek paket fiyatları (`pricing.js` ile aynı tablo). Çalışan kaydırıcısı 1–500+, paket seçimi, aralık, aylık/yıllık/çalışan başı tutar, aynı aralıkta üç paket karşılaştırması; 500+ “Özel teklif”. Teklif düğmesi formdaki paket ve çalışan aralığını doldurur | “Bu paket için teklif alın” → `#teklif` |
| Örnek senaryolar | Önizleme sitesindeki (ahmeetseker/segika-onizleme fd91388) “Segika ile neler başarılıyor” bölümü birebir: beş sektör kartı (Mali Müşavirlik, Tekstil Üretimi, Lojistik, Perakende, İnşaat), açılan kartta “Örnek senaryo” etiketi, sonuç rakamı, alıntı ve kişi. Masaüstünde fareyle ya da odakla genişler, 900 px altında dikey akordeon. Kart yazısı iki temada da açık renktedir | “Ücretsiz kayıt olun” → `ucretsiz-deneme.html#kayit`, “Fiyatları görün” → `hizmetler.html#fiyatlandirma` |
| Duyuru şeridi | Önizlemedeki üst şerit: üç duyuru 5 sn’de bir döner (Ücretsiz kayıt, Otomasyon, Fiyatlar), duraklat düğmesi, fare/odak/kaydırma/gizli sekme/azaltılmış harekette durur. “Üye Girişi” şeritte yalnız 1320 px altında | Duyuru bağlantıları: `ucretsiz-deneme.html#kayit`, `hizmetler.html#kimlik`, fiyatlandırma sayfası |
| Alt bilgi | v2 önizlemeden tam genişlik ipek yüzeyli footer. Üst kenar sayfa zemininden yumuşakça başlar (`.ftr-fade`, `--sg-page-clear`). Sırayla: kapanış çağrısı “Şimdi SGK süreçlerinde kontrol sizde” (sayfada kendi kapanış bölümü yoksa), “Bilgi alın, sizi arayalım” e-posta formu (sunucu yok, e-posta taslağı açar), canlı footer’ın dört sütunu ve sosyal bağlantılar, yasal satır, dev “Segika.” yazısı. Koyu temada v2’nin koyu yeşili, açık temada açık yeşil ipek; renkler `--ftr-*` değişkenlerinden | Kapanış “Teklif alın” → `#teklif` |
| Tema geçişi | Mürekkep yayılması. Şekil Codemure “Ink Bleed” (MIT) shader’ının yayılma matematiğinden (yön gürültüsüyle loblar, zamanla uzayan ince dallar, önden giden damlacıklar, koyu pigment kenarı, sonda tüm köşelerin kaplanması; 1,4 sn, power3.out). Sayfa görüntülerini tarayıcı alır (View Transitions); maske her karede `--ink-mask` ile güncellenir. Orijinal kütüphanenin html2canvas ile sayfa kopyalaması sayfayı 4,2 + 3,3 sn donduruyor, grafik, dönen rakam ve kapalı panelleri yanlış çiziyordu; kaldırıldı. Desteklemeyen tarayıcıda ve azaltılmış harekette tema anında değişir. Kural: geçiş için sayfanın kopyası alınmaz, yeni bölümlere geçişe özel işaret gerekmez | Tema düğmesi, klavyede düğmenin ortasından |
| Kullanım | SGK ve bordro ekipleri için kullanım bağlamı | “Teklif alın” → `#teklif` |
| Teklif | “Teklif alın” başlığı, ne olacağını anlatan metin, başvuru alanları, telefon alternatifi | “E-posta taslağını hazırla” |
| Ürün ekranı ve tanıtım | Segika’nın resmi teşvik hesaplama ekranı dizüstü çerçevesinde. Sağda kısa tanıtım videosu, telefonda iki öğe alt alta | Tam boy ekran, video oynatma ve tüm tanıtım videoları |
| Alt bilgi | Ortak ürün, iletişim ve yasal bağlantılar. Ana sayfada teklif CTA’sı formu tekrar açar | “Teklif alın” → `#teklif` |

Masaüstü:

```text
[ Logo | Menü                         Tema | Üye girişi | Teklif alın ]
[ H1 ve ürün açıklaması                 | Teşvik hesaplama özeti        ]
[ Teklif alın     Modülleri inceleyin    | Temsili işlem durumları       ]
[ Akan logolar         | Sabit kullanım bilgisi       | Akan logolar    ]
[ Modüller                             | Modüller                       ]
[ İK ve bordro kullanımı                                                ]
[ Teklif açıklaması ve telefon        | Teklif formu                   ]
[ Alt bilgi ve yasal bağlantılar                                        ]
```

Mobil:

```text
[ Logo                             Tema | Menü ]
[ H1 ]
[ Ürün açıklaması ]
[ Teklif alın ]
[ Modülleri inceleyin ]
[ Teşvik hesaplama özeti ve işlem durumları ]
[ Kullanım bilgisi ve sektör bağlantısı ]
[ Entegrasyon logoları ]
[ Modül listesi ]
[ Kullanım ]
[ Teklif açıklaması ]
[ Form ve oluşan durum ]
[ Telefon ve alt bilgi ]
```

Sayfada bir `h1` ve bir `main#main` kullanın. Bölüm başlıkları `h2`, modül ve kart alt başlıkları `h3`. “İçeriğe geç” sayfada ilk klavye durağı olur. Menü düğmesi açılma durumunu `aria-expanded` ile bildirir, Escape kapanışında odağı menü düğmesine döndürür. Mobil menüden aynı sayfa hedefi seçildiğinde menü kapanır ve hedef başlık klavyeyle takip edilebilir. Teklif başlığı sabit header tarafından örtülmez. Ana sayfadaki CTA label ve hedeflerinin tarayıcıda oluşan son DOM üzerinde kontrolü gerekir.

### İç sayfa uygulamaları

| Rota | Düzen | Korunan etkileşim |
| --- | --- | --- |
| `/hizmetler.html` | Ürün vitrini, modül ve sektör bölümleri, temaya duyarlı fiyat alanı | Bölüm bağlantısı, fiyat seçici, karşılaştırma filtreleri, iletişim formu |
| `/hakkimizda.html` | Kurumsal içerik, danışmanlık ve iletişim | İletişim formu ve yasal metin |
| `/ucretsiz-deneme.html` | Otomasyon kampanyası, sade üst bilgi | Deneme ve demo formu (`#kayit`; eski `/landing.html` kaldırıldı), bölüm bağlantıları |
| `/tesvik.html` | Teşvik programı tanıtımı, sade üst bilgi | Ürün ayrıntıları, SSS ve genel teklif bağlantısı |
| `/duyuru.html` | Tek odaklı duyuru, sade üst bilgi | Duyurudan ilgili ürüne ve teklife geçiş |
| `/tesekkurler.html` | Talep sonrası durum ekranı | Taslağı tekrar açma ve sonraki bağlantılar |
| `/kategori/sgk-isveren-rehberi/`, `/sgk-isveren-rehberi/…/` | Konu dizini, sayfa içi gezinti ve açık kâğıt yüzeyinde rehberler | İlgili rehberler, resmî kaynaklar ve yerel kontrol listesi |
| `/kategori/kurallar/`, `/gizlilik/`, `/cerez-politikasi-ab/`, `/kurallar/…/` | Hukuki belgelerin dizini ve tam metinler | Bölüm bağlantıları, eski HTML adreslerinden geçiş ve çerez tercihleri |
| `/404.html` | Ortak header/footer ile “Sayfa bulunamadı” ekranı (noindex) | Ana Sayfa, Program Özellikleri ve İletişim bağlantıları; her derinlikte stil, betik ve bağlantılar site kökünden yüklenir |
| `/kimlik-bildirimi-programi/`, `/iskur-bildirimi-programi/`, `/sgk-araclari-ve-raporlar/` | Ürün sayfası Tip A: bölüm hub’ı | Breadcrumb, örnek akış panosu, alt modül kartları, işlem hacmi, sıradaki adım |
| `/program-ozellikleri/` altındaki 13 modül sayfası | Ürün sayfası Tip B: özellik sayfası | Breadcrumb, pano, özet kartı, içerik kartları, konu etiketleri, sıradaki adım |
| `/konu/` altındaki 6 arşiv | Ürün sayfası Tip C: sade yönlendirme sayfası | Breadcrumb, kart listesi, teklif bağlantısı |

Sayfalar aynı iskeleti tekrarlamaz. Bölüm sırası ve bileşen seçimi sayfaya göre değişir: kimi sayfa yapışkan raylı liste, kimi numaralı akış, kimi tablo ile ilerler. Tekrar eden dört kartlık işlem hacmi bandı yalnız bölüm hub'larında kalır; özellik sayfalarında yerine o sayfaya ait tekil bir rakam (`.bp-stat`) kullanılır. Editoryal söz bandı (`.bp-say`) kart yüzeyi olmadan tek bir ifadeyi büyük puntoda taşır ve bölümler arasında nefes açar. İki kolonlu ızgarada ilk kart baş kart (`.bp-card--lead`) olarak satırı kaplayabilir; tek kalan son kart da satırı tamamlar, böylece yarım boş satır oluşmaz. Kapanış başlıkları sayfaya göre değişir; buton metni “Teklif alın” olarak sabit kalır.

Ürün sayfaları ortak kart dilini `assets/css/bora-pages.css` ile kurar ve `body[data-bp]` ile etkinleştirir. Bu sayfalar yeni JavaScript yüklemez: sık sorulanlar `details`, bölüm bağları çapa, ikonlar ise `layout.js` içindeki ortak `data-icon` genişleticisiyle çizilir. Her sayfada tek birincil eylem “Teklif alın” → `/#teklif` hedefine gider; ikincil eylem yalnız üst bölüme dönüşü gösterir. Her sayfa, footer’dan önce bir “Sıradaki adım” bloğu taşır; hiçbir ürün sayfası çıkmaz sokak bırakmaz. Özellik sayfaları, kendi konu arşivlerine `.bp-tags` şeridiyle bağlanır. Geniş tablolar `overflow-x: auto` taşıyan, klavyeyle odaklanabilir (`role="region"` + `tabindex="0"`) bir kapsayıcı içinde kaydırılır.

`/program-ozellikleri/sgk-yardimci-araclar-ve-raporlar/` sayfasındaki `#borc-sorgulama`, `#emanet-raporu` ve `#mufredat-karti` çapaları canlı adreslerden bağ aldığı için birebir korunur.

Rehber ve hukuki sayfalar ortak kabuk ile `assets/css/rehber.css` kullanır. Rehber dizini konu gruplarına, yazılar ise bölüm bağlantıları ve resmî kaynaklara açılır. Yasal pencereler tam metni `/kurallar/` altındaki üç belgenin `[data-legal-copy]` alanından alır. Eski HTML adresleri ilgili belgeye geçiş sağlar. AB çerez bildirimindeki hizmet envanteri canlı siteye aittir. Her iki çerez sayfasındaki tercih düğmesi sitenin ortak izin panelini açar.

Tam üst bilgi ürünler, fiyatlandırma, kurum, hesap girişi, tema ve teklif bağlantısını taşır. Sade kampanya üst bilgisi yalnız Segika ve tema düğmesini taşır. Ortak alt bilgi teklif, kurumsal bağlantılar ve yasal alanları taşır. Genel çerez ve gizlilik pencereleri açık veya koyu yüzeyle aynı temayı izler.

## 6. Teklif formu

| Alan | Zorunlu | Tarayıcı sözleşmesi |
| --- | --- | --- |
| Ad soyad | Evet | Görünür label, `autocomplete="name"`, boşluklardan oluşan değer geçersiz |
| Telefon | Evet | `type="tel"`, `inputmode="tel"`, `autocomplete="tel"`, rakam ve telefon biçim işaretleri, satır sonu yok |
| E-posta | Evet | `type="email"`, `autocomplete="email"`, görünür label |
| Firma veya ofis adı | Hayır | `autocomplete="organization"` |
| İlgilendiğiniz paket | Hayır | İlk seçenek “Seçin”. Gerçek paketler: SGK Otomasyon, SGK Teşvik, SGK Teşvik ve Otomasyon, Danışmanlık |
| Çalışan sayısı | Hayır | Mevcut teklif formundaki aralıklar. Başlangıçta seçim yok |
| Aydınlatma metni ve iletişim | Evet | Mevcut açıklama ve gizlilik bağlantısı, önceden seçili onay yok |

| Durum | Ziyaretçiye gösterilecek davranış |
| --- | --- |
| İlk görünüm | “Form, bilgilerinizle bir e-posta taslağı hazırlar. Talebiniz, taslağı gönderdiğinizde bize ulaşır.” |
| Hatalı | Geçersiz alanın altında kısa düzeltme talimatı, `aria-invalid` ve `aria-describedby`, ilk hatalı alana odak |
| Taslak hazır | Erişilebilir durum metni “E-posta taslağınız hazır”. “Taslağı aç” ve “Bilgileri düzenle” eylemleri |
| E-posta uygulaması açılmadı | Form ve girilmiş bilgiler sayfada kalır. Tekrar açma ve `tel:+902129099941` alternatifleri görünür |
| JavaScript yok | Teklif bölümü ve doğrulanmış telefon/e-posta iletişim seçenekleri çalışır. Form, kişisel alanları GET sorgusuna düşürmez |

Alıcı `sgk@turksab.com`, konu “Segika teklif talebi”. “E-posta taslağını hazırla” taslağı yerelde oluşturur. “Taslağı aç” eylemi mailto adresini e-posta uygulamasına iletir. Gövde alanları URL’ye güvenli biçimde kodlanır. Ana sayfa teklifinin sonucu başka bir sayfaya otomatik yönlendirilmez. Form bilgileri depolamaya veya analitiğe eklenmez. Mevcut `assets/js/layout.js` içindeki `data-lead` işleyicisi otomatik teşekkür sayfası yönlendirmesi yapıyor. Ana sayfa `data-lead` yerine `#home-offer-form` ve `assets/js/home.js` ile tek bir işleyiciye bağlanır. Kullanıcı gizlilik metnini açıp kapattıktan sonra onay kutusunu kendisi işaretler. Mevcut kampanya formları kendi sözleşmeleriyle çalışır.

## 7. Hareket, medya ve metin

- Geçiş kullanımı menü açma ve buton durumuyla sınırlı. 120–200 ms. Açılıştaki iş akışı ilk görünümde anlaşılır. Döngüde kayan bant, otomatik sayıcı, WebGL ve açılış bekleme ekranı planlanmaz.
- Ürün sayfalarında derinlik için kaydırmaya bağlı CSS animasyonu (`animation-timeline: view()`) kullanılır: açılış panosu metinden yavaş akar, kartlar görüş alanına girerken kısa bir yükselme yapar. Bu, süreye değil kaydırma ilerlemesine bağlı olduğu için yukarıdaki 120–200 ms kuralının dışındadır. Üç koruma zorunludur: `@supports (animation-timeline: view())` ile sarmalanır, `prefers-reduced-motion: no-preference` içine alınır ve yalnız `transform` animasyonu yapılır. Opaklık animasyonu kullanılmaz; böylece animasyon hiç çalışmasa da içerik ilk boyamadan itibaren okunur. JavaScript, kaydırma dinleyicisi ve dış kütüphane kullanılmaz.
- Yapışkan öğeler saf CSS `position: sticky` ile kurulur: sayfa içi bölüm şeridi sabit üst bilginin altına (`top: 68px`), bölüm rayının sol sütunu ise bölüm boyunca yerinde kalır. Şerit bulunan sayfada çapa boşluğu `body[data-jumpbar]` ile 9,5 rem'e çıkar, böylece hedef başlık şeridin altında kalmaz.
- Ürün sayfalarındaki gerçek ekranların okunabilir oranı korunur ve tam boy bir bağlantı sunulur. Kişi, iş yeri ve hesap verileri WebP türevinde kalıcı olarak gizlenir. Tanıtım videoları kullanıcı oynatınca yüklenir. Kısa kesitlerin yanında tam resmi video bağlantısı yer alır.
- `prefers-reduced-motion: reduce` etkinken ana sayfa kaydırma ve görsel geçişler anlık olur. İçerik, ilk boyamadan itibaren ve JavaScript çalışmadan okunur.
- Entegrasyon varlıkları `assets/media/integrations/` içinden. Her logonun alternatif metni marka adıdır. Hareketli şeritteki tekrar erişilebilirlik ağacından gizlenir. Boyutlar HTML’de tanımlanır. Kullanım bölümündeki `assets/media/sectors/mali.webp` mevcut dosyadır ve gecikmeli yüklenir. Kaynağı ve lisansı `assets/media/GORSEL-KAYNAK.txt` içindedir. İlk ekranın örnek panosu semantik HTML ile çizilir.
- Ürün sayfalarının açılış görseli, ana sayfanın döküm kâğıdı bileşeninin (`\.home-print`) kardeşidir: `assets/css/bora-pages.css` içindeki `.bp-print`. Ölçüler ve renkler aynıdır; basım animasyonu yoktur ve zebra şerit sabit yükseklikli degrade yerine satır başına verilir, böylece dar ekranda satırla hizasını kaybetmez. Dökümdeki veriler temsilidir ve kâğıdın başlığında “Temsili” yazar.
- Ürün sayfasındaki grafikler `assets/js/bora-charts.js` ile çizilir ve ana sayfanın rapor panosuyla aynı sözleşmeyi izler: yerel ECharts, SVG renderer, `--sg-*` renkleri, tema değişiminde yeniden çizim, bölüm ekrana yaklaşınca yükleme, `prefers-reduced-motion` açıkken animasyonsuz. Grafiğin veri kaynağı sayfadaki gerçek tablodur; tablo HTML'de açık gelir, grafik çizilince katlanır. Böylece JavaScript ya da ECharts olmadan da veri okunur. Grafik verileri temsiliyse başlıkta `TEMSİLİ VERİ` etiketi bulunur.
- Üst şerit `duyurular/` sayfasındaki başlık ve bağlantıları yayın sırasına göre gösterir. Hareket durdurulabilir. Arşiv okunamazsa şerit arşivin kendisine bağlanır.
- Tam Deneme Süresi ve MYK tanıtım videoları `assets/media/video/` içinden servis edilir. Diğer yerel oynatıcılar müşteri verilerinin görünmediği kısa kesitleri kullanır. Her oynatıcı `controls` ve `preload="none"` ile çalışır.
- Ürün modülleri Segika’nın yayındaki ve yerel kaynak adlarıyla yazılır. “Hatasız”, “eksiksiz”, garantili teşvik ya da teyitsiz tasarruf vaadi kullanılmaz. Teşvik kodları, fiyat, müşteri ve işlem sayısı güncel kaynak ve içerik sorumlusu onayı gerektirir. Örnek panoya kişisel veri girilmez.
- SEO için `lang="tr"`, tekil `title`, kısa gerçek bir açıklama, yeşil Segika favicon’u, `site.webmanifest` ve amaca uygun Open Graph. Yeşil Segika ikonları `assets/media/brand/` altında ortak kullanım içindir. Kök sayfa mevcut canonical ve Open Graph URL’si olan `https://www.segika.com/` değerini korur. Bu yerel değişikliğin yayın adresi, yayın aşamasında teyit edilir.

## 8. Sayfaları paralel geliştirme

| Dosya veya arayüz | Sahiplik | Kullanım ve değişiklik |
| --- | --- | --- |
| `DESIGN.md` | Ortak tasarım sorumlusu | Herkes referans alır. Global karar değişiyorsa sonuç aynı değişiklikte yansır |
| `index.html`, `assets/css/home.css`, `assets/js/home.js` | Ana sayfa geliştiricisi | Sayfaya özgü kurallar `body[data-home-offer]` altında. Ana sayfa JS yalnız burada yüklenir |
| Her iç sayfanın kendi HTML ve stil dosyası | O sayfanın geliştiricisi | Benzersiz `data-page`; yerel sınıf öneki ve bölüm ID’leri. Gerekmeyen yerel CSS başka sayfaya eklenmez |
| `assets/css/palette.css` | Ortak tasarım sorumlusu | Tek renk kaynağı. Yeşil ana eylem, açık/koyu zeminler, sabit açık yüzeyler, yazı, odak ve hata renkleri |
| `assets/css/theme.css` | Ortak tasarım sorumlusu | Sayfaların ortak renkleri, temel buton, menü, alt bilgi, yasal ve çerez penceresi stilleri |
| `assets/css/pages.css` | İç sayfa tasarım sorumlusu | İç sayfalarda ortak sahneler, fiyat kartları, kâğıt yüzeyler, formlar ve karşılaştırma |
| `assets/css/bora-pages.css` | Ürün sayfası tasarım sorumlusu | Hub, özellik ve konu arşivi şablonlarının kart dili. Tüm kurallar `body[data-bp]` altında, renkler yalnız `--sg-*` rollerinden. Yeni bir ürün sayfası bu dosyaya kural eklemeden kurulur |
| `assets/css/base.css`, `assets/css/light-mode.css`, `assets/js/layout.js` | Ortak kabuk sorumlusu | Ortak header, footer, logo, responsive menü, tema ve token. `data-brand="segika-green"` ortak yeşil kabuk ve teklif CTA’sını seçer. Ana sayfadaki `data-home-offer` hedefi sayfa içi yapar. Ana sayfa telefon seçeneğini formda, iç sayfalar destek seçeneğini WhatsApp panelinde sunar |
| `site/kurallar/` altındaki üç yasal belge | İçerik sorumluları | Her yasal metnin tek kaynağı `[data-legal-copy]`. Ortak pencere aynı sayfadaki metni yükler |

Yeni standart iç sayfada header ve footer yuvaları için mevcut çalışan bir kök sayfayı temel alın. Ortak stil sırası `base.css`, gerekli mobil stiller, `light-mode.css`, `palette.css`, `theme.css`, gerekiyorsa `pages.css` veya `bora-pages.css`, ardından sayfaya özel stil. `pages.css` eski `.sv-*` bileşenlerini kullanan sayfalar içindir ve `data-green-pages` ister; `bora-pages.css` yeni ürün sayfalarının kart dilidir ve `body[data-bp]` ister. İkisi aynı sayfada kullanılmaz. Kabuk `assets/js/layout.js` ile bağlanır ve mevcut kök sayfa ile aynı tema başlangıcı korunur. Sayfaya özel ana yapının en küçük örneği:

```html
<!doctype html>
<html lang="tr" data-brand="segika-green">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#101713">
  <title>Sayfa başlığı | Segika</title>
  <!-- Tema başlangıcı ve ortak yazı tipleri için index.html örneğini kullanın. -->
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/mobile-overlays.css">
  <link rel="stylesheet" href="assets/css/light-mode.css">
  <link rel="stylesheet" href="assets/css/palette.css">
  <link rel="stylesheet" href="assets/css/theme.css">
</head>
<body data-page="ornek-sayfa" data-layout="full">
  <div id="header-slot"></div>
  <main id="main">
    <section class="ornek-giris" aria-labelledby="ornek-baslik">
      <div class="container">
        <h1 id="ornek-baslik">Sayfa başlığı</h1>
        <a class="btn btn-o" href="index.html#teklif">Teklif alın</a>
      </div>
    </section>
  </main>
  <div id="footer-slot"></div>
  <script src="assets/js/layout.js" defer></script>
</body>
</html>
```

Bu örnek yeni iç sayfalar için teklif hedefini gösterir. Aynı sayfadaysanız `#teklif`, kökteki diğer sayfadaysanız `index.html#teklif` kullanın. Alt klasör ve yayın alt yolu için göreli hedefi gerçek URL ile kontrol edin. Üye girişi mevcut giriş rotasının ayrı eylemidir. İç sayfa sahibinin tamamlanmamış bir rotaya sahte bağ eklemesine gerek yoktur.

Bir ortak ihtiyaç doğduğunda geliştirici, değişecek bileşen ve örnek sayfayı ortak dosya sorumlusuna iletir. Öneri farklı sayfalarda gereken gerçek varyantları gösterir. Ortak dosya değişikliği tek sahibi tarafından işlenir, kök ana sayfa ve en az bir mevcut kök iç sayfa ile doğrulanır. Aynı ihtiyacın sayfa CSS’lerinde ayrı ayrı çözülmesi yerine ortak bileşene eklenmesi kararlaştırılırsa bu rehber de güncellenir.

## 9. Kabul denetimi

| Kontrol | Kanıt |
| --- | --- |
| Küçük mobil ve yatay | 320 ve 390 px portre, kısa yükseklikli yatay mobil. Yatay taşma yok. Açık menü kaydırılabilir |
| Tablet ve masaüstü | 768 ve 1440 px ekran. Hero, form, header ve footer hizası. İki temadan ekran görüntüsü |
| Klavye ve hareket | Skip link, menü aç/kapa, tema, teklif odağı, form hata ve hazır durumları. Hareket azaltma açıkken içerik görünür |
| Satış bağlantıları | Header, açılış, içerik içi CTA’lar ve footer aynı `#teklif` hedefine ulaşır. Üye giriş hedefi ayrı |
| Form | Boş, hatalı, geçerli sentetik veri; alıcı, konu, Türkçe gövde ve yeniden açma. Gerçek e-posta gönderilmez |
| Semantik ve kontrast | Tek H1, landmark’lar, kontrol adları ve görünür odak. Ölçülen tema ve etkileşim durumları kaydedilir |
| Kaynak sınırı | Atanmış sayfalar, varlık yolları ve tarayıcıda hesaplanan renklerle doğrulanır |
| İç bağ ağı | Her ürün sayfası en az bir gelen bağ alır; çıkmaz sokak bırakılmaz. `seo/routes.json` içindeki her `file` eşlemesi yönlendirmesiz HTTP 200 döndürür |
| Ağırlık ve hata | Sayfada kaynak hatası ve görünür konsol hatası yok. Ekran üstü içerik harici animasyon paketine bağlı değil |
| Teslim | Uygulama ve test sonrasında Graphify. Aynı son kaynak manifestiyle Claude ve Codex kararları ortak `artifacts/segika-anasayfa/review.md` dosyasında |

Yerel statik önizleme depo kökünden `python3 -m http.server 8765 --bind 127.0.0.1 --directory site`. Ana rota `http://127.0.0.1:8765/`. Test kanıtında tarayıcı, genişlik, tema, test tarihi ve çalıştırılan akış yazılır. Üretim yayını ayrı işlemdir.
