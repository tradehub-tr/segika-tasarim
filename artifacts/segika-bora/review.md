# Bora · 22 rota taşıma kaydı

**Tarih** · 1 Aralık 2026 · **Kaynak** · canlı `segika.com` içeriği (hasat 1 Aralık 2026)
**Kapsam** · 3 bölüm hub'ı, 13 program özelliği, 6 konu arşivi. Tümü `seo/routes.json` içinde `file` ile eşlendi.

## 1. Üretilen dosyalar

| Dosya | Açıklama |
| --- | --- |
| `site/assets/css/bora-pages.css` | 19 bileşenlik kart dili. Tümü `body[data-bp]` altında, renkler yalnız `--sg-*` rollerinden. Yeni JS yok |
| `site/kimlik-bildirimi-programi/`, `site/iskur-bildirimi-programi/`, `site/sgk-araclari-ve-raporlar/` | Tip A bölüm hub'ları |
| `site/program-ozellikleri/` altında 12 yeni dizin | Tip B özellik sayfaları ve Tip B′ medya sayfası |
| `site/konu/` altında 6 dizin | Tip C sade yönlendirme arşivleri |

Değiştirilen ortak dosyalar: `seo/routes.json` (22 `file` eşlemesi), `tests/browser-audit.cjs` (dizin rotası desteği),
`site/hizmetler.html` (5 bağ eklendi), `site/404.html` (3 bağ eklendi).

## 1b. İkinci tur: şablon hissini kırma, derinlik ve yapışkan öğeler

İlk turda 22 sayfa aynı bölüm sırasını tekrarlıyordu (açılış → üçlü özet → eşit kartlar → aynı metrik
bandı → aynı kapanış). Sayfaların makine üretimi gibi okunmasının asıl nedeni efekt eksikliği değil bu
tekrardı. İkinci turda yapılanlar:

| Değişiklik | Gerekçe |
| --- | --- |
| **Bölüm sırası sayfaya göre farklılaştı** | 13 özellik sayfasının bölüm imzası artık birbirinden farklı; kimi raylı liste, kimi akış, kimi tabloyla ilerliyor |
| **Tekrar eden metrik bandı kaldırıldı** | Dört kartlık band yalnız 3 hub'da kaldı. Özellik sayfalarında yerine o sayfaya ait tekil bir rakam var: “10 gün” (uyarı eşiği), “50+” (yasal yükümlülük eşiği), “61 Bin+” (sicil) gibi. 5 sayfada rakam hiç kullanılmadı |
| **Yapışkan bölüm rayı** (`.bp-rail`) | 9 özellik sayfası ve 3 hub'da sol sütun bölüm boyunca yerinde kalır, kartlar yanından akar. Büyük rakam + başlık + kısa giriş taşır |
| **Yapışkan bölüm şeridi** (`.bp-jumpbar`) | Altı çapası olan pilot sayfada üst bilginin altına yapışır; mobilde yatay kayar |
| **Baş kart** (`.bp-card--lead`) | Izgaranın ilk kartı satırı kaplar ve iki kolona açılır; eşit kart tekdüzeliğini kırar |
| **Editoryal söz bandı** (`.bp-say`) | Kart yüzeyi olmadan tek bir ifade, büyük puntoda. 5 özellik sayfası ve 3 hub'da |
| **Yoğunluk farkı** | Üçlü ızgara ikiliden daha sıkı, arşiv kartları en sıkı düzende; tek tip kart boyutu kalktı |
| **Etiket gibi duran başlıklar değişti** | “Panelin sağladıkları” → “Birden çok şube varsa ne değişir?”, “Modülün üç özelliği” → “Hesaplama neyi kapsıyor?” gibi |
| **Kapanış başlıkları çeşitlendi** | “Sıradaki adım” yerine “Bununla birlikte / Devamı / Nereye bakmalı”; kapanış sorusu sayfaya özel. Buton metni “Teklif alın” olarak sabit kaldı |

**Derinlik (parallax).** Kaydırmaya bağlı CSS animasyonlarıyla kuruldu: açılış panosu metinden yavaş
akar, kartlar ve büyük rakamlar görüş alanına girerken kısa bir yükselme yapar. JavaScript, kaydırma
dinleyicisi ve dış kütüphane yok. Üç koruma var: `@supports (animation-timeline: view())`,
`prefers-reduced-motion: no-preference` ve yalnız `transform` animasyonu — opaklık değişmediği için
animasyon hiç çalışmasa da metin her an okunur.

