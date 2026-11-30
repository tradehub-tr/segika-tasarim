# Devir: responsive düzeltmeleri, ortak header/footer, footer animasyonu (10 Kasım 2026)

Bu iş yanlışlıkla başka bir oturumda (tradehubfront "1 Kasım sonrası plan döngüsü") yapıldı. Kullanıcı Segika oturumunun devralmasını istedi. Dosyalar zaten `~/Desktop/segika-tasarim` içinde değişti; bu not yapılanların kaydı.

## Kullanıcı istekleri
1. Mobil menüyü düzelt, sayfaları gezip responsive sorunları bul ve düzelt.
2. Footer'daki turuncu yumrulu halka animasyonunu geri getir.
3. Ana sayfadaki "Kaynakları keşfedin" bölümünü kaldır.
4. Her sayfada header ve footer aynı olsun (landing farklı çıkıyordu).

## Yapılanlar
- `index.html`: `<!-- KAYNAKLAR -->` bölümü (`section.res`, `#rail2`) silindi.
- `landing.html`: `data-layout="compact"` yerine `full`; hero'daki satır içi `padding:150px 0 110px` yerine `class="phero lp-hero"`.
- `assets/layout.js`:
  - compact header ve compact footer dalları silindi. Artık tek header/footer var.
  - Menüde "Bilgi Al" bağlantısına `cur("landing")` eklendi; landing'de aria-current alıyor.
  - Burger: `setMenu()`, body'ye `menu-open` sınıfı, menüdeki bağlantıya tıklayınca, Esc'de ve 1061px+ genişlikte kapanma.
  - `isDark` listesinden `.res` çıkarıldı.
- `assets/styles.css`:
  - `.mark-ic .orb-a, .orb-b, .orb-c { animation: none !important; }` satırı silindi. Footer animasyonu (orbit/orbit2) geri geldi; `.ftr-bg` silik kopya hâlâ hareketsiz, reduced-motion hâlâ kapatıyor.
  - `.mnav .row .btn` ortalı yazı, 22px yatay boşluk (önceden `.mnav a` kuralı ezip sola yaslıyordu).
  - ≤1060px menü açıkken: `.hdr.open` tam ekran (bottom:0, flex kolon), `.ann` gizli, `.mnav` flex:1; `body.menu-open { overflow:hidden }`.
  - ≤640px `.ann` 52px yükseklik, ortalı (metin iki satıra çıkıp taşıyordu).
  - `.lp-hero` padding 200/170/150px (tam header'a göre).
  - Ölü stiller silindi: `.res*`, `.arrows*`, `.rc*`, `.hdr.compact*`. `.rail` başka bölümde kullanıldığı için duruyor.
- Üç HTML'de önbellek sürümü `?v=20261110zf` -> `?v=20261110r1`.

## Doğrulama
- Playwright ile 3 sayfa x 320/375/414/768/1024/1280/1440: hiçbir yerde yatay kaydırma yok (scrollWidth = viewport).
- Kalan "metin taşması" uyarıları (`.cases` kapalı kartlar, `.steps-mk`) ekran görüntüsünde normal göründü.
- Mobil menü 375 ve 1024'te tam ekran, body kilitli, düğmeler ortalı.
- Footer dev logo 375/1440'ta kapsayıcı içinde; orbit animasyonu üç sayfada da çalışıyor.
- Yerel sunucu: `python3 -m http.server 8765` (segika-tasarim içinde açık).

## Yedek
Değişiklik öncesi kopyalar (klasör git değil):
`/private/tmp/claude-501/-Users-ahmet-Desktop-istoc-tradehubfront/9a895e99-a8ac-48e7-86b1-0bba8cea0aaa/scratchpad/yedek/`
(index.html, hizmetler.html, landing.html, styles.css, layout.js)

## Açık
- Üçlü inceleme (Codex + Argon) yapılmadı.
- Kullanıcının kendi gözüyle kontrolü bekleniyor.

## Segika oturumu kontrolü (devralma, 10 Kasım 2026)
- Bu oturumun son işleriyle çakışma yok; ikisi de dosyalarda duruyor: kanal kartları (`.chn`, 9 kart, hover ile açılma), otomatik geçen adımlar (`.stepper[data-auto]`, akış çubuğu), Tek platform kartlarında 3D simge + ikonlu satırlar (`.shot-3d`, `.ri`), yeni dağ arka planı (`assets/scene-mountain.webp`, kaynak `assets/GORSEL-KAYNAK.txt`).
- Footer: kullanıcının önceki "hareketsiz halka" isteğinin yerini yeni "animasyon geri gelsin" isteği aldı; ön plan halka dönüyor, arkadaki dev silik kopya (`.ftr-bg`) hareketsiz. Tutarlı.
- Tarayıcı (Chrome, 375 ve 1280, üç sayfa): yatay taşma yok, konsol hatası yok, `orbit` animasyonu üç sayfada çalışıyor, `.res` bölümü yok, landing ve hizmetler `#analiz` formu yerinde.
