# Segika yeşil site incelemesi

Kapsam: Segika’nın 9 kök sayfası, 12 V2 sayfası, 5 önizleme klasöründeki 45 sayfa, ortak yeşil renk dosyası ve DESIGN.md. Önceki aşamada kurulan teklif ve kampanya akışları renk geçişinde regresyon kontrolünden geçti. Yerel klasör Git kullanmadığı için son sürüm SHA-256 manifestiyle tanımlanır.

## Sürüm ve kanıt

- [Başlangıç manifesti](baseline.sha256), [son kaynak manifesti](final-source.sha256), [104 dosyanın değişim listesi](changed-files.txt). Son manifest SHA-256 `7bd6b410e2434e02ea9a1a94b8767a10a4bce7211e5641752c2328cf12b86bb3`. 502 dosyanın hash’i doğrulandı. 66 HTML dosyası kapsamda.
- [Bütün sayfalar renk denetimi](color-coverage-qa.json) ve [tekrarlanabilir koşu](color-coverage-audit.cjs). 66 sayfa × 320 ve 1440 px, 132/132. Chrome’da ortak #1ED760 değeri ve görünür boyama kontrol edildi. Yatay taşma, yerel kaynak veya betik hatası görülmedi.
- [Kök ayrıntılı denetimi](root-colors-qa.json). Açık/koyu 36/36, 6 hedefli durum, axe ve kalan eski bordo renklerin denetimi. [Hizmetler örneği](root-colors-services-dark.jpg).
- [V2 ayrıntılı denetimi](v2-colors-qa.json). 24/24, fiyat seçici ve kampanya e-posta taslağı geçti. [Beş önizleme grubu](variant-colors-qa.json). 90/90, 5 kampanya akışı, Bordo klasöründe açık mod ve üç seçili axe kontrast taraması geçti.
- [Yerel iç içe 404](color-404-qa.json). HTTP 404 ve doğru ana sayfa yolu kök ve V2 için doğrulandı. Eski [kök site testleri](sitewide-qa-final.json) ve [ana sayfa işlevleri](browser-qa.json) önceki sürümün kanıtıdır.
- [Graphify yapısal dizini](../../graphify-out/graph.json), [rapor](../../graphify-out/GRAPH_REPORT.md), [güncelleme](graphify-update.log), [sorgu örneği](graph-query.txt). 573 düğüm, 858 kenar. CSS ve HTML tarayıcı renk matrisi ve doğrudan inceleme ile kontrol edildi.
- Orca yerel önizleme: http://127.0.0.1:8765/ ve http://127.0.0.1:8765/v2/. Haricî istekler renk matrisinde engellendi. Posta taslağı sentetik veriyle yakalandı. Gerçek e-posta gönderimi, fiziksel telefon ve üretim yayını bu incelemenin dışındadır.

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

## Claude

2026-11-30 · İNCELEME TAMAMLANAMADI. Orca oturumu 9e21abba-6e8b-46cc-ae06-c7f2105845f5 haftalık Claude kullanım kotası nedeniyle uygulamaya başlayamadı. Bu durum kaydı Codex tarafından Orca uyarısından aktarıldı.

## Codex

2026-11-30 · Tarihsel **ONAY** · `f622e2b2f12f2ec236610631f9d3e44effa1260977771d9e5b04dda6be4a902a`. Bu karar yalnız önceki ana sayfa kapsamı içindi. Ahmet’in bu işe özel yetkilendirmesiyle Codex kodu ve testleri üstlendi. Graphify yenilendikten sonra aynı son kaynağın tema kapsamı, form veri ve odak akışı, ortak kabuk dalı, 12 kaynak değişikliği ve yukarıdaki tarayıcı kanıtları incelendi. Kapsamda açık Codex bulgusu yok. Bağımsız Claude kararı bekliyor.


2026-11-30 · Tarihsel **ONAY** · `e65274adab8245764036d17a32e46e73ddb52d2d56b3937f631565bfe414a377`. Bu karar önceki 9 kök sayfa kapsamı içindi. Codex final kaynakları ve 25 dosyalık kapsamı Graphify güncellemesinden sonra inceledi. Site geneli tema, teklif ve mevcut kampanya rotaları, 404, mobil form ve menü etkileşimleri, 54 sayfa matrisi, 8 etkileşim ile ana sayfa ve kırılma noktası testleri doğrulandı. Kapsamda açık Codex bulgusu yok. Aynı son sürümde Claude onayı bekleniyor.


2026-11-30 · **ONAY** · `7bd6b410e2434e02ea9a1a94b8767a10a4bce7211e5641752c2328cf12b86bb3`. Codex ortak tokenları, kök/V2/önizleme CSS bağlarını, 404 renk ve rota sözleşmesini, 66 sayfalık kapsamı ve son tarayıcı kanıtını Graphify güncellemesinden sonra incelendiği sürümle eşleştirdi. Kapsamda açık Codex bulgusu yok. Claude’un bağımsız kararı bekleniyor.
