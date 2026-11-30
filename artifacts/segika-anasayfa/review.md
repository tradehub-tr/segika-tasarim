# Segika tek site ve yeşil tasarım incelemesi

Kapsam: `site/` altındaki tek yeşil Segika tasarımı, 12 HTML sayfası, ayrılmış CSS/JS/medya/bağımlılıklar, yasal içeriğin tek kaynağı ve tasarım rehberi.

## Sürüm ve kanıt

- [Son kaynak manifesti](final-source.sha256). SHA-256 `dfc25fe1074f2498950df48d1367381249e5f700bb49be1c6379b33cd271565e`. 79 kaynak dosyası. [Önceki mimari ve renk denetimi](https://github.com/tradehub-tr/segika-tasarim/blob/b5394f45d8c68547dcc38f930b813734d1d7422c/artifacts/segika-anasayfa/review.md) tarihsel kayıttır.
- [Tarayıcı kanıtı](sitewide-qa-current.json) ve [test betiği](../../tests/browser-audit.cjs). 12 sayfa × 320, 390 ve 1440 px × iki tema, 72/72. Axe, yerel istek, betik, bağlantı hedefi ve yatay taşma hatası yok. 9 etkileşim geçti. Hukuki sayfalar ve açılır pencerelerin aynı metni kullanması, fiyat seçici, mobil menü, teklif yönlendirmesi, sabit kontrol ve dört sentetik form doğrulandı.
- CSS içindeki 25 yerel varlık başvurusu, kaynak SHA-256’ları ve JavaScript sözdizimi doğrulandı. Graphify son testlerden sonra yerelde yenilendi. `graphify-out/graph.json`, `graphify-out/GRAPH_REPORT.md` ve `/tmp/segika-clean-graph-query.txt` inceleme kanıtı. 88 düğüm, 118 kenar.
- GitHub Pages proje adresi ve üretim bağlamı 404 testinde simüle edildi. Gerçek e-posta ve fiziksel cihaz testi bu kapsamın dışındadır.

## Bulgular ve düzeltmeler

- SEG-HOME-01 · Orta · İlk açık tema alt bilgi yazısında 2.67:1 kontrast. `assets/home.css` telif satırı ortak okunabilir metin rengine geçirildi. Son yeşil açık/koyu axe taramalarında aynı öğe ihlalsiz.
- SEG-HOME-02 · Orta · Ortak özel seçim denetimi ana sayfa formundaki yerel select alanlarını da dönüştürüyordu. `assets/layout.js` ana sayfa teklif formunu kapsam dışı alıyor. İki yerel seçim, klavye ve sentetik gönderim doğrulandı.
- SEG-HOME-03 · Orta · Hata metninin gizli halde de aria-describedby üzerinden okunma olasılığı. `assets/home.js` açıklama ilişkisini sadece hatada oluşturuyor. Tarayıcı testi boş, bozuk ve düzeltilmiş alanın özniteliklerini doğruladı.
- SEG-HOME-04 · Orta · Ortak çerez stilinde yüksek CSS özgüllüğü eski bordoyu ve koyu yüzeyde eski açıklama rengini koruyordu. `assets/theme-green.css` iki penceredeki buton, ikon, metin ve yüzey renklerini kapsıyor. Tarayıcıda hesaplanan renkler ile iki temada ilk ziyaret ve açık tercih penceresi için axe yeniden sınandı.

- SEG-SITE-01 · Orta · 390 px’de Landing iletişim düğmesi telefon girdisinin kenarına taşıyordu. `assets/theme-green.css` mobilde form görünürken düğmeyi gizliyor ve gizli sabit şeridi klavye sırasından çıkarıyor. Son site testinde form üzerinde gizlenme ve form dışına çıkınca görünme geçti.
- SEG-SITE-02 · Orta · Eski Hizmetler renklerinde masaüstü ve küçük açık tema kontrast bulguları vardı. `assets/green-pages.css` sahne, form, fiyat ve makale yüzeylerini ayrı okuma çiftlerine bağladı. Son 54 durumda axe ihlali yok.
- SEG-SITE-03 · Düşük · Sürekli dönen Hizmetler logoları ve Landing logo bandı. `assets/layout.js`, `assets/green-pages.css` ve `hizmetler.html` yeşil sitede tüm mevcut entegrasyonları sabit gösteriyor. Ürün sekmeleri ve fiyat seçici işlevleri tarayıcıda doğrulandı.

- SEG-COLORS-01 · Kapsam eksiği · İlk genişletme 9 kök rotayla sınırlıydı. Kullanıcının düzeltmesiyle 12 V2 ve 45 önizleme sayfası `assets/green-palette.css` ortak kaynağına bağlandı. 132/132 renk matrisiyle kapatıldı.
- SEG-COLORS-02 · Orta · Kök fiyat ve tablo başlıklarında eski renk ile bazı dekoratif ikonlarda farklı palet kalmıştı. `assets/green-pages.css` marka vurgularını yeşile, uyarıyı semantik durum rengine bağladı. Kök 36/36 axe taraması ve hedefli renk/partner logosu kontrolleriyle kapatıldı.
- SEG-COLORS-03 · Orta · V2 bağlamına özel 404 eski marka tonunda kalmıştı. `404.html` ortak paleti kullanıyor, içerik ve dönüş bağlantıları ilgili siteyi gösteriyor. HTTP 404 ve hesaplanan yeşil düğme kök ve V2 derin yollarında test edildi.

- SEG-STRUCT-01 · Orta · CSS içe aktarmasının yeni klasör düzeninde bazı erişilebilirlik taramalarında ek 404 isteği oluşturduğu görüldü. Palet bağlantısı 12 sayfada açıkça tanımlandı. Son 72 tarayıcı durumunda yerel HTTP hatası yok.
- SEG-STRUCT-02 · Orta · Mevcut yasal alt başlıklar tam sayfa içinde seviye atlıyordu. Yasal bölüme erişilebilir bir bölüm başlığı eklendi. Son 18 yasal sayfa/tema/genişlik durumunda axe ihlali yok.

## Claude

2026-11-30 · İNCELEME TAMAMLANAMADI. Orca oturumu 9e21abba-6e8b-46cc-ae06-c7f2105845f5 haftalık Claude kullanım kotası nedeniyle uygulamaya başlayamadı. Bu durum kaydı Codex tarafından Orca uyarısından aktarıldı.

## Codex

2026-11-30 · Tarihsel **ONAY** · `f622e2b2f12f2ec236610631f9d3e44effa1260977771d9e5b04dda6be4a902a`. Bu karar yalnız önceki ana sayfa kapsamı içindi. Ahmet’in bu işe özel yetkilendirmesiyle Codex kodu ve testleri üstlendi. Graphify yenilendikten sonra aynı son kaynağın tema kapsamı, form veri ve odak akışı, ortak kabuk dalı, 12 kaynak değişikliği ve yukarıdaki tarayıcı kanıtları incelendi. Kapsamda açık Codex bulgusu yok. Bağımsız Claude kararı bekliyor.


2026-11-30 · Tarihsel **ONAY** · `e65274adab8245764036d17a32e46e73ddb52d2d56b3937f631565bfe414a377`. Bu karar önceki 9 kök sayfa kapsamı içindi. Codex final kaynakları ve 25 dosyalık kapsamı Graphify güncellemesinden sonra inceledi. Site geneli tema, teklif ve mevcut kampanya rotaları, 404, mobil form ve menü etkileşimleri, 54 sayfa matrisi, 8 etkileşim ile ana sayfa ve kırılma noktası testleri doğrulandı. Kapsamda açık Codex bulgusu yok. Aynı son sürümde Claude onayı bekleniyor.


2026-11-30 · Tarihsel **ONAY** · `7bd6b410e2434e02ea9a1a94b8767a10a4bce7211e5641752c2328cf12b86bb3`. Önceki 66 sayfalık paylaşım. Codex ortak tokenları, kök/V2/önizleme CSS bağlarını, 404 renk ve rota sözleşmesini, 66 sayfalık kapsamı ve son tarayıcı kanıtını Graphify güncellemesinden sonra incelendiği sürümle eşleştirdi. Kapsamda açık Codex bulgusu yok. Claude’un bağımsız kararı bekleniyor.


2026-11-30 · **ONAY** · `dfc25fe1074f2498950df48d1367381249e5f700bb49be1c6379b33cd271565e`. Codex, Graphify yenilemesi sonrası tek site sayfalarını, klasör ayrımını, ortak hukuki içerik akışını ve son tarayıcı kanıtlarını aynı sürümde inceledi. Kapsamda açık Codex bulgusu yok. Claude bağımsız kararı bekliyor.
