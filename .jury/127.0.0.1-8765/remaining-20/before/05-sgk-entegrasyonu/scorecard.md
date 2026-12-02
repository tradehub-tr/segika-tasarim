# SGK Entegrasyonu — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: Segika connects existing payroll software to SGK calculations and reporting, illustrated through a selectable integration workspace and a simple data-flow diagram.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-keyboard-main.png: confident forest-green palette, large three-line headline and balanced laptop illustration; d-02-scroll.png has clear article hierarchy. d-03-scroll.png and r-02-mid.png leave a lone fourth related card beneath a three-column row; the atmospheric CTA and oversized footer are polished but familiar. |
| Usability | 7 | s-mobile320-consented.png and s-mobile320-content.png show readable stacked content and prominent full-width CTA without overflow. supplement.keyboard confirms skip link reaches MAIN; k-01 through k-04 show clear focus. m-01 through m-04 show the consent panel occupying roughly the lower third and obscuring content until dismissed. Mobile LCP 2644 ms narrowly misses the 2.5 s bar. Integration switching, form submission and FAQ expansion were not tested by the supplied interactions. |
| Creativity | 6 | s-keyboard-main.png makes payroll integration tangible with Luca/Logo/Mikro/Eta/Web API selection and a three-step flow, but laptop shell, rounded cards and luminous CTA remain familiar SaaS devices; the integration idea does not substantially shape the article or footer. |
| Content | 7 | s-keyboard-main.png names supported software and honestly labels the workspace representative; d-02-scroll.png gives concrete setup inputs and scope caveats. The visible story stops at generic data transfer/calculation/tracking rather than demonstrating transferred fields, a real mapping, supported versions or a concrete implementation outcome. |
| SemanticsSEO | 6 | report.desktop.h1 contains one relevant H1 and the page has a specific title; supplement.keyboard reaches MAIN. audit.txt reports heading skip h1 to h3, no robots.txt and no sitemap. Canonical, description, structured data and true 404 behavior are not detailed in this supplied audit, so are unverified. |
| Animations | 6 | h-01 pairs visibly change the pause-control treatment; h-02 pairs rotate the caret and add a background. report.hover.noHoverChange and colorOnly are empty; desktop/mobile scrollFps are 60. d-90 a-c already show the destination rather than a continuous between-page composition. The hero CTA and integration-tab hover states are untested; motion feel cannot be inferred from stills. |
| Accessibility | 7 | report.a11y has zero serious/critical violations; k-01 through k-04 have visible focus and supplement.keyboard confirms a post-consent skip link and MAIN target. r-01/r-02 remain readable and reduced.moving is false. reduced.hiddenText=52 is not sufficient proof of broken content: supplement.mainHiddenText is empty. contrastNeedsReview=45 remains unverified and mobile smallTargets includes a 167x17 source link. |
| WPO | 7 | audit.txt: approximately 605 KB page and 32 KB gzipped JS; report.mobile CLS .001, no loader, and 60 fps. Mobile LCP 2644 ms exceeds 2500 ms, desktop CLS .059 exceeds .05, and nine TTF font files total 502 KB. No reported loading errors. |
| Responsive | 7 | m-01 through m-04 show intentional stacked typography/cards/footer; s-mobile320-content.png keeps the integration tabs and text readable. report and supplement.mobile320 report no overflow. The fixed WhatsApp control overlaps the lower-right integration-tab area in s-mobile320-consented.png; source-link tap target is 17 px tall. |
| Metadata | 5 | audit.txt explicitly reports missing og:image and twitter:card. report confirms a relevant document title. Favicon, image alt/accessibility names and other social-tag coverage are not itemized, so cannot earn full credit. |

## Öncelikli öneriler

1. {"issue": "Integration explanation is specific in naming but shallow in demonstration.", "evidence": "s-keyboard-main.png shows the generic Bordro verileri → Teşvik hesaplaması → Sonuçların takibi flow; d-02-scroll.png asks the user to discuss scope.", "change": "Within the existing workspace and article, show a representative payroll-field mapping, transfer direction, prerequisites and resulting SGK output for each supported connection; retain the representative label and honest version caveats."}
2. {"issue": "The consent panel dominates phone browsing before a choice.", "evidence": "m-01 through m-04: panel masks the lower third; d-02-scroll.png: it covers FAQ rows. s-keyboard-main.png confirms content is available after dismissal.", "change": "Reduce panel padding and initial explanatory copy on phones while preserving equally visible accept/necessary options and a preferences link; keep it clear of the demo and article controls."}
3. {"issue": "Social sharing metadata is incomplete.", "evidence": "audit.txt: missing og:image and twitter:card.", "change": "Add a loadable page-specific OG image and matching Twitter card metadata."}
4. {"issue": "Discoverability and heading structure need completion.", "evidence": "audit.txt: h1 → h3 skip, no robots.txt, no sitemap.", "change": "Use the appropriate H2 for the skipped section and provide robots.txt plus an XML sitemap listing canonical public pages."}
5. {"issue": "Fonts consume most page weight and mobile LCP misses the target.", "evidence": "audit.txt: 502 KB of TTF fonts in a ~605 KB page; report.mobile.vitals.lcpMs=2644; desktop CLS=.059.", "change": "Serve subset WOFF2 files for only the used families/weights, preload the critical face, and match fallback metrics to reduce font swaps and layout movement."}
6. {"issue": "Related-card composition leaves an orphan and uneven rhythm.", "evidence": "r-02-mid.png and d-03-scroll.png show the fourth related card isolated at the left above a large empty right area.", "change": "Use a balanced two-by-two related-card grid at this desktop width and tighten the gap to the closing CTA."}
7. {"issue": "Small-phone floating control and minor tap target need adjustment.", "evidence": "s-mobile320-consented.png places WhatsApp over the integration-panel tab area; report.mobile.smallTargets lists the source link at 167x17.", "change": "Reposition or collapse the floating control while the integration panel is in view, and pad the source link to at least 24 px in height."}
8. {"issue": "Primary interaction coverage is incomplete; continuous navigation is not evidenced.", "evidence": "h-01/h-02 cover only announcement pause and navigation submenu; d-90 a-c already display the destination page.", "change": "Verify and capture CTA/tab/FAQ hover, focus and activation states, and a continuous navigation transition consistent with the existing green visual language. Treat untested interactions as unverified, not broken."}

## Ölçümler ve sınırlar

Mobil LCP 2644 ms, CLS 0.001, FPS 60; masaüstü CLS 0.059. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/05-sgk-entegrasyonu/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 15 WARN
