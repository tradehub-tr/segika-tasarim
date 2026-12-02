# Üretim geçiş notu · yönlendirme, robots ve XML

Durum 1 Aralık 2026. Bu not yerel kapsamı anlatır, canlı yayın kararı değildir.

## Kapsam

`seo/routes.json` 85 kanonik adres, 6 yönlendirme kaydı ve 8 medya adresi içerir. 85 kanonik adresin tamamı `file` alanıyla `site/` altındaki çıktıya eşlendi. Ortak menü ve alt bilgi `site/assets/js/layout.js` içindeki `READY` listesiyle yalnız hazır rotaları yerel yola çevirir.

`/sitemap.html` canlıda canonical ve robots etiketi taşımayan teknik bir XML Sitemap görünümüdür. Yeni HTML site haritası kendine işaret eden canonical ve açık `index, follow` kullanır. Bu karar envanterde `newCanonical` ve `newRobots` alanlarıyla kayıtlıdır. Kaynak alanları değiştirilmedi.

## Gerçek 301 için sunucu

Canlı site 1 Aralık 2026’da `server: LiteSpeed`, `x-powered-by: CyberPanel-OLS/2.5.1` başlıklarıyla yanıt veriyor. Beş yönlendirmenin 301 yanıtını WordPress üretiyor (`x-redirect-by: WordPress`). Statik siteye geçişte WordPress kalkınca bu yönlendirmeler de kalkar.

Depodaki yayın yolu GitHub Pages’tir (`.github/workflows/pages.yml`, `site/` klasörü). GitHub Pages yol bazlı 301/308 kuralı, `.htaccess`, `_redirects` veya özel yanıt başlığı desteklemez. Tek istisna dizin adresinin sonuna eğik çizgi ekleyen yerleşik 301’dir. `/segika-tasarim/program-ozellikleri/fiyatlandirma` isteği 1 Aralık 2026’da `/segika-tasarim/program-ozellikleri/fiyatlandirma/` adresine 301 döndü. Bu yüzden `/iletisim` → `/iletisim/` ve `/program-ozellikleri/sgk-entegrasyonu` → `.../sgk-entegrasyonu/` hedef dizin yayımlandığında Pages’te de 301 olur.

Üç `/hizmetler/...` → `/danismanlik/...` yönlendirmesi farklı bir yola gider. GitHub Pages bunu ancak HTML `meta refresh` veya JavaScript ile yapabilir. Bu bir HTTP 301 değildir ve envanterde 301 olarak sunulmamalıdır. Bu yüzden bu kaynak adresler için `site/` altında sayfa oluşturulmadı. Test, yönlendirme kaynaklarının sayfa olarak yayımlanmadığını ve hiçbir sayfanın bunlara canonical vermediğini doğrular.

Eski kişisel yazar adresi yerel ve Pages önizlemesinde Admin arşivine HTML yönlendirmesiyle gider. Bu geçiş sayfası `noindex` taşır. Üretimde aşağıdaki 301 kuralı uygulanabilir.

Gerçek 301 için seçenekler:

1. Mevcut OpenLiteSpeed/CyberPanel sunucusunda statik `site/` yayını ve sanal sunucu yeniden yazma kuralları. OLS, `.htaccess` içindeki `RewriteRule` satırlarını destekler. Kural değişikliğinden sonra sunucunun yeniden yüklenmesi gerekir.

   ```apache
   RewriteEngine On
   RewriteRule ^author/ahmet-seker/?$ /author/admin/ [R=301,L]
   RewriteRule ^hizmetler/insan-kaynaklari-yonetimi/?$ /danismanlik/insan-kaynaklari-yonetimi/ [R=301,L]
   RewriteRule ^hizmetler/is-ve-sosyal-guvenlik-hukuku-danismanligi/?$ /danismanlik/is-ve-sosyal-guvenlik-hukuku-danismanligi/ [R=301,L]
   RewriteRule ^hizmetler/personel-bulma-ve-ise-alim/?$ /danismanlik/personel-bulma-ve-ise-alim/ [R=301,L]
   ```

2. GitHub Pages önünde yönlendirme kuralı çalıştıran bir CDN veya kenar katmanı. Örnek olarak Cloudflare Redirect Rules verilebilir. Kurallar depoda değil, katmanın kendi yapılandırmasında tutulur.
3. `_redirects` dosyasını okuyan bir statik barındırma (Netlify, Cloudflare Pages). Bu, `pages.yml` yayın yolunun değişmesi demektir.

Seçim ve alan adı yönlendirmesi ayrı bir onay konusudur. Bu görevde sunucu, DNS veya yayın ayarı değiştirilmedi.

## robots.txt ve XML haritası

Canlı `robots.txt` WordPress tarafından üretilir ve `/sitemap_index.xml`, `/sitemap.xml`, `/sitemap.html` adreslerini bildirir. Canlı XML alt haritaları 64 adres içerir, arşiv ve sayfalama adresleri XML dışındadır.

XML ve robots üretim dosyaları, yayın alan adı ve eski XML adreslerinin yönlendirmeleriyle birlikte devreye alınır. Yerel doğrulama komutu:

```sh
node seo/yerel-xml.cjs            # varsayılan: artifacts/segika-ahmet-sayfalari/seo-yerel/
```

Çıktı `sitemap-yerel.xml`, `robots-taslak.txt` ve `seo-yerel-rapor.json` dosyalarından oluşur. XML taslağı canlı politikayı izler. Kaynakta XML’de olan ve `noindex` taşımayan eşlenmiş adresler girer, birleşik envanterde 85 adresten 65’i. Arşiv, yazar ve sayfalama rotaları dışarıda kalır.

## Geçişte açık kalanlar

- Üretim geçişinde XML haritası ve `robots.txt` yayın köküne alınmalı. `/sitemap_index.xml` için yeni haritaya 301 kurulmalı.
- OG görselleri `https://www.segika.com/assets/media/og/...` adresini gösterir. Bu dosyalar canlı WordPress’te yoktur. Paylaşım önizlemesi ancak `site/` üretim alan adında yayımlandıktan sonra çalışır. Pages önizlemesinde de üretim adresi kalır.
