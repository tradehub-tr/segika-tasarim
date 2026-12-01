# Segika CI/CD inceleme kaydı

İlk sürüm ve Claude kararı aşağıda tarihçe olarak duruyor. Son sürümün dosya özetleri `source.sha256` içinde, son karar en alttaki Codex bölümünde.

Görev: `git push origin ahmet` sonrası testler geçerse test edilen SHA'nın `main`'e korumalı hızlı ileri sarılması ve indirilebilir `site/` artifact'i. Dal `ahmet`, repo özel `tradehub-tr/segika-tasarim`. Commit, push, yayın, repo ayarı değişikliği yapılmadı. Mevcut site içeriği (`site/`) değişmedi (`git diff -- site` boş).

## Kapsam ve sürüm kimliği

Sürüm kimliği (commit yok; çalışma ağacı dosyalarının SHA-256 manifesti, aynı bilgi `source.sha256` dosyasında):

```text
d91e2d7d5a9a5e3c3aa6ecd019f53a12587e3120d457e02c03251094c8d8f9fe  .gitignore
d064171b6887cae50cceb579006b33396098d6c00f1c17705c819021f7759288  README.md
12c78e6498a8f5776e495348a57882daafa257d4cbbdebb2b0b225ec3a839d80  package.json
431673f15ad5b6d7bde16906df7d88b5383c20a786fdb0b3405481ead21c307d  package-lock.json
b0bef7c1e4d15a9df3358157a0ea6c3cf461df8d05fc447dfddad369a60ce2a4  .github/workflows/ci-cd.yml
503ab352425d029b2d21a5853187f1049560dd5691636904ed4ce50081e441fe  tests/browser-audit.cjs
```

Baz: `3472f3c93c9d387d74c6791c2fb4eb8bf9f664c0` (origin/ahmet = origin/main). Bu dosyalar dışındaki izlenen dosyalara dokunulmadı; `artifacts/segika-anasayfa/` olduğu gibi duruyor.

## Değişiklik listesi

