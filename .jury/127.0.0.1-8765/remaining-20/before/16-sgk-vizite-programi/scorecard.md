# SGK Vizite Programı — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: Segika brings health-report tracking, approval and workplace-accident records into one calm, green administrative workspace.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-keyboard-main.png presents a controlled dark-green palette, strong headline hierarchy and aligned two-column product demonstration; d-03-scroll.png maintains consistent card typography. The demonstration is visually sparse, with three abstract labels rather than convincing records; d-04-scroll.png adds a memorable oversized wordmark. |
| Usability | 7 | s-mobile320-consented.png and s-mobile320-content.png show readable reflow and clear quote/details actions without overflow. Initial m-01 through m-04 screenshots lose substantial viewport area to consent. supplement.keyboard confirms a working skip link and main focus after dismissal; report.mobile.scrollFps is 60. |
| Creativity | 6 | s-keyboard-main.png communicates the subject through tracking/approval/accident tabs, but the device outline, green gradient and rounded cards in d-03-scroll.png remain familiar SaaS patterns. The page has no demonstrated signature interaction specific to these records. |
| Content | 7 | d-01-hero.png explains the relationship between reports, approvals and accidents; d-03-scroll.png distinguishes the three services. d-02-scroll.png gives scoped volume figures with a source link, while s-keyboard-main.png honestly labels the screen representative. The example does not show an actual illustrative record or outcome. |
| SemanticsSEO | 6 | report.desktop.h1 contains one relevant H1 and supplement.keyboard identifies MAIN; audit.txt records h1-to-h3 skipping and missing robots.txt/sitemap. Unique title is present, but cross-page uniqueness and real 404 behavior are untested in this one-page audit. |
| Animations | 6 | h-02-rest/hover.png shows a filled pill and rotated chevron; h-01-rest/hover.png shows only subtle opacity on pause. report.hover.noHoverChange is empty and scroll is 60 fps. d-90-transition-a already shows the destination, so continuous page transition craft is unproven; reduced.moving is false. Main CTA and example-tab transition feedback are untested. |
| Accessibility | 7 | report.a11y has zero violations or serious issues, and k-01 through k-04 show clear consent focus rings. supplement.keyboard verifies the skip link then MAIN after dismissal; supplement.mainHiddenText is empty, so report.reduced.hiddenText=52 does not establish missing main content. Reduced motion is still. report.mobile.smallTargets includes a 167x17 source link; 46 contrast checks remain unreviewed. |
| WPO | 7 | report.mobile.vitals records throttled LCP 2640 ms, CLS 0.001 and 60 fps with no loader; desktop LCP is 264 ms. audit.txt totals approximately 605 KB and 32 KB gzipped JS, but fonts alone are 502 KB with nine TTF assets. Mobile narrowly misses the 2.5 s LCP target. |
| Responsive | 7 | s-mobile320-consented.png and s-mobile320-content.png retain readable headings, full-width CTA and a reflowed demonstration; supplement.mobile320.overflow and report.mobile.overflowX are false. m-02 and m-03 stack statistics/cards cleanly. The source link remains 17 px tall and the initial consent panel occupies roughly the lower third of the phone. |
| Metadata | 6 | audit.txt reports missing og:image and twitter:card. report.desktop.title is specific. Other metadata checks produce no audit failures, but there is no valid sharing image evidenced. |

## Öncelikli öneriler

1. {"issue": "The core demonstration explains categories without demonstrating a record or result.", "evidence": "s-keyboard-main.png and s-mobile320-content.png show only Sicil görünümü, Başlangıç ve bitiş, Rapor durumu.", "change": "Replace the empty timeline-style labels with a clearly fictional report row showing registry, date range and status; make the existing three tabs demonstrate their distinct workflows and confirm their pointer/keyboard feedback."}
2. {"issue": "The consent panel dominates initial reading.", "evidence": "m-01-hero.png through m-04-scroll.png retain a large fixed panel over content; desktop hero demonstration caption is also obscured.", "change": "Reduce consent text and padding on narrow screens while keeping equally discoverable accept/necessary choices and policy links; preserve the visible focus rings and confirmed post-dismissal skip path."}
3. {"issue": "Fonts dominate transfer cost and mobile LCP narrowly misses the target.", "evidence": "audit.txt: fonts 502 KB, nine TTF files; report.mobile.vitals.lcpMs=2640.", "change": "Ship subsetted WOFF2 files, remove unused families/weights and prioritize the first-screen text font; remeasure throttled LCP below 2500 ms."}
4. {"issue": "The heading outline and crawl discovery need correction.", "evidence": "audit.txt warns h1 -> h3, no robots.txt, no sitemap.", "change": "Place the demonstration heading at the appropriate h2 level and provide robots.txt and a sitemap; separately verify canonical uniqueness and an actual 404 response because these are untested here."}
5. {"issue": "Sharing metadata is incomplete.", "evidence": "audit.txt: missing og:image and twitter:card.", "change": "Add a page-specific loading OG image and appropriate Twitter card metadata."}
6. {"issue": "A source link falls below the minimum target height.", "evidence": "report.mobile.smallTargets: Segika ürün ve bilgi say 167x17; report.desktop.smallTargets also lists 17–21 px links.", "change": "Increase clickable vertical padding to at least 24 px without enlarging body typography; manually resolve the remaining contrast review items."}
7. {"issue": "Page transition and principal action feedback have limited evidence.", "evidence": "d-90-transition-a/b/c.png show the destination already rendered; hover pairs cover only pause and submenu.", "change": "Verify the quote CTA, details link and three example tabs at rest, hover, focus and activation; add a short continuous transition where navigation currently cuts, respecting reduced motion."}

## Ölçümler ve sınırlar

Mobil LCP 2640 ms, CLS 0.001, FPS 60; masaüstü CLS 0.043. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/16-sgk-vizite-programi/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 15 WARN
