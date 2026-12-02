# Segika tanıtım sitesi

Segika’nın Türkçe tanıtım sitesi, teklife yönlendiren ana sayfa ve ortak yeşil tasarım sistemi.

```text
site/
  *.html           Sayfalar ve 404
  kimlik-bildirimi-programi/   Bölüm hub'ları (kimlik, İŞKUR, SGK araçları)
  program-ozellikleri/         Fiyatlandırma ve 13 modül sayfası
  konu/                        6 konu arşivi (yönlendirme sayfaları)
  site.webmanifest Site kimliği ve ikonlar
  assets/
    css/           Palet, ortak düzen ve sayfa stilleri
    js/            Ortak menü, formlar, modüller ve fiyat seçici
    media/         Segika ikonları, entegrasyon logoları ve görseller
    vendor/        Üçüncü taraf bağımlılıklar ve lisansları
seo/routes.json    Canlı adresler ve tamamlanan çıktı eşlemeleri
tests/             Tarayıcı ve SEO rota doğrulaması
.github/workflows/ CI ve main ilerletme iş akışı
package.json       Denetim bağımlılıkları (sabit sürüm); package-lock.json kilit dosyası
artifacts/         Son inceleme ve doğrulama kanıtı
DESIGN.md          Sayfa ve bileşen geliştirme rehberi
```

## Yerel önizleme

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory site
```

[http://127.0.0.1:8765/](http://127.0.0.1:8765/) adresini açın. Yayında sunulacak klasör `site/`, hata sayfası `404.html` dosyasıdır.

Fiyatlandırma `/program-ozellikleri/fiyatlandirma/`, teklif formu `/#teklif` altında. Teklif formu ziyaretçinin e-posta uygulamasında açabileceği bir taslak oluşturur.

## URL geçişi

Canlı URL envanteri `seo/routes.json` dosyasında. `sourceInXml` tarama günündeki XML üyeliğini kaydeder. Bir sayfa yeni tasarıma taşındığında `file` alanına `site/` altındaki çıktı yolu eklenir. Sondaki eğik çizgili adresler kendi dizinindeki `index.html` dosyasına karşılık gelir. Tarayıcı denetimi bu eşlemelerin yönlendirmesiz HTTP 200 döndüğünü, canonical ve Open Graph URL'lerinin eşleştiğini ve indekslemeyi engelleyen meta etiketi bulunmadığını kontrol eder.

1 Aralık 2026 itibarıyla 85 kanonik adres eşlendi. Altı yönlendirme ve medya adresleri de envanterde kayıtlıdır. Teknik `/sitemap.html` için yeni politika `newCanonical` ve `newRobots` alanlarındadır. Ortak menü ve alt bilgi yalnız eşlenmiş rotaları yerel yola çevirir (`layout.js` `READY`). Gerçek 301 için gereken sunucu, `robots.txt` ve XML kararı `seo/uretim-gecisi.md` dosyasında. Yerel XML/robots taslağı `node seo/yerel-xml.cjs` ile üretilir ve `site/` altına yazılmaz.

29 görünüm × 2 tema yerleşim matrisi (DESIGN.md) ayrı çalışır: `SEGIKA_QA_OUTPUT=/tmp/segika-qa npm run audit:responsive`.

Tarayıcı denetimi 8765 numaralı yerel önizlemeyi kullanır. Yerelde:

```sh
npm ci --ignore-scripts && npx playwright install chromium
SEGIKA_QA_OUTPUT=/tmp/segika-qa npm run audit --silent -- --label=yerel
```

`SEGIKA_QA_OUTPUT` verilmezse kanıt JSON'u izlenen `artifacts/segika-anasayfa/` altına yazılır ve eski kaydı ezer; kendi denemenizde bu değişkeni verin. Denetimi `--parallel=` ile paralel çalıştırmayın: çerez onayı ve geçiş animasyonları zamanlamaya bağlı olduğundan yalancı hata üretir. Denetim yalnızca yerel varlıkları kullanır, dış istekler engellenir. `axe-core` bilerek 4.13.0'a sabitlidir: 4.14.1, fiyatlandırma sayfasındaki `button[data-i="2"]` için (görünür metin "Teşvik + Oto.", erişilebilir ad "Teşvik + Otomasyon") `label-content-name-mismatch` bildirir. Bu mevcut site bulgusu ayrı bir düzeltme görevidir; sürüm yükseltilmeden önce çözülmelidir.

## CI ve main'e otomatik ilerletme

`ahmet` dalı `origin/ahmet` dalını izlerken değişiklikleri commit edip `git push` çalıştırın. `.github/workflows/ci-cd.yml` bu push üzerine iki iş yürütür.

1. **test** (`contents: read`): push edilen SHA'yı alır, bağımlılıkları kilit dosyasından kurar, tarayıcı denetimini çalıştırır, izlenen dosyaların değişmediğini doğrular, sonra iki artifact yükler: `segika-site-<sha>` (test edilen `site/` klasörü, indirilebilir paket) ve `segika-qa-<sha>` (denetim JSON'u). Artifact'ler 30 gün saklanır; Actions koşu sayfasından indirilir.
2. **promote** (`contents: write`, yalnızca git komutları, proje betiği çalışmaz): test geçtiyse ve `origin/ahmet` hâlâ test edilen SHA ise, `origin/main` bu SHA'nın atasıysa `main` normal (zorlamasız) push ile o SHA'ya hızlı ileri alınır. İlerletmeler `segika-promote-main` grubunda sıraya girer; devam eden yazma iptal edilmez.

Canlı yayın, Pages veya dış servis yoktur; çıktı yalnızca artifact'tir. Yeni kimlik bilgisi gerekmez, yerleşik `GITHUB_TOKEN` kullanılır. Repo private kalır.

Davranışlar:

- Test başarısızsa `main` değişmez.
- Arka arkaya push yaptığınızda ilerletme işleri birer birer çalışır. GitHub bu grupta 100'e kadar bekleyen işi saklar. Eski bir koşu "SHA eskidi" bildirimi verirse `main`'i değiştirmeden biter.
- `GITHUB_TOKEN` ile yapılan push başka iş akışı tetiklemez; bu yüzden test ve ilerletme aynı koşudadır.

### GitHub otomatik push'u reddederse

GitHub, iş akışı dosyası değişikliği için token yetkisi hatası döndürürse Actions koşusunda **Test ve site paketi** işini kontrol edin. Bu iş başarıyla tamamlandıysa koşunun tam commit SHA'sını aşağıdaki komutta kullanın. Komut ayrıca o SHA'nın hâlâ `origin/ahmet` ucunda olduğunu ve `main`'in hızlı ileri alınabildiğini kontrol eder.

```sh
tested_sha=TAM_COMMIT_SHA
git fetch origin &&
  test "$(git rev-parse origin/ahmet)" = "$tested_sha" &&
  git merge-base --is-ancestor origin/main "$tested_sha" &&
  git push origin "$tested_sha:refs/heads/main"
```

### Ayrışma kurtarma

`promote` "main, test edilen SHA'nın atası değil" derse `main`'e `ahmet` dışında commit girmiştir. Zorla push yapmayın:

```sh
git fetch origin
git log --oneline origin/ahmet..origin/main     # main'deki yabancı commit'ler
git merge origin/main
# çakışmaları çözün, yerelde denetimi çalıştırın
git push origin ahmet                           # yeni koşu test edip ilerletir
```

[Ortak tasarım rehberi](DESIGN.md) · [İnceleme kaydı](artifacts/segika-anasayfa/review.md)
