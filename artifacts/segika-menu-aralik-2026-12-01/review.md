# Segika menülerinde boşluk ve hizalama

1 Aralık 2026. Kapsam üst menünün masaüstü panelleri ve mobil regresyon. İlgisiz mevcut çalışma ağacı değişiklikleri kapsam dışında.

## Claude

İnceleyici: Claude (Opus 5.5), uygulayıcı ve kendi incelemesi. Tarih: 2026-12-01 16:30 +0300.
İncelenen sürüm: `site/assets/css/theme.css` sha256 `1a9c5ce9cc0d29b4e61a2277829841aa63e88b1a2d6a543e6e577d32234cbb0a` (görev öncesi `baf82377…f717`), `site/assets/js/layout.js` `f72e02cf…51e4` (değişmedi). Manifest: `claude-sha256.txt`. Diff: `claude-theme.diff`.

### Kök neden (doğrulandı)
- `.mm-panel ul { padding: 0 }` özgüllüğü (0,1,1), `.mm-strip` ve `.mm-solo` (0,1,0) iç boşluğunu ezdi. Önce ölçüm: hesaplanan `padding: 0px`; Danışmanlık ikonları panel kenarına 6 px, Rehber/Program şerit satırlarının alt boşluğu 0 px (`claude-geometri-once.json`).

### Değişiklik (yalnız theme.css, 3 kural)
- C1 `.mm-panel ul` → `.mm-panel :where(ul)`: reset aynı kalır, özgüllük (0,1,0) olur; sonra gelen `.mm-strip`/`.mm-solo` padding'i geçerli olur. `.mm-sub` listeleri yine 0 padding.
- C2 `.mm-solo` padding 10 → 12 px, `.mm-strip` padding `10px 14px` → `12px`: dış iç boşluk 12 px; ikon sol kenarı 12 + 6 = 18 px, üstteki sütun ikonlarıyla (18 px) aynı dikey hat.
- C3 `.mm-strip > li { display: flex }` + `.mm-strip .mm-row { flex: 1 }`: Rehber şeridinde düzeltmeden sonra 226,7 px hücrede "SGK İdari Para Cezaları" iki satıra kırılıyor (etiket 147,8 px, alan 142,7 px). Hücreler gerildi; üç satır aynı yükseklikte ve ikonlar aynı yatay hatta (Codex'in msg_d1da9c2eb569 isteği bu sürümde karşılandı).

### Geometri (1440 / 1280 / 1100 / 1061, `claude-geometri-sonra.json`)
- Danışmanlık: 3 satır × 38 px, ikon sol 18, satır sağ 12, üst 12, alt 12, satır arası 2; ikon–metin 12.
- Rehber şeridi: 3 eşit hücre 226,7 px, yükseklikler 45,4/45,4/45,4, ikon üst/alt 7,7/7,7 hepsinde, ilk ikon sol 18, son satır sağ 12, alt 12, şerit çizgisinden üst 13 (1 px çizgi + 12). Panel taşması yok (1061'de sağ 24 px pay).
- Program şeridi: 2 eşit hücre, 38 px, ikon sol 18, sağ 12, alt 12; 1100/1061'de panel kenarlara 16 px. Sütun satırları 38 px, ikon–metin 12 (1100/1061'de uzun etiketli sütun satırları 45,4 px'e kırılıyor, dikey listede doğal; değiştirilmedi).
- `.mm-bg` boyutu her durumda panelle 0/0 fark.

### Testler
- `node tests/browser-audit.cjs --label=menu-aralik` (SEGIKA_QA_OUTPUT=bu dizin/qa): çıkış 0; 13 rota × 320/390/1440 × iki tema overflow 0, localErrors 0, axe ihlali yok; canlı menü eşliği, mobil gezinme ve diğer etkileşimler ok. Kayıt `qa-audit.log`, JSON `qa/sitewide-qa-menu-aralik.json`.
- Klavye (`claude-klavye-mobil.json`): 1440/1061, açık ve koyu: Enter ile panel açılıyor, Tab şerit/solo bağlantılarına ulaşıyor, 2 px odak halkası, Escape kapatıyor. Görüntüler `claude-<tema>-<genişlik>-<panel>.png`.
- Mobil 320/390: `.mm-nav` gizli, görünür panel 0, yatay taşma 0, burger açılıyor.

### Kapsam dışı, dokunulmadı (bulgu K1, önem düşük, sorumlu: karar Ahmet/Codex)
- theme.css 285–338 ve 1060 px sorgusundaki 482–508: `.mm-top`/`.mm-trigger` blokları üç kez tekrarlanmış; `.mm-nav.mm-hl-on html[...] .mm-top` ve `.mm-nav.mm-hl-jump html[...] .mm-top` hiç eşleşmez (html, .mm-nav'ın içinde olamaz). Koşulsuz `.mm-hl { opacity: 1 }` ve `.mm-hl { transition: opacity .18s ease }` vurgu hapının gizlenmesini ve kaymasını etkileyebilir; 1060 px içinde `.mm-bg, .mm-panel` `display: inline-flex` alıyor (nav orada gizli, görünür etkisi yok). Talimat gereği görünür davranış korunarak olduğu gibi bırakıldı; büyük olasılıkla hatalı bul-değiştir kalıntısı, ayrı görev olarak temizlenmeli.
- `theme.css?v=7` önbellek sürümü artırılmadı (14 HTML dosyası kirli ağaçta); tarayıcı eski CSS gösterirse sert yenileme gerekir.

### Karar: ONAY
Kendi kapsamımda (yukarıdaki manifest) açık sorun yok. Codex bağımsız kararı ayrıca gerekli.

## Codex

1 Aralık 2026, 16:31. Son SHA-256 manifestindeki theme.css ve layout.js değerleri doğrulandı. [Manifest](son-kaynak.sha256). Uygulama farkı yalnız theme.css içindeki reset özgüllüğü, ortak 12 px panel boşluğu ve şerit bağlantılarının eşit hücre yüksekliğine uzatılması. [Fark](claude-theme.diff)

Bağımsız tarayıcı ölçümü dört masaüstü genişliği (1061, 1280, 1440, 1920), iki tema ve üç panel için toplam 24 durumda geçti. Her panelde 12 px iç boşluk. Rehber şeridi üç eşit 226,7 px hücre ve 45,4 px satır yüksekliği. Danışmanlık satırları üç eşit 38 px, Program şeridi iki eşit hücre. Görsel taşma 0. 1440 açık temada danışmanlık ve rehber ekranlarını ayrıca inceledim. Mevcut tarayıcı denetimi 78 ekran, 12 etkileşim, 0 axe ihlali. Klavye ve mobil testleri iki ekran boyutunda geçti. Kod grafiği proje kökündeki graphify-out/graph.json ve GRAPH_REPORT.md ile güncellendi. [Grafik çıktısı](graphify.log)

**ONAY.** Claude ve Codex aynı menü kaynak sürümünde açık kapsam sorunu bulmadı. K1 olarak belirtilen önceki, kapsam dışı vurgu kuralları bu karara dahil edilmedi. Yerel önizleme doğrulandı. Yayın uygulanmadı.
