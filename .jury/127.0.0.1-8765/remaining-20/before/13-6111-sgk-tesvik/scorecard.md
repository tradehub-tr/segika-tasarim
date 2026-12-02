# 6111 SGK Teşvik — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: Segika presents a readable 6111 employment incentive guide, using a restrained green software brand and clear routes from eligibility information to a sales enquiry.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero and s-keyboard-main use a strong two-line heading, controlled dark green/light mint contrast and consistent pill actions; d-02-scroll has a readable article/sidebar hierarchy. d-03-scroll and r-02-mid leave an orphan fourth related card and a large empty grid area; the article hero's right half offers little subject-specific composition. |
| Usability | 7 | s-mobile320-consented/content show legible reflow and visible breadcrumb focus without overflow; supplement.keyboard confirms a working skip link and main destination after consent. d-02 and m-02 show the consent panel obscuring reading until dismissed. report mobile LCP 2632 ms narrowly misses the target, though scrolling is 60 fps. Only two small header hover targets were tested; enquiry completion and mobile menu behavior are untested. |
| Creativity | 6 | d-01-hero, d-02-scroll and r-02-mid communicate a competent article template through typography, bordered panels and green gradients. The 6111-specific idea lives in text rather than a distinctive visual or interaction; the receipt in d-90 belongs to the navigated homepage and does not earn this article originality points. |
| Content | 7 | d-01 names the target employment groups; s-mobile320-content specifies legal basis and notification code 06111; d-02 provides a deadline, preparation checklist, sources and review date. It remains a short overview: visible duration guidance names factors but supplies no concrete worked eligibility/duration example. Legal accuracy and linked source accuracy are untested. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL; report.desktop.h1 contains one descriptive H1 and a page-specific title. supplement confirms MAIN#main. audit flags missing robots.txt and sitemap; cross-page title uniqueness and real 404 behavior are not established by this single-page evidence. |
| Animations | 6 | h-01 rest/hover changes the pause control surround; h-02 adds a rounded backing and rotates the submenu chevron, so neither is text-color-only. report scrollFps is 60 on both passes and reduced.moving is false. d-90 a/b/c already show the destination page, so a continuous page transition is unproven; principal article CTAs and related-card hovers are untested. |
| Accessibility | 7 | report.a11y has 0 serious violations, all four k- focus rings are visible, and reduced.moving is false. The initial keyboard sequence is consent-bound, while supplement.keyboard establishes skip link then main after dismissal; supplement.mainHiddenText is empty, so reduced.hiddenText=52 alone does not prove missing article content. report.smallTargets identifies 17px source links and 21px sidebar links; contrastNeedsReview=44 is unresolved rather than a confirmed failure. |
| WPO | 7 | report mobile throttled LCP 2632ms is just over 2500ms; CLS 0, no loader and 60fps scrolling are good. audit page ~605KB and JS 32KB gz are modest, but 502KB of fonts, including nine TTF warnings, dominate transfer. |
| Responsive | 7 | m-01 through m-04 and s-mobile320-content show stacked controls, readable wrapping and aligned cards; report and supplement.mobile320 show no overflow. The 320px facts panel stacks cleanly. report.mobile.smallTargets still flags a 167x17 source link; the initial consent sheet consumes roughly the lower third of m-01–04. Mobile menu open state is untested. |
| Metadata | 6 | audit reports 0 FAIL but explicitly flags missing og:image and twitter:card. No working share-preview image is evidenced; report confirms a descriptive page title. Other metadata should not be assumed absent from these warnings. |

## Öncelikli öneriler

1. {"issue": "The guide gives factors without a concrete duration/eligibility example.", "evidence": "d-02-scroll names age, gender, education, certificate and İŞKUR status, then moves to a brief checklist.", "change": "Add one compact, source-linked example showing how these existing factors are checked, with explicit limits and the review date; keep it within the existing article structure."}
2. {"issue": "Related content ends with a stranded card and weak spatial rhythm.", "evidence": "r-02-mid shows three cards above one left-aligned card, leaving two empty columns before the CTA.", "change": "Use a balanced 2-by-2 related-card grid at desktop and reduce the unused space before the closing CTA."}
3. {"issue": "Consent interrupts article reading over a large fixed area.", "evidence": "m-02-scroll hides source/FAQ content and d-02-scroll overlays the article's right edge; s-keyboard-main proves the article works once dismissed.", "change": "Compact the first consent presentation while retaining equally clear accept/reject choices and keyboard focus; keep expanded preference detail in its existing management view."}
4. {"issue": "Text links fall below the 24px target floor.", "evidence": "report desktop.smallTargets lists 21px sidebar and 17px source links; mobile.smallTargets lists a 17px source link.", "change": "Increase link hit-area padding and row line-height to at least 24px without shrinking readable text."}
5. {"issue": "Font transfer pushes mobile paint over the target.", "evidence": "audit fonts 502KB with TTF warnings; report.mobile.vitals.lcpMs=2632.", "change": "Serve subset WOFF2 fonts, remove unused families/weights and preload only the face needed by the article heading; verify throttled LCP below 2500ms."}
6. {"issue": "Sharing and crawl metadata are incomplete.", "evidence": "audit warns missing og:image, twitter:card, robots.txt and sitemap.", "change": "Add a loading share image and Twitter card metadata, then expose robots.txt and a sitemap containing this canonical article URL."}
7. {"issue": "Primary article interaction coverage is incomplete, not proven broken.", "evidence": "report.hover samples only pause and submenu controls; d-90 transition frames start on the destination.", "change": "Capture the quote/detail/card hover states, mobile menu, FAQ keyboard operation and navigation from before click through completion; fix only issues those checks establish."}

## Ölçümler ve sınırlar

Mobil LCP 2632 ms, CLS 0, FPS 60; masaüstü CLS 0.002. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/13-6111-sgk-tesvik/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 14 WARN