Bu, DESIGN.md Bölüm 7'deki “geçiş kullanımı menü ve buton durumuyla sınırlı, 120–200 ms” kuralını
genişletir. Kaydırmaya bağlı animasyonun ilerlemesi süreye değil kaydırma konumuna bağlı olduğu için
iki kural çakışmaz; yeni kural aynı değişiklikte DESIGN.md Bölüm 7'ye işlendi.

**Tarayıcıda doğrulandı:** yapışkan şerit 68 px'de sabitleniyor, yapışkan ray 100 px'de sabitlenip
bölüm bitince bırakıyor, pano `transform` değeri kaydırmayla değişiyor (−7,7 px → −29,0 px) ve
hareket azaltma açıkken `transform: none` dönüyor.

Mobil CTA çubuğu **bilerek eklenmedi**: `base.css` içindeki mevcut `.sticky` bileşeninin JS kancası
yalnız kampanya formuna bağlı ve ortak kabuk dosyasına dokunmayı gerektiriyor; ayrıca en jenerik SaaS
kalıbı olduğu için şablon hissini azaltmak yerine artırırdı.

## 1c. Üçüncü tur: ana sayfanın kart sözleşmesine hizalama

`origin/main` birleştirildikten sonra ana sayfa yeni bir modül kartı dili getirdi (`home.css`
`.home-module`). Ürün sayfalarının kartları eski ölçülerde kalmıştı. Üçüncü turda kart dili ana
sayfanın sözleşmesine birebir hizalandı:

| Özellik | Ana sayfa (`.home-module`) | Ürün sayfaları (artık aynı) |
| --- | --- | --- |
| Köşe yarıçapı | 20 px | 20 px (`--bp-radius`) |
| Kart iç boşluğu | 24 px (telefonda 20 px) | 24 px / 20 px |
| Izgara aralığı | 14 px | 14 px |
| İkon çipi | 46 px, 14 px köşe, kenarlı | aynı |
| Mono etiket | sağ üstte, IBM Plex Mono .74 rem, büyük harf | aynı (`.bp-tag`) |
| Başlık | `600 clamp(1.3rem, 1.9vw, 1.6rem)/1.15`, `-.025em` | aynı |
| Metin | 1 rem/1.5, `max-width: 40ch` | aynı |
| Döküm şeridi | altta, kesik çizgili kenar, mono | aynı (`.bp-slip`) |
| Gidiş oku | 36 px yeşil daire, hover'da belirir | aynı (`.bp-go`) |
| Hover | kart 6 px yükselir, ikon döner ve dolar, şerit renk değiştirir | aynı |
| Tıklama alanı | başlık bağlantısı kartın tamamını kaplar | aynı |
| Bölüm ritmi | `clamp(2.5rem, 4.4vw, 4rem)` | aynı |
| Masaüstü yoğunluğu | satırda 3 kart | satırda 3 kart (≥1000 px) |

`IBM Plex Mono` 22 sayfanın yazı tipi bağlantısına eklendi. Gidiş oku ve kartı kaplayan tıklama
alanı **yalnız bağlantılı kartlarda** var; bilgi kartlarında (Emniyet/Jandarma zorunluluğu gibi)
yok — tıklanamayan bir karta ok koymak yanıltıcı olurdu.

**Döküm şeridinde uydurma rakam yok.** Ana sayfa şeritte temsilî tutarlar gösterip altına
"Kartlardaki çıktılar temsilidir" notu düşüyor. Ürün sayfalarında bunun yerine doğrulanabilir
değerler kullanıldı: çıktı biçimi (`PDF · Excel`), kapsam (`11 modül`) ya da mevzuat dayanağı
(`5510 · tüm kodlar`). Böylece aynı görsel imza, not gerektirmeden korunuyor.

Izgara paritesi üç kırılımda da doğrulandı (1440 / 840 / 390 px): son satırda tek kart kalırsa
satırı kaplar ve metni genişler, iki kartlık ızgara üçüncü kolonu boş bırakmaz.

## 1d. Tanıtım videolarının depoya alınması

