# Segika tanıtım sitesi

Segika’nın Türkçe tanıtım sitesi, teklife yönlendiren ana sayfa ve ortak yeşil tasarım sistemi.

```text
site/
  *.html           Sayfalar ve 404
  site.webmanifest Site kimliği ve ikonlar
  assets/
    css/           Palet, ortak düzen ve sayfa stilleri
    js/            Ortak menü, formlar, modüller ve fiyat seçici
    media/         Segika ikonları, entegrasyon logoları ve görseller
    vendor/        Üçüncü taraf bağımlılıklar ve lisansları
tests/             Tarayıcı doğrulama betiği
artifacts/         Son inceleme ve doğrulama kanıtı
DESIGN.md          Sayfa ve bileşen geliştirme rehberi
```

## Yerel önizleme

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory site
```

[http://127.0.0.1:8765/](http://127.0.0.1:8765/) adresini açın. Yayında sunulacak klasör `site/`, hata sayfası `404.html` dosyasıdır.

Fiyatlandırma `hizmetler.html#fiyatlandirma`, teklif formu `index.html#teklif` altında. Teklif formu ziyaretçinin e-posta uygulamasında açabileceği bir taslak oluşturur.

Tarayıcı denetimi, Node ortamında Playwright ve axe-core erişilebilirken `node tests/browser-audit.cjs` ile çalışır. Betik 8765 numaralı yerel önizlemeyi kullanır.

[Ortak tasarım rehberi](DESIGN.md) · [İnceleme kaydı](artifacts/segika-anasayfa/review.md)
