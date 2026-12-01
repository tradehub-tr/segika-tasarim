# Bora güncellemesi ve duyuru şeridi

GitHub Bora dalı `7243b80..324a68d`, main `ae99131` içinde. Uygulama farkı, çakışan yerel ürün ekranlarının önizlemeleri korunarak çalışma ağacına alındı. İki uygun tam video yerelden sunuluyor. Diğer beş video yerel maskeli kesit ve mevcut resmi bağlantıyla sunuluyor. Üst şerit Duyurular arşivinin birinci sayfasındaki 12 başlığı kaynak alır. Başlık ilgili yazıyı açar, arşiv yüklenemezse arşiv bağlantısı çalışır.

## Codex

Manifest `8064144732e00e6525969757a1d467ca66da4bb172e50588fb124adb35352478`. Graphify güncellendi. Playwright ile 12 başlığın sırası, beş saniyelik geçiş, duraklatma ve doğru yazıya bağlantı; mobil, azaltılmış hareket ve ağ hatası geri dönüşü doğrulandı. Altı grafik sayfasında 320/1440 px SVG çizimi, veri tablosu ve taşma kontrolü geçti. Galeride yedi yerel video kaynağı 200. `git diff --check` geçti.

Karar: **ONAY**.

## Claude

İnceleyen Claude (Opus 5.5), Orca `task_81426d76f205`, 1 Aralık 2026. Manifest `8064144732e00e6525969757a1d467ca66da4bb172e50588fb124adb35352478`. İnceleme başında ve sonunda `shasum -a 256 -c` ile tüm dosyalar eşleşti. `origin/BORA` dalının ucu `324a68d`, `origin/main` ise `ae99131`. Bora dalının bu aralıktaki farkı `7243b80..324a68d`.

İnceleme:
- **Duyuru şeridi**, `layout.js:1000-1055`.
  - Başlıkları önce sayfadaki `#dyr-sheet` alanından alıyor. Orada yoksa `duyurular/` sayfasını `fetch` ile çekip `<template>` içinde ayrıştırıyor. Bu yöntemde betik çalışmıyor ve görsel yüklenmiyor.
  - Başlık metni `textContent` ile yazılıyor. Bağlantılar yalnız site kökü veya `https://www.segika.com` ise kabul ediliyor, `javascript:` gibi adresler eleniyor. Tekrarlar ayıklanıyor.
  - Arşiv yüklenemezse “Son duyurulara göz atın” bağlantısı olduğu gibi kalıyor.
  - Görünmeyen öğeler `inert`, `aria-hidden` ve `tabindex=-1` taşıyor.
  - Şerit beş saniyede bir dönüyor. Fare veya odak üstündeyken, kullanıcı duraklattığında, sekme gizliyken, sayfa kaydırıldığında ve azaltılmış hareket tercihinde duruyor. Duraklat düğmesi var.
  - Yapı erişilebilir ve güvenli.
- **Video güvenliği.** İki yerel tam WebM dosyasını (55 ve 58 saniye) Chromium'da 4 kat hızla oynatıp yaklaşık 35 kare yakaladım. İçerik marka girişi, stok ofis görüntüleri, metin katmanları, küçük çizimli ürün ekranı maketleri ve bitişte firma telefonu. Okunabilir bir kişi, firma, TC kimlik numarası veya tutar görmedim. İlk denemede WebM dosyası ileri sarılamadığı için tüm kareler aynı çıktı. O sonucu kanıt saymadım ve oynatarak tekrarladım. Kalan beş video yerel maskeli MP4 kesitleri olarak duruyor. Bora'nın eklediği diğer beş ham WebM dosyası çalışma ağacına alınmamış. `site/assets/media/video/` altında yalnız bu iki dosya ve `KAYNAK.txt` var.
- **Kendi koşum.** `node /tmp/segika-bora-324a68d/qa.cjs`, 8799 portunda çalıştı. Çıktısı: “Duyurular: 12 gerçek başlık, devir, duraklatma ve haber bağlantısı geçti” ve “6 grafik sayfası × 2 ekran ve 7 yerel video kaynağı doğrulandı”.
- **Önceki bulguya etkisi.** Önceki incelemedeki CL-03 bulgusunun oynatıcı kısmı bu sürümde kapandı: MYK ve Deneme Süresi oynatıcıları artık yerel dosya kullanıyor. Bilgi amaçlı “tam video” bağlantıları ayrıca kontrol edilmedi.

Bulgular: Engelleyici bulgu yok.
- Not: Duyurular sayfası dışındaki her sayfa açılışında şerit `duyurular/` HTML dosyasını bir kez daha çekiyor. Dosya küçük ve önbelleğe alınabilir, ama bunu ileride statik bir JSON veriye taşımak düşünülebilir.
- Not: WebM dosyaları eski iOS Safari sürümlerinde oynatılamayabilir. Gerçek cihazda test edilmedi.

Karar: **ONAY**. Karar `80641447…2478` manifesti için geçerli. Bu onay commit, push veya yayın yetkisi değildir.