Yedi `.webm` tanıtım videosu `site/assets/media/video/` altına alındı ve sayfaya gömülü oynatıcı
olarak eklendi (önceki kararda canlı adrese bağlanıyorlardı).

| Video | Süre | Boyut |
| --- | --- | --- |
| SGK Otomasyon Programı | 1:58 | 15,4 MB |
| Otomatik Sağlık Raporu Onaylama | 0:50 | 5,9 MB |
| Otomatik İş Kazası Bildirimi | 0:39 | 2,9 MB |
| Otomatik Kimlik Bildirimi | 0:45 | 5,0 MB |
| Otomatik İşkur İşgücü Çizelgesi Bildirimi | 0:38 | 1,9 MB |
| MYK Analizi ve Takibi | 0:58 | 5,2 MB |
| Deneme Süresi ve İş Güvencesi Takibi | 0:55 | 6,3 MB |

Toplam 43 MB video + 0,3 MB poster. Depo boyutunu kalıcı olarak artırır.

- Poster kareleri `ffmpeg` ile üretildi. Sabit bir zaman noktası yerine altı aday kare denenip
  en çok detay içeren seçildi; %35 noktası birkaç videoda boş geçiş karesine denk geliyordu.
- Oynatıcı `controls preload="none"` ile çalışır: tıklanana kadar video verisi indirilmez.
  Otomatik oynatma ve döngü yok.
- Döküm şeridinde gerçek süre yazar; kart anatomisi diğer kartlarla aynı.
- Broşür PDF'i sağlanmadığı için o kart canlı adrese bağlanmaya devam ediyor.

**Yayın öncesi yapılması gereken:** videolarda konuşma sesi var. WCAG 1.2.2 gereği her video için
Türkçe `.vtt` altyazı dosyası hazırlanıp `<track kind="captions" srclang="tr" default>` olarak
eklenmelidir. Denetim bu durumu `video-caption` kuralıyla **"inceleme gerektirir"** olarak
işaretliyor (6 ölçümde) — bu bir ihlal değil, CI'yi düşürmüyor. Ayrıntı `assets/media/video/KAYNAK.txt`.

## 1e. Veri görselleştirme

Sayfalar "çok sade" bulundu. Ana sayfadaki rapor panosunun (`home-tools.js`, ECharts) dili altı
ürün sayfasına taşındı.

| Sayfa | Grafik |
| --- | --- |
| İnsan Kaynakları Raporları | Yaş dağılımı halka grafiği + aylık işe alım/ayrılma sütun grafiği |
| İşkur İşgücü Çizelgesi | Aylık işe giriş, cinsiyet kırılımlı yığılmış sütun |
| SGK İşe Giriş Çıkış Listesi | Aylık giriş ve çıkış, gruplanmış sütun |
| Çalışan Maaş Hesaplama | Brüt ücretin net/SGK/vergi dağılımı, yığılmış sütun |
| Çalışan Tazminat Hesaplama | Hizmet süresine göre kıdem/ihbar/izin bileşimi, yığılmış sütun |
| MYK Analizi ve Takibi | Belge durumu halka grafiği |

**Veri JavaScript'te tutulmuyor.** Her grafiğin kaynağı sayfadaki gerçek `<table>`'dır; `bora-charts.js`
tabloyu okuyup üstüne grafiği çizer. Tablo HTML'de `<details open>` olarak gelir, grafik çizilince
JS onu katlar. Böylece JavaScript çalışmasa da, ECharts yüklenemese de veri eksiksiz okunabilir
(DESIGN.md Bölüm 7). Grafik kutusu `role="img"` ve açıklayıcı `aria-label` taşır.

Ana sayfayla aynı sözleşme: yerel ECharts (`assets/vendor/echarts/`), SVG renderer, renkler `--sg-*`
değişkenlerinden okunur, tema değişince yeniden çizilir, kütüphane yalnız bölüm ekrana yaklaşınca
yüklenir, `prefers-reduced-motion` açıkken animasyon kapalı.

Tüm grafik verileri temsilidir ve her grafiğin başlığında mono `TEMSİLİ VERİ` etiketi vardır.

Üretim sırasında iki hata bulunup düzeltildi:
- `echarts.init()` kapsayıcı `display:none` iken çağrıldığı için grafikler 0×0 ölçülüp boş çiziliyordu;
  `has-chart` sınıfı artık init'ten önce ekleniyor.
