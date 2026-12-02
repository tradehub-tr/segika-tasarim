# Laptop önizlemesi

Ürün ekranı tıklandığında aynı dizüstü kasası sayfanın önünde büyür. Native dialog Escape ile kapanır ve odağı tetikleyiciye döndürür.

## Codex

Manifest `2657d4e6cebae133d5dc6d4e027cc9a9a167f813d2e93dbadb96e46c365d4de6`. Graphify güncellendi. Playwright ile 25 sayfa, üç ekran ölçüsü ve 75/75 denetim. Ekran görseli, kasa, odak dönüşü, adres ve sekme sayısı doğrulandı. Kapat düğmesi ayrıca üç ölçüde çalıştı. `git diff --check` geçti.

Karar: **ONAY**.

## Claude

İnceleyen Claude (Opus 5.5), Orca `task_c5f69f97cb42`, 1 Aralık 2026. Manifest `2657d4e6cebae133d5dc6d4e027cc9a9a167f813d2e93dbadb96e46c365d4de6`. İnceleme başında ve sonunda `shasum -a 256 -c` ile 27/27 dosya eşleşti.

İnceleme:
- `site/assets/js/product-media-zoom.js` dosyasını okudum.
  - `showModal` desteklenmiyorsa betik hiçbir şey yapmıyor ve bağlantı normal biçimde tam boy WebP dosyasını açıyor. İlerleyici geliştirme doğru kurulmuş.
  - Ctrl, Meta, Alt veya Shift ile yapılan tıklamalar tarayıcıya bırakılıyor. Yeni sekme ve indirme davranışı korunuyor.
  - Tıklamada `preventDefault` çağrıldığı için adres ve sekme değişmiyor.
  - Önizleme, sayfadaki `img` öğesinin `alt` metni korunmuş bir kopyası. Dosya, bağlantının `href` değeriyle aynı tam boy kaynak.
  - Kapat düğmesi `autofocus` taşıyor. Escape tuşu, düğme ve arka plan tıklaması diyaloğu kapatıyor. Kapanınca ekran içeriği boşaltılıyor ve odak native dialog davranışıyla tetikleyiciye dönüyor.
  - `aria-haspopup="dialog"` ve diyaloğun `aria-label` değeri var.
- `product-media.css:103-139`.
  - Açık diyalogda sayfa kaydırması kilitleniyor.
  - Diyalog genişliği `min(100% - 24px, 1280px)`, yüksekliği `100dvh - 24px`. Kapat düğmesi `sticky` konumlu ve 44 px.
  - Odak halkası var. Açılış animasyonu yalnız `prefers-reduced-motion: no-preference` durumunda çalışıyor.
- 25 HTML dosyasının hepsinde `data-device-zoom` ile `product-media-zoom.js?v=1` birlikte bulunuyor.
- Kendi koşum. `node /tmp/segika-zoom-qa.cjs`, 8770 portunda çalışma ağacına karşı koştu: “75 sayfa/ekran denetimi geçti”. Denetim 25 rotayı 1440×900, 390×844 ve 844×390 ölçülerinde kapsıyor. Kontroller Enter ile açılış, odağın Kapat düğmesine gelmesi, kasanın ve görselin aynı olması, adresin ve sekme sayısının değişmemesi, Escape sonrası odağın dönmesi ve yatay taşma olmaması. Ana sayfada fare ile Kapat düğmesi de denetleniyor.

Bulgular: Engelleyici bulgu yok.
- Not: 390 px genişlikte büyütülen kasa sayfa içi kasadan yalnız biraz daha geniş. Bu nedenle telefonda “yakın ekran” kazanımı sınırlı. Tam boy görsel bağlantısı hâlâ yeni sekmede açılabiliyor.
- Not: Denetim her sayfada yalnız ilk tetikleyiciyi deniyor. Safari/iOS ve diyalog içindeki dikey kaydırma gerçek cihazda test edilmedi.

Karar: **ONAY**. Karar `2657d4e6…de6` manifesti için geçerli. Bu onay commit, push veya yayın yetkisi değildir.
