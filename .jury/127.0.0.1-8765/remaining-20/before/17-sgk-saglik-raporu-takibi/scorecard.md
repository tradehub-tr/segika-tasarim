# SGK Sağlık Raporu Takibi — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: Segika presents a unified, filterable workspace for tracking approved and pending SGK health reports across workplace registrations.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero and s-keyboard-main: controlled dark green palette, large three-line benefit headline, clearly bordered report mockup and restrained typography; d-02-scroll becomes conventional article-and-sidebar layout, and d-03-scroll uses a familiar glowing conversion section. |
| Usability | 7 | s-mobile320-consented and s-mobile320-content show readable stacked content and a usable status selector; supplement.keyboard reaches skip link then MAIN, with no mainHiddenText. report mobile LCP 2620 ms and 60 fps support reasonable speed. m-01 through m-04 show consent occupying about a third of the viewport until dismissed; filter and conversion outcomes are untested. |
| Creativity | 6 | d-01-hero and s-mobile320-content make report status tangible through a labeled sample list, but rounded cards, pill CTA, green glow and generic workspace shell are familiar SaaS patterns; no signature report-tracking interaction is demonstrated. |
| Content | 7 | d-02-scroll explains workplace registration, report dates, approval state and report types; d-01-hero honestly labels representative data. The A/B/C records lack the start/end dates promised by the copy, and no actual workflow outcome or substantiated benefit is shown. |
| SemanticsSEO | 6 | report.desktop.h1 contains one specific heading and a specific page title; audit has 0 FAIL but warns h1-to-h3 heading skip, absent robots.txt and sitemap. Unique descriptions across pages and real 404 behavior are untested in the supplied one-page audit. |
| Animations | 6 | h-01 pair shows subtle opacity feedback and h-02 pair shows a background treatment plus chevron rotation; report.hover.noHoverChange and colorOnly are empty. d-90 frames show the destination already present with overlay opacity changing, insufficient proof of a composed page transition. report scrollFps is 60 desktop/mobile, reduced.moving false. Main CTA and report-filter transitions are untested. |
| Accessibility | 7 | report.a11y has 0 violations and 0 serious; k-01 through k-04 show visible outlines. Initial keyboard report is consent-scoped; supplement.keyboard confirms skip link then MAIN after dismissal. reduced.hiddenText 52 cannot establish missing page content because supplement.mainHiddenText is empty and r-frames remain readable. ContrastNeedsReview 45 is unverified, not a confirmed contrast failure. |
| WPO | 7 | report mobile LCP 2620 ms narrowly exceeds 2500 ms bar, CLS 0.001, no loader and 60 fps; desktop LCP 320 ms/CLS 0.03. Audit page is about 605 KB with 32 KB gzip JS, but fonts consume 502 KB and nine TTF resources are warned. |
| Responsive | 7 | m-01 through m-04 and s-mobile320-consented/content show composed single-column type, full-width CTA and stacked report rows; report and supplement.mobile320 show no overflow. report mobile.smallTargets includes a 167x17 source link. Consent covers substantial reading area in m-02/m-03, while sticky header occupies the upper edge. |
| Metadata | 6 | audit reports missing og:image and twitter:card, preventing a complete social preview. No audit FAIL is recorded; social image delivery is untestable because no image is supplied. |

## Öncelikli öneriler

1. {"issue": "Consent consumes too much phone reading space.", "evidence": "m-01 through m-04: fixed consent panel occupies approximately the bottom third, covering article text and conversion controls.", "change": "Reduce mobile panel padding and explanatory copy, retain equally accessible choices, and keep the full explanation in preferences."}
2. {"issue": "Report preview omits promised date information and offers thin demonstration content.", "evidence": "d-01-hero and s-mobile320-content show A/B/C samples with registration, type and approval; d-02-scroll promises report start and end dates.", "change": "Add realistic anonymized sample start/end dates and a concise explanation of what selecting an approval state changes; verify filtering before claiming it works."}
3. {"issue": "Feature narrative loses visual specificity after the hero.", "evidence": "d-02-scroll uses two text-and-bullet blocks; d-03-scroll moves to related cards and a generic conversion glow.", "change": "Use the existing report-list styling to visually connect registration, report type and approval explanations to corresponding sample rows, while preserving the current concept."}
4. {"issue": "Phone LCP narrowly misses the fast-paint target; fonts dominate transfer.", "evidence": "report.mobile.vitals.lcpMs 2620; audit fonts 502 KB and nine TTF warnings.", "change": "Serve subset WOFF2 files and reduce unused font weights, then rerun the throttled mobile paint measurement."}
5. {"issue": "Heading order and crawler discovery are incomplete.", "evidence": "audit warns h1 -> h3, no robots.txt and no sitemap.", "change": "Use correctly nested section headings and supply crawler discovery files; verify description uniqueness and real 404 separately because they are untested here."}
6. {"issue": "Social share metadata is incomplete.", "evidence": "audit: missing og:image and twitter:card.", "change": "Add a page-specific social image, card metadata and verify image delivery."}
7. {"issue": "A source-link tap target is undersized.", "evidence": "report.mobile.smallTargets: Segika ürün ve bilgi say 167x17.", "change": "Give the source anchor at least 24 px target height with padding or line height."}
8. {"issue": "Interaction evidence covers only two small header controls.", "evidence": "report.hover.targets contains announcement pause and submenu only; report-list filtering, primary CTA hover, FAQ operation and form outcomes are untested.", "change": "Capture and validate those existing controls, including keyboard state and reduced-motion behavior; do not classify them as broken without evidence."}

## Ölçümler ve sınırlar

Mobil LCP 2620 ms, CLS 0.001, FPS 60; masaüstü CLS 0.03. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/17-sgk-saglik-raporu-takibi/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 15 WARN