- Kategorik dördüncü renk `--sg-accent` idi; o da yeşil olduğu için halka grafikte birinci dilimin
  yanına düşünce ayırt edilemiyordu. Dördüncü renk derin teal (`#2f6f8f`) yapıldı.
- Y ekseni sayıları İngilizce biçimdeydi (`60,000`), `tr-TR` biçimine çevrildi.

## 1f. Açılış görseli: döküm kâğıdı

Ürün sayfalarının açılışındaki koyu liste panosu (`.bp-board`), ana sayfanın imza bileşeniyle
değiştirildi: **döküm kâğıdı** (`.bp-print`). Açık kâğıt yüzey, delikli kenar, kesik çizgili başlık,
zebra şeritli satırlar, mono yazı, yeşil çerçeveli damgalar ve kalın çizgiyle ayrılmış toplam satırı.
Ölçüler ve renkler `home.css` içindeki `.home-print` ile birebir aynıdır.

İki bilinçli fark:
- **Basım animasyonu yok.** Ana sayfada satırlar yazıcıdan çıkar gibi basılır; ürün sayfalarında
  döküm ilk boyamadan itibaren tamamıyla görünür. Açılış görselinin tek işi bağlamı anlatmak.
- **Zebra şerit satır başına veriliyor.** Ana sayfa sabit yükseklikli bir degrade kullanıyor;
  320 pikselde satırlar iki satıra taşınca degrade hizasını kaybediyordu. `li:nth-child(odd)`
  ile şerit her genişlikte satırla hizalı kalıyor.

Her sayfanın dökümü o sayfanın işini anlatır: kimlik bildiriminde Emniyet/Jandarma bildirimleri,
tahakkuk sayfasında kanun kodlarına göre tutarlar, maaş sayfasında brütten nete kesinti kalemleri,
MYK sayfasında belge durumu. Tutar taşıyan satırlar sağda rakam, diğerleri damga gösterir.
Tüm sayfaların başlığında `TEMSİLİ` yazar.

## 1g. Sistem geneli erişilebilirlik ve tasarım denetimi

34 rota, iki tema, 320/390/1440 px. Proje denetimine ek olarak dört bağımsız geçiş yapıldı.

**Geçiş 1 · WCAG 2.2 kural taraması** — axe-core 4.13, `wcag2a/2aa/21a/21aa/22aa/best-practice`
etiketleriyle, 136 ölçüm. **0 ihlal.** "İnceleme gerektirir" çıkanların tamamı mevcut sayfalarda:
`aria-valid-attr-value` (ortak `.dd-btn` combobox, 5 rota), `aria-prohibited-attr`
(fiyatlandırmada `<span aria-label>` — rolsüz generic öğede `aria-label` yasak, gerçek bulgu),
`th-has-data-cells` (fiyatlandırma tablosu), `video-caption` (tanıtım sayfası, belgelenmiş).

**Geçiş 2 · Klavye ve odak** — WCAG 2.2'nin otomatik test edilemeyen maddeleri elle kodlandı.
İlk tur üç şüphe üretti, üçü de doğrulamada **testin yanlış alarmı** çıktı:
- *2.4.11 Odak örtülmesi:* skip link sabit üst bilginin altında görünüyordu. `elementFromPoint`
  ile ölçüldüğünde z-index 200 ile üstte çizildiği doğrulandı. Sorun yok.
- *Odak göstergesi yok:* kart bağlantılarında `outline: none`. Halka ata öğede:
  `.bp-card:has(a:focus-visible)` 2 px `--sg-focus` veriyor, eşleşme doğrulandı. Sorun yok.
- *2.5.8 Hedef boyutu:* kart bağlantıları 21–22 px ölçüldü. Gerçek tıklama alanı `h3 a::after`
  ile tüm kart: 388×238 ile 1192×285 arası. Beş noktadan isabet testiyle doğrulandı. Sorun yok.

**Geçiş 3 · Kontrast** — 72 ölçüm, iki tema. Tüm ürün sayfası bileşenleri eşiği geçti; en düşük
değerler 5,17–5,59 (gerekli 4,5). Döküm kâğıdının kendi paleti her iki temada sabit açık kâğıt
olduğu için ayrıca doğrudan hesaplandı: ana metin 14,83/13,24 · yardımcı metin 6,26/5,59 ·
damga 6,17/5,51 (kâğıt/şerit zeminine karşı). Hepsi geçiyor.

