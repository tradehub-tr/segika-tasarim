# Segika SEO rota altyapısı ve fiyatlandırma pilotu

30 Kasım 2026 tarihli canlı harita, 1 Aralık 2026 tarihli uygulamanın kaynağı. Baz commit `6c21f20`. İncelenen son sürümün 18 dosya SHA-256 özeti [source.sha256](source.sha256) dosyasında.

## Kapsam

- `seo/routes.json` içinde 86 HTML adresi, 65 kaynak XML üyesi, 5 tek adımlı yönlendirme ve 8 belge/video adresi.
- `/` ve `/program-ozellikleri/fiyatlandirma/` için dosya eşlemeleri. Paket seçici ve karşılaştırma tablosu canlıdaki fiyat URL’sine taşındı. Fiyat CTA’ları yeni sayfaya, teklif CTA’ları ana sayfadaki forma bağlandı.
- Ortak menü, alt bilgi, çerez bileşeni ve yasal metin penceresi site kökünü betiğin adresinden çözüyor. 404 sayfası, normal ve alt dizin önizlemelerinde aynı fiyat rotasını gösteriyor.
- Diğer 84 HTML adresinin, 5 yönlendirmenin ve 8 medya dosyasının yayın karşılığı sonraki aşamalarda hazırlanacak. Kurumsal fiyat CTA’sı ayrı iletişim sayfası hazır olana kadar mevcut iletişim bölümüne bağlı. Erişilebilirlik denetimi önceki axe-core sürümüyle devam ediyor. Fiyat sekmesinin mobil görünen etiketiyle ilgili 4.14.1 bulgusu README’de kayıtlı.

## Doğrulama

- Kaynak HTML ve JSON arasında 86 sayfa yolu, 5 yönlendirme çifti ve 8 medya yolu bire bir eşleşti.
- Son yerel Playwright koşusunda 78/78 ekran ve 10/10 etkileşim geçti. Kapsam, üç genişlikte iki tema, yerel HTTP ve JS hataları, axe, mobil menüden fiyat sayfasına geçiş, fiyat kademeleri ve teklif formuna varış.
- JavaScript kapalıyken iki eşlenen rotada yönlendirmesiz 200, tek H1, beklenen canonical ve Open Graph URL’si doğrulandı.
- Alt dizin önizlemesinde fiyat sayfası 200 döndü. Ana sayfa, teklif ve çerez varlıklarının alt dizin kökünü kullandığı doğrulandı.
- 404 fiyat bağlantısı kök ve alt dizin yollarında simüle edildi. 5 canlı yönlendirme için kaynak ve hedef kaydı doğrulandı. HTTP davranışı, yayın sunucusu seçildiğinde sınanacak.
- `git diff --check`, JavaScript sözdizimi ve 18 dosyalık manifest doğrulaması geçti.
- `graphify update .` son kodla 158 düğüm ve 195 kenar üretti. Yerel grafik `graphify-out/graph.json`, rapor `graphify-out/GRAPH_REPORT.md`. Rota kaydı, HTML meta alanları ve tarayıcı testleri doğrudan kaynaklardan incelendi.

## Codex

1 Aralık 2026 · [Son manifest](source.sha256) · **ONAY**. Rota kaydı, fiyat pilotu, ortak bağlantılar ve geriye dönük önizleme davranışı kaynak ve testle incelendi. Bu aşamada açık bulgu yok.

## Claude

Ahmet’in aynı çalışma dizisindeki son görevlendirme talimatı uyarınca bu aşama Codex tarafından yürütüldü.