- `.github/workflows/ci-cd.yml` (yeni): yalnız `ahmet` push'unda çalışır, `permissions: {}` taban.
  - Job `test` (`contents: read`, ubuntu-24.04): SHA'yı `persist-credentials: false` ile alır, Node 24.22.3, `npm ci --ignore-scripts`, `playwright install --with-deps chromium`, yerel `python3 -m http.server` ile `tests/browser-audit.cjs` (seri, tek yeniden deneme), izlenen dosya değişmedi kontrolü, artifact'ler `segika-qa-<sha>` ve `segika-site-<sha>` (`site/`, 30 gün).
  - Job `promote` (`needs: test`, `contents: write`, `concurrency: segika-promote-main`, `cancel-in-progress: false`): yalnız git komutları. Korumalar: `origin/ahmet == test edilen SHA` (değilse bildirim, main'e dokunmadan başarı), `main == SHA` (iş yok), `main` SHA'nın atası (değilse hata), `.github/workflows` farkı yok (varsa açık hata), sonra normal `git push origin SHA:refs/heads/main` (zorlamasız).
  - Aksiyonlar, resmî son sürüm etiketlerinin commit SHA'sına sabit (`gh api .../git/ref/tags`): checkout v7.0.1 `3d3c42e5…`, setup-node v7.1.0 `949feb24…`, upload-artifact v7.0.2 `cf430e03…`.
- `package.json` + `package-lock.json` (yeni): `playwright 1.65.1`, `axe-core 4.13.0` sabit.
- `tests/browser-audit.cjs`: yalnız `SEGIKA_QA_OUTPUT` ile çıktı dizini geçersiz kılma ve çıktı dizinini oluşturma (2 satır). Varsayılan davranış aynı, izlenen kanıtın ezilmesi artık CI'da engelleniyor.
- `.gitignore`: `node_modules/`.
- `README.md`: yapı, yerel denetim komutu, CI/promote akışı, ilk kurulum/iş akışı değişikliği için elle ilerletme, ayrışma kurtarma.

## Kararlar ve tespitler

- B-1 Mevcut denetim kararlı mı: **koşullu**. Yalnız yerel varlık kullanıyor (dış istekler engelli, 404 senaryosu benzetimli) → dış koşul yok. Ancak `--parallel=4` ile 72 durumdan 27'si yalancı başarısız (çerez onayı zaman aşımı, geçiş animasyonu sırasında ölçüm; 15 durum axe). Bu yüzden CI seri (varsayılan) çalışır ve README paralel kullanımı yasaklar. Seri koşuda bir keresinde tek durum (`duyuru light 390`) çerez onayı beklemesinde zaman aşımına uğradı; ayrı 6 tekrar ve tam koşu yeşil. Bu nedenle iş akışında tek yeniden deneme var (gerçek hata tekrarlar ve adımı kırar).
- B-2 axe-core 4.14.1 (en son), seri koşuda `hizmetler` 4 durumda `label-content-name-mismatch` verir (`button[data-i="2"]`, `aria-label="Teşvik + Otomasyon"` / görünür "Teşvik + Oto."). Mevcut site bulgusu; "site içeriği değişmesin" gereği düzeltilmedi, `axe-core 4.13.0`'a sabitlendi (kayıtlı eski baz çizgisiyle uyumlu, sıfır ihlal). **Ayrı görev olarak sitede düzeltilmeli**, sonra axe yükseltilebilir.
- B-3 Baseline: izlenen `artifacts/segika-anasayfa/sitewide-qa-current.json` Chromium 158'de 72 durum, 0 ihlal, 9 etkileşim. Yerel yeni koşu Chromium 159.0.8154.6, aynı sonuç.
- B-4 `GITHUB_TOKEN` iş akışı dosyası içeren commit'i push edemez. İş akışını ekleyen ilk aralık otomatik ilerlemez; `promote` açık hata verir, README'deki tek seferlik elle ilerletme gerekir. **Gerçek davranış yalnız Actions çalışma zamanında kanıtlanır**; yerelde yalnız koruma mantığı benzetildi. Ayrıca depoda dal koruması yok (özel depo, Pro gerektiriyor) ve varsayılan iş akışı izni `read`; `contents: write` iş düzeyinde açıkça istenir.
- B-5 Beklemedeki ara koşular GitHub tarafından iptal edilebilir (`cancel-in-progress:false` yalnız çalışanı korur); her zaman en yeni SHA'nın koşusu ilerletir, eski koşular "SHA eskidi" ile sessizce biter.

## Test kanıtları

| Kontrol | Sonuç |
|---|---|
| `npm install` kilit (3 paket, `--ignore-scripts`) | tamam |
| Tam denetim, seri, axe 4.13.0, Chromium 159 (`qa4`) | çıkış 0; 72 durum, 0 yerleşim/axe/hata, 9/9 etkileşim |
| Aynı, ilk seri koşu (`qa3`) | 1 çerez zaman aşımı (tek durum), ayrı 6 tekrar yeşil, yeniden koşu yeşil |
| `--parallel=4` (`qa`) | 27 yerleşim/zaman aşımı, 15 axe: paralel kullanılmaz |
| axe 4.14.1 seri (`qa2`) | 4 durumda B-2 bulgusu |
| Koşu sonrası `git status` | yalnız görev dosyaları; `artifacts/segika-anasayfa` ezilmedi |
| `promote` betiği, geçici bare repo benzetimi | normal ileri sarma ✓, zaten güncel ✓, eski SHA bildirimi ✓, ayrışma hata ✓ (main değişmedi), workflow farkı hata ✓ |
| YAML | `actionlint`/`yamllint` makinede yok; sözdizimi yalnız gözle ve `awk` ile çıkarılan betikle sınandı. İş akışının Actions'ta ilk çalışması gerçek doğrulamadır. |

Doğrulanamayanlar: gerçek Actions koşusu, `setup-node` önbelleği, `--with-deps` apt adımı, token push'un `main`'e etkisi, artifact indirme.

## Graphify yolu

`graphify update .` çalıştırıldı (LLM'siz, kod AST; yalnız bu repoda, çıktı `graphify-out/` yoluyla zaten `.gitignore`'da): 145 düğüm, 181 kenar, 14 topluluk. `.github/workflows/ci-cd.yml` ve `package.json` yalnız dosya düğümü olarak görünür; **YAML adımları, izinler ve koruma mantığı grafikte modellenmez**, bu yüzden iş akışı kaynağı doğrudan okunarak incelendi. Vektör/embedding doğrulanmadı. Yollar: `graphify-out/graph.json`, `graphify-out/GRAPH_REPORT.md`, `graphify-out/graph.html`; sorgu `graphify explain "browser-audit.cjs"`. Graphify son README notu eklenmeden önce güncellendi (README kod dizinine girmez).

## Claude bölümü

Ad: Claude (Sonnet 5.5, uygulayıcı ve ayrı inceleme geçişi)
Tarih: 2026-12-01
İncelenen sürüm: yukarıdaki SHA-256 manifesti (altı dosya, baz 3472f3c).
Kapsam: iş akışı kaynağı satır satır (izinler, sabitlemeler, kimlik bilgisi kalıcılığı, koruma sırası, eşzamanlılık), test betiği farkı, README doğruluğu, kilit dosyası, `site/` değişmedi.
Not: kod yazan ajan olarak kendi incelemem; bağımsız Codex incelemesi ayrıca zorunlu.

Açık bulgu yok. Bilinen sınırlar B-2 (site bulgusu, kapsam dışı), B-4 (çalışma zamanı kanıtı bekliyor).

Karar: **ONAY** (yukarıdaki manifestteki bayt'lar için; sonraki herhangi bir değişiklik bu onayı geçersiz kılar).

## Codex bölümü

2026-12-01 · İlk manifest (`ci-cd.yml` özeti `b0bef7c1`) · **DÜZELTME GEREKİYOR**

- CI-01 · Orta · `.github/workflows/ci-cd.yml` ilerletme kuyruğu. Varsayılan tek bekleyen iş sırası, daha eski bir test geç bittiğinde en güncel bekleyen ilerletmeyi iptal edebilir. Claude'a birden çok bekleyen işe izin veren kuyrukla düzeltme ve README'deki garanti ifadesini güncelleme atandı. [GitHub Actions eşzamanlılık belgeleri](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)
- CI-02 · Orta · İş akışı dosyalarındaki farkı koşulsuz reddeden adım ve README'deki kurtarma komutu. Otomatik ilerletmeyi GitHub'ın vereceği sonuç belirlemeli. Elle kurtarma aynı koşuda doğrulanmış sabit SHA'yı kullanmalı. README'deki rebase alternatifi, uzak dalın geçmişini yeniden yazabileceği için kaldırılmalı. Claude'a düzeltme atandı.
- CI-03 · Düşük · Tarayıcı denetiminin yeniden deneme adımı. İlk denemenin gerçek bir sorun içermesi halinde ikinci denemede mutlaka tekrarlayacağı çıkarılamaz. İki denemenin kanıtı ve düzeltilmiş açıklama Claude'a atandı.

2026-12-01 · Son manifest · **ONAY**

Ahmet son düzeltmeleri ve doğrulamayı Codex'e verdi ve Claude görevlendirmesini durdurdu. Claude'un yukarıdaki kararı ilk sürüme aittir. Bu son sürüm için Codex kararı kaydedildi.

- CI-01 kapandı. İlerletme işi GitHub'ın belgelenmiş `queue: max` seçeneğini kullanıyor. README kuyruk sınırını ve eski SHA davranışını açıklıyor.
- CI-02 kapandı. Sunucuya normal push deneniyor. Yetki hatasına karşı README'deki elle ilerletme yalnızca koşuda testten geçmiş ve dal ucunda bulunan tam SHA'yı kullanıyor. Geçici Git deposunda eski SHA atlama, iş akışı dosyası içeren ilk ilerletme, aynı SHA'yı tekrar çalıştırma ve ayrışmayı reddetme geçti (4/4).
- CI-03 kapandı. Tek yeniden deneme ilk ve ikinci sonuçları ayrı JSON olarak saklıyor. Yerelde kilitli bağımlılıklarla 72/72 tarayıcı senaryosu ve 9/9 etkileşim ilk denemede geçti.
- `actionlint` adım düzeyine taşınması gereken `runner.temp` ifadesini buldu ve düzeltildi. Kontrol, 1.7.12'nin henüz tanımadığı `queue` alanı için yalnız o uyarı süzülerek geçti. Alanın GitHub tarafından kabulü ilk koşuda doğrulanacak.
- Son manifestteki altı dosya doğrulandı. `graphify update .` son dosyalarla 155 düğüm ve 190 kenar üretti. İş akışı izinleri ve Git korumaları doğrudan kaynakta incelendi. `site/` farkı yok.