**Geçiş 4 · Yeniden akış ve metin aralığı** — 1.4.10 testinde **gerçek bir hata bulundu ve
düzeltildi** (aşağıda). 1.4.12 metin aralığı testinde ürün sayfalarında içerik kaybı yok.

### Bu denetimde bulunup düzeltilen hata

`.bp-charts` ızgarası `minmax(0, 1fr)` taşımıyordu. Izgara hücresinin varsayılan `min-width`
değeri `auto` olduğu için, geniş tablo içeren grafik kutusu 320 pikselde içeriğinin minimum
genişliğine (614 px) açılıyordu. `body { overflow-x: clip }` sayfayı kaydırmadığı için bu
**sessiz bir içerik kaybıydı**: kutunun sağ tarafı kırpılıyor ve hiçbir şekilde ulaşılamıyordu.
`grid-template-columns: minmax(0, 1fr)` ve `.bp-chart { min-width: 0 }` ile düzeltildi;
320 ve 390 pikselde altı grafikli sayfa yeniden ölçüldü, kutular artık görünüm alanına sığıyor,
geniş tablolar kendi kapsayıcılarında kayıyor.

**Proje denetimi bu hatayı neden yakalamadı:** `tests/browser-audit.cjs` taşma kontrolü yalnız
`main :is(h1,h2,h3,p,a,button,input,select,article,.fcard)` seçicisine bakıyor. Taşan öğe bir
`<figure>` olduğu için listeye girmiyordu. Seçicinin kapsayıcı öğeleri de içerecek biçimde
genişletilmesi önerilir; bu değişiklik ortak test dosyasını etkilediği ve başka sayfalarda
mevcut bulgular yüzeye çıkabileceği için uygulanmadı, öneri olarak bırakıldı.

### Tasarım dili tutarlılığı

Çalışma zamanında ana sayfa bileşenleriyle karşılaştırıldı — kart, ikon çipi, mono etiket ve
bölüm başlığı **birebir aynı** hesaplanmış değerleri üretiyor (20 px köşe, 24px/24px/0 iç boşluk,
46 px çip, 14 px çip köşesi, IBM Plex Mono 11,84 px / 0,71 px harf aralığı, H2 41,6 px Red Hat
Display −1,456 px). `bora-pages.css` içindeki dokuz sabit rengin tamamı `home.css`'te de bulunan
döküm kâğıdı paletidir; kaçak renk yok. Birincil CTA 38 örnekte de "Teklif alın"; iletişim
mekanizması 22 sayfanın tamamında aynı konumda (3.2.6).

### Mevcut sayfalarda görülen, bu işin dışındaki bulgular

| Bulgu | Yer | Not |
| --- | --- | --- |
| Hesaplayıcı radyo düğmeleri 13×13 px | `/` | WCAG 2.2 · 2.5.8 (24×24 gerekir) |
| İki CTA butonu 320 px'de 7'şer piksel kırpılıyor | `/landing.html` | `.close-cta` `overflow: hidden` |
| `<span aria-label>` rolsüz generic öğede | `/program-ozellikleri/fiyatlandirma/` | ARIA'da yasak |
| Kâğıt yüzey açık temada sayfa zeminiyle 1,02 kontrast | ana sayfa ve ürün sayfaları | Sınır çizgisi ve delikler ayırıyor; ihlal değil, gözlem |
| Aynı dokuz döküm rengi iki CSS dosyasında tekrarlıyor | `home.css` + `bora-pages.css` | `palette.css`'e token olarak taşınması önerilir |

## 2. Kabul denetimi

`SEGIKA_QA_OUTPUT=… npm run audit --silent -- --label=bora`, yerel önizleme `127.0.0.1:8765`.

```
browserCases 210 · layoutFailures 0 · unexpectedModes 0 · missingGreenBrand 0
casesWithPageErrors 0 · casesWithMissingHashTargets 0 · casesWithAxeViolations 0
interactionsPassed 12 · interactionsFailed 0
```

