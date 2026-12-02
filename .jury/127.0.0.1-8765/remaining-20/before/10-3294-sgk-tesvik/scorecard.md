# 3294 SGK Teşvik — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: A calm green editorial guide explains the 3294 employment incentive and channels employers toward Segika software and an offer.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero and s-keyboard-main show a disciplined green/cream palette, clear display/body hierarchy and a useful legal-reference panel; d-02-scroll has readable editorial columns. d-03-scroll leaves a solitary fourth card and a large empty area before the generic gradient CTA, weakening composition. |
| Usability | 7 | s-keyboard-main provides breadcrumbs, a contents panel and clear actions; s-mobile320-consented/content retain readable hierarchy without overflow. Cookie consent obscures substantial content in m-01 through m-04 but offers visible acceptance and necessary-only actions. supplement.keyboard confirms the skip link reaches MAIN after dismissal. Report mobile LCP is 2620 ms and scrolling is 60 fps; CTA/form completion and FAQ expanded states are untested. |
| Creativity | 6 | d-01-hero, d-02-scroll and d-03-scroll assemble familiar article, cards and gradient CTA patterns competently. The legal basis and declaration code add subject specificity, but the page has no distinct visual expression of how this incentive works. Homepage receipt imagery in d-90 frames is not evidence of a signature on this article. |
| Content | 7 | s-keyboard-main identifies law 3294 additional article 5 and code 03294; d-02-scroll explains eligibility context, a one-year employer-share benefit, preparation steps, linked sources and a review date. The preparation bullets remain broad and offer no worked example or concrete evidence checklist. Legal accuracy and linked-source contents are untested. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL across the single crawled page; report.desktop.h1 has one subject-specific heading and a specific title; supplement.keyboard reaches MAIN. Audit warns no robots.txt or sitemap. Uniqueness across pages and real 404 behavior are untested in this evidence. |
| Animations | 6 | h-01 pairs show opacity feedback and h-02 pairs show a rotated submenu chevron, matching hover.targets; noHoverChange/colorOnly are empty, but only two controls were sampled. d-90-a/b/c already show the destination with consent opacity changing, so a continuous page transition is not established. Desktop/mobile scrollFps is 60; reduced.moving is false. Motion timing and unsampled CTA feedback are untested. |
| Accessibility | 7 | report.a11y has zero serious violations and k-01 through k-04 show visible consent focus. Initial skipLinkFirst=false is explained by the consent state: supplement.keyboard shows İçeriğe geç then MAIN, with mainHiddenText empty and s-keyboard-main displaying the article. reduced.hiddenText=52 is not established as lost article content; r-01/r-02 show readable content and reduced.moving=false. Source link target is 167x17 on mobile; contrastNeedsReview=44 requires manual checking, not a proven contrast failure. |
| WPO | 7 | mobile.vitals reports LCP 2620 ms, just above 2500 ms, CLS 0 and no loader; mobile.scrollFps is 60. Audit page weight is about 605 KB with JS 32 KB gzipped, but fonts consume 502 KB and nine TTF files are flagged. Desktop LCP is 260 ms. Production-network performance is untested. |
| Responsive | 7 | m-01 and s-mobile320-consented use a deliberate stacked hero, full-width CTA and compact navigation; s-mobile320-content stacks legal details legibly. Both report viewports and supplement.mobile320 report no overflow. Mobile source link is 167x17, below the 24 px minimum. Persistent consent covers roughly the bottom third of mobile frames until a choice. |
| Metadata | 6 | audit.txt has 0 FAIL but explicitly warns missing og:image and twitter:card. report title is specific. A working social preview is therefore incomplete; unreported metadata and cross-page uniqueness are untested. |

## Öncelikli öneriler

1. {"issue": "Lower-page composition loses editorial control.", "evidence": "d-03-scroll and r-02-mid show three related cards followed by one isolated card, then generous empty space before the CTA.", "change": "Use a balanced two-by-two related-card grid at desktop and tighten the gap before the final CTA; retain the current card and green visual language."}
2. {"issue": "Consent consumes too much of a phone viewport.", "evidence": "m-01 through m-04 show the same large fixed panel covering article and CTA content.", "change": "Compact mobile consent spacing and supporting text while keeping necessary-only, accept, preferences and policy links equally reachable."}
3. {"issue": "The article promises actionable conditions but preparation advice stays broad.", "evidence": "d-02-scroll repeats general checks such as verifying records and comparing reports.", "change": "Add a concise eligibility evidence checklist and a clearly labelled example explaining which candidate, workplace and period information must be checked, with direct authoritative citations."}
4. {"issue": "Throttled mobile LCP narrowly misses the target and font weight dominates assets.", "evidence": "mobile.vitals.lcpMs=2620; audit fonts=502 KB with nine TTF warnings.", "change": "Serve subset WOFF2 fonts, reduce unused families/weights and prioritize the font needed for first-screen text; measure LCP again under the same throttle."}
5. {"issue": "Small source links miss the minimum target height.", "evidence": "report.mobile.smallTargets lists a 167x17 source link; desktop includes several 21 px and 17 px links.", "change": "Increase clickable line boxes or add vertical padding to at least 24 px without reducing surrounding reading clarity."}
6. {"issue": "Social previews and crawl discovery are incomplete.", "evidence": "audit.txt warns missing og:image, twitter:card, robots.txt and sitemap.", "change": "Add a loadable branded article preview image and Twitter card metadata, then publish crawl rules and a sitemap with the canonical article URL."}
7. {"issue": "Interaction coverage cannot establish the transition craft or primary CTA feedback.", "evidence": "hover.targets samples only announcement pause and submenu; d-90 frames show destination content rather than a clear inter-page progression.", "change": "Capture primary CTA, article links, FAQ expansion and page changes through their full states; refine any confirmed abrupt transitions using the existing visual language. Treat these as untested, not broken."}

## Ölçümler ve sınırlar

Mobil LCP 2620 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/10-3294-sgk-tesvik/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 14 WARN
