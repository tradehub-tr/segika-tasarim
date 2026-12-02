# Laptop önizlemesini ekrana sığdırma

Ürün önizlemesi, dizüstü oranını koruyarak genişlik ve yükseklik sınırları içinde büyür. Kapatma düğmesi ve kasanın tamamı kaydırma gerektirmeden görünür.

## Codex

Manifest `786ac80473f24c0dd4879b475a2b16826a1104cc9e171ddf275814ab6dadc363`. 25 sayfa, yedi ekran boyutu ve 175/175 Playwright denetimi. Dikey ve yatay kaydırma alanı oluşmadı. Görsel oranı, kapatma düğmesi, Escape ile kapanma, odak ve sayfanın kaydırma konumu doğrulandı. Önizleme açıkken ekran dönüşü ve yeniden boyutlandırma da geçti. Graphify güncellendi.

Karar: **ONAY**.

## Claude

İnceleyen Claude (Opus 5.5), Orca `task_efc6b43801fc`, 1 Aralık 2026. Manifest `786ac80473f24c0dd4879b475a2b16826a1104cc9e171ddf275814ab6dadc363`. İnceleme başında ve sonunda `shasum -a 256 -c` ile 26/26 dosya eşleşti.

İnceleme:
- `product-media.css:105-116`. Diyalog genişliği `min(100% - 24px, (100dvh - 80px) * 1518/977 + 8px)` ile hesaplanıyor. 80 px, 24 px kenar boşluğu, 48 px kapatma satırı ve 8 px iç boşluğun toplamı. Hesap doğru. `max-height: 100dvh - 24px` ve `overflow: hidden` ayarlı. Kasa `aspect-ratio: var(--sg-laptop-ratio)` ile oranını koruyor. Kapat düğmesi artık `sticky` değil, kendi satırında 44 px yer kaplıyor.
- 25 zoom sayfasının hepsi `product-media.css?v=4` kullanıyor.
- Test betiği. `/tmp/segika-zoom-fit-qa.cjs` dosyasını okudum. 25 rota 7 ölçüde koşuyor: 1920×1080, 1366×768, 1280×640, 844×390, 667×320, 320×568 ve 390×844. Denetlenenler: kaydırma çubuğu olmaması (`scroll* <= client*`), diyaloğun görünüm alanında kalması, Kapat düğmesi ile kasanın tam görünmesi, 1518/977 oranının ±0,005 içinde kalması, iki eksenden birinde sığabilecek en büyük boyuta ulaşılması (`max fit`), Escape sonrası odağın dönmesi ve kaydırma konumunun korunması. Kontroller amaca uygun ve gevşek değil.
- Kendi koşumlarım. 8770'te dört koşunun ikisi 175/175 geçti. İki koşuda Enter tuşu tam boy WebP adresine gitti ve TimeoutError verdi. Bu, zoom betiğinin o anda yüklenmediğini ve bağlantının yedek davranışa düştüğünü gösteriyor. Aynı ölçüde dört tur ve 100 yükleme yapan ayrı bir yoklamada, işleyicinin her seferinde bağlandığını (`aria-haspopup="dialog"`) gördüm. Koordinatörün bildirdiği 8770 bağlantı sıfırlamasıyla uyumlu. 8799'da betik iki kez arka arkaya 175/175 geçti. Bu dalgalanmayı kod hatası saymıyorum. Bulgu, betik yüklenemediğinde yedek bağlantının doğru çalıştığını da gösteriyor.

Bulgular: Engelleyici bulgu yok.
- CL-L1 · Düşük · `site/program-ozellikleri/tanitim-videolari-ve-brosur/index.html` hâlâ `product-media.css?v=2` kullanıyor. Sayfada zoom yok, ama 14 `sg-device` öğesi var. Yayından sonra bu sayfada eski CSS önbellekten gelebilir. Öneri: Sürüm değerini v4'e eşitlemek.
- Not: `dvh` desteklemeyen eski tarayıcılarda `width` ve `max-height` bildirimleri geçersiz sayılır ve diyalog varsayılan boyuta döner. Güncel Chrome, Safari ve Firefox desteklediği için kabul edilebilir. Safari/iOS gerçek cihazda test edilmedi.

Karar: **ONAY**. Karar `786ac804…c363` manifesti için geçerli. CL-L1 isteğe bağlı bir düzeltmedir. Yapılırsa kaynak değişir ve onayın yenilenmesi gerekir. Bu onay commit, push veya yayın yetkisi değildir.
