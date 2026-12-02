# SGK İş Kazası Takibi — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: Segika makes workplace accident records visible to the responsible teams through registry-based tracking and email notification, demonstrated with a sample workspace.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-keyboard-main.png: confident dark green palette, large three-line headline and balanced laptop composition; d-02-scroll.png gives readable editorial hierarchy. The demonstration has a conspicuous orphan third tab and large empty gaps; d-03/d-04 rely on a familiar gradient CTA and oversized wordmark. |
| Usability | 7 | s-mobile320-consented.png and s-mobile320-content.png preserve readable copy, full-width CTA and usable sample controls without overflow; supplement.keyboard confirms skip link and main destination. m-01 through m-04 show the consent panel covering a substantial persistent portion of the viewport. report mobile LCP is 2572 ms with 60 fps; actual quote submission, FAQ and sample tab outcomes are untested. |
| Creativity | 6 | s-keyboard-main.png communicates the record-tracking idea with a sample workspace and sequence, but its laptop, rounded buttons, gradient and cards are established SaaS patterns; the visible sample contains generic steps rather than a distinctive accident-record scenario. |
| Content | 7 | d-01-hero.png specifies registry tracking and email notifications; d-02 and m-02 explain shared responsibility across HR, safety and legal teams and distinguish notification from formal reporting. s-keyboard-main.png honestly labels the sample as nonfunctional. Visible content provides no concrete accident-record example or measured result. |
| SemanticsSEO | 7 | report.desktop.h1 contains one meaningful h1 and a specific page title; audit.txt reports zero FAILs, but warns of h1-to-h3 heading skip, absent robots.txt and sitemap. Unique metadata across other pages and real 404 handling are untested. |
| Animations | 6 | h-01 pair provides subtle control feedback and h-02 rotates the chevron with a background treatment; report.hover.noHoverChange and colorOnly are empty. Both scroll measurements are 60 fps. d-90-a/b/c already show the destination frame, so a continuous page transition is not demonstrated. Hover coverage includes only two header controls; CTA/sample feedback is untested. |
| Accessibility | 7 | k-01 through k-04 show clear focus on consent controls; supplement.keyboard establishes the skip link and main focus path after dismissal. axe reports no violations; reduced.moving is false. report.reduced.hiddenText=52 is not proof of lost main content because supplement.mainHiddenText is empty and r-01/r-02 remain populated. Main target focus sequence beyond the three supplemental stops and 45 contrast review flags remain untested. |
| WPO | 7 | report.mobile.vitals: throttled LCP 2572 ms, CLS 0, no loader and 60 fps. audit.txt records approximately 605 KB total and 32 KB gzipped JS, but fonts consume 502 KB with nine TTF warnings; desktop CLS 0.053 slightly misses the rubric threshold. |
| Responsive | 7 | m-01 through m-04 retain coherent single-column hierarchy; supplement.mobile320.overflow=false and s-mobile320-content.png show a readable narrow sample. Consent occupies much of m-* screenshots, and report.mobile.smallTargets identifies a 167x17 source link; desktop reports additional 21 px links. |
| Metadata | 6 | audit.txt reports zero FAILs, but missing og:image and twitter:card prevent a complete social preview. report.desktop.title is specific. An actual rendered share card is untested. |

## Öncelikli öneriler

1. {"issue": "Sample composition is sparse and generic relative to the precise feature promise.", "evidence": "s-keyboard-main.png: Kayıt/Bilgilendirme share one row while Takip sits alone; three bare labels occupy a large laptop.", "change": "Use a deliberate three-stage selector arrangement and fill the existing sample with a clearly marked fictional registry, accident-record date and recipient/status example so each stage explains its purpose."}
2. {"issue": "Consent panel obscures substantial content until a choice is made.", "evidence": "m-01 through m-04 cover the lower viewport; d-01 obscures the demonstration and d-02 obscures FAQ text. Supplemental shots show the dismissed state works.", "change": "Reduce the first-layer consent footprint on phones, keeping both choices immediately visible and moving extended explanation into preference details."}
3. {"issue": "Some links fall below the minimum target height.", "evidence": "report.mobile.smallTargets has a 167x17 source link; desktop.smallTargets includes 21 px links.", "change": "Increase clickable vertical padding to at least 24 px while preserving visual text size."}
4. {"issue": "Typography payload delays a nearly lightweight page.", "evidence": "audit.txt: 502 KB fonts with nine TTF warnings; report.mobile LCP 2572 ms and desktop CLS 0.053.", "change": "Subset the required Turkish glyphs, ship WOFF2 and remove unused weights; reserve fallback metrics to reduce font-related shifting."}
5. {"issue": "Heading hierarchy and search discovery files are incomplete.", "evidence": "audit.txt warns h1 -> h3, no robots.txt and no sitemap.", "change": "Correct the heading sequence and add robots.txt plus a canonical URL sitemap."}
6. {"issue": "Social metadata omits its preview image and card type.", "evidence": "audit.txt missing og:image and twitter:card.", "change": "Add a loadable branded feature preview image and appropriate Twitter card metadata."}
7. {"issue": "Interaction coverage is insufficient to establish transition craft or conversion reliability.", "evidence": "Only h-01/h-02 tested; d-90 frames already contain destination; quote form, FAQ, sample controls and mobile menu outcomes are not captured. This is untested, not evidence of broken behavior.", "change": "Capture CTA and sample state changes, FAQ expansion, mobile navigation and form validation/submission feedback; verify reduced motion and keyboard focus for each before claiming complete interaction coverage."}

## Ölçümler ve sınırlar

Mobil LCP 2572 ms, CLS 0, FPS 60; masaüstü CLS 0.053. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/19-sgk-is-kazasi-takibi/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 15 WARN