Yukarıdaki sonuç `origin/main` birleştirildikten **sonra** alınmıştır. Ahmet'in dalı ortak kabuğu
değiştirdiği için (`palette.css`, `theme.css`, `layout.js`, header tam genişlik) birleşme sonrası
şu bağımlılıklar ayrıca doğrulandı: `layout.js` içindeki `data-icon` genişleticisi, `#header-slot`
ve `#footer-slot` enjeksiyonu, ve `bora-pages.css`'in kullandığı 14 `--sg-*` tokenının tamamı.
Akış kontrolü sayısı 10'dan 12'ye çıktı; main'in eklediği menü ve açılış akışı kontrolleri de geçiyor.

Kapsam: 35 rota × {koyu, açık} × {320, 390, 1440} px, `reducedMotion: reduce`, dış istekler engelli.
SEO rota envanteri kontrolü 24 eşlenmiş rotanın yönlendirmesiz HTTP 200 döndüğünü, `canonical` = `og:url` =
envanter değeri olduğunu, `noindex` bulunmadığını ve `main h1` sayısının tam 1 olduğunu doğruladı.

Ek olarak iç bağ ağı taranarak Bora'nın 22 rotasının her birinin en az bir gelen bağ aldığı doğrulandı
(en düşük 1, en yüksek 11). Çıkmaz sokak yok.

## 3. Onaya sunulan ortak dosya değişikliği · `assets/js/layout.js`

`products` dizisi şu an tüm modülleri `hizmetler.html#<çapa>` adresine gönderiyor. Üç bölüm hub'ı yayına
girdiğine göre menü ve footer bu rotalara yönlenebilir. **Uygulanmadı** — `layout.js` ortak kabuk
sorumlusunun dosyası (DESIGN.md Bölüm 8). Önerilen varyant:

```js
const products = [
  ["calc",  "SGK Teşvik Programı",      "...", "hizmetler.html#tesvik"],            // değişmedi (Ali)
  ["heart", "SGK Vizite",               "...", "hizmetler.html#vizite"],            // değişmedi (Ali)
  ["id",    "Kimlik Bildirimi",         "...", "kimlik-bildirimi-programi/"],       // yeni hub
  ["brief", "İŞKUR Bildirimi",          "...", "iskur-bildirimi-programi/"],        // yeni hub
  ["chart", "SGK Araçları ve Raporlar", "...", "sgk-araclari-ve-raporlar/"],        // yeni hub
  ["users", "İK Araçları ve MYK",       "...", "sgk-araclari-ve-raporlar/#ik-araclari"],
];
```

`sitePath()` göreli yolu kendi hesapladığı için alt klasör sayfalarında da doğru çözülür. Değişiklik
işlenirse ana sayfa ve en az bir kök iç sayfayla doğrulanmalıdır.

## 4. Ali'nin rotaları taşındığında göreli yola çevrilecek 4 bağ

Konu arşivleri, henüz taşınmamış sayfalara mutlak canlı adresle bağlanıyor. Bu sayfalar `site/` altına
geldiğinde `scratchpad/gen-konu.py` içindeki `LIVE` ön eki `PO` ile değiştirilerek yeniden üretilmelidir.

| Hedef | Geçen arşiv |
| --- | --- |
| `https://www.segika.com/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/` | `/konu/sgk-otomasyon/` |
| `https://www.segika.com/program-ozellikleri/sgk-entegrasyonu/` | `/konu/raporlar/`, `/konu/insan-kaynaklari-araclari/` |
| `https://www.segika.com/program-ozellikleri/sgk-saglik-raporu-takibi/` | `/konu/raporlar/` |
| `https://www.segika.com/program-ozellikleri/sgk-tesvik-raporlari/` | `/konu/raporlar/` |

## 5. Canlı sitede bulunan ve taşınmayan içerik hataları

| Hata | Canlı konum | Yapılan |
| --- | --- | --- |
| Metrik bandı Kimlik metriklerini gösteriyor ("5 Bin Sicil **Kimlik Bildirimi**") | `/iskur-bildirimi-programi/` | Taşınmadı; İŞKUR hub'ında metrik bandı yok |
| MYK Analizi için Deneme sayfasının açıklaması basılmış | `/konu/myk-belge-sorgulama/`, `/konu/sgk-otomasyon/` | Doğru açıklama kullanıldı |
| Aynı cümle iki kez tekrarlanmış | `/program-ozellikleri/deneme-ve-is-guvencesi-takibi/` | Tek kez taşındı |
| "Eminiyet" → Emniyet · "gib." → gibi · "şe başlangıç" → işe başlangıç · "emanette kalıyor.." → tek nokta | muhtelif | Düzeltildi |
| 7 modül sayfasına hiçbir hub'dan bağ gelmiyor | canlı `/sgk-araclari-ve-raporlar/` | Yeni hub 11 çocuğunun tamamını sahipleniyor |

## 6. DESIGN.md gereği nötrlenen 12 ifade

| Canlı ifade | Yeni karşılık |
| --- | --- |
| "hata riskini sıfırlar" | "manuel bildirim süreçlerini ortadan kaldırır" |
| "hatasız gerçekleşiyor" | "SGK verisinden otomatik oluşur" |
| "Otomatik ve Hatasız" (başlık) | "Otomatik işgücü raporlaması" |
| "eksiksiz ve hatasız çizelge dosyaları" | "İŞKUR'un istediği biçimde çizelge dosyaları" |
| "eksiksiz, hatasız ve kullanıcı müdahalesi olmadan" | "kullanıcı müdahalesi olmadan" |
| "eksiksiz şekilde raporlayın" | "tek panelden raporlayın" |
| "Hukuki mevzuatlara %100 uyumlu" | "güncel mevzuat parametreleriyle çalışan" |
| "uyumluluğu garanti altına alarak" | "yasal takibi kolaylaştırarak" |
| "yasal uyumu hem de operasyonel hızı garantiler" | "yasal takibi ve operasyonel hızı destekler" |
| "doğru ve şeffaf ödeme garantisi" | "ayrıntılı ve paylaşılabilir maaş tablosu" |
| "Hiçbir detay gözden kaçmaz" | "Tüm borçlu siciller tek listede" |
| "hatasız teşvik hesaplamanızı sağladığı gibi" | "teşvik hesaplamasının yanında" |

## 7. İçerik sorumlusu onayı bekleyen sayısal iddialar

Canlıda yayında oldukları için taşındılar; dipnot birebir korundu. Canlı sayfalardaki "61B+ / 20B+"
yazımı, B harfinin milyar olarak okunmaması için "61 Bin+ / 20 Bin+" biçimine çevrildi.

| İddia | Geçtiği sayfa |
| --- | --- |
| 360 Milyon+ teşvik / ay | 12 özellik sayfası (dipnotlu: yalnız 6111, 3294, 2828 toplamı) |
| 1,7 Milyon+ çalışan / ay | 12 özellik sayfası + SGK Araçları hub'ı |
| 61 Bin+ sicil / ay | aynı |
| 20 Bin+ firma / ay | aynı |
| 21 Bin+ sicil iş kazası takibi / ay | SGK Araçları hub'ı |
| 5 Bin+ sicil, 6 Bin+ personel kimlik bildirimi / ay | Kimlik hub'ı |

## 8. Bu işin dışında kalan, önceden var olan iki bulgu

1. **Header logosu 44 px hedef tabanının altında.** `/`, `/program-ozellikleri/fiyatlandirma/` ve
   `/hizmetler.html` sayfalarında ölçülen değer **95 × 26 px**. Kaynağı `assets/css/base.css:50`
   (`.logo`, `min-height` yok). Ortak kabuk sorumlusunun dosyası olduğu için dokunulmadı.
2. **Paylaşılan OG görselinin alt metni "…teşvikleriniz eksiksiz" içeriyor.** Fiyatlandırma sayfasından
   birebir devralındı; görselin kendi metni olduğu için sapma yaratmamak adına değiştirilmedi. Görselle
   birlikte ele alınması gereken ayrı bir iş.

## 9. Medya kararı

Tanıtım sayfasındaki 1 PDF broşür ve 7 `.webm` video depoya indirilmedi; kartlarda canlı
`segika.com/wp-content` adresine bağlanıyor ve "segika.com üzerinde açılır" notu taşıyor. Gömülü
oynatıcı ve otomatik oynatma yok. Dosyalar depoya alınmak istenirse `site/assets/media/` altına
indirilip kart `href`'leri göreli yola çevrilir.
